import { requestStatus } from "./collaborationStyles";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

export default function CollaborationRequestHistory({ history = [] }) {
  if (!history.length) return null;

  return (
    <details className="rounded-xl border border-slate-700/65 px-4 py-3 text-sm text-slate-300">
      <summary className="cursor-pointer font-medium text-indigo-200">Request history</summary>
      <ol className="mt-3 space-y-2">
        {[...history].reverse().map(({ status, at }, index) => (
          <li key={`${at}-${index}`} className="flex flex-wrap justify-between gap-2">
            <span>{requestStatus[status]}</span>
            <time dateTime={at} className="text-slate-400">{dateFormat.format(new Date(at))}</time>
          </li>
        ))}
      </ol>
    </details>
  );
}
