import { useState } from "react";
import { Link } from "react-router-dom";
import { getVerificationRequests } from "../../api/companyVerification";
import { getNextJobsPage } from "../../api/jobs";
import Button from "../../Components/Common/Button";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CompanyVerificationCard from "../../Components/Jobs/CompanyVerificationCard";
import CompanyVerificationForm from "../../Components/Jobs/CompanyVerificationForm";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout, focus, panel } from "./JobsLayout";

export default function CompanyVerification() {
  const [formVersion, setFormVersion] = useState(0);
  const { pages, isLoading, isError, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    usePaginatedList(getVerificationRequests, getNextJobsPage);
  const companies = [...new Map(
    pages.flatMap(({ data }) => data.map((company) => [company._id, company]))
  ).values()];

  function handleRegistration() {
    setFormVersion((version) => version + 1);
    return refetch();
  }

  return (
    <JobsLayout backTo="/employer/jobs" backLabel="Manage jobs">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Company verification</h1>
          <p className="mt-3 max-w-xl leading-7 text-gray-300">
            Register your company so an admin can verify its identity and your authority to hire for it.
          </p>
        </div>
        {pages[0]?.canReviewCompanies && (
          <Link to="/admin/companies" className={`rounded-2xl border border-indigo-400/30 bg-indigo-400/10 px-5 py-3 text-sm font-semibold text-indigo-200 hover:border-indigo-400/60 ${focus}`}>
            Review company requests
          </Link>
        )}
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className={`p-6 sm:p-8 ${panel}`}>
          <h2 className="mb-5 text-xl font-semibold">Register a company</h2>
          <CompanyVerificationForm key={formVersion} onSaved={handleRegistration} />
        </section>

        <section className="min-w-0 space-y-4" aria-label="Your verification requests">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Your requests</h2>
            <Button onClick={refetch} disabled={isLoading}>Refresh</Button>
          </div>
          {isLoading && <Loader type="connections" />}
          {!isLoading && !isError && companies.length === 0 && (
            <p className={`p-5 text-sm text-gray-300 ${panel}`}>Companies you submit will appear here.</p>
          )}
          {companies.map((company) => (
            <CompanyVerificationCard key={company._id} company={company} onSaved={refetch} />
          ))}
          {isError && <ErrorState title="Could not load your requests" onRetry={refetch} height="min-h-[18rem]" />}
          {hasNextPage && !isError && (
            <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more requests</Button>
          )}
        </section>
      </div>
    </JobsLayout>
  );
}
