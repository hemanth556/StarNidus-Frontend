import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { getEmployerJobs, publishEmployerJob } from "../../api/employerJobs";
import { getNextJobsPage } from "../../api/jobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";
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

export default function EmployerJobList({ companyId }) {
  const { addToast } = useToast();
  const [publishingId, setPublishingId] = useState(null);
  const getPage = useCallback(
    (page, signal) => getEmployerJobs(companyId, page, signal),
    [companyId]
  );
  const {
    pages, isLoading, isError, hasNextPage, isFetchingNextPage,
    fetchNextPage, refetch,
  } = usePaginatedList(getPage, getNextJobsPage);
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: publishEmployerJob,
    onSuccess: () => {
      addToast({ type: "success", message: "Job published." });
      return refetch();
    },
    onError: (requestError) => {
      addToast({
        type: "error",
        message: requestError.response?.data?.message || "Could not publish this job.",
      });
    },
  });

  function handlePublish(jobId) {
    if (isPending) return;
    setPublishingId(jobId);
    mutate({ companyId, jobId });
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
          {error.response?.data?.message || "Could not publish this job."}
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
          </div>

          {job.status === "draft" && (
            <Button
              variant="primary"
              className="self-start sm:shrink-0 sm:self-center"
              aria-label={`Publish ${job.title}`}
              disabled={isPending}
              loading={isPending && publishingId === job._id}
              onClick={() => handlePublish(job._id)}
            >
              Publish
            </Button>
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
    </div>
  );
}
