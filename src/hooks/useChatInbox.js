import { useCallback, useEffect, useRef, useState } from "react";
import { getConversation, getConversations } from "../api/chat";

function sortConversations(items) {
  return [...items].sort((a, b) => b.activityAt.localeCompare(a.activityAt) || b.id.localeCompare(a.id));
}

function merge(items, updates) {
  const rows = new Map(items.map((item) => [item.id, item]));
  for (const item of updates) rows.set(item.id, item);
  return sortConversations(rows.values());
}

export default function useChatInbox(socket, selectedId) {
  const [state, setState] = useState({ items: [], cursor: null, loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const moreRequest = useRef(null);
  const [missingId, setMissingId] = useState(null);
  const upsert = useCallback((conversation) => {
    setMissingId((current) => current === conversation.id ? null : current);
    setState((current) => ({ ...current, items: merge(current.items, [conversation]) }));
  }, []);
  const remove = useCallback((id) => {
    setState((current) => ({ ...current, items: current.items.filter((item) => item.id !== id) }));
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let refreshVersion = 0;
    const versions = new Map();
    async function refresh() {
      const current = ++refreshVersion;
      const pending = new Map(versions);
      try {
        const { data, nextCursor } = await getConversations(controller.signal);
        if (!controller.signal.aborted && current === refreshVersion) {
          const updated = new Set([...versions].filter(([id, version]) => pending.get(id) !== version).map(([id]) => id));
          const batch = data.filter(({ id }) => !updated.has(id));
          const incoming = new Set(data.map(({ id }) => id));
          setState((previous) => ({
            items: merge(batch, previous.items.filter(({ id }) => updated.has(id) || (id === selectedId && !incoming.has(id)))),
            cursor: nextCursor,
            loading: false,
            error: "",
          }));
        }
      } catch {
        if (!controller.signal.aborted && current === refreshVersion) {
          setState((previous) => ({ ...previous, loading: false, error: "Could not load your conversations." }));
        }
      }
    }
    async function sync({ conversationId }) {
      if (!conversationId) return;
      const version = (versions.get(conversationId) ?? 0) + 1;
      versions.set(conversationId, version);
      try {
        const data = await getConversation(conversationId, controller.signal);
        if (!controller.signal.aborted && versions.get(conversationId) === version) upsert(data);
      } catch (error) {
        if (controller.signal.aborted || versions.get(conversationId) !== version) return;
        if (error.response?.status === 404) {
          setMissingId(conversationId);
          setState((previous) => ({ ...previous, items: previous.items.filter((item) => item.id !== conversationId) }));
        } else {
          setState((previous) => ({ ...previous, loading: false, error: "Could not refresh this conversation." }));
        }
      }
    }
    function reconnect() {
      refresh();
      sync({ conversationId: selectedId });
    }
    function presence({ userId, online }) {
      setState((previous) => ({
        ...previous,
        items: previous.items.map((item) => ({
          ...item, members: item.members.map((person) => person.userId === userId ? { ...person, online } : person),
        })),
      }));
    }

    socket?.on("connect", reconnect);
    socket?.on("chat:changed", sync);
    socket?.on("chat:presence", presence);
    reconnect();
    return () => {
      controller.abort();
      moreRequest.current?.abort();
      moreRequest.current = null;
      socket?.off("connect", reconnect);
      socket?.off("chat:changed", sync);
      socket?.off("chat:presence", presence);
    };
  }, [socket, selectedId, upsert, attempt]);

  async function loadMore() {
    if (!state.cursor || moreRequest.current) return;
    const controller = new AbortController();
    moreRequest.current = controller;
    setLoadingMore(true);
    try {
      const { data, nextCursor } = await getConversations(controller.signal, state.cursor);
      if (!controller.signal.aborted) setState((previous) => ({
        ...previous, items: merge(data, previous.items), cursor: nextCursor, error: "",
      }));
    } catch {
      if (!controller.signal.aborted) setState((previous) => ({ ...previous, error: "Could not load more conversations." }));
    } finally {
      if (moreRequest.current === controller) moreRequest.current = null;
      setLoadingMore(false);
    }
  }

  return { ...state, upsert, remove, missingId, loadingMore, loadMore, retry: () => setAttempt((value) => value + 1) };
}
