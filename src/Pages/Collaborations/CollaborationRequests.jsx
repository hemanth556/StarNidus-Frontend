import { useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getCollaborationRequests } from "../../api/collaborations";
import Button from "../../Components/Common/Button";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import LiveProjectPreview from "../../Components/Common/LiveProjectPreview";
import CandidateProfileSummary, { CandidateProfileDetails } from "../../Components/Profile/CandidateProfileSummary";
import CollaborationRequestAction from "../../Components/Collaborations/CollaborationRequestAction";
import CollaborationRequestHistory from "../../Components/Collaborations/CollaborationRequestHistory";
import CollaborationRoleCapacity from "../../Components/Collaborations/CollaborationRoleCapacity";
import { inputClass, linkClass, nextPage, panelClass, requestStatus } from "../../Components/Collaborations/collaborationStyles";
import usePaginatedList from "../../hooks/usePaginatedList";
import { JobsLayout } from "../Jobs/JobsLayout";

function Evidence({ projects }) {
  if (!projects?.length) return <p className="text-sm text-slate-400">No project evidence attached.</p>;

  return (
    <ul className="grid gap-3 sm:grid-cols-2" aria-label="Candidate project evidence">
      {projects.map((project) => (
        <li key={project.projectId} className="space-y-3 rounded-xl border border-slate-700/65 bg-slate-950/40 p-4">
          {project.screenshot?.url && <img src={project.screenshot.url} alt={project.screenshot.alt ?? ""} loading="lazy" referrerPolicy="no-referrer" className="aspect-video w-full rounded-lg bg-slate-950 object-contain" />}
          <h3 className="font-semibold break-words">{project.title}</h3>
          <div className="flex flex-wrap gap-3">
            <Link to={`/projects/${project.projectId}`} className={linkClass}>View project</Link>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            {project.liveUrl && <LiveProjectPreview projectUrl={project.liveUrl} title={project.title} />}
          </div>
        </li>
      ))}
    </ul>
  );
}

function RequestCard({ request, role, openingId, onChanged }) {
  const pending = request.status === "pending";
  const accepted = request.status === "accepted";

  return (
    <article className={`${panelClass} space-y-4`}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <CandidateProfileSummary candidate={request.candidate} fallbackName="Applicant unavailable" />
        <div className="space-y-1 text-sm sm:text-right">
          <p className="font-semibold text-indigo-200">{requestStatus[request.status]}</p>
          <p className="text-slate-300">{role?.title ?? "Role"}</p>
          {role && <CollaborationRoleCapacity role={role} />}
        </div>
      </header>
      <details className="rounded-xl border border-slate-700/65 p-4">
        <summary className="cursor-pointer font-semibold text-indigo-200">Review evidence</summary>
        <div className="mt-4 space-y-4">
          <CandidateProfileDetails candidate={request.candidate} />
          <p className="text-sm leading-6 break-words whitespace-pre-wrap text-slate-200">{request.note}</p>
          <Evidence projects={request.projects} />
        </div>
      </details>
      <CollaborationRequestHistory history={request.history} />
      {(pending || accepted) && (
        <div className="flex flex-wrap gap-2 border-t border-slate-700/65 pt-4">
          {pending && (
            <>
              <CollaborationRequestAction openingId={openingId} requestId={request.requestId} action="accept" owner disabled={role?.status !== "open"} onChanged={onChanged} />
              <CollaborationRequestAction openingId={openingId} requestId={request.requestId} action="decline" owner onChanged={onChanged} />
            </>
          )}
          {accepted && <CollaborationRequestAction openingId={openingId} requestId={request.requestId} action="leave" owner onChanged={onChanged} />}
        </div>
      )}
    </article>
  );
}

function ApplicantCard({ request, onChanged }) {
  const active = ["pending", "accepted"].includes(request.status);

  return (
    <article className={`${panelClass} space-y-4`}>
      <header className="flex flex-wrap justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{request.collaborationTitle ?? "Collaboration unavailable"}</h2>
          {request.roleTitle && <p className="mt-1 text-sm text-slate-300">{request.roleTitle}</p>}
        </div>
        <p className="text-sm font-semibold text-indigo-200">{requestStatus[request.status]}</p>
      </header>
      <CollaborationRequestHistory history={request.history} />
      {request.collaborationId && (
        <div className="flex flex-wrap items-center gap-3">
          <Link to={`/collaborations/${request.collaborationId}`} className={linkClass}>View collaboration</Link>
          {active && <CollaborationRequestAction openingId={request.collaborationId} requestId={request.requestId} action={request.status === "accepted" ? "leave" : "withdraw"} onChanged={onChanged} />}
        </div>
      )}
    </article>
  );
}

export default function CollaborationRequests() {
  const { collaborationId } = useParams();
  const [params, setParams] = useSearchParams();
  const roleId = collaborationId ? params.get("role") || undefined : undefined;
  const status = collaborationId ? params.get("status") || undefined : undefined;
  const getPage = useCallback((page, signal) => getCollaborationRequests(collaborationId, page, signal, { roleId, status }), [collaborationId, roleId, status]);
  const { pages, isLoading, isError, error, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = usePaginatedList(getPage, nextPage);
  const opening = pages[0]?.collaboration;
  const requests = [...new Map(pages.flatMap(({ data }) => data.map((request) => [request.requestId, request]))).values()];

  function filter(key, value) {
    setParams((previous) => {
      const current = new URLSearchParams(previous);
      if (value) current.set(key, value);
      else current.delete(key);
      return current;
    });
  }

  return (
    <JobsLayout backTo={collaborationId ? `/collaborations/${collaborationId}` : "/collaborations"} backLabel={collaborationId ? "Manage roles" : "All collaborations"}>
      <div className="mx-auto max-w-4xl space-y-5">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{collaborationId ? "Review collaboration requests" : "My collaboration requests"}</h1>
          {opening && <p className="mt-2 text-sm text-indigo-200">{opening.title}</p>}
        </header>
        {opening && (
          <div className="flex flex-wrap gap-3">
            <label className="space-y-2 text-sm"><span className="block font-medium">Filter by role</span><select value={roleId ?? ""} onChange={(event) => filter("role", event.target.value)} className={inputClass}><option value="">All roles</option>{opening.roles.map((role) => <option key={role.roleId} value={role.roleId}>{role.title}</option>)}</select></label>
            <label className="space-y-2 text-sm"><span className="block font-medium">Filter by status</span><select value={status ?? ""} onChange={(event) => filter("status", event.target.value)} className={inputClass}><option value="">All statuses</option>{Object.entries(requestStatus).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
          </div>
        )}
        {isLoading && <Loader type="connections" />}
        {!isLoading && !isError && requests.length === 0 && <p className={`${panelClass} text-sm text-slate-400`}>No requests to show.</p>}
        {requests.map((request) => collaborationId
          ? <RequestCard key={request.requestId} request={request} role={opening?.roles.find((role) => role.roleId === request.roleId)} openingId={collaborationId} onChanged={refetch} />
          : <ApplicantCard key={request.requestId} request={request} onChanged={refetch} />)}
        {isError && <ErrorState title="Could not load requests" message={error?.response?.data?.message} height="min-h-[18rem]" onRetry={refetch} />}
        {hasNextPage && !isError && <Button onClick={fetchNextPage} loading={isFetchingNextPage} variant="primary">Load more requests</Button>}
      </div>
    </JobsLayout>
  );
}
