import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { submitJobApplication } from "../../api/jobs";
import { listProjects } from "../../api/projects";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";
import ApplicationProjectFields from "./ApplicationProjectFields";

const MAX_PROJECTS = 3;
const loadPortfolioProjects = (page, signal) => listProjects(page, signal, "published");
const nextPortfolioPage = (page) => page.hasMore ? page.page + 1 : undefined;

export default function ApplicationForm({ job }) {
  const { addToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [projectIds, setProjectIds] = useState([0]);
  const [submittedIds, setSubmittedIds] = useState([]);
  const [missingRequirements, setMissingRequirements] = useState([]);
  const nextProjectId = useRef(1);
  const portfolio = usePaginatedList(loadPortfolioProjects, nextPortfolioPage);
  const portfolioProjects = [...new Map(portfolio.pages.flatMap(({ data }) => data.map((project) => [project.postId, project]))).values()];
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: submitJobApplication,
    onSuccess: () => {
      setSubmitted(true);
      addToast({ type: "success", message: "Application submitted." });
    },
  });

  const response = error?.response;
  const alreadyApplied = response?.status === 409;
  const fieldErrors = response?.data?.errors;

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending || alreadyApplied) return;

    const fields = new FormData(event.currentTarget);
    const projects = projectIds.map((id) => ({
      title: fields.get(`${id}.title`).trim(),
      projectUrl: fields.get(`${id}.projectUrl`).trim(),
      portfolioProjectId: fields.get(`${id}.portfolioProjectId`) || undefined,
      contribution: fields.get(`${id}.contribution`).trim(),
      requirementIds: fields.getAll(`${id}.requirementIds`),
    }));
    const missing = projectIds.filter((_, index) => !projects[index].requirementIds.length);
    setMissingRequirements(missing);
    if (missing.length) return;

    setSubmittedIds(projectIds);
    mutate({ jobId: job._id, projects });
  }

  function addProject() {
    const id = nextProjectId.current++;
    setProjectIds((current) => current.length < MAX_PROJECTS ? [...current, id] : current);
  }

  function getProjectErrors(id) {
    const prefix = `projects.${submittedIds.indexOf(id)}.`;
    const errors = Object.fromEntries(
      Object.entries(fieldErrors ?? {})
        .filter(([field]) => field.startsWith(prefix))
        .map(([field, message]) => [field.slice(prefix.length), message])
    );
    if (missingRequirements.includes(id)) errors.requirementIds = "Select at least one requirement.";
    return errors;
  }

  if (submitted || alreadyApplied) {
    return (
      <div role="status">
        <h2 className="text-xl font-semibold text-emerald-300">
          {submitted ? "Application submitted" : "You’ve already applied"}
        </h2>
        <p className="mt-2 text-gray-300">
          Your application for {job.title} is on file.
        </p>
        <Link
          to="/applications"
          className="mt-5 inline-flex rounded-xl border border-info/40 px-4 py-2 text-sm font-semibold text-info hover:border-info hover:text-white"
        >
          View my applications
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isPending} className="space-y-5">
        <p className="text-sm leading-6 text-gray-300">
          Attach up to three projects. Share a demo, repository, or pull request and select the requirements each project demonstrates.
        </p>

        {projectIds.map((id, index) => (
          <ApplicationProjectFields
            key={id}
            projectId={id}
            index={index}
            requirements={job.requirements}
            portfolioProjects={portfolioProjects}
            errors={getProjectErrors(id)}
            onRemove={projectIds.length > 1 ? () => setProjectIds((current) => current.filter((item) => item !== id)) : undefined}
          />
        ))}

        {portfolio.hasNextPage && !portfolio.isError && (
          <Button onClick={portfolio.fetchNextPage} loading={portfolio.isFetchingNextPage}>Load more of my projects</Button>
        )}

        {projectIds.some((id) => missingRequirements.includes(id)) && (
          <p role="alert" className="text-sm text-red-300">Select a requirement for every project before submitting.</p>
        )}

        {error && (
          <div role="alert" className="rounded-xl border border-red-400/20 p-4 text-sm text-red-300">
            <p>{response?.status === 404
              ? "This job is no longer accepting applications."
              : response?.data?.message || "Could not submit your application. Please try again."}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {projectIds.length < MAX_PROJECTS && <Button onClick={addProject}>Add another project</Button>}
          <Button type="submit" variant="primary" loading={isPending}>Submit application</Button>
        </div>
      </fieldset>
    </form>
  );
}
