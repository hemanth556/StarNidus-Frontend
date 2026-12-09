import { Link, useSearchParams } from "react-router-dom";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import EmployerJobList from "../../Components/Jobs/EmployerJobList";
import useHiringCompanies from "../../hooks/useHiringCompanies";
import { JobsLayout, focus } from "./JobsLayout";

export default function EmployerJobs() {
  const { current, retry } = useHiringCompanies();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCompanyId = searchParams.get("company");
  const company = current?.companies?.find(
    ({ companyId }) => companyId === requestedCompanyId
  ) ?? current?.companies?.[0];

  return (
    <JobsLayout>
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Manage jobs</h1>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/employer/verification"
            className={`rounded-2xl border border-indigo-400/30 bg-indigo-400/10 px-5 py-3 text-sm font-semibold text-indigo-200 hover:border-indigo-400/60 ${focus}`}
          >
            Company verification
          </Link>
          {company && (
            <Link
              to={`/employer/jobs/new?company=${encodeURIComponent(company.companyId)}`}
              className={`rounded-2xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-400 ${focus}`}
            >
              Create job
            </Link>
          )}
        </div>
      </header>

      {!current && <Loader type="connections" />}
      {current?.failed && (
        <ErrorState title="Could not load your companies" onRetry={retry} />
      )}
      {current?.companies?.length === 0 && (
        <EmptyState
          title="No hiring access"
          message="You need an active hiring role at a verified company to manage jobs."
        />
      )}

      {company && (
        <>
          <label className="mb-6 block max-w-sm space-y-2 text-sm">
            <span className="font-medium text-gray-300">Company</span>
            <select
              value={company.companyId}
              onChange={(event) => setSearchParams({ company: event.target.value })}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-indigo-400"
            >
              {current.companies.map(({ companyId, legalName }) => (
                <option key={companyId} value={companyId} className="bg-gray-950">
                  {legalName}
                </option>
              ))}
            </select>
          </label>

          <EmployerJobList key={company.companyId} companyId={company.companyId} />
        </>
      )}
    </JobsLayout>
  );
}
