import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { closeEmployerJob, getEmployerJobs, publishEmployerJob } from "../../api/employerJobs";
import { getNextJobsPage } from "../../api/jobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";
import ConfirmationModal from "../Common/ConfirmationModal";
import EmptyState from "../Common/EmptyState";
import ErrorState from "../Common/ErroeState";
import Loader from "../Common/Loader/Loader";

const statusLabels = {
  draft: "Draft",
  published: "Published",
  closed: "Closed",
};

const workArrangementLabels = {
  remote: "Remote",
  hybrid: "Hybrid",
  on_site: "On-site",
};

const jobActions = {
  publish: { request: publishEmployerJob, success: "Job published.", failure: "Could not publish this job." },
  close: { request: closeEmployerJob, success: "Job closed.", failure: "Could not close this job." },
};

function updateJobStatus({ action, ...job }) {
  return jobActions[action].request(job);
}

export default function EmployerJobList({ companyId }) {
  const { addToast } = useToast();
  const [pendingJobId, setPendingJobId] = useState(null);
  const [jobToClose, setJobToClose] = useState(null);
  const getPage = useCallback(
    (page, signal) => getEmployerJobs(companyId, page, signal),
    [companyId]
  );
  const {
    pages, isLoading, isError, hasNextPage, isFetchingNextPage,
    fetchNextPage, refetch,
  } = usePaginatedList(getPage, getNextJobsPage);
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: updateJobStatus,
    onSuccess: (_result, { action }) => {
      setJobToClose(null);
      addToast({ type: "success", message: jobActions[action].success });
      return refetch();
    },
    onError: (requestError, { action }) => {
      setJobToClose(null);
      addToast({
        type: "error",
        message: requestError.response?.data?.message || jobActions[action].failure,
      });
    },
  });

  function handleJobAction(jobId, action) {
    if (isPending) return;
    setPendingJobId(jobId);
    mutate({ companyId, jobId, action });
  }

  if (isLoading) return <Loader type="connections" />;

  const jobs = [...new Map(
    pages.flatMap(({ data }) => data.map((job) => [job._id, job]))
  ).values()];

  if (!isError && jobs.length === 0) {
    return <EmptyState title="No jobs yet" message="Create a job to save your first draft." />;
  }

  return (
    <div className="space-y-4">
      {error && (
        <p role="alert" className="rounded-xl border border-red-400/20 p-4 text-sm text-red-300">
          {error.response?.data?.message || "Could not update this job."}
        </p>
      )}

      {jobs.map((job) => (
        <article
          key={job._id}
          className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className={`text-sm font-medium ${job.status === "published" ? "text-emerald-300" : "text-indigo-200"}`}>
              {statusLabels[job.status]}
            </p>
            <h2 className="mt-1 break-words text-xl font-semibold">{job.title}</h2>
            <p className="mt-2 text-sm text-gray-400">
              {workArrangementLabels[job.workArrangement]}
              {job.location && ` · ${job.location}`}
            </p>
            {job.closedAt && (
              <p className="mt-1 text-sm text-gray-400">
                Closed <time dateTime={job.closedAt}>{new Date(job.closedAt).toLocaleDateString()}</time>
              </p>
            )}
          </div>

          {job.status === "draft" && (
            <div className="flex flex-wrap items-center gap-4 sm:shrink-0">
              <Link
                to={`/employer/companies/${companyId}/jobs/${job._id}/edit`}
                aria-label={`Edit draft for ${job.title}`}
                className="text-sm font-semibold text-indigo-200 underline-offset-4 hover:underline"
              >
                Edit draft
              </Link>
              <Button
                variant="primary"
                aria-label={`Publish ${job.title}`}
                disabled={isPending}
                loading={isPending && pendingJobId === job._id}
                onClick={() => handleJobAction(job._id, "publish")}
              >
                Publish
              </Button>
            </div>
          )}

          {(job.status === "published" || job.status === "closed") && (
            <div className="flex flex-wrap items-center gap-4 sm:shrink-0">
              {job.status === "published" && (
                <Link
                  to={`/jobs/${job._id}`}
                  aria-label={`View public listing for ${job.title}`}
                  className="text-sm font-semibold text-indigo-200 underline-offset-4 hover:underline"
                >
                  View public listing
                </Link>
              )}
              <Link
                to={`/employer/companies/${companyId}/jobs/${job._id}/applications`}
                aria-label={`View applications for ${job.title}`}
                className="rounded-xl border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-semibold text-indigo-100 hover:border-indigo-400/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
              >
                View applications
              </Link>
              {job.status === "published" && (
                <Button
                  variant="error"
                  aria-label={`Close job ${job.title}`}
                  disabled={isPending}
                  onClick={() => setJobToClose(job)}
                >
                  Close job
                </Button>
              )}
            </div>
          )}
        </article>
      ))}

      {isError && (
        <ErrorState
          title="Could not load company jobs"
          height="min-h-[18rem]"
          onRetry={refetch}
        />
      )}

      {hasNextPage && !isError && (
        <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>
          Load more jobs
        </Button>
      )}

      {jobToClose && (
        <ConfirmationModal
          isOpen
          title="Close this job?"
          message={`${jobToClose.title} will disappear from public jobs and stop accepting new applications. You can still review existing applications.`}
          confirmText="Close job"
          onConfirm={() => handleJobAction(jobToClose._id, "close")}
          onCancel={() => { if (!isPending) setJobToClose(null); }}
          loading={isPending}
        />
      )}
    </div>
  );
}
