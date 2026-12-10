import { SearchOutlined } from "@ant-design/icons";
import Button from "../Common/Button";

const control = "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-gray-400 hover:border-white/20 focus:border-indigo-400";

export default function JobSearchForm({ query, workArrangement, arrangements, onSearch, onClear, className }) {
  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSearch(fields.get("q").trim(), fields.get("workArrangement"));
  }

  return (
    <form role="search" aria-label="Find developer jobs" onSubmit={handleSubmit} className={className}>
      <div className="grid gap-3 sm:grid-cols-2 sm:items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_auto] lg:gap-4">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Job title or company</span>
          <input
            key={query}
            name="q"
            type="search"
            defaultValue={query}
            placeholder="e.g. React or Sample Studio"
            maxLength={120}
            className={control}
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Work arrangement</span>
          <select key={workArrangement} name="workArrangement" defaultValue={workArrangement} className={`${control} scheme-dark`}>
            <option value="">Any arrangement</option>
            {Object.entries(arrangements).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <Button type="submit" variant="primary" className="min-h-12 sm:col-span-2 lg:col-span-1">
          <SearchOutlined aria-hidden="true" /> Search jobs
        </Button>
      </div>

      {(query || workArrangement) && (
        <button type="button" onClick={onClear} className="mt-4 rounded text-sm font-medium text-indigo-200 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400">
          Clear filters
        </button>
      )}
    </form>
  );
}
