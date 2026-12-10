import { useCallback, useEffect, useState } from "react";
import { findConnectionPeople, getNextConnectionPage } from "../../api/connections";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";
import ChatAvatar from "./ChatAvatar";
import ChatDialog from "./ChatDialog";

const titles = { direct: "New chat", group: "Create group", invite: "Add members" };
const labels = { direct: "Start chat", group: "Create group", invite: "Add members" };

export default function ChatContactDialog({ mode, excluded = [], maxSelected = 31, onClose, onSubmit }) {
  const single = mode === "direct";
  const [name, setName] = useState("");
  const [selected, setSelected] = useState([]);
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setQuery(input.trim()), 220);
    return () => clearTimeout(timer);
  }, [input]);

  const load = useCallback((page, signal) => findConnectionPeople({ page, query, scope: "connected", signal }), [query]);
  const { pages, isLoading, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = usePaginatedList(load, getNextConnectionPage);
  const contacts = [...new Map(pages.flatMap((page) => page.data.map((person) => [person._id, person]))).values()].filter(({ _id }) => !excluded.includes(_id));

  function toggle(id) {
    if (single) setSelected([id]);
    else setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || !selected.length) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit({ name: name.trim(), memberIds: selected });
    } catch (error) {
      setError(error.response?.data?.message || "Could not save. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ChatDialog title={titles[mode]} onClose={onClose} busy={busy}>
      <form onSubmit={submit} className="space-y-4">
        {mode === "group" && <label className="block space-y-1.5 text-sm text-slate-200"><span>Group name</span><input required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} className="min-h-11 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 text-white focus:border-indigo-400 focus:outline-none" /></label>}
        <label className="block space-y-1.5 text-sm text-slate-200"><span>Search connections</span><input type="search" value={input} maxLength={80} onChange={(event) => setInput(event.target.value)} className="min-h-11 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 text-white focus:border-indigo-400 focus:outline-none" /></label>
        <fieldset className="max-h-[min(14rem,38dvh)] min-w-0 space-y-1 overflow-y-auto overscroll-contain rounded-xl border border-white/10 p-1">
          <legend className="sr-only">Choose connections</legend>
          {isLoading && <p role="status" className="p-3 text-sm text-slate-400">Loading connections…</p>}
          {isError && <p role="alert" className="p-3 text-sm text-rose-200">Could not load connections. <button type="button" onClick={refetch} className="underline">Retry</button></p>}
          {!isLoading && !isError && !contacts.length && <p className="p-3 text-sm text-slate-400">{query ? "No matching connections." : "No connections to add on this page."}</p>}
          {contacts.map((person) => {
            const title = [person.firstName, person.lastName].filter(Boolean).join(" ") || "Developer";
            const checked = selected.includes(person._id);
            return (
              <label key={person._id} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-sm ${checked ? "bg-indigo-400/15 text-indigo-100" : "text-slate-200 hover:bg-white/5"}`}>
                <ChatAvatar name={title} photo={person.photoUrl} size="size-8" />
                <span className="min-w-0 flex-1 truncate">{title}</span>
                <input type={single ? "radio" : "checkbox"} name={single ? "contact" : undefined} checked={checked} onChange={() => toggle(person._id)} disabled={busy || (!single && !checked && selected.length >= maxSelected)} className="size-4 shrink-0 accent-indigo-400" />
              </label>
            );
          })}
          {hasNextPage && <button type="button" onClick={fetchNextPage} disabled={isFetchingNextPage} className="min-h-11 w-full text-sm text-indigo-200">{isFetchingNextPage ? "Loading…" : "Load more connections"}</button>}
        </fieldset>
        {error && <p role="alert" className="text-sm text-rose-200">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm text-slate-400">{selected.length} selected</span>
          <Button type="submit" variant="primary" loading={busy} disabled={!selected.length || (mode === "group" && !name.trim())}>{labels[mode]}</Button>
        </div>
      </form>
    </ChatDialog>
  );
}
