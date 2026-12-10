import { listProjects } from "../../api/projects";
import usePaginatedList from "../../hooks/usePaginatedList";
import Button from "../Common/Button";
import { inputClass, nextPage } from "./collaborationStyles";

const loadPortfolio = (page, signal) => listProjects(page, signal, "published");

export default function PortfolioProjectPicker({ selected, onChange, multiple = false }) {
  const { pages, isLoading, isError, refetch, hasNextPage, isFetchingNextPage, fetchNextPage } = usePaginatedList(loadPortfolio, nextPage);
  const projects = [...new Map(pages.flatMap(({ data }) => data.map((project) => [project.postId, project]))).values()];

  function toggle(id) {
    onChange(selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]);
  }

  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 text-sm font-semibold text-slate-100">{multiple ? "Project evidence (optional, up to 3)" : "Link a published project (optional)"}</legend>
      {isLoading && <p role="status" className="text-sm text-slate-400">Loading your published projects…</p>}
      {isError && <Button onClick={refetch}>Retry loading projects</Button>}
      {!isLoading && !isError && projects.length === 0 && <p className="text-sm text-slate-400">Your published projects will appear here.</p>}
      {projects.length > 0 && (multiple ? (
        <ul className="max-h-48 space-y-1 overflow-y-auto rounded-xl border border-slate-700 p-2">
          {projects.map((project) => (
            <li key={project.postId}>
              <label className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-slate-200 hover:bg-white/5">
                <input type="checkbox" checked={selected.includes(project.postId)} onChange={() => toggle(project.postId)} disabled={selected.length >= 3 && !selected.includes(project.postId)} className="checkbox checkbox-sm checkbox-primary" />
                <span className="break-words">{project.title}</span>
              </label>
            </li>
          ))}
        </ul>
      ) : (
        <select aria-label="Link a published project" className={inputClass} value={selected[0] ?? ""} onChange={(event) => onChange(event.target.value ? [event.target.value] : [])}>
          <option value="">Choose a project</option>
          {projects.map((project) => <option key={project.postId} value={project.postId}>{project.title}</option>)}
        </select>
      ))}
      {hasNextPage && !isError && <Button onClick={fetchNextPage} loading={isFetchingNextPage}>Load more projects</Button>}
    </fieldset>
  );
}
