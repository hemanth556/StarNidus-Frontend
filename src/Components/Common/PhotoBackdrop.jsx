export default function PhotoBackdrop({ photo, fallback }) {
  const source = photo || fallback;
  if (!source) return null;

  function handleImageError(event) {
    const image = event.currentTarget;
    if (fallback && image.getAttribute("src") !== fallback) {
      image.src = fallback;
    } else {
      image.hidden = true;
    }
  }

  return (
    <div aria-hidden="true" data-photo-backdrop className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img
        key={source}
        src={source}
        alt=""
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className="size-full scale-110 object-cover opacity-65 blur-[42px]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-slate-950/65 via-slate-950/45 to-slate-950/80" />
    </div>
  );
}
