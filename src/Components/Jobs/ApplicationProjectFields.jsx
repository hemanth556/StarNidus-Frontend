import { useState } from "react";
import Button from "../Common/Button";

const control = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-indigo-400 disabled:opacity-60";

function FieldError({ message }) {
  return message ? <p className="text-sm text-red-300">{message}</p> : null;
}

export default function ApplicationProjectFields({ projectId, index, requirements, portfolioProjects = [], errors, onRemove }) {
  const [attachedId, setAttachedId] = useState("");
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const attached = portfolioProjects.find((project) => project.postId === attachedId);

  return (
    <section className="space-y-4 rounded-2xl border border-white/10 bg-black/15 p-4 sm:p-5">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Project {index + 1}</h2>
        {onRemove && (
          <Button onClick={onRemove} aria-label={`Remove project ${index + 1}`}>Remove</Button>
        )}
      </header>

      {portfolioProjects.length > 0 && (
        <label className="block space-y-2 text-sm">
          <span className="font-medium text-gray-200">Use one of my published projects</span>
          <select name={`${projectId}.portfolioProjectId`} value={attachedId} onChange={(event) => setAttachedId(event.target.value)} className={`${control} bg-slate-950!`}>
            <option value="">Enter project link manually</option>
            {portfolioProjects.map((project) => <option key={project.postId} value={project.postId}>{project.title}</option>)}
          </select>
          <FieldError message={errors.portfolioProjectId} />
        </label>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Project title</span>
          <input name={`${projectId}.title`} className={control} required maxLength={120} value={attached?.title ?? title} readOnly={Boolean(attached)} onChange={(event) => setTitle(event.target.value)} aria-invalid={Boolean(errors.title)} />
          <FieldError message={errors.title} />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Project link</span>
          <input name={`${projectId}.projectUrl`} type="url" placeholder="https://…" className={control} required maxLength={500} value={attached?.githubUrl ?? link} readOnly={Boolean(attached)} onChange={(event) => setLink(event.target.value)} aria-invalid={Boolean(errors.projectUrl)} />
          <FieldError message={errors.projectUrl} />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-gray-200">What did you personally build?</span>
        <textarea name={`${projectId}.contribution`} className={control} rows={3} required maxLength={2000} aria-invalid={Boolean(errors.contribution)} />
        <FieldError message={errors.contribution} />
      </label>

      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-medium text-gray-200">Requirements demonstrated</legend>
        {requirements.map(({ _id, description }) => (
          <label key={_id} className="flex items-start gap-3 text-sm text-gray-300">
            <input type="checkbox" name={`${projectId}.requirementIds`} value={_id} className="checkbox checkbox-sm checkbox-primary shrink-0" />
            <span>{description}</span>
          </label>
        ))}
        <FieldError message={errors.requirementIds} />
      </fieldset>
    </section>
  );
}
