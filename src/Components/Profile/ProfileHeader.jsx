import { createElement, useRef, useState } from "react";
import { EditOutlined, GithubOutlined, GlobalOutlined, LinkedinOutlined, UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const statsItems = [
  { key: "connections", label: "Connections" },
  { key: "projects", label: "Projects" },
  { key: "blogs", label: "Blogs" },
  { key: "collaborations", label: "Collaborations" },
];

const linkItems = [
  { key: "github", label: "GitHub", Icon: GithubOutlined },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinOutlined },
  { key: "portfolio", label: "Portfolio", Icon: GlobalOutlined },
];

function externalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const text = value.trim();
  const address = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
  if (!URL.canParse(address)) return null;
  const url = new URL(address);
  return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
}

function ProfilePhoto({ photo, name }) {
  const dialog = useRef(null);
  const [failedUrl, setFailedUrl] = useState(null);
  const source = typeof photo === "string" && /^\/(?![/\\])/.test(photo) ? photo : externalUrl(photo);
  const frame = "grid size-24 place-items-center overflow-hidden rounded-full border-4 border-[#111521] bg-slate-800 text-indigo-200 ring-1 ring-indigo-300/45 sm:size-32";

  if (!source || failedUrl === source) return <span aria-hidden="true" className={frame}><UserOutlined className="text-3xl" /></span>;

  return (
    <>
      <button type="button" onClick={() => dialog.current.showModal()} aria-label={`Enlarge ${name}’s profile photo`} className={`${frame} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300`}>
        <img className="size-full object-cover" src={source} alt="" onError={() => setFailedUrl(source)} />
      </button>
      <dialog ref={dialog} aria-label={`${name}’s profile photo`} className="m-auto max-h-[92dvh] max-w-[92vw] rounded-2xl border border-white/15 bg-slate-950 p-3 text-white backdrop:bg-black/80">
        <div className="flex flex-col items-end gap-3">
          <button type="button" onClick={() => dialog.current.close()} className="rounded-lg border border-slate-600 px-3 py-1.5 text-sm hover:bg-slate-800">Close</button>
          <img className="max-h-[75dvh] rounded-xl object-contain" src={source} alt={name} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export default function ProfileHeader({ profile, stats, own, profilePath, reviewState, action }) {
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ") || "Developer";
  const skills = [...new Set((profile.skills ?? []).filter(Boolean))];

  return (
    <header className="overflow-hidden rounded-3xl border border-slate-700/65 bg-[#111521] shadow-xl shadow-black/20">
      <div aria-hidden="true" className="relative h-24 bg-linear-to-br from-indigo-800/80 via-[#20264b] to-cyan-950 sm:h-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_76%_10%,rgba(106,209,255,0.32),transparent_57%),repeating-linear-gradient(135deg,transparent_0,transparent_18px,rgba(255,255,255,0.04)_19px,transparent_20px)]" />
      </div>
      <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="flex min-w-0 flex-wrap items-start gap-4 sm:flex-nowrap sm:gap-6">
          <div className="-mt-10 shrink-0 sm:-mt-12"><ProfilePhoto photo={profile.photoUrl} name={name} /></div>
          <div className="min-w-0 flex-1 pt-4 sm:pt-5">
            <h1 className="text-2xl font-semibold tracking-tight break-words sm:text-4xl">{name}</h1>
            <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm break-words text-slate-300">
              <span>{profile.role || "Developer"}</span>
              {profile.location && <span className="text-slate-400">{profile.location}</span>}
            </p>
          </div>
          {own && (
            <Link to="/edit-profile" className="absolute right-5 -top-12 inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-slate-950/80 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-900 focus-visible:outline-2 sm:relative sm:top-auto sm:right-auto sm:mt-5">
              <EditOutlined aria-hidden="true" /> Edit profile
            </Link>
          )}
          {action && <div className="flex w-full items-center empty:hidden sm:mt-5 sm:w-auto">{action}</div>}
        </div>

        <ul aria-label="Profile activity" className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-700/60 sm:grid-cols-4">
          {statsItems.map(({ key, label }) => {
            const to = key === "connections" ? (own ? "/connections" : null) : `${profilePath}?tab=${key}`;
            const item = <><span className="text-xl font-semibold tabular-nums text-white sm:text-2xl">{(stats[key] ?? 0).toLocaleString()}</span><span className="text-xs font-medium text-slate-300 sm:text-sm">{label}</span></>;

            return (
              <li key={key} className="min-w-0 bg-[#101421]">
                {to ? <Link to={to} state={key === "connections" ? undefined : reviewState} className="flex flex-col gap-1 px-4 py-3 hover:bg-indigo-400/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-300">{item}</Link>
                  : <div className="flex flex-col gap-1 px-4 py-3">{item}</div>}
              </li>
            );
          })}
        </ul>

        {profile.about?.trim() && <p className="mt-5 max-w-3xl leading-7 break-words whitespace-pre-wrap text-slate-200">{profile.about}</p>}
        {skills.length > 0 && (
          <ul aria-label="Skills" className="mt-4 flex flex-wrap gap-2">
            {skills.map((skill) => <li key={skill} className="max-w-full rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs font-medium break-words text-indigo-200">{skill}</li>)}
          </ul>
        )}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 empty:hidden">
          {linkItems.map(({ key, label, Icon }) => {
            const href = externalUrl(profile[key]);
            return href && <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded text-sm font-medium text-slate-300 hover:text-indigo-200 focus-visible:outline-2">{createElement(Icon, { "aria-hidden": true })} {label}</a>;
          })}
        </div>
      </div>
    </header>
  );
}
