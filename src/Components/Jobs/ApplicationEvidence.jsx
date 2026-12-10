import { useId } from "react";
import { Link } from "react-router-dom";
import LiveProjectPreview from "../Common/LiveProjectPreview";

const linkClass = "rounded text-sm font-medium text-indigo-200 underline underline-offset-4 hover:text-white focus-visible:outline-2";

function EvidenceLinks({ title, projectUrl, portfolioProjectId, liveUrl, writeUpAvailable, reviewState }) {
  const url = URL.canParse(projectUrl) ? new URL(projectUrl) : null;
  const valid = url && ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  const showExternal = valid && (portfolioProjectId || url.hostname === "github.com");

  return (
    <div className="mt-3 flex flex-wrap items-center gap-4">
      {portfolioProjectId && writeUpAvailable !== false && <Link to={`/projects/${encodeURIComponent(portfolioProjectId)}`} state={reviewState} className={linkClass}>View project write-up</Link>}
      {portfolioProjectId && writeUpAvailable === false && <span className="text-sm text-slate-400">Project write-up unavailable</span>}
      {showExternal && <a href={url.href} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub repository</a>}
      {portfolioProjectId ? liveUrl && <LiveProjectPreview projectUrl={liveUrl} title={title} /> : valid && !showExternal && <LiveProjectPreview projectUrl={projectUrl} title={title} label="Preview project link" />}
    </div>
  );
}

function groupEvidence(projects, jobRequirements) {
  const groups = new Map();
  const jobKeysByDescription = new Map();

  for (const { _id, description } of jobRequirements) {
    const key = String(_id ?? description);
    groups.set(key, { description, projects: [] });
    jobKeysByDescription.set(description, jobKeysByDescription.has(description) ? null : key);
  }

  for (const project of projects) {
    const requirements = (project.requirements ?? []).filter((requirement) => requirement?.requirementId || requirement?.description);
    const submittedGroups = new Set();
    for (const { requirementId, description } of requirements.length ? requirements : [{ description: "Additional project evidence" }]) {
      const key = requirementId == null ? (jobKeysByDescription.get(description) ?? description) : String(requirementId);
      if (submittedGroups.has(key)) continue;
      submittedGroups.add(key);

      if (!groups.has(key)) groups.set(key, { description: description || "Submitted requirement", projects: [] });
      groups.get(key).projects.push(project);
    }
  }

  return [...groups.entries()];
}

function EvidenceProject({ project, contributionLabel, grouped, reviewState }) {
  const { title, requirements, contribution, screenshot } = project;
  const Heading = grouped ? "h5" : "h3";

  return (
    <div className={`grid min-w-0 rounded-2xl border border-slate-700/60 bg-slate-950/40 sm:grid-cols-[minmax(0,1fr)_auto] ${grouped ? "gap-3 p-3" : "gap-4 p-4"}`}>
      <div className="min-w-0">
        <Heading className="font-semibold break-words text-white">{title || "Submitted project"}</Heading>
        {!grouped && requirements?.length > 0 && (
          <div className="mt-3">
            <h4 className="text-sm font-medium text-gray-200">Requirements demonstrated</h4>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-300">
              {requirements.map(({ requirementId, description }) => <li key={requirementId ?? description} className="break-words">{description}</li>)}
            </ul>
          </div>
        )}
        <p className="mt-2 text-xs font-semibold text-slate-400">{contributionLabel}</p>
        <p className="mt-1 text-sm leading-6 break-words whitespace-pre-wrap text-slate-200">{contribution || "No contribution description available."}</p>
        <EvidenceLinks {...project} reviewState={reviewState} />
      </div>
      {screenshot?.url && <img src={screenshot.url} alt={screenshot.alt ?? ""} loading="lazy" decoding="async" referrerPolicy="no-referrer" className={`aspect-video w-full rounded-xl border border-slate-700/65 bg-slate-950 object-contain ${grouped ? "max-w-36 sm:w-28" : "sm:w-36"}`} />}
    </div>
  );
}

export default function ApplicationEvidence({ application, contributionLabel, groupByRequirement = false, jobRequirements = [], selectedRequirementId, reviewState }) {
  const headingId = useId();
  const projects = application.projects?.length ? application.projects : [{
    _id: application.applicationId,
    title: "Submitted project",
    requirements: application.requirement ? [{ description: application.requirement }] : [],
    contribution: application.contribution,
    projectUrl: application.projectUrl,
  }];

  if (groupByRequirement) {
    const groups = groupEvidence(projects, jobRequirements);
    const matchedGroup = groups.find(([key]) => key === selectedRequirementId);
    const orderedGroups = matchedGroup ? [matchedGroup, ...groups.filter((group) => group !== matchedGroup)] : groups;

    return (
      <section aria-labelledby={headingId} className="mt-5 space-y-3">
        <h3 id={headingId} className="text-lg font-semibold">Evidence by requirement</h3>
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {orderedGroups.map(([key, { description, projects: evidence }]) => (
            <section key={key} className={`min-w-0 space-y-2.5 rounded-2xl border p-3 sm:p-4 ${key === selectedRequirementId ? "border-indigo-400/60 bg-indigo-400/12" : "border-indigo-400/20 bg-indigo-400/5"}`}>
              <div className="flex flex-wrap items-start gap-2">
                <h4 className="text-sm font-semibold break-words text-indigo-100">{description}</h4>
                {key === selectedRequirementId && <span className="rounded-full bg-indigo-400/20 px-2 py-0.5 text-xs font-medium text-indigo-100">Selected requirement</span>}
              </div>
              {evidence.length === 0 && <p className="text-sm text-slate-400">No project evidence submitted.</p>}
              {evidence.map((project, index) => (
                <EvidenceProject key={project._id ?? index} project={project} contributionLabel={contributionLabel} grouped reviewState={reviewState} />
              ))}
            </section>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      {projects.map((project, index) => <EvidenceProject key={project._id ?? index} project={project} contributionLabel={contributionLabel} />)}
    </div>
  );
}
