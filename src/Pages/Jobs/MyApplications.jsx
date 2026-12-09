import { Link } from "react-router-dom";
import { getMyApplications, getNextJobsPage } from "../../api/jobs";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import ApplicationCard from "../../Components/Jobs/ApplicationCard";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout, focus } from "./JobsLayout";

export default function MyApplications() {
  const {
    pages, isLoading, isError, refetch, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = usePaginatedList(getMyApplications, getNextJobsPage);

  const applications = [...new Map(
    pages.flatMap(({ data }) => data.map((item) => [item.applicationId, item]))
  ).values()];

  return (
    <JobsLayout>
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My Applications</h1>
        <Link to="/jobs" className={`rounded-2xl border border-indigo-400/30 bg-indigo-400/10 px-5 py-3 text-sm font-semibold text-indigo-200 hover:border-indigo-400/60 ${focus}`}>
          Browse jobs
        </Link>
      </header>

      {isLoading && <Loader type="connections" />}

      {!isLoading && !isError && applications.length === 0 && (
        <EmptyState title="No applications yet" message="Jobs you apply to will appear here." />
      )}

      <div className="space-y-4">
        {applications.map((application) => (
          <ApplicationCard key={application.applicationId} application={application} />
        ))}
      </div>

      {isError && (
        <ErrorState title="Could not load your applications" onRetry={refetch} height="min-h-[18rem]" />
      )}

      {hasNextPage && !isError && (
        <div className="mt-6 flex justify-center">
          <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>
            Load more applications
          </Button>
        </div>
      )}
    </JobsLayout>
  );
}
