import { useNavigate, useSearchParams } from "react-router-dom";
import { JobsLayout } from "../../Pages/Jobs/JobsLayout";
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
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Connections</h1>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">Find someone in your network or meet developers through their work.</p>
        </header>
        <ConnectionSearch key={query} scope={scope} query={query} onSearch={(value) => navigate(connectionSearchPath(scope, value))} />
        <ConnectionResults key={`${scope}:${query}`} scope={scope} query={query} />
      </div>
    </JobsLayout>
  );
}
