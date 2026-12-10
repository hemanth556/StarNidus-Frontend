import { UserOutlined } from "@ant-design/icons";
import { useCallback } from "react";
import { Link } from "react-router-dom";
import { findConnectionPeople, getNextConnectionPage } from "../../api/connections";
import usePaginatedList from "../../hooks/usePaginatedList";
import { focus, panel } from "../../Pages/Jobs/JobsLayout";
import connectionSearchPath from "../../Routes/connectionSearchPath";
import Button from "../Common/Button";
import EmptyState from "../Common/EmptyState";
import ErrorState from "../Common/ErroeState";
import Loader from "../Common/Loader/Loader";
import DeveloperProfileLink from "../Profile/DeveloperProfileLink";
import StartChatButton from "../Chat/StartChatButton";
import ConnectButton from "./ConnectButton";

function PersonCard({ person, discover }) {
  const name = [person.firstName, person.lastName].filter(Boolean).join(" ") || "Developer";
  const skills = [...new Set(person.skills ?? [])].filter(Boolean).slice(0, 5);

  return (
    <li className={`flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap sm:p-5 ${panel}`}>
      <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-950 text-indigo-200 sm:size-14" aria-hidden="true">
        <UserOutlined />
        {person.photoUrl && <img src={person.photoUrl} alt="" loading="lazy" onError={(event) => { event.currentTarget.hidden = true; }} className="absolute inset-0 size-full object-cover" />}
      </div>
      <div className="min-w-0 flex-1">
        <h2 className="text-lg font-semibold break-words"><DeveloperProfileLink userId={person._id}>{name}</DeveloperProfileLink></h2>
        <p className="mt-0.5 text-sm break-words text-slate-400">{[person.role || "Developer", person.location].filter(Boolean).join(" · ")}</p>
        {skills.length > 0 && (
          <ul aria-label="Skills" className="mt-2 flex flex-wrap gap-1.5">
            {skills.map((skill) => <li key={skill} className="max-w-full rounded-full bg-indigo-400/10 px-2.5 py-1 text-xs break-words text-indigo-200">{skill}</li>)}
          </ul>
        )}
      </div>
      {discover ? <ConnectButton personId={person._id} status={person.connectionStatus} /> : <StartChatButton personId={person._id} />}
    </li>
  );
}

export default function ConnectionResults({ scope, query }) {
  const discover = scope === "discover";
  const getPage = useCallback((page, signal) => findConnectionPeople({ page, scope, query, signal }), [scope, query]);
  const { pages, isLoading, isError, isFetchingNextPage, hasNextPage, refetch, fetchNextPage } = usePaginatedList(getPage, getNextConnectionPage);
  const people = pages.flatMap((page) => page.data);
  const total = pages[0]?.total ?? 0;

  if (isLoading) return <Loader type="connections" />;
  if (isError && !people.length) return <ErrorState title="Could not load people" onRetry={refetch} height="min-h-[16rem]" />;
  if (!people.length) {
    return (
      <div className="space-y-4 text-center">
        <EmptyState title={query ? "No people match your search" : discover ? "No developers to discover" : "No connections yet"} message={query ? "Try a different name, skill, role, or location." : discover ? "Check back as more developers join." : "Discover developers and send a connection request."} />
        {!discover && <Link to={connectionSearchPath("discover", query)} className={`rounded text-sm font-semibold text-indigo-200 hover:underline ${focus}`}>Search Discover developers</Link>}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p role="status" className="text-sm text-slate-400">{total.toLocaleString()} {total === 1 ? "person" : "people"}</p>
      <ul aria-label={discover ? "Developers to discover" : "Your connections"} className="space-y-3">
        {people.map((person) => <PersonCard key={person._id} person={person} discover={discover} />)}
      </ul>
      {isError && <ErrorState title="Could not load more people" onRetry={refetch} height="min-h-[12rem]" />}
      {hasNextPage && !isError && (
        <div className="flex justify-center pt-2"><Button variant="primary" loading={isFetchingNextPage} onClick={fetchNextPage}>Load more people</Button></div>
      )}
    </div>
  );
}
