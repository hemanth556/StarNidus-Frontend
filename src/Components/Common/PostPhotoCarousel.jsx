import { useRef, useState } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

const navigationClass = "grid size-10 place-items-center rounded-full border border-white/20 bg-slate-950/85 text-white shadow-lg transition-colors hover:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-slate-950/85";

export default function PostPhotoCarousel({ photos }) {
  const track = useRef(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const multiple = photos.length > 1;

  function movePhoto(offset) {
    const viewport = track.current;
    const next = activePhoto + offset;
    if (next < 0 || next >= photos.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({ left: next * viewport.clientWidth, behavior: reduceMotion ? "instant" : "smooth" });
  }

  function updateActivePhoto(event) {
    const viewport = event.currentTarget;
    if (!viewport.clientWidth) return;
    setActivePhoto(Math.max(0, Math.min(photos.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth))));
  }

  return (
    <div
      className="relative border-y border-white/10 bg-[#080c16]"
      role="group"
      aria-label={multiple ? "Post photos" : undefined}
      data-active-photo={photos[Math.min(activePhoto, photos.length - 1)]?.url}
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={multiple ? updateActivePhoto : undefined}
        tabIndex={multiple ? 0 : undefined}
        role={multiple ? "group" : undefined}
        aria-label={multiple ? "Scroll through photos" : undefined}
      >
        {photos.map(({ url, alt, href }, index) => {
          const Slide = href ? "a" : "div";

          return (
            <Slide key={`${url}-${index}`} href={href} className="w-full flex-none snap-start focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-300">
              <img
                src={url}
                alt={alt ?? ""}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-contain sm:aspect-[16/10]"
              />
            </Slide>
          );
        })}
      </div>

      {multiple && (
        <>
          <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-4">
            <button type="button" aria-label="Previous photo" aria-disabled={activePhoto === 0} onClick={() => movePhoto(-1)} className={`pointer-events-auto ${navigationClass}`}>
              <LeftOutlined aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next photo" aria-disabled={activePhoto === photos.length - 1} onClick={() => movePhoto(1)} className={`pointer-events-auto ${navigationClass}`}>
              <RightOutlined aria-hidden="true" />
            </button>
          </div>
          <span role="status" aria-label={`Photo ${activePhoto + 1} of ${photos.length}`} className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-white/20 bg-slate-950/85 px-2.5 py-1 text-xs text-white tabular-nums sm:right-4 sm:bottom-4">
            {activePhoto + 1} / {photos.length}
          </span>
        </>
      )}
    </div>
  );
}
