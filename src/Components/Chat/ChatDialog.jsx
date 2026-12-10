import { CloseOutlined } from "@ant-design/icons";
import { useEffect, useId, useRef } from "react";

export default function ChatDialog({ title, onClose, busy = false, wide = false, children }) {
  const dialog = useRef(null);
  const id = useId();
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-slate-700 bg-[#111521] text-white shadow-2xl backdrop:bg-slate-950/75 ${wide ? "max-w-4xl" : "max-w-md"}`}
    >
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-white/10 bg-[#111521] px-4 py-2 sm:px-5">
        <h2 id={id} className="min-w-0 text-lg font-semibold break-words">{title}</h2>
        <button type="button" onClick={onClose} disabled={busy} aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-xl text-slate-300 hover:bg-white/10 disabled:opacity-40"><CloseOutlined /></button>
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </dialog>
  );
}
