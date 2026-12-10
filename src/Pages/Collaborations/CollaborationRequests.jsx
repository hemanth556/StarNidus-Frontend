import { useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getCollaborationRequests, getReceivedCollaborationRequests } from "../../api/collaborations";
import Button from "../../Components/Common/Button";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import CollaborationReceivedCard from "../../Components/Collaborations/CollaborationReceivedCard";
import CollaborationRequestAction from "../../Components/Collaborations/CollaborationRequestAction";
import CollaborationRequestHistory from "../../Components/Collaborations/CollaborationRequestHistory";
import { inputClass, linkClass, nextPage, panelClass, requestStatus } from "../../Components/Collaborations/collaborationStyles";
import usePaginatedList from "../../hooks/usePaginatedList";
import useHomeReturn from "../../Routes/useHomeReturn";
import useProfileReturn from "../../Routes/useProfileReturn";
import { JobsLayout } from "../Jobs/JobsLayout";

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

export default function CollaborationRequests({ direction = "sent" }) {
  const { collaborationId } = useParams();
  const profileReturn = useProfileReturn();
  const homeReturn = useHomeReturn();
  const returnState = (profileReturn ?? homeReturn)?.state;
  const received = direction === "received" || Boolean(collaborationId);
  const [params, setParams] = useSearchParams();
  const roleId = collaborationId ? params.get("role") || undefined : undefined;
  const status = collaborationId ? params.get("status") || undefined : undefined;
  const getPage = useCallback((page, signal) => {
    if (direction === "received") return getReceivedCollaborationRequests(page, signal);
    return getCollaborationRequests(collaborationId, page, signal, { roleId, status });
  }, [direction, collaborationId, roleId, status]);
  const { pages, isLoading, isError, error, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = usePaginatedList(getPage, nextPage);
  const opening = pages[0]?.collaboration;
  const requests = [...new Map(pages.flatMap(({ data }) => data.map((request) => [request.requestId, request]))).values()];

  function filter(key, value) {
    setParams((previous) => {
      const current = new URLSearchParams(previous);
      if (value) current.set(key, value);
      else current.delete(key);
      return current;
    }, { state: returnState });
  }

  return (
    <JobsLayout backTo={collaborationId ? `/collaborations/${collaborationId}` : undefined} backLabel="Manage roles" backState={returnState}>
      <div className="mx-auto max-w-4xl space-y-5">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{received ? "Review collaboration requests" : "My collaboration requests"}</h1>
          {!collaborationId && <p className="mt-2 text-sm text-slate-300">{received ? "Review requests people sent to join your collaborations." : "Track your requests to join a collaboration."}</p>}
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
        {requests.map((request) => received
          ? <CollaborationReceivedCard key={request.requestId} request={request} role={request.role ?? opening?.roles.find((role) => role.roleId === request.roleId)} openingId={collaborationId ?? request.collaborationId} onChanged={refetch} />
          : <ApplicantCard key={request.requestId} request={request} onChanged={refetch} />)}
        {isError && <ErrorState title="Could not load requests" message={error?.response?.data?.message} height="min-h-[18rem]" onRetry={refetch} />}
        {hasNextPage && !isError && <Button onClick={fetchNextPage} loading={isFetchingNextPage} variant="primary">Load more requests</Button>}
      </div>
    </JobsLayout>
  );
}
