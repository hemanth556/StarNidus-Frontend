import { useEffect, useId, useRef, useState } from "react";
import { PlayCircleOutlined } from "@ant-design/icons";
import Loader from "./Loader/Loader";

function projectLink(value) {
  if (!URL.canParse(value)) return null;
  const url = new URL(value);
  return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url : null;
}

const linkStyle = "inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4";
const slowPreviewDelay = 12000;

function ProjectPreviewFrame({ src, title }) {
  const [status, setStatus] = useState("loading");
  const loading = status === "loading";

  useEffect(() => {
    if (!loading) return;
    const timeout = window.setTimeout(() => setStatus("slow"), slowPreviewDelay);
    return () => window.clearTimeout(timeout);
  }, [loading]);

  return (
    <div className="relative min-h-0 flex-1 bg-slate-950">
      <iframe
        src={src}
        title={`Live preview of ${title}`}
        sandbox="allow-scripts allow-forms"
        referrerPolicy="no-referrer"
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("slow")}
        className="block size-full bg-white"
      />
      {loading && (
        <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-slate-950 text-sm font-medium text-indigo-100">
          <Loader type="button" text="Loading live demo…" />
        </div>
      )}
      {status === "slow" && (
        <p role="status" className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-slate-700 bg-slate-950/95 px-4 py-3 text-center text-sm text-slate-200">
          The preview is taking longer than expected. You can open it in a new tab.
        </p>
      )}
    </div>
  );
}

export default function LiveProjectPreview({ projectUrl, title, label = "Live demo" }) {
  const dialog = useRef(null);
  const headingId = useId();
  const [open, setOpen] = useState(false);
  const url = projectLink(projectUrl);
  if (!url) return null;

  const external = (
    <a href={url.href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
      Open in new tab
    </a>
  );
  if (url.protocol !== "https:") return external;

  return (
    <>
      <button type="button" className={linkStyle} onClick={() => {
        dialog.current.showModal();
        setOpen(true);
      }}>
        <PlayCircleOutlined aria-hidden="true" /> {label}<span className="sr-only"> for {title}</span>
      </button>
      <dialog ref={dialog} onClose={() => setOpen(false)} aria-labelledby={headingId} className="m-auto h-dvh max-h-none w-full max-w-none overflow-hidden border-slate-700 bg-slate-950 p-0 text-white backdrop:bg-black/80 sm:h-[87dvh] sm:w-[94vw] sm:max-w-6xl sm:rounded-2xl sm:border">
        <div className="flex h-full flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700 px-4 py-3">
            <div className="min-w-0">
              <h2 id={headingId} className="font-semibold break-words">{title}</h2>
              <p className="text-sm break-all text-slate-400">{url.hostname}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {external}
              <button type="button" onClick={() => dialog.current.close()} className="rounded-lg border border-slate-600 px-3 py-2 text-sm hover:bg-slate-800">Close</button>
            </div>
          </header>
          {open && <ProjectPreviewFrame key={url.href} src={url.href} title={title} />}
        </div>
      </dialog>
    </>
  );
}
