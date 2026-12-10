import { CloseOutlined, PaperClipOutlined, SendOutlined } from "@ant-design/icons";
import { useEffect, useId, useRef, useState } from "react";
import { sendChatMessage } from "../../api/chat";

const photoTypes = ["image/jpeg", "image/png", "image/webp"];

export default function ChatComposer({ id, socket, onSent, typingLabel }) {
  const inputId = useId();
  const uploads = useRef(null);
  const retryId = useRef(null);
  const typingTimer = useRef(null);
  const lastTyping = useRef(0);
  const sending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photo) return;
    return () => URL.revokeObjectURL(url);
  }, [photo, url]);

  useEffect(() => () => {
    clearTimeout(typingTimer.current);
    if (socket?.connected) socket.emit("chat:typing", { conversationId: id, typing: false });
  }, [id, socket]);

  function signalTyping() {
    if (!socket?.connected) return;
    if (Date.now() - lastTyping.current > 1000) {
      lastTyping.current = Date.now();
      socket.emit("chat:typing", { conversationId: id, typing: true });
    }
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => socket.emit("chat:typing", { conversationId: id, typing: false }), 1800);
  }

  function selectPhoto(file) {
    if (file && (!photoTypes.includes(file.type) || file.size > 5 * 1024 * 1024)) {
      setError("Choose a JPEG, PNG, or WebP photo up to 5 MB.");
      return;
    }
    setError("");
    retryId.current = null;
    setPhoto(file);
    setUrl(file ? URL.createObjectURL(file) : "");
  }

  async function send(event) {
    event.preventDefault();
    if (sending.current || (!text.trim() && !photo)) return;
    sending.current = true;
    setBusy(true);
    setError("");
    retryId.current ??= crypto.randomUUID();
    try {
      const message = await sendChatMessage(id, { clientId: retryId.current, text: text.trim(), photo });
      retryId.current = null;
      setText("");
      setPhoto(null);
      setUrl("");
      clearTimeout(typingTimer.current);
      if (socket?.connected) socket.emit("chat:typing", { conversationId: id, typing: false });
      onSent(message);
    } catch (error) {
      setError(error.response?.data?.message || "Could not send the message. Try again.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="border-t border-white/10 bg-[#111521] px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
      <div className="mx-auto max-w-4xl">
        {typingLabel && <p role="status" className="mb-1 text-xs text-indigo-200">{typingLabel}</p>}
        {error && <p role="alert" className="mb-2 text-sm text-rose-200">{error}</p>}
        {photo && (
          <div className="mb-2 flex min-w-0 items-center gap-2 rounded-xl border border-white/10 p-2 text-sm text-slate-300">
            <img src={url} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
            <span className="min-w-0 flex-1 truncate">{photo.name}</span>
            <button type="button" aria-label="Remove photo" disabled={busy} onClick={() => selectPhoto(null)} className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-white/10"><CloseOutlined /></button>
          </div>
        )}
        <form onSubmit={send} className="flex items-end gap-2">
          <input ref={uploads} type="file" accept={photoTypes.join(",")} aria-label="Choose chat photo" className="hidden" onChange={(event) => { selectPhoto(event.target.files?.[0]); event.target.value = ""; }} />
          <button type="button" onClick={() => uploads.current.click()} disabled={busy} aria-label="Attach photo" className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 text-indigo-200 hover:bg-white/5"><PaperClipOutlined /></button>
          <label htmlFor={inputId} className="sr-only">Write a message</label>
          <textarea id={inputId} rows={1} maxLength={4000} disabled={busy} value={text} onChange={(event) => { setText(event.target.value); retryId.current = null; signalTyping(); }} onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && window.matchMedia("(pointer: fine)").matches) {
              event.preventDefault();
              event.currentTarget.form.requestSubmit();
            }
          }} placeholder="Write a message…" className="block max-h-24 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5 text-sm leading-5 text-white outline-none focus:border-indigo-400" />
          <button type="submit" disabled={busy || (!text.trim() && !photo)} aria-label={busy ? "Sending message" : "Send message"} className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-500 text-white hover:bg-indigo-400 disabled:opacity-45">{busy ? <span className="loading loading-spinner loading-xs" /> : <SendOutlined />}</button>
        </form>
      </div>
    </div>
  );
}
