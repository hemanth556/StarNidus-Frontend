import { ArrowLeftOutlined, CodeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

export const panel =
  "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl";
export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400";

export function JobsLayout({ children, backTo, backLabel }) {
  return (
    <main className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_50%)]"
      />

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        {backTo && (
          <Link
            to={backTo}
            className={`mb-8 inline-flex items-center gap-2 rounded text-sm font-medium text-gray-300 hover:text-white ${focus}`}
          >
            <ArrowLeftOutlined />
            {backLabel}
          </Link>
        )}
        {children}
      </div>
    </main>
  );
}

export function RoleIcon() {
  return (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/25 to-sky-400/10 text-xl text-indigo-200"
    >
      <CodeOutlined />
    </span>
  );
}
