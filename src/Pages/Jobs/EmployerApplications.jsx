import { useCallback, useEffect, useState } from "react";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { getEmployerApplications } from "../../api/employerJobs";
import { getNextJobsPage } from "../../api/jobs";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import EmployerApplicationCard from "../../Components/Jobs/EmployerApplicationCard";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout } from "./JobsLayout";

const selectClass = "w-full rounded-xl border border-white/10 bg-gray-950 px-3 py-2.5 text-white outline-none focus:border-indigo-400 disabled:opacity-60";

function EmployerApplicationList({ companyId, jobId, filter, sort, requirementId, onJobLoaded }) {
  const { state, hash } = useLocation();
  const getPage = useCallback(
    (page, signal) => getEmployerApplications({ companyId, jobId, page, filter, sort, requirementId: requirementId || undefined, signal }),
    [companyId, jobId, filter, sort, requirementId]
  );
  const {
    pages, error, isLoading, refetch, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = usePaginatedList(getPage, getNextJobsPage);

  const invalidRequirement = error?.response?.data?.code === "INVALID_REQUIREMENT";
  const job = pages[0]?.job ?? (invalidRequirement ? error.response.data.job : undefined);
  const applications = [...new Map(
    pages.flatMap(({ data }, index) => data.map((application) => [application.applicationId, { application, page: index + 1 }]))
  ).values()];
  const restorePage = Number.isSafeInteger(state?.restoreApplicationPage) ? state.restoreApplicationPage : 1;
  const targetLoaded = applications.some(({ application }) => hash === `#application-${application.applicationId}`);

  useEffect(() => {
    if (hash.startsWith("#application-") && pages.length && pages.length < restorePage && !targetLoaded && hasNextPage && !isFetchingNextPage && !error) {
      fetchNextPage();
    }
  }, [hash, restorePage, pages.length, targetLoaded, hasNextPage, isFetchingNextPage, error, fetchNextPage]);

  useEffect(() => {
    if (job) onJobLoaded(job);
  }, [job, onJobLoaded]);

  const status = error?.response?.status;
  const accessDenied = status === 403;
  const jobUnavailable = status === 404 || (status === 400 && !invalidRequirement);
  const emptyMessage = requirementId
    ? (filter === "shortlisted" ? "No shortlisted applicants submitted evidence for this requirement." : "No applicants submitted evidence for this requirement.")
    : (filter === "shortlisted" ? "Shortlist an application from the full list to save it here." : "Candidates who apply to this job will appear here.");

  function refreshShortlist(shortlisted) {
    if (filter === "shortlisted" && !shortlisted) return refetch();
  }

  return (
    <>
      {job && <p className="mb-4 text-sm font-medium text-indigo-200">{job.title}</p>}

      {isLoading && <Loader type="connections" />}

      {!isLoading && !error && applications.length === 0 && (
        <EmptyState
          title={requirementId ? "No matching applications" : filter === "shortlisted" ? "No shortlisted applications" : "No applications yet"}
          message={emptyMessage}
        />
      )}

      <div className="space-y-4">
        {applications.map(({ application, page }) => (
          <EmployerApplicationCard
            key={application.applicationId}
            application={application}
            companyId={companyId}
            jobId={jobId}
            jobRequirements={job?.requirements}
            selectedRequirementId={requirementId}
            page={page}
            onShortlistUpdated={refreshShortlist}
          />
        ))}
      </div>

      {error && (
        <ErrorState
          title={invalidRequirement ? "Requirement unavailable" : accessDenied ? "No hiring access" : jobUnavailable ? "Job unavailable" : "Could not load applications"}
          message={accessDenied
            ? "You need hiring access for this company to review its applications."
            : invalidRequirement ? "Choose another requirement or select All requirements."
              : jobUnavailable ? "This job could not be found for the selected company." : undefined}
          onRetry={accessDenied || jobUnavailable || invalidRequirement ? undefined : refetch}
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
    </>
  );
}

export default function EmployerApplications() {
  const { companyId, jobId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [job, setJob] = useState(null);
  const filter = searchParams.get("filter") === "shortlisted" ? "shortlisted" : "all";
  const sort = searchParams.get("sort") === "coverage" ? "coverage" : "newest";
  const requirementId = searchParams.get("requirementId")?.toLowerCase() ?? "";
  const requirements = job?.jobId === jobId ? job.requirements ?? [] : [];
  const selectedUnavailable = requirementId && !requirements.some(({ _id }) => _id === requirementId);

  function updateOption(name, value, defaultValue) {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (value === defaultValue) next.delete(name);
      else next.set(name, value);
      return next;
    });
  }

  return (
    <JobsLayout backTo={`/employer/jobs?company=${encodeURIComponent(companyId)}`} backLabel="Manage jobs">
      <header className="mb-7">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Applications</h1>
      </header>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div role="group" aria-label="Filter applications" className="flex flex-wrap gap-2">
          <Button variant={filter === "all" ? "primary" : "default"} aria-pressed={filter === "all"} onClick={() => updateOption("filter", "all", "all")}>
            All applications
          </Button>
          <Button variant={filter === "shortlisted" ? "primary" : "default"} aria-pressed={filter === "shortlisted"} onClick={() => updateOption("filter", "shortlisted", "all")}>
            Shortlisted
          </Button>
        </div>
        <label className="block w-full max-w-sm space-y-2 text-sm sm:flex-1">
          <span className="font-medium text-gray-300">Filter by requirement</span>
          <select value={requirementId} onChange={(event) => updateOption("requirementId", event.target.value, "")} disabled={!requirements.length && !requirementId} className={selectClass}>
            <option value="">All requirements</option>
            {selectedUnavailable && <option value={requirementId} disabled>Selected requirement</option>}
            {requirements.map(({ _id, description }) => <option key={_id} value={_id}>{description}</option>)}
          </select>
        </label>
        <label className="block space-y-2 text-sm">
          <span className="font-medium text-gray-300">Sort applications</span>
          <select
            value={sort}
            onChange={(event) => updateOption("sort", event.target.value, "newest")}
            className={selectClass}
          >
            <option value="newest" className="bg-gray-950">Newest first</option>
            <option value="coverage" className="bg-gray-950">Most requirements covered</option>
          </select>
        </label>
      </div>

      <EmployerApplicationList
        key={`${companyId}/${jobId}/${filter}/${sort}/${requirementId}`}
        companyId={companyId}
        jobId={jobId}
        filter={filter}
        sort={sort}
        requirementId={requirementId}
        onJobLoaded={setJob}
      />
    </JobsLayout>
  );
}
