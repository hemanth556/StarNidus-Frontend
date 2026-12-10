import { Link, useLocation } from "react-router-dom";
import { getProfileOrigin } from "../../Routes/profileOrigin";
import LiveProjectPreview from "../Common/LiveProjectPreview";
import CandidateProfileSummary, { CandidateProfileDetails } from "../Profile/CandidateProfileSummary";
import CollaborationRequestAction from "./CollaborationRequestAction";
import CollaborationRequestHistory from "./CollaborationRequestHistory";
import CollaborationRoleCapacity from "./CollaborationRoleCapacity";
import { linkClass, panelClass, requestStatus } from "./collaborationStyles";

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

export default function CollaborationReceivedCard({ request, role, openingId, onChanged }) {
  const { pathname, search } = useLocation();
  const profileState = getProfileOrigin(pathname + search)?.state;
  const pending = request.status === "pending";
  const accepted = request.status === "accepted";

  return (
    <article className={`${panelClass} space-y-4`}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          {request.collaborationTitle && <Link to={`/collaborations/${openingId}`} className={linkClass}>{request.collaborationTitle}</Link>}
          <CandidateProfileSummary candidate={request.candidate} fallbackName="Applicant unavailable" profileState={profileState} />
        </div>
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
