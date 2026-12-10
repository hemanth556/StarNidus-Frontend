import { Link } from "react-router-dom";
import ApplicationEvidence from "./ApplicationEvidence";
import ApplicationStatusBadge from "./ApplicationStatusBadge";
import InterviewDetails from "./InterviewDetails";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function ApplicationCard({ application }) {
  const { job, submittedAt, statusChangedAt, interview } = application;

  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          {job?.companyName && <p className="text-sm text-indigo-200">{job.companyName}</p>}
          <h2 className="mt-1 break-words text-xl font-semibold sm:text-2xl">
            {job?.title ?? "Job no longer available"}
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Applied <time dateTime={submittedAt}>{dateFormat.format(new Date(submittedAt))}</time>
          </p>
          {statusChangedAt && (
            <p className="mt-1 text-sm text-gray-400">
              Status updated <time dateTime={statusChangedAt}>{dateFormat.format(new Date(statusChangedAt))}</time>
            </p>
          )}
        </div>
        <ApplicationStatusBadge status={application.status} />
      </header>

      {interview && <InterviewDetails interview={interview} />}

      <details className="mt-5 border-t border-white/10 pt-4">
        <summary className="w-fit cursor-pointer rounded text-sm font-medium text-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400">
          View submitted evidence
        </summary>
        <ApplicationEvidence application={application} contributionLabel="Your contribution" />
      </details>

      {job?.isPublic && (
        <Link to={`/jobs/${job.jobId}`} className="mt-4 inline-block text-sm text-indigo-200 underline-offset-4 hover:underline">
          View job listing
        </Link>
      )}
      {job?.status === "closed" && <p className="mt-4 text-sm text-gray-400">Job listing closed</p>}
    </article>
  );
}
