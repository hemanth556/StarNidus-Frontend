import { useCallback } from "react";
import { useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { listProjects } from "../../api/projects";
import Button from "../../Components/Common/Button";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import ProjectFeedCard from "../../Components/Projects/ProjectFeedCard";
import usePaginatedList from "../../hooks/usePaginatedList";
import useProfileReturn from "../../Routes/useProfileReturn";
import { JobsLayout, focus } from "../Jobs/JobsLayout";

const navLink = `btn btn-outline rounded-xl border-white/20 bg-transparent text-slate-200 hover:border-indigo-400/60 hover:text-white ${focus}`;
const getNextPage = (page) => page.hasMore ? page.page + 1 : undefined;

export default function Projects({ page = "public" }) {
  const signedIn = useSelector((state) => state.user != null);
  const profileReturn = useProfileReturn();
  const [params] = useSearchParams();
  const yours = page === "mine";
  const view = yours ? (params.get("status") === "published" ? "published" : "draft") : page;
  const title = yours ? "My projects" : view === "saved" ? "Saved projects" : "Projects";

  return (
    <JobsLayout backTo={profileReturn?.backTo ?? (page === "public" ? "/" : "/projects")} backLabel={profileReturn?.backLabel ?? (page === "public" ? "Home" : "All projects")} photoBackdrop={page === "public"}>
      <header className="mx-auto mb-6 flex max-w-2xl flex-wrap items-start justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        {signedIn && (
          <nav aria-label="Project library" className="flex flex-wrap gap-2">
            {page === "public" && <Link to="/projects/me" className={navLink}>My projects</Link>}
            {view !== "saved" && <Link to="/projects/me/saved" state={profileReturn?.state} className={navLink}>Saved projects</Link>}
            {view !== "saved" && <Link to="/projects/me/new" className={navLink}>New project</Link>}
          </nav>
        )}
      </header>
      {yours && (
        <nav aria-label="Project status" className="mx-auto mb-6 flex max-w-2xl gap-1 rounded-2xl border border-slate-700/65 bg-[#10141f] p-1.5">
          {[{ status: "draft", label: "Drafts", to: "/projects/me" }, { status: "published", label: "Published", to: "/projects/me?status=published" }].map((tab) => (
            <Link key={tab.status} to={tab.to} state={profileReturn?.state} aria-current={view === tab.status ? "page" : undefined} className={`flex-1 rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-slate-300 hover:bg-white/5 aria-[current=page]:bg-indigo-500/20 aria-[current=page]:text-indigo-100 ${focus}`}>{tab.label}</Link>
          ))}
        </nav>
      )}
      <ProjectList key={view} view={view} yours={yours} returnState={profileReturn?.state} />
    </JobsLayout>
  );
}

function ProjectList({ view, yours, returnState }) {
  const getPage = useCallback((page, signal) => listProjects(page, signal, view), [view]);
  const { pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = usePaginatedList(getPage, getNextPage);
  const projects = [...new Map(pages.flatMap(({ data }) => data.map((project) => [project.postId, project]))).values()];
  const empty = { public: "No published projects yet", draft: "No project drafts yet", published: "You haven’t published any projects yet", saved: "No saved projects yet" };

  return (
    <section aria-label="Project feed" aria-busy={isLoading || isFetchingNextPage} className="mx-auto max-w-2xl space-y-6 sm:space-y-8">
      {isLoading && <Loader type="connections" />}
      {!isLoading && !isError && projects.length === 0 && <EmptyState title={empty[view]} />}
      {projects.map((project) => <ProjectFeedCard key={project.postId} project={project} yours={yours} onChanged={refetch} onUnsave={view === "saved" ? refetch : undefined} returnState={returnState} />)}
      {isError && <ErrorState title="Could not load projects" height="min-h-[18rem]" onRetry={refetch} />}
      {hasNextPage && !isError && <div className="flex justify-center"><Button variant="primary" onClick={fetchNextPage} loading={isFetchingNextPage}>Load more projects</Button></div>}
    </section>
  );
}
