import { useEffect, useRef, useState } from "react";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import { useLocation } from "react-router-dom";
import { updateEmployerApplicationStatus } from "../../api/employerJobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";
import ConfirmationModal from "../Common/ConfirmationModal";
import CandidateProfileSummary, { CandidateProfileDetails } from "../Profile/CandidateProfileSummary";
import ApplicationEvidence from "./ApplicationEvidence";
import ApplicationCoverage from "./ApplicationCoverage";
import ApplicationShortlistButton from "./ApplicationShortlistButton";
import ApplicationStatusBadge from "./ApplicationStatusBadge";
import InterviewDetails from "./InterviewDetails";
import InterviewInviteDialog from "./InterviewInviteDialog";

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });
const actions = {
  in_review: { label: "Mark in review", variant: "primary", message: "Application marked in review." },
  interview_invited: { label: "Invite to interview", variant: "success", message: "Interview invitation saved." },
  declined: { label: "Decline", variant: "error", message: "Application declined." },
};
const actionsByStatus = {
  submitted: ["in_review", "interview_invited", "declined"],
  in_review: ["interview_invited", "declined"],
  interview_invited: ["declined"],
};
const deliveryLabels = { queued: "Email queued", sent: "Email sent", failed: "Email delivery failed" };

export default function EmployerApplicationCard({ application, companyId, jobId, jobRequirements, selectedRequirementId, page, onShortlistUpdated }) {
  const { applicantName, applicationId, submittedAt, candidate } = application;
  const { pathname, search, hash } = useLocation();
  const card = useRef(null);
  const anchor = `application-${applicationId}`;
  const evidenceId = `${anchor}-evidence`;
  const reviewState = { hiringReviewReturn: `${pathname}${search}#${anchor}`, hiringReviewPage: page };
  const { addToast } = useToast();
  const [disclosure, setDisclosure] = useState(null);
  const [latestReview, setLatestReview] = useState(null);
  const [pendingStatus, setPendingStatus] = useState(null);
  const [confirmDecline, setConfirmDecline] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const listedStatusTime = new Date(application.statusChangedAt ?? 0).getTime();
  const latestStatusTime = new Date(latestReview?.statusChangedAt ?? 0).getTime();
  const current = latestReview && latestStatusTime > listedStatusTime ? latestReview : application;
  const availableActions = actionsByStatus[current.status] ?? [];
  const expanded = disclosure?.hash === hash ? disclosure.expanded : hash === `#${anchor}`;

  useEffect(() => {
    if (hash === `#${anchor}`) card.current?.scrollIntoView({ block: "start" });
  }, [anchor, hash]);

  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: updateEmployerApplicationStatus,
    onSuccess: (review) => {
      setLatestReview(review);
      setConfirmDecline(false);
      setInviteOpen(false);
      const delivery = deliveryLabels[review.emailDeliveryStatus];
      addToast({
        type: "success",
        message: delivery ? `${actions[review.status].message} ${delivery}.` : actions[review.status].message,
      });
    },
    onError: (requestError) => {
      const currentReview = requestError.response?.data?.application;
      if (currentReview) {
        setLatestReview(currentReview);
        setInviteOpen(false);
      }
      setConfirmDecline(false);
      addToast({
        type: "error",
        message: requestError.response?.data?.message || "Could not update the application status.",
      });
    },
  });

  function updateStatus(status, interview) {
    if (isPending) return;
    setPendingStatus(status);
    mutate({ companyId, jobId, applicationId, status, expectedStatus: current.status, interview });
  }

  function startAction(status) {
    if (status === "declined") setConfirmDecline(true);
    else if (status === "interview_invited") {
      setPendingStatus(null);
      setInviteOpen(true);
    } else updateStatus(status);
  }

  const errorMessage = error && (error.response?.data?.message || "Could not update the application status.");
  const emailDelivery = deliveryLabels[current.emailDeliveryStatus];

  return (
    <article id={anchor} ref={card} className="scroll-mt-20 rounded-3xl border border-white/10 bg-[#111521] p-4 shadow-xl shadow-black/20 sm:p-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CandidateProfileSummary candidate={candidate} fallbackName={applicantName} profileState={reviewState} />
        <div className="flex flex-wrap items-center justify-between gap-3 sm:shrink-0 sm:justify-end">
          <div className="space-y-1 sm:text-right">
            <div role="status" className="space-y-1">
              <ApplicationStatusBadge status={current.status} />
              {emailDelivery && <p className="text-xs text-slate-400">{emailDelivery}</p>}
            </div>
            {submittedAt && <p className="text-xs text-slate-400">Applied <time dateTime={submittedAt}>{dateFormat.format(new Date(submittedAt))}</time></p>}
          </div>
          <Button
            variant="primary"
            aria-expanded={expanded}
            aria-controls={evidenceId}
            onClick={() => setDisclosure({ hash, expanded: !expanded })}
          >
            {expanded ? "Hide evidence" : "Show evidence"}
            {expanded ? <UpOutlined aria-hidden="true" /> : <DownOutlined aria-hidden="true" />}
          </Button>
        </div>
      </header>
      <div id={evidenceId} hidden={!expanded} className="mt-4 border-t border-slate-700/65 pt-4">
        {expanded && (
          <>
            <CandidateProfileDetails candidate={candidate} />
            <ApplicationCoverage coverage={application.coverage} showMissing={!jobRequirements?.length} />
            <ApplicationEvidence application={application} contributionLabel="Candidate’s contribution" groupByRequirement jobRequirements={jobRequirements} selectedRequirementId={selectedRequirementId} reviewState={reviewState} />
            {current.interview && <InterviewDetails interview={current.interview} />}
            {errorMessage && !inviteOpen && <p role="alert" className="mt-4 text-sm text-red-300">{errorMessage}</p>}
          </>
        )}

        <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-700/65 pt-5">
          <ApplicationShortlistButton application={application} companyId={companyId} jobId={jobId} onUpdated={onShortlistUpdated} />
          {availableActions.map((status) => (
            <Button key={status} variant={actions[status].variant} disabled={isPending} loading={isPending && pendingStatus === status && status === "in_review"} onClick={() => startAction(status)}>
              {actions[status].label}
            </Button>
          ))}
        </div>
      </div>

      <ConfirmationModal
        isOpen={confirmDecline}
        title="Decline this application?"
        message="A standard decline email will be queued, and the candidate will see the decision in My Applications."
        confirmText="Decline application"
        onConfirm={() => updateStatus("declined")}
        onCancel={() => { if (!isPending) setConfirmDecline(false); }}
        loading={isPending}
      />
      {inviteOpen && (
        <InterviewInviteDialog
          onSubmit={(interview) => updateStatus("interview_invited", interview)}
          onCancel={() => setInviteOpen(false)}
          isPending={isPending}
          error={pendingStatus === "interview_invited" ? errorMessage : null}
        />
      )}
    </article>
  );
}
