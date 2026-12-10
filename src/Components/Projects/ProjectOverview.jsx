import BlogMarkdown from "../Blogs/BlogMarkdown";
import PostPhotoCarousel from "../Common/PostPhotoCarousel";
import DeveloperProfileLink from "../Profile/DeveloperProfileLink";

export default function ProjectOverview({ project, preview = false }) {
  const { title, problem, solution, techStack, features, body, screenshots } = project;

  return (
    <div className="min-w-0 space-y-6">
      <header className="space-y-3">
        {preview ? <h2 className="font-serif text-3xl break-words">{title || "Project preview"}</h2> : <h1 className="text-4xl font-semibold tracking-tight break-words sm:text-5xl">{title}</h1>}
        {project.authorName && <DeveloperProfileLink userId={project.authorId} className="text-sm text-indigo-200">{project.authorName}</DeveloperProfileLink>}
        {techStack?.length > 0 && (
          <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
            {techStack.map((tech) => <li key={tech} className="max-w-full rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 text-xs break-words text-indigo-200">{tech}</li>)}
          </ul>
        )}
      </header>
      {screenshots?.length > 0 && (
        <section aria-label="Project screenshots" className="overflow-hidden rounded-2xl border border-slate-700/65">
          <PostPhotoCarousel photos={screenshots} />
        </section>
      )}
      {problem && <ProjectSection title="The problem"><p className="whitespace-pre-wrap">{problem}</p></ProjectSection>}
      {solution && <ProjectSection title="The solution"><p className="whitespace-pre-wrap">{solution}</p></ProjectSection>}
      {features?.length > 0 && (
        <ProjectSection title="Features"><ul className="ml-5 list-disc space-y-1">{features.map((item) => <li key={item}>{item}</li>)}</ul></ProjectSection>
      )}
      {body && <ProjectSection title="Project flow and description"><BlogMarkdown body={body} /></ProjectSection>}
    </div>
  );
}

function ProjectSection({ title, children }) {
  return (
    <section className="space-y-2 border-t border-slate-700/50 pt-5 break-words text-slate-300">
      <h2 className="text-lg font-semibold text-slate-50">{title}</h2>
      {children}
    </section>
  );
}
