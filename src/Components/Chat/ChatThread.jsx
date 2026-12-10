import { ArrowLeftOutlined, TeamOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { markChatRead } from "../../api/chat";
import useChatMessages from "../../hooks/useChatMessages";
import useChatTyping from "../../hooks/useChatTyping";
import ChatAvatar from "./ChatAvatar";
import ChatComposer from "./ChatComposer";
import ChatMessageList from "./ChatMessageList";

export default function ChatThread({ chat, socket, connected, viewerId, onManage, onChanged }) {
  const history = useChatMessages(chat.id, socket);
  const typing = useChatTyping(socket, chat.id);
  const [bottom, setBottom] = useState(true);
  const [scrollRequested, scrollToLatest] = useState(0);
  const requested = useRef(0);
  const peer = chat.members.find((person) => person.userId !== viewerId);
  const me = chat.members.find((person) => person.userId === viewerId);
  const group = chat.kind === "group";
  const latest = history.messages.at(-1)?.sequence;
  const names = chat.members.filter((person) => typing.includes(person.userId)).map((person) => person.name);
  const typingLabel = names.length === 1 ? `${names[0]} is typing…` : names.length > 1 ? "Several people are typing…" : "";
  const onlineCount = chat.members.filter((person) => person.online).length;

  useEffect(() => {
    function mark() {
      if (!bottom || !latest || latest <= (me?.readSequence ?? 0) || latest <= requested.current || document.visibilityState !== "visible") return;
      requested.current = latest;
      markChatRead(chat.id, latest).catch(() => { if (requested.current === latest) requested.current = 0; });
    }
    mark();
    document.addEventListener("visibilitychange", mark);
    socket?.on("connect", mark);
    return () => {
      document.removeEventListener("visibilitychange", mark);
      socket?.off("connect", mark);
    };
  }, [bottom, latest, me?.readSequence, chat.id, socket]);

  return (
    <section aria-label="Conversation" className="flex min-h-0 min-w-0 flex-col bg-slate-950/45">
      <header className="flex min-h-16 items-center gap-2.5 border-b border-white/10 bg-[#111521] px-3 py-2 sm:px-5">
        <Link to="/messages" aria-label="Back to conversations" className="grid size-11 shrink-0 place-items-center rounded-xl text-indigo-200 hover:bg-white/5 md:hidden"><ArrowLeftOutlined /></Link>
        <ChatAvatar name={chat.title} photo={chat.photoUrl} group={group} online={!group ? Boolean(connected && peer?.online) : undefined} size="size-10" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-white">{chat.title}</h2>
          <p className="truncate text-xs text-slate-400">{!connected ? "Reconnecting…" : group ? `${chat.members.length} members · ${onlineCount} online` : peer?.online ? "Online" : "Offline"}</p>
        </div>
        {group && <button type="button" onClick={onManage} aria-label="Group details" className="grid size-11 shrink-0 place-items-center rounded-xl text-indigo-200 hover:bg-white/10"><TeamOutlined /></button>}
        {!group && peer?.userId && <Link to={`/profile/${peer.userId}`} state={{ profileOrigin: `/messages/${chat.id}` }} className="shrink-0 rounded-lg px-2 py-2 text-xs font-medium text-indigo-200 hover:bg-white/5">Profile</Link>}
      </header>
      <ChatMessageList chat={chat} history={history} viewerId={viewerId} onBottom={setBottom} scrollRequested={scrollRequested} />
      <ChatComposer id={chat.id} socket={socket} typingLabel={typingLabel} onSent={(message) => {
        history.merge([message]);
        setBottom(true);
        scrollToLatest((value) => value + 1);
        onChanged();
      }} />
    </section>
  );
}
