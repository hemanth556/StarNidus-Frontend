import { useEffect, useId, useRef } from "react";
import Button from "../Common/Button";

export default function BlogPostDialog({ heading, children, confirmText, variant = "primary", loading, error, onConfirm, onCancel }) {
  const dialogRef = useRef(null);
  const id = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function cancel() {
    if (loading) return;
    dialogRef.current.close();
    onCancel();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${id}-heading`}
      aria-describedby={`${id}-description`}
      onCancel={(event) => {
        event.preventDefault();
        cancel();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-3xl border border-slate-700 bg-[#111521] p-4 text-white shadow-2xl backdrop:bg-slate-950/75 backdrop:backdrop-blur-sm sm:p-8"
    >
      <h2 id={`${id}-heading`} className="text-xl font-semibold">{heading}</h2>
      <p id={`${id}-description`} className="mt-3 text-sm leading-6 break-words text-slate-300">{children}</p>
      {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button onClick={cancel} disabled={loading}>Cancel</Button>
        <Button variant={variant} onClick={onConfirm} loading={loading}>{confirmText}</Button>
      </div>
    </dialog>
  );
}
