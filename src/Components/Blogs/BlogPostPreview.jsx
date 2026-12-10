import { EyeOutlined, FileTextOutlined } from "@ant-design/icons";
import BlogMarkdown from "./BlogMarkdown";

export default function BlogPostPreview({ title, body, tags, showPreview }) {
  const header = (
    <header>
      {tags.length > 0 && (
        <ul aria-label="Post tags" className="mb-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="max-w-full rounded-md border border-indigo-400/20 bg-indigo-400/10 px-2.5 py-1 text-xs font-medium break-words text-indigo-200">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <h3 className="mb-6 font-serif text-3xl leading-tight break-words text-slate-50 xl:text-4xl">
        {title.trim() || "Your post title"}
      </h3>
    </header>
  );

  return (
    <section
      id="blog-preview"
      aria-label="Post preview"
      className={`${showPreview ? "block" : "hidden"} min-w-0 self-start overflow-hidden rounded-3xl border border-slate-700/65 bg-[#10141f] shadow-xl shadow-black/20 lg:block`}
    >
      <div className="flex items-center gap-2.5 border-b border-slate-700/60 px-5 py-4 sm:px-7">
        <EyeOutlined aria-hidden="true" className="text-indigo-300" />
        <h2 className="text-sm font-semibold text-slate-100">Live preview</h2>
      </div>

      <article className="min-h-[26rem] bg-radial-[at_top_left] from-indigo-500/10 to-transparent to-55% px-5 py-7 sm:px-7 sm:py-9">
        {body.trim() ? (
          <BlogMarkdown body={body} header={header} />
        ) : (
          <>
            {header}
            <div className="flex items-center gap-3 border-t border-slate-700/60 pt-6 text-sm text-slate-400">
              <FileTextOutlined aria-hidden="true" className="text-indigo-300/80" />
              <p>Your Markdown and photos will appear here.</p>
            </div>
          </>
        )}
      </article>
    </section>
  );
}
