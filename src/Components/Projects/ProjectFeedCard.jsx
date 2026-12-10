import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteProject, updateProjectReaction } from "../../api/projects";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import BlogPostDialog from "../Blogs/BlogPostDialog";
import BlogReactions from "../Blogs/BlogReactions";
import ContentPostCard from "../Common/ContentPostCard";
import ContentCardAuthor from "../Common/ContentCardAuthor";
import LiveProjectPreview from "../Common/LiveProjectPreview";

const linkClass = "rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4";

function ManageProject({ project, onChanged }) {
  const [open, setOpen] = useState(false);
  const { addToast } = useToast();
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: () => deleteProject(project.postId),
    onSuccess: () => {
      setOpen(false);
      addToast({ type: "success", message: "Project deleted." });
      onChanged();
    },
  });

  return (
    <>
      <Link to={`/projects/me/${project.postId}/edit`} className={linkClass}>Edit project</Link>
      <button type="button" onClick={() => setOpen(true)} className="text-sm font-semibold text-red-300 hover:text-red-200">Delete</button>
      {open && (
        <BlogPostDialog heading="Delete this project?" confirmText="Delete project" variant="error" loading={isPending} error={error && (error.response?.data?.message || "Could not delete this project. Try again.")} onConfirm={() => mutate()} onCancel={() => setOpen(false)}>
          <strong>{project.title}</strong> will be removed from Projects.
        </BlogPostDialog>
      )}
    </>
  );
}

export default function ProjectFeedCard({ project, yours = false, onChanged, onUnsave, returnState }) {
  const path = `/projects/${encodeURIComponent(project.postId)}`;
  const isPublished = project.status === "published" || !project.status;

  return (
    <ContentPostCard
      title={project.title}
      tags={project.tags}
      photos={project.photos}
      excerpt={project.excerpt}
      author={<ContentCardAuthor userId={project.authorId} name={project.authorName} photoUrl={project.authorPhotoUrl} status={project.connectionStatus} />}
      badge={yours && <span className="rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-200">{isPublished ? "Published" : "Draft"}</span>}
      actions={(
        <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-slate-700/60 pt-4">
          {!yours && <BlogReactions postId={project.postId} engagement={project.engagement} updateReaction={updateProjectReaction} onUnsave={onUnsave} />}
          <div className="flex flex-wrap items-center gap-4">
            {isPublished && <Link to={path} state={returnState} className={linkClass}>View project</Link>}
            {!yours && <Link to={`${path}#comments`} state={returnState} className={linkClass}>Comments</Link>}
            {isPublished && project.liveUrl && <LiveProjectPreview projectUrl={project.liveUrl} title={project.title} />}
            {yours && <ManageProject project={project} onChanged={onChanged} />}
          </div>
        </div>
      )}
    />
  );
}
