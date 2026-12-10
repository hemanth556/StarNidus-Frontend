export default function ApplicationCoverage({ coverage, showMissing = true }) {
  if (!coverage?.total) return null;

  const { covered, total, missing } = coverage;
  return (
    <section className="mt-4 rounded-2xl border border-white/10 bg-black/15 p-4">
      <h3 className="text-sm font-semibold text-gray-200">
        Evidence submitted for {covered} of {total} requirements
      </h3>
      <progress
        className="progress progress-info mt-3 h-1.5 w-full max-w-xs"
        value={covered}
        max={total}
        aria-label="Requirements with submitted evidence"
      />
      {showMissing && missing.length > 0 && (
        <details className="mt-3 text-sm text-gray-300">
          <summary className="w-fit cursor-pointer rounded text-gray-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400">Requirements without evidence</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {missing.map(({ _id, description }) => <li key={_id} className="break-words">{description}</li>)}
          </ul>
        </details>
      )}
    </section>
  );
}
