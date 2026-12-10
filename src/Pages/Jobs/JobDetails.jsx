import { ArrowRightOutlined } from "@ant-design/icons";
import { Link, useLocation, useParams } from "react-router-dom";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import PageNotFound from "../../Components/Common/PageNotFound";
import useJob from "../../hooks/useJob";
import useHomeReturn from "../../Routes/useHomeReturn";
import { JobsLayout, RoleIcon, focus, panel } from "./JobsLayout";

export default function JobDetails() {
  const { jobId } = useParams();
  const { state } = useLocation();
  const homeReturn = useHomeReturn();
  const { job, error, isLoading, retry } = useJob(jobId);
  const jobsPath = { pathname: "/jobs", search: state?.jobsSearch ?? "" };
  const returnLink = homeReturn ?? { backTo: jobsPath, backLabel: "All jobs" };

  if (isLoading) {
    return (
      <JobsLayout {...returnLink}>
        <Loader type="skeleton" />
      </JobsLayout>
    );
  }

  if (error?.response?.status === 404) return <PageNotFound />;
  if (error) return <ErrorState title="Could not load this job" onRetry={retry} />;

  return (
    <JobsLayout {...returnLink}>
      <header className="mb-8 flex items-start gap-4 sm:mb-10">
        <RoleIcon />
        <div>
          <p className="text-sm text-gray-400">
            {job.company.legalName} · Verified employer
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-5xl">
            {job.title}
          </h1>
        </div>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className={`p-6 sm:p-8 ${panel}`}>
          <h2 className="text-xl font-semibold">About the role</h2>
          <p className="mt-3 leading-7 text-gray-300">{job.description}</p>

          <h2 className="mt-8 text-xl font-semibold">What we look for</h2>
          <ul className="mt-3 divide-y divide-white/10">
            {job.requirements.map((requirement) => (
              <li key={requirement._id} className="py-3 leading-6 text-gray-300">
                {requirement.description}
              </li>
            ))}
          </ul>
        </section>

        <aside className={`p-6 lg:sticky lg:top-6 ${panel}`}>
          <h2 className="text-lg font-semibold">Apply with a project</h2>
          <p className="mt-2 text-sm leading-6 text-gray-300">
            Choose a demo, repository, or pull request and describe what you built.
          </p>
          <Link
            to="apply"
            state={state?.jobsSearch ? { jobsSearch: state.jobsSearch } : undefined}
            className={`mt-5 flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-400 ${focus}`}
          >
            Start application
            <ArrowRightOutlined />
          </Link>
        </aside>
      </div>
    </JobsLayout>
  );
}
