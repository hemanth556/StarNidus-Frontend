import { useCallback, useState } from "react";
import { ArrowRightOutlined, BookOutlined, CodeOutlined, FileTextOutlined, SolutionOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { getBlogs, getSavedBlogs } from "../../api/blogs";
import { listCollaborations } from "../../api/collaborations";
import { getProfileCollaborations } from "../../api/profile";
import { listProjects } from "../../api/projects";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";

const sectionNames = { projects: "Projects", blogs: "Blogs", collaborations: "Collaborations", collaborated: "Collaborated", saved: "Saved" };
const savedTypes = ["blogs", "projects", "collaborations"];
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300";
const nextPage = (page) => page.hasMore ? page.page + 1 : undefined;
const managePaths = { projects: "/projects/me", blogs: "/blogs/me/posts", collaborations: "/collaborations/me" };
const savedPaths = { projects: "/projects/me/saved", blogs: "/blogs/me/saved", collaborations: "/collaborations/me/saved" };

export default function ProfileWork({ profileId, profilePath, own, searchParams, reviewState }) {
  const tabs = own ? Object.keys(sectionNames) : Object.keys(sectionNames).filter((tab) => tab !== "saved");
  const tab = tabs.includes(searchParams.get("tab")) ? searchParams.get("tab") : "projects";
  const saved = tab === "saved";
  const filter = savedTypes.includes(searchParams.get("type")) ? searchParams.get("type") : "blogs";
  const kind = saved ? filter : tab;
  const query = searchParams.toString();
  const returnState = { ...reviewState, profileReturn: `${profilePath}${query ? `?${query}` : ""}` };

  return (
    <section aria-label="Profile work" className="space-y-4">
      <nav aria-label="Profile sections" className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-700/65 bg-[#10141f] p-1.5 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
        {tabs.map((name) => (
          <Link key={name} to={`${profilePath}?tab=${name}`} state={reviewState} aria-current={tab === name ? "page" : undefined} className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-center text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 aria-[current=page]:bg-indigo-500/20 aria-[current=page]:text-indigo-100 ${name === "saved" ? "col-span-2 sm:col-span-1" : ""} ${focus}`}>
            {name === "saved" && <BookOutlined aria-hidden="true" />}
            {own && managePaths[name] ? `My ${sectionNames[name].toLowerCase()}` : sectionNames[name]}
          </Link>
        ))}
      </nav>

      {saved && (
        <nav aria-label="Saved filters" className="flex flex-wrap items-center gap-2">
          {savedTypes.map((name) => (
            <Link key={name} to={`${profilePath}?tab=saved&type=${name}`} state={reviewState} aria-current={filter === name ? "page" : undefined} className={`rounded-full border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-indigo-400/50 hover:text-white aria-[current=page]:border-indigo-400/45 aria-[current=page]:bg-indigo-400/15 aria-[current=page]:text-indigo-100 ${focus}`}>
              Saved {sectionNames[name].toLowerCase()}
            </Link>
          ))}
        </nav>
      )}

      <ProfileWorkGrid key={`${profileId}-${kind}-${saved}`} profileId={profileId} kind={kind} saved={saved} own={own} returnState={returnState} />
    </section>
  );
}

function ProfileWorkGrid({ profileId, kind, saved, own, returnState }) {
  const getPage = useCallback((page, signal) => {
    if (kind === "projects") return listProjects(page, signal, saved ? "saved" : "public", saved ? undefined : profileId);
    if (kind === "collaborations") return listCollaborations(page, signal, { saved, authorId: saved ? undefined : profileId });
    if (kind === "collaborated") return getProfileCollaborations(profileId, page, signal);
    return saved ? getSavedBlogs(page, signal) : getBlogs(page, signal, profileId);
  }, [profileId, kind, saved]);
  const { pages, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage, refetch } = usePaginatedList(getPage, nextPage);
  const items = [...new Map(pages.flatMap(({ data }) => data.map((item) => [item.postId, item]))).values()];
  const participated = kind === "collaborated";
  const label = participated ? "collaborative work" : kind;
  const managePath = saved ? savedPaths[kind] : managePaths[kind];

  return (
    <div className="space-y-4" aria-busy={isLoading || isFetchingNextPage}>
      {own && managePath && (
        <div className="flex justify-end">
          <Link to={managePath} state={returnState} className={`rounded text-sm font-semibold text-indigo-200 hover:text-white ${focus}`}>
            {saved ? `Manage saved ${label}` : `Manage my ${label}`} <ArrowRightOutlined aria-hidden="true" />
          </Link>
        </div>
      )}
      {isLoading && <p role="status" className="py-10 text-center text-sm text-slate-300">Loading {label}…</p>}
      {!isLoading && !isError && items.length === 0 && (
        <ProfileWorkMessage title={participated ? "No collaborative work yet" : `No ${saved ? "saved" : "published"} ${label} yet`} message={saved ? `Save ${label} to see them here.` : undefined} />
      )}
      {items.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4" aria-label={participated ? "Collaborative work" : `${saved ? "Saved" : "Published"} ${label}`}>
          {items.map((item) => <li key={item.postId}><ProfileWorkTile item={item} kind={kind} returnState={returnState} /></li>)}
        </ul>
      )}
      {isError && <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-700 p-4"><p role="alert" className="text-sm text-slate-300">Could not load {label}.</p><Button onClick={refetch}>Try again</Button></div>}
      {hasNextPage && !isError && <div className="flex justify-center"><Button onClick={fetchNextPage} loading={isFetchingNextPage} variant="primary">{participated ? "Load more collaborations" : `Load more ${label}`}</Button></div>}
    </div>
  );
}

function ProfileWorkTile({ item, kind, returnState }) {
  const cover = item.photos?.[0];
  const [failedCover, setFailedCover] = useState(null);
  const participated = kind === "collaborated";
  const project = participated ? item.project : null;
  const target = project ? "projects" : participated ? "collaborations" : kind;
  const Icon = target === "projects" ? CodeOutlined : target === "collaborations" ? SolutionOutlined : FileTextOutlined;
  const path = `/${target}/${encodeURIComponent(project?.projectId ?? (kind === "blogs" ? item.slug : item.postId))}`;
  const tags = participated ? item.roles : item.tags;

  return (
    <Link to={path} state={returnState} className={`group block h-full overflow-hidden rounded-2xl border border-slate-700/70 bg-[#111521] transition-colors hover:border-indigo-400/50 ${focus}`}>
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden border-b border-slate-700/60 bg-linear-to-br from-indigo-950 via-slate-900 to-slate-950">
        {cover?.url && failedCover !== cover.url
          ? <img src={cover.url} alt={cover.alt ?? ""} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setFailedCover(cover.url)} className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
          : <Icon aria-hidden="true" className="text-3xl text-indigo-300/55" />}
      </div>
      <div className="space-y-1.5 p-3 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-semibold break-words text-slate-50 sm:text-base">{project?.title ?? item.title}</h3>
        {project && project.title !== item.title && <p className="line-clamp-1 text-xs text-slate-400">{item.title}</p>}
        {tags?.length > 0 && <p className="line-clamp-1 text-xs break-words text-indigo-200/80">{tags.slice(0, 2).join(" · ")}</p>}
      </div>
    </Link>
  );
}

function ProfileWorkMessage({ title, message }) {
  return (
    <div className="rounded-2xl border border-slate-700/65 bg-[#111521] p-7 text-center">
      <h2 className="font-semibold text-slate-100">{title}</h2>
      {message && <p className="mt-2 text-sm text-slate-400">{message}</p>}
    </div>
  );
}
