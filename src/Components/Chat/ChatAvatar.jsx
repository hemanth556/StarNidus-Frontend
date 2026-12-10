import { TeamOutlined, UserOutlined } from "@ant-design/icons";
import { useState } from "react";

export default function ChatAvatar({ name, photo, group, online, size = "size-11" }) {
  const [failed, setFailed] = useState(null);
  return (
    <span className={`relative block shrink-0 ${size}`}>
      <span className="grid size-full place-items-center overflow-hidden rounded-full border border-indigo-300/15 bg-indigo-400/10 font-semibold text-indigo-200">
        {photo && failed !== photo ? <img className="size-full object-cover" src={photo} alt="" onError={() => setFailed(photo)} />
          : group ? <TeamOutlined aria-hidden="true" /> : name?.trim().slice(0, 1).toUpperCase() || <UserOutlined aria-hidden="true" />}
      </span>
      {online != null && <span aria-label={online ? "Online" : "Offline"} className={`absolute right-0 bottom-0 size-3 rounded-full border-2 border-[#111521] ${online ? "bg-emerald-400" : "bg-slate-500"}`} />}
    </span>
  );
}
