import PostPhotoCarousel from "./PostPhotoCarousel";

export default function ContentPostCard({ title, tags = [], photos = [], excerpt, badge, author, actions }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-700/70 bg-[#111521] shadow-xl shadow-black/20">
      {author}
      {(tags.length > 0 || badge) && (
        <header className="flex flex-wrap items-start justify-between gap-3 px-4 py-4 sm:px-6">
          {tags.length > 0 && (
            <ul aria-label="Tags" className="flex min-w-0 flex-1 flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className="max-w-full rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs font-medium break-words text-indigo-200">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          {badge && <div className="ml-auto">{badge}</div>}
        </header>
      )}

      {photos.length > 0 && <div className={author && tags.length === 0 && !badge ? "mt-4" : undefined}><PostPhotoCarousel photos={photos} /></div>}

      <div className="px-4 py-5 sm:px-6 sm:py-6">
        <h2 className="text-xl leading-snug font-semibold tracking-tight break-words text-white sm:text-2xl">{title}</h2>
        {excerpt && <p className="mt-2 text-sm leading-6 break-words text-slate-300 sm:text-base sm:leading-7">{excerpt}</p>}
        {actions && <div className="mt-4 flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </article>
  );
}
