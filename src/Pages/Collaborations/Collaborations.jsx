import { useCallback } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { listCollaborations } from "../../api/collaborations";
import Button from "../../Components/Common/Button";
import ContentPostCard from "../../Components/Common/ContentPostCard";
import ContentCardAuthor from "../../Components/Common/ContentCardAuthor";
import EmptyState from "../../Components/Common/EmptyState";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CollaborationSaveButton from "../../Components/Collaborations/CollaborationSaveButton";
import { roleStatus, linkClass, nextPage } from "../../Components/Collaborations/collaborationStyles";
import usePaginatedList from "../../hooks/usePaginatedList";
import useProfileReturn from "../../Routes/useProfileReturn";
import { JobsLayout, focus } from "../Jobs/JobsLayout";

const titles = { public: "Collaborations", yours: "My collaborations", saved: "Saved collaborations" };
const navClass = `btn btn-outline rounded-xl border-white/20 bg-transparent text-slate-200 hover:border-indigo-400/60 hover:text-white ${focus}`;

export default function Collaborations({ view = "public" }) {
  const userId = useSelector((state) => state.user?._id);
  const profileReturn = useProfileReturn();
  const saved = view === "saved";
  const own = view === "yours";
  const authorId = own ? userId : undefined;
  const load = useCallback((page, signal) => listCollaborations(page, signal, { authorId, saved }), [authorId, saved]);
  const { pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = usePaginatedList(load, nextPage);
  const openings = [...new Map(pages.flatMap(({ data }) => data.map((opening) => [opening.postId, opening]))).values()];

  return (
    <JobsLayout backTo={profileReturn?.backTo ?? (view === "public" ? "/" : "/collaborations")} backLabel={profileReturn?.backLabel ?? (view === "public" ? "Home" : "All collaborations")} backState={profileReturn?.backState}>
      <header className="mx-auto mb-7 flex max-w-3xl flex-wrap justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{titles[view]}</h1>
        {userId && (
          <nav aria-label="Collaboration library" className="flex flex-wrap gap-2">
            {view === "public" && <Link to="/collaborations/me" className={navClass}>My collaborations</Link>}
            <Link to="/collaborations/me/requests" className={navClass}>My requests</Link>
            {!saved && <Link to="/collaborations/me/saved" className={navClass}>Saved collaborations</Link>}
            <Link to="/collaborations/new" className={navClass}>New collaboration</Link>
          </nav>
        )}
      </header>
      <section aria-label="Collaboration openings" aria-busy={isLoading || isFetchingNextPage} className="mx-auto max-w-3xl space-y-6">
        {isLoading && <Loader type="connections" />}
        {!isLoading && !isError && openings.length === 0 && <EmptyState title={saved ? "No saved collaborations yet" : "No collaborations yet"} message={saved ? "Save openings to find them here later." : "Published openings will appear here."} />}
        {openings.map((opening) => (
          <ContentPostCard key={opening.postId} title={opening.title} tags={opening.tags} photos={opening.photos} excerpt={opening.excerpt}
            author={<ContentCardAuthor userId={opening.ownerId} name={opening.authorName} photoUrl={opening.authorPhotoUrl} status={opening.connectionStatus} />}
            actions={(
              <div className="w-full space-y-4 border-t border-slate-700/65 pt-4">
                <ul aria-label="Roles" className="space-y-2">
                  {opening.roles.map((role) => (
                    <li key={role.roleId} className="flex flex-wrap justify-between gap-2 text-sm">
                      <span className="font-medium break-words text-slate-100">{role.title}</span>
                      <span className="text-slate-400 tabular-nums">{role.filled} / {role.capacity} filled · {roleStatus[role.status]}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Link to={`/collaborations/${opening.postId}`} state={profileReturn?.state} className={linkClass}>{own ? "Manage roles" : "View collaboration"}</Link>
                  {own ? <Link to={`/collaborations/${opening.postId}/requests`} className={linkClass}>Review requests</Link> : <CollaborationSaveButton opening={opening} onUnsave={saved ? refetch : undefined} />}
                </div>
              </div>
            )} />
        ))}
        {isError && <ErrorState title="Could not load collaborations" onRetry={refetch} height="min-h-[18rem]" />}
        {hasNextPage && !isError && <div className="flex justify-center"><Button variant="primary" onClick={fetchNextPage} loading={isFetchingNextPage}>Load more collaborations</Button></div>}
      </section>
    </JobsLayout>
  );
}
