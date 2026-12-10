import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { getCollaboration } from "../../api/collaborations";
import ErrorState from "../../Components/Common/ErroeState";
import Loader from "../../Components/Common/Loader/Loader";
import PageNotFound from "../../Components/Common/PageNotFound";
import PostPhotoCarousel from "../../Components/Common/PostPhotoCarousel";
import CollaborationRole from "../../Components/Collaborations/CollaborationRole";
import CollaborationSaveButton from "../../Components/Collaborations/CollaborationSaveButton";
import DeveloperProfileLink from "../../Components/Profile/DeveloperProfileLink";
import { linkClass, panelClass } from "../../Components/Collaborations/collaborationStyles";
import useProfileReturn from "../../Routes/useProfileReturn";
import useHomeReturn from "../../Routes/useHomeReturn";
import { JobsLayout } from "../Jobs/JobsLayout";

export default function CollaborationDetails() {
  const { collaborationId } = useParams();
  return <Opening key={collaborationId} id={collaborationId} />;
}

function Opening({ id }) {
  const signedIn = useSelector((state) => state.user != null);
  const profileReturn = useProfileReturn();
  const homeReturn = useHomeReturn();
  const origin = profileReturn ?? homeReturn;
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const refresh = () => setAttempt((current) => current + 1);

  useEffect(() => {
    const controller = new AbortController();
    getCollaboration(id, controller.signal)
      .then((opening) => { if (!controller.signal.aborted) setResult({ opening, attempt }); })
      .catch((error) => { if (!controller.signal.aborted) setResult({ error, attempt }); });
    return () => controller.abort();
  }, [id, attempt]);

  const opening = result?.opening;
  const error = result?.attempt === attempt ? result.error : null;
  if (error?.response?.status === 404) return <PageNotFound />;

  return (
    <JobsLayout backTo={origin?.backTo ?? "/collaborations"} backLabel={origin?.backLabel ?? "All collaborations"} backState={origin?.backState} photoBackdrop>
      {!opening && !error && <Loader type="connections" />}
      {error && <ErrorState title="Could not load this collaboration" onRetry={refresh} height="min-h-[18rem]" />}
      {opening && (
        <article className={`mx-auto max-w-4xl space-y-6 ${panelClass}`}>
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-5xl">{opening.title}</h1>
              {opening.authorName && <DeveloperProfileLink userId={opening.ownerId} className="mt-2 inline-block text-sm text-indigo-200">{opening.authorName}</DeveloperProfileLink>}
            </div>
            {opening.own ? <Link to={`/collaborations/${id}/requests`} state={origin?.state} className="btn btn-outline rounded-xl border-indigo-400/40 text-indigo-200 hover:text-white">Review requests</Link> : <CollaborationSaveButton opening={opening} />}
          </header>
          {opening.photos?.length > 0 && <div className="overflow-hidden rounded-2xl border border-slate-700/65"><PostPhotoCarousel photos={opening.photos} /></div>}
          <p className="leading-7 break-words whitespace-pre-wrap text-slate-200">{opening.description}</p>
          {opening.project && <Link to={`/projects/${opening.project.projectId}`} className={linkClass}>View linked project: {opening.project.title}</Link>}
          <section aria-labelledby="collaboration-roles" className="space-y-4 border-t border-slate-700/65 pt-5">
            <h2 id="collaboration-roles" className="text-xl font-semibold">Roles</h2>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              {opening.roles.map((role) => <CollaborationRole key={role.roleId} role={role} openingId={id} request={opening.myRequests.find(({ roleId }) => roleId === role.roleId)} owner={opening.own} signedIn={signedIn} onChanged={refresh} />)}
            </div>
          </section>
        </article>
      )}
    </JobsLayout>
  );
}
