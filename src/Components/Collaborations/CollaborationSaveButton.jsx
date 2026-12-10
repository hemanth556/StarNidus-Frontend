import { useState } from "react";
import { BookOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { saveCollaboration } from "../../api/collaborations";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

export default function CollaborationSaveButton({ opening, onUnsave }) {
  const signedIn = useSelector((state) => state.user != null);
  const { addToast } = useToast();
  const [savedOverride, setSavedOverride] = useState(null);
  const saved = savedOverride ?? opening.saved;
  const { mutate, isPending } = useAxiosMutation({
    mutationFn: (active) => saveCollaboration(opening.postId, active),
    onSuccess: (result) => {
      setSavedOverride(result.saved);
      if (!result.saved) onUnsave?.();
    },
    onError: (error) => addToast({ type: "error", message: error.response?.data?.message || "Could not update saved collaborations." }),
  });

  if (!signedIn) return null;
  return <Button variant={saved ? "primary" : "default"} aria-pressed={Boolean(saved)} loading={isPending} onClick={() => mutate(!saved)}><BookOutlined aria-hidden="true" /> {saved ? "Saved" : "Save"}</Button>;
}
