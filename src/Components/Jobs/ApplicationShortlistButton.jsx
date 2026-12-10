import { useState } from "react";
import { StarFilled, StarOutlined } from "@ant-design/icons";
import { updateApplicationShortlist } from "../../api/employerJobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

export default function ApplicationShortlistButton({ application, companyId, jobId, onUpdated }) {
  const { addToast } = useToast();
  const [saved, setSaved] = useState(null);
  const shortlisted = saved ?? Boolean(application.shortlisted);
  const { mutate, isPending } = useAxiosMutation({
    mutationFn: updateApplicationShortlist,
    onSuccess: (result) => {
      setSaved(result.shortlisted);
      addToast({ type: "success", message: result.shortlisted ? "Application shortlisted." : "Removed from shortlist." });
      return onUpdated(result.shortlisted);
    },
    onError: (error) => {
      addToast({ type: "error", message: error.response?.data?.message || "Could not update the shortlist." });
    },
  });

  return (
    <Button
      variant={shortlisted ? "warning" : "primary"}
      aria-pressed={shortlisted}
      loading={isPending}
      onClick={() => {
        if (!isPending) mutate({ companyId, jobId, applicationId: application.applicationId, shortlisted: !shortlisted });
      }}
    >
      {shortlisted ? <StarFilled aria-hidden="true" /> : <StarOutlined aria-hidden="true" />}
      {shortlisted ? "Shortlisted" : "Shortlist"}
    </Button>
  );
}
