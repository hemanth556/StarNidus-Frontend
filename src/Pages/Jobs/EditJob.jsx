import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { getEmployerJobDraft } from "../../api/employerJobs";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CreateJobForm from "../../Components/Jobs/CreateJobForm";
import useJob from "../../hooks/useJob";
import { JobsLayout, panel } from "./JobsLayout";

export default function EditJob() {
  const { companyId, jobId } = useParams();
  const loadJob = useCallback((id, signal) => getEmployerJobDraft(companyId, id, signal), [companyId]);
  const { job, error, isLoading, retry } = useJob(jobId, loadJob);
  const status = error?.response?.status;
  const canRetry = ![400, 403, 404, 409].includes(status);

  return (
    <JobsLayout backTo={`/employer/jobs?company=${encodeURIComponent(companyId)}`} backLabel="Manage jobs">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Edit job draft</h1>
        <p className="mt-3 text-gray-300">Update the posting and its requirements before publishing.</p>
      </header>

      {isLoading && <Loader type="skeleton" />}
      {error && (
        <ErrorState
          title="Could not open the draft"
          message={error.response?.data?.message}
          onRetry={canRetry ? retry : undefined}
          height="min-h-[18rem]"
        />
      )}
      {job && (
        <section className={`w-full max-w-5xl p-6 sm:p-8 ${panel}`}>
          <CreateJobForm key={`${job.jobId}:${job.revision}`} draftToEdit={job} />
        </section>
      )}
    </JobsLayout>
  );
}
