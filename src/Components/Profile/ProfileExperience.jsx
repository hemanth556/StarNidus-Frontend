import { useId } from "react";
import { BankOutlined } from "@ant-design/icons";

const months = new Intl.DateTimeFormat(undefined, { month: "short", year: "numeric" });

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : months.format(date);
}

function dateRange(experience) {
  return [formatDate(experience.startDate), experience.isCurrent ? "Present" : formatDate(experience.endDate)].filter(Boolean).join(" – ");
}

export default function ProfileExperience({ experience = [], compact = false }) {
  const headingId = useId();
  if (!experience.length) return null;
  const sorted = [...experience].sort((a, b) => new Date(b.startDate || 0) - new Date(a.startDate || 0));
  const entries = compact ? sorted.slice(0, 2) : sorted;

  return (
    <section aria-labelledby={headingId} className={compact ? "min-w-0 space-y-2" : "rounded-3xl border border-slate-700/65 bg-[#111521] p-5 sm:px-8"}>
      {compact
        ? <h3 id={headingId} className="text-sm font-semibold text-slate-100">Recent experience</h3>
        : <h2 id={headingId} className="flex items-center gap-2 text-sm font-semibold text-slate-100"><BankOutlined aria-hidden="true" className="text-indigo-300" /> Experience</h2>}
      <ul className="mt-3 divide-y divide-slate-700/65">
        {entries.map((entry, index) => (
          <li key={entry._id || index} className="py-3 first:pt-1 last:pb-0">
            {entry.description ? (
              <details>
                <summary className="cursor-pointer rounded text-sm focus-visible:outline-2 focus-visible:outline-indigo-300"><ExperienceSummary entry={entry} /></summary>
                <p className="mt-2 text-sm leading-6 break-words whitespace-pre-wrap text-slate-300">{entry.description}</p>
              </details>
            ) : <p className="text-sm"><ExperienceSummary entry={entry} /></p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ExperienceSummary({ entry }) {
  return (
    <>
      <span className="font-semibold break-words text-white">{[entry.role, entry.company].filter(Boolean).join(" · ")}</span>
      {dateRange(entry) && <span className="ml-2 text-slate-400">{dateRange(entry)}</span>}
    </>
  );
}
