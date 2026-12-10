import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { JobsLayout, focus } from "../../Pages/Jobs/JobsLayout";
import connectionSearchPath from "../../Routes/connectionSearchPath";
import ConnectionResults from "./ConnectionResults";
import ConnectionSearch from "./ConnectionSearch";

export default function MyConnections() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const scope = params.get("scope") === "discover" ? "discover" : "connected";
  const query = (params.get("q") ?? "").slice(0, 80).trim();

  return (
    <JobsLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Connections</h1>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">Find someone in your network or meet developers through their work.</p>
          </div>
          <Link to="/requests" className={`rounded-xl border border-indigo-400/35 px-4 py-2 text-sm font-semibold text-indigo-200 hover:bg-indigo-500/15 ${focus}`}>View requests</Link>
        </header>
        <ConnectionSearch key={query} scope={scope} query={query} onSearch={(value) => navigate(connectionSearchPath(scope, value))} />
        <ConnectionResults key={`${scope}:${query}`} scope={scope} query={query} />
      </div>
    </JobsLayout>
  );
}
