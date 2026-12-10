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
        <div className="flex flex-wrap gap-2 sm:flex-nowrap">
          <div className="relative min-w-36 flex-1">
            <SearchOutlined aria-hidden="true" className="pointer-events-none absolute top-3.5 left-3.5 text-indigo-300" />
            <input id="connection-search" type="search" maxLength={80} value={value} onChange={(event) => setValue(event.target.value)} placeholder="Name, skill, role, or location" className={`min-h-10 w-full rounded-xl border border-white/15 bg-slate-950/65 py-2 pr-3 pl-10 text-sm text-white placeholder:text-slate-400 ${focus}`} />
          </div>
          <Button type="submit" variant="primary">Search</Button>
          {(value || query) && <Button onClick={() => { setValue(""); onSearch(""); }}>Clear</Button>}
        </div>
      </form>
      <nav aria-label="People search scope" className="flex flex-wrap gap-2">
        {scopes.map(({ value: option, label }) => (
          <Link key={option} to={connectionSearchPath(option, value.trim())} aria-current={scope === option ? "page" : undefined} className={`rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 aria-[current=page]:bg-indigo-400/15 aria-[current=page]:text-indigo-100 ${focus}`}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
