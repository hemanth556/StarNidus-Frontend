import { useLocation, useParams } from "react-router-dom";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import PageNotFound from "../../Components/Common/PageNotFound";
import ApplicationForm from "../../Components/Jobs/ApplicationForm";
import useJob from "../../hooks/useJob";
import { JobsLayout, panel } from "./JobsLayout";

export default function JobApplication() {
  const { jobId } = useParams();
  const { state } = useLocation();
  const { job, error, isLoading, retry } = useJob(jobId);
  const jobPath = `/jobs/${encodeURIComponent(jobId)}`;

  if (isLoading) {
    return (
      <JobsLayout backTo={jobPath} backState={state} backLabel="Back to role">
        <Loader type="skeleton" />
      </JobsLayout>
    );
  }

  if (error?.response?.status === 404) return <PageNotFound />;
  if (error) return <ErrorState title="Could not load this job" onRetry={retry} />;

  return (
    <JobsLayout backTo={jobPath} backState={state} backLabel="Back to role">
      <header className="mb-8">
        <p className="text-sm text-indigo-200">{job.company.legalName}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
          Apply with a project
        </h1>
        <p className="mt-3 text-gray-300">{job.title}</p>
      </header>

      <section className={`w-full max-w-3xl p-6 sm:p-8 ${panel}`}>
        <ApplicationForm key={job._id} job={job} />
      </section>
    </JobsLayout>
  );
}
