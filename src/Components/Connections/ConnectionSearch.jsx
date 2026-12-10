import { SearchOutlined } from "@ant-design/icons";
import { useState } from "react";
import { Link } from "react-router-dom";
import { focus, panel } from "../../Pages/Jobs/JobsLayout";
import connectionSearchPath from "../../Routes/connectionSearchPath";
import Button from "../Common/Button";

const scopes = [
  { value: "connected", label: "Connected" },
  { value: "discover", label: "Discover developers" },
];

export default function ConnectionSearch({ scope, query, onSearch }) {
  const [value, setValue] = useState(query);
  return (
    <div className={`space-y-4 p-4 sm:p-6 ${panel}`}>
      <form role="search" onSubmit={(event) => {
        event.preventDefault();
        onSearch(value.trim());
      }}>
        <label htmlFor="connection-search" className="mb-2 block text-sm font-medium text-slate-100">Search people</label>
        <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="relative min-w-0">
            <SearchOutlined aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 text-indigo-300" />
            <input id="connection-search" type="search" maxLength={80} value={value} onChange={(event) => setValue(event.target.value)} placeholder="Name, skill, role, or location" className={`min-h-11 w-full rounded-xl border border-white/15 bg-slate-950/65 py-2 pr-3 pl-10 text-sm text-white placeholder:text-slate-400 ${focus}`} />
          </div>
          <div className="flex gap-2">
            <Button type="submit" variant="primary" className="min-h-11 flex-1">Search</Button>
            {(value || query) && <Button className="min-h-11 flex-1" onClick={() => { setValue(""); onSearch(""); }}>Clear</Button>}
          </div>
        </div>
      </form>
      <nav aria-label="People search scope" className="flex flex-wrap gap-2">
        {scopes.map(({ value: option, label }) => (
          <Link key={option} to={connectionSearchPath(option, value.trim())} aria-current={scope === option ? "page" : undefined} className={`flex min-h-11 flex-auto items-center justify-center rounded-xl px-2 text-center text-sm font-medium text-slate-300 hover:bg-white/5 aria-[current=page]:bg-indigo-400/15 aria-[current=page]:text-indigo-100 sm:flex-none sm:px-3 ${focus}`}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
