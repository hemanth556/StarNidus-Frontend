import { EditOutlined } from "@ant-design/icons";

export default function BlogWritingFields({ title, setTitle, body, setBody, maxBodyLength }) {
  return (
    <section aria-labelledby="blog-editor-heading" className="overflow-hidden rounded-3xl border border-slate-700/65 bg-[#111521] shadow-xl shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 px-5 py-4 sm:px-7">
        <h2 id="blog-editor-heading" className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
          <EditOutlined aria-hidden="true" className="text-indigo-300" /> Editor
        </h2>
        <span className="font-mono text-xs text-slate-400">Markdown</span>
      </div>

      <div className="p-5 sm:p-7">
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Post title</span>
          <input
            className="mt-2 w-full rounded-lg border border-transparent bg-[#0d111c] px-3 py-3 font-serif text-2xl text-white placeholder:text-slate-400 focus:border-indigo-400/70 focus:outline-none sm:px-4 sm:text-3xl"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Give your post a title"
            maxLength={160}
            required
          />
        </label>

        <label className="mt-6 block">
          <span className="text-sm font-medium text-slate-300">Post body</span>
          <textarea
            className="mt-2 block min-h-64 w-full resize-y rounded-xl border border-slate-700/70 bg-[#0b0f19] px-4 py-4 font-mono text-sm leading-7 text-slate-100 placeholder:text-slate-500 focus:border-indigo-400/70 focus:outline-none sm:px-5"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            maxLength={maxBodyLength}
            rows={10}
            placeholder="## What I built"
          />
        </label>

        <p className="mt-3 text-right text-xs tabular-nums text-slate-400">
          {body.length.toLocaleString()} / {maxBodyLength.toLocaleString()} characters
        </p>
      </div>
    </section>
  );
}
