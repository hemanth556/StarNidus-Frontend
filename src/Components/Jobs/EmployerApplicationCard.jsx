import { useState } from "react";
import { updateEmployerApplicationStatus } from "../../api/employerJobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";
import ConfirmationModal from "../Common/ConfirmationModal";
import ApplicationEvidence from "./ApplicationEvidence";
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

export default function EmployerApplicationCard({ application, companyId, jobId }) {
  const { applicantName, applicationId, submittedAt } = application;
  const { addToast } = useToast();
  const [latestReview, setLatestReview] = useState(null);
  const [pendingStatus, setPendingStatus] = useState(null);
  const [confirmDecline, setConfirmDecline] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const listedStatusTime = new Date(application.statusChangedAt ?? 0).getTime();
  const latestStatusTime = new Date(latestReview?.statusChangedAt ?? 0).getTime();
  const current = latestReview && latestStatusTime > listedStatusTime ? latestReview : application;
  const availableActions = actionsByStatus[current.status] ?? [];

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
    <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
        <div className="min-w-0">
          <h2 className="break-words text-xl font-semibold sm:text-2xl">
            {applicantName || "Applicant unavailable"}
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Applied <time dateTime={submittedAt}>{dateFormat.format(new Date(submittedAt))}</time>
          </p>
        </div>
        <div role="status" className="space-y-2">
          <ApplicationStatusBadge status={current.status} />
          {emailDelivery && <p className="text-sm text-gray-400">{emailDelivery}</p>}
        </div>
      </header>
      <ApplicationEvidence application={application} contributionLabel="Candidate’s contribution" />
      {current.interview && <InterviewDetails interview={current.interview} />}

      {errorMessage && !inviteOpen && (
        <p role="alert" className="mt-4 text-sm text-red-300">
          {errorMessage}
        </p>
      )}

      {availableActions.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3 border-t border-white/10 pt-4">
          {availableActions.map((status) => (
            <Button
              key={status}
              variant={actions[status].variant}
              disabled={isPending}
              loading={isPending && pendingStatus === status && status === "in_review"}
              onClick={() => startAction(status)}
            >
              {actions[status].label}
            </Button>
          ))}
        </div>
      )}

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
