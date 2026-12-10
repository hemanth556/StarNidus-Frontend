import { ArrowRightOutlined } from "@ant-design/icons";
import { createElement } from "react";
import { Link } from "react-router-dom";
import usePaginatedList from "../../hooks/usePaginatedList";
import { focus } from "../../Pages/Jobs/JobsLayout";
import Button from "../Common/Button";

const firstPageOnly = () => undefined;
const skeletons = ["first", "second"];

export default function HomeSection({ id, title, browseLabel, to, Icon, getPage, emptyText, renderItem, getItemKey }) {
  const { pages, isLoading, isError, refetch } = usePaginatedList(getPage, firstPageOnly);
  const items = pages[0]?.data.slice(0, 2) ?? [];

  return (
    <section aria-labelledby={id} aria-busy={isLoading} className="min-w-0 space-y-4 rounded-3xl border border-white/10 bg-slate-900/50 p-4 sm:p-6">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id={id} className="flex items-center gap-3 text-xl font-semibold tracking-tight sm:text-2xl">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-400/10 text-base text-indigo-200">{createElement(Icon)}</span>
          {title}
        </h2>
        <Link to={to} className={`inline-flex items-center gap-2 rounded text-sm font-medium text-indigo-200 hover:text-white ${focus}`}>
          {browseLabel} <ArrowRightOutlined aria-hidden="true" />
        </Link>
      </header>
      {isLoading ? (
        <div role="status" aria-label={`Loading ${title.toLowerCase()}`} className="space-y-3">
          {skeletons.map((key) => <div key={key} aria-hidden="true" className="min-h-28 rounded-2xl border border-white/5 bg-white/5 motion-safe:animate-pulse" />)}
        </div>
      ) : isError ? (
        <div className="flex min-h-28 flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 px-4 py-3">
          <p role="alert" className="text-sm text-slate-300">Could not load {title.toLowerCase()}.</p>
          <Button variant="primary" className="btn-sm" onClick={refetch}>Retry</Button>
        </div>
      ) : items.length === 0 ? (
        <p className="flex min-h-28 items-center rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm text-slate-400">{emptyText}</p>
      ) : (
        <ul className="space-y-3">{items.map((item) => <li key={getItemKey(item)}>{renderItem(item)}</li>)}</ul>
      )}
    </section>
  );
}
