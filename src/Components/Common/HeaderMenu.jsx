import { useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

export default function HeaderMenu({ label, trigger, triggerClass, align = "end", children }) {
  const menuId = useId();
  const { key } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === key;
  const wrapper = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;

    function closeOnOutsideClick(event) {
      if (!wrapper.current?.contains(event.target)) setOpenAt(null);
    }

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      setOpenAt(null);
      button.current?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative min-w-0" onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenAt(null);
    }}>
      <button ref={button} type="button" aria-label={label} aria-expanded={open} aria-controls={menuId} className={triggerClass} onClick={() => setOpenAt(open ? null : key)}>
        {trigger}
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className={`absolute top-full z-10 mt-2 max-h-[calc(100dvh-var(--app-header-height,4rem)-1rem)] w-max max-w-[calc(100vw-2rem)] overflow-auto overscroll-contain rounded-2xl border border-white/10 bg-gray-950 p-1.5 text-sm text-white shadow-xl shadow-black/40 ${align === "start" ? "left-0" : "right-0"}`}
        onClick={(event) => { if (event.target.closest("a")) setOpenAt(null); }}
      >
        {children}
      </ul>
    </div>
  );
}
