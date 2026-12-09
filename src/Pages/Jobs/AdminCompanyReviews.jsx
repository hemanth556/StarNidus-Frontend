import { useState } from "react";
import { getCompanyReviewQueue } from "../../api/companyVerification";
import { getNextJobsPage } from "../../api/jobs";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CompanyReviewDialog from "../../Components/Jobs/CompanyReviewDialog";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout, panel } from "./JobsLayout";

export default function AdminCompanyReviews() {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const { pages, isLoading, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    usePaginatedList(getCompanyReviewQueue, getNextJobsPage);
  const companies = [...new Map(
    pages.flatMap(({ data }) => data.map((company) => [company._id, company]))
  ).values()];
  const accessDenied = error?.response?.status === 403;

  function handleReviewComplete() {
    setSelectedCompany(null);
    return refetch();
  }

  return (
    <JobsLayout backTo="/employer/verification" backLabel="Company verification">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Company review queue</h1>
          <p className="mt-3 max-w-xl leading-7 text-gray-300">
            Review the company’s website, LinkedIn page, and the requester’s authority to hire before approving.
          </p>
        </div>
        {!accessDenied && <Button onClick={refetch} disabled={isLoading}>Refresh queue</Button>}
      </header>

      {isLoading && <Loader type="connections" />}
      {!isLoading && !error && companies.length === 0 && (
        <EmptyState title="No pending requests" message="Companies awaiting verification will appear here." />
      )}

      <div className="space-y-4">
        {companies.map((company) => (
          <article key={company._id} className={`grid gap-5 p-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-8 ${panel}`}>
            <div className="min-w-0">
              <h2 className="break-words text-xl font-semibold">{company.legalName}</h2>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-medium text-gray-200">Official website</dt>
                  <dd className="mt-1 break-all text-indigo-200">
                    <a href={company.websiteUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{company.websiteUrl}</a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-200">LinkedIn company page</dt>
                  <dd className="mt-1 break-all text-indigo-200">
                    <a href={company.linkedinCompanyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{company.linkedinCompanyUrl}</a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-200">Requester</dt>
                  <dd className="mt-1 break-words text-gray-300">{company.requesterTitle}</dd>
                  <dd className="mt-1 break-all text-gray-300">{company.requesterWorkEmail}</dd>
                </div>
              </dl>
            </div>
            <Button variant="primary" className="justify-self-start sm:self-start" onClick={() => setSelectedCompany(company)}>
              Review request
            </Button>
          </article>
        ))}
      </div>

      {error && (
        <ErrorState
          title={accessDenied ? "Admin access required" : "Could not load company requests"}
          message={accessDenied ? "Only platform admins can review verification requests." : undefined}
          onRetry={accessDenied ? undefined : refetch}
          height="min-h-[18rem]"
        />
      )}
      {hasNextPage && !error && (
        <div className="mt-5">
          <Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more requests</Button>
        </div>
      )}
      {selectedCompany && (
        <CompanyReviewDialog
          company={selectedCompany}
          onReviewed={handleReviewComplete}
          onCancel={() => setSelectedCompany(null)}
        />
      )}
    </JobsLayout>
  );
}
