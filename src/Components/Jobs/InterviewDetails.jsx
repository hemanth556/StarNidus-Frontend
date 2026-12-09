export default function InterviewDetails({ interview }) {
  const { startsAt, timeZone, location } = interview;
  const date = new Date(startsAt);
  const when = new Intl.DateTimeFormat(undefined, {
    dateStyle: "full", timeStyle: "short", timeZone,
  }).format(date);
  const isMeetingLink = /^https?:\/\/[^\s]+$/i.test(location);

  return (
    <section className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-4">
      <h3 className="font-semibold text-emerald-200">Interview details</h3>
      <dl className="mt-3 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-gray-200">Date and time</dt>
          <dd className="mt-1 text-gray-300">
            <time dateTime={startsAt}>{when}</time> ({timeZone})
          </dd>
        </div>
        <div>
          <dt className="font-medium text-gray-200">Location or meeting link</dt>
          <dd className="mt-1 whitespace-pre-wrap break-words text-gray-300">
            {isMeetingLink ? (
              <a href={location} target="_blank" rel="noopener noreferrer" className="text-indigo-200 underline underline-offset-4">
                {location}
              </a>
            ) : location}
          </dd>
        </div>
      </dl>
    </section>
  );
}
