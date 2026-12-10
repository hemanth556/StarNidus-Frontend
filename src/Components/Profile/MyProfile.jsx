import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useParams, useSearchParams } from "react-router-dom";
import { getProfileOverview } from "../../api/profile";
import { JobsLayout } from "../../Pages/Jobs/JobsLayout";
import useHiringReviewReturn from "../../Routes/useHiringReviewReturn";
import { getProfileOrigin } from "../../Routes/profileOrigin";
import ConnectButton from "../Connections/ConnectButton";
import ErrorState from "../Common/ErroeState";
import Loader from "../Common/Loader/Loader";
import PageNotFound from "../Common/PageNotFound";
import ProfileExperience from "./ProfileExperience";
import ProfileHeader from "./ProfileHeader";
import ProfileWork from "./ProfileWork";

export default function MyProfile() {
  const viewerId = useSelector((state) => state.user?._id);
  const { userId } = useParams();
  const [searchParams] = useSearchParams();
  const profileId = (userId ?? viewerId)?.toLowerCase();
  const own = Boolean(profileId && profileId === viewerId?.toLowerCase());

  if (!profileId) return <PageNotFound />;

  return <DeveloperProfile key={profileId} profileId={profileId} own={own} searchParams={searchParams} />;
}

function DeveloperProfile({ profileId, own, searchParams }) {
  const review = useHiringReviewReturn();
  const { state } = useLocation();
  const origin = getProfileOrigin(state?.profileOrigin);
  const returnTo = review ?? origin;
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    getProfileOverview(profileId, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResponse({ attempt, data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResponse({ attempt, error });
      });

    return () => controller.abort();
  }, [profileId, attempt]);

  const current = response?.attempt === attempt ? response : null;
  if (current?.error?.response?.status === 404) return <PageNotFound />;

  const profilePath = own ? "/profile" : `/profile/${encodeURIComponent(profileId)}`;

  return (
    <JobsLayout backTo={returnTo?.backTo ?? (own ? "/home" : "/connections")} backLabel={returnTo?.backLabel ?? (own ? "Home" : "Connections")} backState={returnTo?.backState}>
      <div className="mx-auto max-w-5xl space-y-5">
        {!current && <Loader type="connections" />}
        {current?.error && <ErrorState title="Could not load this profile" height="min-h-[18rem]" onRetry={() => setAttempt((value) => value + 1)} />}
        {current?.data && (
          <>
            <ProfileHeader profile={current.data.profile} stats={current.data.stats} own={own} profilePath={profilePath} reviewState={returnTo?.state} action={!own && <ConnectButton personId={profileId} status={current.data.connectionStatus} />} />
            <ProfileExperience experience={current.data.profile.experience} />
            <ProfileWork profileId={profileId} profilePath={profilePath} own={own} searchParams={searchParams} reviewState={returnTo?.state} />
          </>
        )}
      </div>
    </JobsLayout>
  );
}
