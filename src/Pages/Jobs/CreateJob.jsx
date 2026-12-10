import { Link, useSearchParams } from "react-router-dom";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CreateJobForm from "../../Components/Jobs/CreateJobForm";
import useHiringCompanies from "../../hooks/useHiringCompanies";
import { JobsLayout, focus, panel } from "./JobsLayout";

export default function CreateJob() {
  const { current, retry } = useHiringCompanies();
  const [searchParams] = useSearchParams();
  const companyId = searchParams.get("company");
  return (
    <JobsLayout>
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Create a job
          </h1>
          <p className="mt-3 max-w-xl leading-7 text-gray-300">
            Describe the role and the work you’d like applicants to show.
          </p>
        </div>
        <Link to="/employer/verification" className={`rounded-2xl border border-indigo-400/30 bg-indigo-400/10 px-5 py-3 text-sm font-semibold text-indigo-200 hover:border-indigo-400/60 ${focus}`}>
          Company verification
        </Link>
      </header>

      {!current && <Loader type="skeleton" />}

      {current?.failed && (
        <ErrorState
          title="Could not load your companies"
          height="min-h-[18rem]"
          onRetry={retry}
        />
      )}

      {current?.companies?.length === 0 && (
        <EmptyState
          title="No hiring access"
          message="You need an active hiring role at a verified company to create a job."
        />
      )}

      {current?.companies?.length > 0 && (
        <section className={`w-full max-w-5xl p-6 sm:p-8 ${panel}`}>
          <CreateJobForm companies={current.companies} initialCompanyId={companyId} />
        </section>
      )}
    </JobsLayout>
  );
}
