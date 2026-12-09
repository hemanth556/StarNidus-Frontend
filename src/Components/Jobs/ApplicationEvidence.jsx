export default function ApplicationEvidence({ application, contributionLabel }) {
  const { requirement, contribution, projectUrl } = application;

  return (
    <div className="mt-4 space-y-4">
      {requirement && (
        <div>
          <h3 className="text-sm font-semibold">Job requirement</h3>
          <p className="mt-1 break-words text-sm leading-6 text-gray-300">{requirement}</p>
        </div>
      )}
      <div>
        <h3 className="text-sm font-semibold">{contributionLabel}</h3>
        <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-gray-300">{contribution}</p>
      </div>
      <a
        href={projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm font-medium text-indigo-200 underline underline-offset-4"
      >
        Open project link <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}
