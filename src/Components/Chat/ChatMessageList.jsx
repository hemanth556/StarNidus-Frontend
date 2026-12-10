import { useLayoutEffect, useRef, useState } from "react";
import { chatPhotoUrl } from "../../api/chat";
import ChatAvatar from "./ChatAvatar";
import ChatDialog from "./ChatDialog";

const clock = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
const calendar = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function ChatMessageList({ chat, history, viewerId, onBottom, scrollRequested }) {
  const scroll = useRef(null);
  const pinned = useRef(true);
  const restore = useRef(null);
  const [photo, setPhoto] = useState(null);
  const people = new Map(chat.members.map((person) => [person.userId, person]));
  const peer = chat.members.find((person) => person.userId !== viewerId);
  const last = history.messages.at(-1);

  useLayoutEffect(() => {
    const viewport = scroll.current;
    if (!viewport) return;
    if (restore.current) {
      const old = restore.current;
      restore.current = null;
      viewport.scrollTop = old.top + viewport.scrollHeight - old.height;
    } else if (pinned.current) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [history.messages, history.loading, scrollRequested]);

  useLayoutEffect(() => {
    if (scrollRequested && scroll.current) {
      pinned.current = true;
      scroll.current.scrollTop = scroll.current.scrollHeight;
    }
  }, [scrollRequested]);

  function onScroll() {
    const viewport = scroll.current;
    pinned.current = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 64;
    onBottom(pinned.current);
  }

  function loadOlder() {
    history.loadOlder(() => {
      const viewport = scroll.current;
      if (viewport) restore.current = { top: viewport.scrollTop, height: viewport.scrollHeight };
    });
  }

  return (
    <>
      <div ref={scroll} onScroll={onScroll} role="log" aria-label="Messages" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4 [overflow-anchor:none] sm:px-5">
        <div className="mx-auto flex min-h-full max-w-4xl flex-col justify-end gap-3">
          {history.loading && <p role="status" className="my-auto text-center text-sm text-slate-400">Loading messages…</p>}
          {history.error && <p role="alert" className="text-center text-sm text-rose-200">{history.error} <button type="button" onClick={history.retry} className="underline">Retry</button></p>}
          {history.hasOlder && <button type="button" onClick={loadOlder} disabled={history.loadingOlder} className="mx-auto min-h-11 rounded-full border border-slate-700 px-4 text-sm text-indigo-200 hover:bg-white/5">{history.loadingOlder ? "Loading…" : "Load older messages"}</button>}
          {!history.loading && !history.error && !history.messages.length && <div className="my-auto py-6 text-center text-sm text-slate-400">Send the first message to start the conversation.</div>}
          {history.messages.map((message, index) => {
            const own = message.senderId === viewerId;
            const person = people.get(message.senderId);
            const sender = person?.name ?? "Former member";
            const date = new Date(message.createdAt);
            const firstOfDay = !index || new Date(history.messages[index - 1].createdAt).toDateString() !== date.toDateString();
            return (
              <div key={message.id}>
                {firstOfDay && <p className="mx-auto my-3 w-fit rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-400">{calendar.format(date)}</p>}
                <div className={`flex items-end gap-2 ${own ? "justify-end" : "justify-start"}`}>
                  {!own && chat.kind === "group" && <ChatAvatar name={sender} photo={person?.photoUrl} size="size-7" />}
                  <article className={`min-w-0 max-w-[86%] rounded-2xl px-3 py-2 text-sm text-white sm:max-w-[72%] ${own ? "rounded-br-sm bg-indigo-600/80" : "rounded-bl-sm border border-white/10 bg-slate-800/85"}`}>
                    {!own && chat.kind === "group" && <p className="mb-1 text-xs font-semibold [overflow-wrap:anywhere] text-indigo-200">{sender}</p>}
                    {message.hasPhoto && (
                      <button type="button" onClick={() => setPhoto(message.id)} aria-label="Open shared photo" className="mb-1 block max-w-full overflow-hidden rounded-xl bg-slate-950/40 focus-visible:outline-2">
                        <img src={chatPhotoUrl(chat.id, message.id)} alt="Shared photo" loading="lazy" className="block aspect-[4/3] max-h-60 w-56 max-w-full object-contain sm:w-72" />
                      </button>
                    )}
                    {message.text && <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.text}</p>}
                    <div className="mt-1 flex flex-wrap justify-end gap-x-2 text-[11px] text-indigo-100/80">
                      <time dateTime={message.createdAt}>{clock.format(date)}</time>
                      {own && last?.id === message.id && chat.kind === "direct" && <span>{(peer?.readSequence ?? 0) >= message.sequence ? "Seen" : "Sent"}</span>}
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {photo && (
        <ChatDialog title="Shared photo" wide onClose={() => setPhoto(null)}>
          <img src={chatPhotoUrl(chat.id, photo)} alt="Shared photo" className="mx-auto block max-h-[75dvh] max-w-full rounded-xl object-contain" />
        </ChatDialog>
      )}
    </>
  );
}
