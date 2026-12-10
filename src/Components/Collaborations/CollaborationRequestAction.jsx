import { useState } from "react";
import { updateCollaborationRequest } from "../../api/collaborations";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";
import BlogPostDialog from "../Blogs/BlogPostDialog";

const labels = {
  accept: { label: "Accept request", message: "Request accepted." },
  decline: { label: "Decline request", message: "Request declined." },
  withdraw: { label: "Withdraw request", message: "Request withdrawn." },
  leave: { label: "Leave role", message: "The spot has been released." },
};

export default function CollaborationRequestAction({ openingId, requestId, action, owner, disabled, onChanged }) {
  const [confirm, setConfirm] = useState(false);
  const { addToast } = useToast();
  const label = owner && action === "leave" ? "Mark as left" : labels[action].label;
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: () => updateCollaborationRequest(openingId, requestId, action),
    onSuccess: () => {
      setConfirm(false);
      addToast({ type: "success", message: labels[action].message });
      onChanged();
    },
    onError: (requestError) => {
      if (action !== "leave") addToast({ type: "error", message: requestError.response?.data?.message || "Could not update the request." });
    },
  });

  return (
    <>
      <Button variant={action === "accept" ? "success" : action === "leave" ? "error" : "default"} disabled={disabled} loading={isPending} onClick={() => action === "leave" ? setConfirm(true) : mutate()}>{label}</Button>
      {confirm && (
        <BlogPostDialog heading={owner ? "Mark this team member as left?" : "Leave this role?"} confirmText={label} variant="error" loading={isPending} error={error && (error.response?.data?.message || "Could not release the spot.")} onConfirm={() => mutate()} onCancel={() => setConfirm(false)}>
          This frees one spot. If the role is filled, it will reopen automatically.
        </BlogPostDialog>
      )}
    </>
  );
}
