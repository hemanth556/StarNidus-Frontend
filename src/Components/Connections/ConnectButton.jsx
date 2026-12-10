import { UserAddOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { sendConnectionRequest } from "../../api/connections";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import { recordConnectionStatus } from "../../Store/connectionRequestSlice";
import Button from "../Common/Button";

export default function ConnectButton({ personId, status = "none", compact = false }) {
  const { addToast } = useToast();
  const dispatch = useDispatch();
  const viewerId = useSelector((state) => state.user?._id);
  const cached = useSelector((state) => state.connectionRequests[viewerId]?.[personId]);
  const current = status === "none" ? cached ?? status : status;
  const saveStatus = (next) => {
    if (viewerId && next) dispatch(recordConnectionStatus({ viewerId, personId, status: next }));
  };
  const { mutate, isPending } = useAxiosMutation({
    mutationFn: sendConnectionRequest,
    onSuccess: (data) => {
      saveStatus(data.connectionStatus);
      addToast({ type: "success", message: "Connection request sent." });
    },
    onError: (error) => {
      const data = error.response?.data;
      saveStatus(data?.connectionStatus);
      addToast({ type: "error", message: data?.message || "Could not send the connection request." });
    },
  });

  if (!personId || current === "unavailable" || (compact && ["connected", "request_sent"].includes(current))) return null;
  if (current === "request_received") {
    return <Link to="/requests/connections" className={`shrink-0 rounded-lg border border-indigo-400/40 px-3 font-medium text-indigo-200 hover:bg-indigo-400/10 focus-visible:outline-2 ${compact ? "py-1.5 text-xs" : "py-2 text-sm"}`}>{compact ? "Respond" : "Respond in Requests"}</Link>;
  }
  if (current === "connected" || current === "request_sent") {
    return <span role="status" className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">{current === "connected" ? "Connected" : "Request sent"}</span>;
  }
  return (
    <Button type="button" variant="primary" loading={isPending} disabled={isPending} onClick={() => mutate(personId)} className={compact ? "btn-sm shrink-0 border-indigo-400/35 bg-indigo-400/[0.08] text-xs text-indigo-200" : ""}>
      <span className="inline-flex items-center gap-2"><UserAddOutlined /> Connect</span>
    </Button>
  );
}
