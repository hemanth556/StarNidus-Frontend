import { roleStatus } from "./collaborationStyles";

const statusClass = {
  open: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  filled: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200",
  closed: "border-slate-600 bg-slate-800 text-slate-300",
};

export default function CollaborationRoleCapacity({ role }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClass[role.status]}`}>{roleStatus[role.status]}</span>
      <span className="text-slate-300 tabular-nums">{role.filled} / {role.capacity} filled</span>
    </div>
  );
}
