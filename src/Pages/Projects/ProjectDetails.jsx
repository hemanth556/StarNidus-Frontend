import { GithubOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { createProjectComment, getProjectComments, updateProjectReaction } from "../../api/projects";
import BlogComments from "../../Components/Blogs/BlogComments";
import BlogReactions from "../../Components/Blogs/BlogReactions";
import ErrorState from "../../Components/Common/ErroeState";
import LiveProjectPreview from "../../Components/Common/LiveProjectPreview";
import Loader from "../../Components/Common/Loader/Loader";
import PageNotFound from "../../Components/Common/PageNotFound";
import ProjectOverview from "../../Components/Projects/ProjectOverview";
import useProject from "../../hooks/useProject";
import useHiringReviewReturn from "../../Routes/useHiringReviewReturn";
import useProfileReturn from "../../Routes/useProfileReturn";
import useHomeReturn from "../../Routes/useHomeReturn";
import { JobsLayout, panel } from "../Jobs/JobsLayout";

function ProjectAccounts({ accounts }) {
  const signedIn = useSelector((state) => state.user != null);
  if (!signedIn || !accounts?.length) return null;

  return (
    <details className="rounded-xl border border-slate-700/65 p-4">
      <summary className="cursor-pointer font-semibold text-slate-100">Demo accounts</summary>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {accounts.map(({ role, username, password }, index) => (
          <div key={`${role}-${index}`} className="min-w-0 space-y-2 rounded-lg bg-slate-950/60 p-3 text-sm">
            <dt className="font-medium text-indigo-200">{role || "Demo account"}</dt>
            <dd className="break-all"><span className="text-slate-400">Username </span><code>{username}</code></dd>
            <dd className="break-all"><span className="text-slate-400">Password </span><code>{password}</code></dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export default function ProjectDetails() {
  const { projectId } = useParams();
  const profileReturn = useProfileReturn();
  const homeReturn = useHomeReturn();
  const review = useHiringReviewReturn();
  const { project, error, loading, retry } = useProject(projectId);
  if (error?.response?.status === 404) return <PageNotFound />;

  return (
    <JobsLayout backTo={profileReturn?.backTo ?? review?.backTo ?? homeReturn?.backTo ?? "/projects"} backLabel={profileReturn?.backLabel ?? review?.backLabel ?? homeReturn?.backLabel ?? "All projects"} backState={profileReturn ? profileReturn.backState : review?.backState} photoBackdrop>
      {loading && <Loader type="connections" />}
      {error && <ErrorState title="Could not load this project" height="min-h-[18rem]" onRetry={retry} />}
      {project && (
        <article className={`mx-auto max-w-3xl space-y-7 p-5 sm:p-9 ${panel}`}>
          <ProjectOverview project={project} />
          <div className="flex flex-wrap items-center gap-5 border-t border-slate-700/65 pt-5">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2"><GithubOutlined /> GitHub repository</a>
            {project.liveUrl && <LiveProjectPreview projectUrl={project.liveUrl} title={project.title} />}
          </div>
          <ProjectAccounts accounts={project.testAccounts} />
          <BlogReactions key={projectId} postId={projectId} engagement={project.engagement} updateReaction={updateProjectReaction} />
          <BlogComments key={`comments-${projectId}`} postId={projectId} loadComments={getProjectComments} createComment={createProjectComment} />
        </article>
      )}
    </JobsLayout>
  );
}
