import { useParams } from "react-router-dom";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import ProjectEditor from "../../Components/Projects/ProjectEditor";
import useProject from "../../hooks/useProject";
import { JobsLayout } from "../Jobs/JobsLayout";

export default function ProjectEditPage() {
  const { projectId } = useParams();
  const { project, error, loading, retry } = useProject(projectId, true);

  return (
    <JobsLayout backTo="/projects/me" backLabel="My projects" wide>
      {loading && <Loader type="connections" />}
      {error && <ErrorState title="Could not open the project" message={error.response?.data?.message} height="min-h-[18rem]" onRetry={error.response?.status === 404 ? undefined : retry} />}
      {!projectId && <ProjectEditor />}
      {project && <ProjectEditor key={project._id} initialProject={project} />}
    </JobsLayout>
  );
}
