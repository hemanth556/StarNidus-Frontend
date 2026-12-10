import { UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useSelector } from "react-redux";
import ConnectButton from "../Connections/ConnectButton";
import DeveloperProfileLink from "../Profile/DeveloperProfileLink";

export default function ContentCardAuthor({ userId, name, photoUrl, status, subtitle, className = "px-4 pt-4 sm:px-6 sm:pt-5" }) {
  const viewerId = useSelector((state) => state.user?._id);
  const [failedPhoto, setFailedPhoto] = useState(null);
  const showConnect = viewerId && userId && viewerId !== userId && status != null;

  return (
    <div className={`flex items-start justify-between gap-3 ${className}`}>
      <DeveloperProfileLink userId={userId} className="inline-flex min-w-0 items-center gap-3 text-sm font-semibold text-white">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-950 text-indigo-200 ring-1 ring-indigo-300/25">
          {photoUrl && photoUrl !== failedPhoto
            ? <img src={photoUrl} alt="" loading="lazy" onError={() => setFailedPhoto(photoUrl)} className="size-full object-cover" />
            : <UserOutlined />}
        </span>
        <span className="min-w-0">
          <span className="block truncate">{name || "Author unavailable"}</span>
          {subtitle && <span className="block truncate text-xs font-normal text-slate-400">{subtitle}</span>}
        </span>
      </DeveloperProfileLink>
      {showConnect && <ConnectButton personId={userId} status={status} compact />}
    </div>
  );
}
