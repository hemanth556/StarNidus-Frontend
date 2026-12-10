import { useCallback, useRef, useState } from "react";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Link, useSearchParams } from "react-router-dom";
import { JobsLayout, RoleIcon, focus, panel } from "./JobsLayout";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import JobSearchForm from "../../Components/Jobs/JobSearchForm";
import usePaginatedList from "../../hooks/usePaginatedList";
import { getJobs, getNextJobsPage } from "../../api/jobs";

const arrangements = { remote: "Remote", hybrid: "Hybrid", on_site: "On-site" };

function JobResults({ query, workArrangement, jobsSearch, onClear }) {
  const getPage = useCallback(
    (page, signal) => getJobs(page, signal, { q: query, workArrangement }),
    [query, workArrangement]
  );
  const { pages, isLoading, isError, isFetchingNextPage, hasNextPage, fetchNextPage, refetch } =
    usePaginatedList(getPage, getNextJobsPage);
  const jobs = [...new Map(pages.flatMap(({ data }) => data.map((job) => [job._id, job]))).values()];
  const hasFilters = Boolean(query || workArrangement);

  return (
    <section aria-label="Job listings" aria-busy={isLoading || isFetchingNextPage} className="space-y-4">
      {isLoading && <Loader type="connections" />}

      {!isLoading && !isError && jobs.length === 0 && (
        <EmptyState
          title={hasFilters ? "No matching jobs" : "No open jobs"}
          message={hasFilters ? "Try a different search or work arrangement." : "Published jobs will appear here."}
          actionText={hasFilters ? "Clear filters" : undefined}
          onAction={hasFilters ? onClear : undefined}
        />
      )}

      {jobs.map((job) => (
        <Link
          key={job._id}
          to={`/jobs/${job._id}`}
          state={jobsSearch ? { jobsSearch } : undefined}
          className={`grid gap-5 p-6 transition-colors hover:border-indigo-400/40 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:p-8 ${panel} ${focus}`}
        >
          <RoleIcon />
          <div className="min-w-0">
            <p className="text-sm text-indigo-200">{job.company.legalName} · Verified employer</p>
            <h2 className="mt-1 break-words text-2xl font-semibold tracking-tight">{job.title}</h2>
            <p className="mt-2 text-sm text-gray-400">
              {arrangements[job.workArrangement]}
              {job.location && ` · ${job.location}`}
            </p>
            <p className="mt-3 line-clamp-2 leading-7 text-gray-300">{job.description}</p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-200">
            View role <ArrowRightOutlined />
          </span>
        </Link>
      ))}

      {isError && <ErrorState title="Could not load jobs" onRetry={refetch} height="min-h-[18rem]" />}

      {hasNextPage && !isError && (
        <div className="flex justify-center pt-2">
          <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more jobs</Button>
        </div>
      )}
    </section>
  );
}

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [resetVersion, setResetVersion] = useState(0);
  const query = (searchParams.get("q") ?? "").trim().slice(0, 120);
  const arrangementParam = searchParams.get("workArrangement");
  const workArrangement = Object.hasOwn(arrangements, arrangementParam) ? arrangementParam : "";
  const search = searchParams.toString();
  const searchForm = useRef(null);

  function updateSearch(q, arrangement) {
    const next = new URLSearchParams(searchParams);
    if (q) next.set("q", q);
    else next.delete("q");
    if (arrangement) next.set("workArrangement", arrangement);
    else next.delete("workArrangement");
    if (next.toString() !== search) setSearchParams(next);
  }

  function clearSearch() {
    updateSearch("", "");
    setResetVersion((version) => version + 1);
    requestAnimationFrame(() => searchForm.current?.querySelector('input[type="search"]')?.focus());
  }

  return (
    <JobsLayout>
      <header className="mb-8 sm:mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          Developer{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-sky-400 bg-clip-text text-transparent">jobs</span>
        </h1>
        <p className="mt-4 max-w-xl leading-7 text-gray-300">
          Find a role and apply with a project that shows what you can build.
        </p>
      </header>

      <div ref={searchForm} className="mb-6">
        <JobSearchForm
          key={resetVersion}
          query={query}
          workArrangement={workArrangement}
          arrangements={arrangements}
          onSearch={updateSearch}
          onClear={clearSearch}
          className={`p-5 sm:p-6 ${panel}`}
        />
      </div>

      <JobResults
        key={JSON.stringify([query, workArrangement])}
        query={query}
        workArrangement={workArrangement}
        jobsSearch={search ? `?${search}` : ""}
        onClear={clearSearch}
      />
    </JobsLayout>
  );
}
