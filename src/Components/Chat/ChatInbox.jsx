import { MessageOutlined, PlusOutlined, SearchOutlined, TeamOutlined } from "@ant-design/icons";
import { useId, useState } from "react";
import { NavLink } from "react-router-dom";
import ChatAvatar from "./ChatAvatar";

const time = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
const day = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });
function activityTime(value) {
  const date = new Date(value);
  return date.toDateString() === new Date().toDateString() ? time.format(date) : day.format(date);
}

export default function ChatInbox({ inbox, viewerId, connected, onStart, onGroup, selected }) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  const shown = inbox.items.filter((item) => item.title.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));

  return (
    <aside aria-label="Conversations" className={`${selected ? "hidden md:flex" : "flex"} min-h-0 min-w-0 flex-col bg-[#111521]/90 md:border-r md:border-white/10`}>
      <header className="space-y-4 border-b border-white/10 p-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-xl font-semibold tracking-tight text-white">Messages</h1>
          <span className="flex items-center gap-1.5 text-xs text-slate-400"><span className={`size-1.5 rounded-full ${connected ? "bg-emerald-400" : "bg-amber-400"}`} />{connected ? "Live" : "Reconnecting"}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={onStart} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-2 text-sm font-medium text-slate-200 hover:bg-white/10"><PlusOutlined /> New chat</button>
          <button type="button" onClick={onGroup} className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-indigo-300/20 bg-indigo-500/15 px-2 text-sm font-medium text-indigo-100 hover:bg-indigo-500/25"><TeamOutlined /> New group</button>
        </div>
        <label htmlFor={searchId} className="sr-only">Search conversations</label>
        <div className="relative">
          <SearchOutlined aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3 text-slate-400" />
          <input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search conversations" className="min-h-11 w-full rounded-xl border border-white/10 bg-slate-950/60 pr-3 pl-9 text-sm text-white outline-none focus:border-indigo-400" />
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 py-2">
        {inbox.loading && <p role="status" className="p-3 text-sm text-slate-400">Loading conversations…</p>}
        {inbox.error && <p role="alert" className="p-3 text-sm text-rose-200">{inbox.error} <button type="button" className="underline" onClick={inbox.retry}>Retry</button></p>}
        {!inbox.loading && !inbox.error && !shown.length && (
          <div className="px-4 py-9 text-center text-sm text-slate-400"><MessageOutlined aria-hidden="true" className="mb-3 text-xl text-indigo-300" /><p>{query ? "No loaded conversations match." : "Start a chat with one of your connections."}</p></div>
        )}
        <ul aria-label="Chat list" className="space-y-1">
          {shown.map((item) => {
            const peer = item.members.find((person) => person.userId !== viewerId);
            const preview = item.lastMessage;
            return (
              <li key={item.id}>
                <NavLink to={`/messages/${item.id}`} className="flex min-h-16 min-w-0 items-center gap-2.5 rounded-xl px-2 py-2 text-slate-300 hover:bg-white/5 aria-[current=page]:bg-indigo-400/15 aria-[current=page]:text-white focus-visible:outline-2 focus-visible:outline-indigo-300">
                  <ChatAvatar name={item.title} photo={item.photoUrl} group={item.kind === "group"} online={item.kind === "direct" ? Boolean(peer?.online && connected) : undefined} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-1.5"><span className="truncate text-sm font-semibold text-white">{item.title}</span>{preview && <time dateTime={preview.createdAt} className="shrink-0 text-[11px] text-slate-400">{activityTime(preview.createdAt)}</time>}</span>
                    <span className="mt-1 flex items-center gap-2"><span className="flex-1 truncate text-xs text-slate-400">{preview ? `${preview.senderId === viewerId ? "You: " : ""}${preview.text || "Photo"}` : "No messages yet"}</span>{item.unreadCount > 0 && <span aria-label={`${item.unreadCount} unread`} className="min-w-5 rounded-full bg-indigo-500 px-1.5 py-0.5 text-center text-[10px] font-semibold text-white">{Math.min(item.unreadCount, 99)}{item.unreadCount > 99 && "+"}</span>}</span>
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
        {inbox.cursor && <button type="button" className="my-2 min-h-11 w-full rounded-xl text-sm text-indigo-200 hover:bg-white/5" onClick={inbox.loadMore} disabled={inbox.loadingMore}>{inbox.loadingMore ? "Loading…" : "Load more conversations"}</button>}
      </div>
    </aside>
  );
}
