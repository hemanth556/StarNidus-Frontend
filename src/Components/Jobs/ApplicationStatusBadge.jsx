const statuses = {
  submitted: { label: "Submitted", color: "border-indigo-400/25 bg-indigo-400/10 text-indigo-200" },
  in_review: { label: "In review", color: "border-sky-400/25 bg-sky-400/10 text-sky-200" },
  interview_invited: { label: "Interview invited", color: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200" },
  declined: { label: "Declined", color: "border-white/15 bg-white/5 text-gray-300" },
};

export default function ApplicationStatusBadge({ status }) {
  const { label, color } = statuses[status] ?? {
    label: "Status unavailable", color: "border-white/15 bg-white/5 text-gray-300",
  };

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-medium ${color}`}>
      {label}
    </span>
  );
}
