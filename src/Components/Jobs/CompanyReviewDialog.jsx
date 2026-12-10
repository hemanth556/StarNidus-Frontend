import { useEffect, useId, useRef, useState } from "react";
import { reviewCompany } from "../../api/companyVerification";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

const decisions = {
  verified: { label: "Approve company", message: "Company verified. The requester can now post jobs." },
  changes_requested: { label: "Request changes", message: "Changes requested." },
  rejected: { label: "Reject request", message: "Company request rejected." },
};

export default function CompanyReviewDialog({ company, onReviewed, onCancel }) {
  const dialog = useRef(null);
  const titleId = useId();
  const reasonId = useId();
  const [decision, setDecision] = useState("");
  const [reasonError, setReasonError] = useState("");
  const { addToast } = useToast();
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: reviewCompany,
    onSuccess: ({ verificationStatus }) => {
      addToast({ type: "success", message: decisions[verificationStatus].message });
      onReviewed();
    },
  });
  const isStale = error?.response?.status === 409;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;
    const reason = new FormData(event.currentTarget).get("reason").trim();
    if (!reason) {
      setReasonError("Enter a reason for the requester.");
      return;
    }

    setReasonError("");
    mutate({ companyId: company._id, decision, reason, expectedUpdatedAt: company.updatedAt });
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onCancel();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-gray-950 p-4 text-white shadow-2xl backdrop:bg-black/70 sm:p-8"
    >
      <h2 id={titleId} className="break-words text-2xl font-semibold">Review {company.legalName}</h2>
      <form onSubmit={handleSubmit} className="mt-5">
        <fieldset className="space-y-4" disabled={isPending}>
          <label className="block space-y-2 text-sm">
            <span className="font-medium text-gray-200">Decision</span>
            <select
              required
              value={decision}
              onChange={(event) => setDecision(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            >
              <option value="" disabled className="bg-gray-950">Choose a decision</option>
              {Object.entries(decisions).map(([value, { label }]) => (
                <option key={value} value={value} className="bg-gray-950">{label}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-2 text-sm">
            <span className="font-medium text-gray-200">Reason</span>
            <span id={reasonId} className="block text-gray-400">The requester can see this feedback.</span>
            <textarea
              name="reason"
              rows={4}
              maxLength={1000}
              required
              aria-describedby={reasonId}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-indigo-400"
            />
          </label>
        </fieldset>

        {(reasonError || error) && (
          <p role="alert" className="mt-4 text-sm text-red-300">
            {reasonError || error.response?.data?.message || "Could not save the review."}
          </p>
        )}

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button onClick={onCancel} disabled={isPending}>Cancel</Button>
          {isStale && <Button onClick={onReviewed} disabled={isPending}>Reload queue</Button>}
          <Button type="submit" variant={decision === "rejected" ? "error" : "primary"} loading={isPending}>
            {decisions[decision]?.label ?? "Save decision"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
