import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { getEmployerApplications } from "../../api/employerJobs";
import { getNextJobsPage } from "../../api/jobs";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import EmployerApplicationCard from "../../Components/Jobs/EmployerApplicationCard";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout } from "./JobsLayout";

function EmployerApplicationList({ companyId, jobId }) {
  const getPage = useCallback(
    (page, signal) => getEmployerApplications({ companyId, jobId, page, signal }),
    [companyId, jobId]
  );
  const {
    pages, error, isLoading, refetch, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = usePaginatedList(getPage, getNextJobsPage);

  const job = pages[0]?.job;
  const applications = [...new Map(
    pages.flatMap(({ data }) => data.map((item) => [item.applicationId, item]))
  ).values()];
  const status = error?.response?.status;
  const accessDenied = status === 403;
  const jobUnavailable = status === 404 || status === 400;

  return (
    <JobsLayout backTo={`/employer/jobs?company=${encodeURIComponent(companyId)}`} backLabel="Manage jobs">
      <header className="mb-8">
        {job && <p className="mb-2 text-sm font-medium text-indigo-200">{job.title}</p>}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Applications</h1>
      </header>

      {isLoading && <Loader type="connections" />}

      {!isLoading && !error && applications.length === 0 && (
        <EmptyState title="No applications yet" message="Candidates who apply to this job will appear here." />
      )}

      <div className="space-y-4">
        {applications.map((application) => (
          <EmployerApplicationCard
            key={application.applicationId}
            application={application}
            companyId={companyId}
            jobId={jobId}
          />
        ))}
      </div>

      {error && (
        <ErrorState
          title={accessDenied ? "No hiring access" : jobUnavailable ? "Job unavailable" : "Could not load applications"}
          message={accessDenied
            ? "You need hiring access for this company to review its applications."
            : jobUnavailable ? "This job could not be found for the selected company." : undefined}
          onRetry={accessDenied || jobUnavailable ? undefined : refetch}
          height="min-h-[18rem]"
        />
      )}

      {hasNextPage && !error && (
        <div className="mt-6 flex justify-center">
          <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>
            Load more applications
          </Button>
        </div>
      )}
    </JobsLayout>
  );
}

export default function EmployerApplications() {
  const { companyId, jobId } = useParams();
  return <EmployerApplicationList key={`${companyId}/${jobId}`} companyId={companyId} jobId={jobId} />;
}
