import { useCallback, useEffect, useRef, useState } from "react";
import { getMessages } from "../api/chat";

export default function useChatMessages(id, socket) {
  const [messages, setMessages] = useState([]);
  const [hasOlder, setHasOlder] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const latest = useRef(null);
  const olderRequest = useRef(null);
  const [loadingOlder, setLoadingOlder] = useState(false);

  const merge = useCallback((rows) => {
    setMessages((current) => {
      const byId = new Map(current.map((message) => [message.id, message]));
      for (const message of rows) byId.set(message.id, message);
      return [...byId.values()].sort((a, b) => a.sequence - b.sequence);
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let running = false;
    let queued = false;
    let initial = true;
    async function sync() {
      if (running) { queued = true; return; }
      running = true;
      try {
        do {
          queued = false;
          const first = initial && latest.current === null;
          const data = await getMessages(id, controller.signal, first ? undefined : { after: latest.current ?? 0 });
          if (controller.signal.aborted) return;
          merge(data.data);
          latest.current = data.data.at(-1)?.sequence ?? latest.current ?? 0;
          if (first) setHasOlder(data.hasMore);
          else queued ||= data.hasMore;
          initial = false;
          setError("");
          setLoading(false);
        } while (queued);
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load messages.");
          setLoading(false);
        }
      } finally {
        running = false;
      }
    }
    const update = (change) => {
      if (change.conversationId === id && change.kind === "message") sync();
    };
    socket?.on("connect", sync);
    socket?.on("chat:changed", update);
    sync();
    return () => {
      controller.abort();
      olderRequest.current?.abort();
      olderRequest.current = null;
      socket?.off("connect", sync);
      socket?.off("chat:changed", update);
    };
  }, [id, socket, merge, attempt]);

  async function loadOlder(beforeMerge) {
    if (!hasOlder || olderRequest.current || !messages.length) return;
    const controller = new AbortController();
    olderRequest.current = controller;
    setLoadingOlder(true);
    try {
      const response = await getMessages(id, controller.signal, { before: messages[0].sequence });
      if (controller.signal.aborted) return;
      if (response.data.length) beforeMerge();
      merge(response.data);
      setHasOlder(response.hasMore);
      setError("");
    } catch {
      if (!controller.signal.aborted) setError("Could not load older messages.");
    } finally {
      if (olderRequest.current === controller) olderRequest.current = null;
      setLoadingOlder(false);
    }
  }

  return { messages, loading, error, hasOlder, loadingOlder, loadOlder, merge, retry: () => setAttempt((value) => value + 1) };
}
