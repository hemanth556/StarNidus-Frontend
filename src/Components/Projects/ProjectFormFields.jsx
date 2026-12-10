import Button from "../Common/Button";

export const projectControl = "w-full rounded-xl border border-slate-700 bg-[#0b0f19] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none";

const fields = [
  { key: "title", label: "Project title", maxLength: 120, placeholder: "Give your project a title" },
  { key: "problem", label: "Problem", maxLength: 2000, rows: 3 },
  { key: "solution", label: "Solution", maxLength: 2000, rows: 3 },
  { key: "techStack", label: "Tech stack", placeholder: "React, Express, MongoDB", hint: "Separate technologies with commas." },
  { key: "features", label: "Features", rows: 4, hint: "Enter one feature per line." },
  { key: "body", label: "Project flow and description", rows: 9, maxLength: 30000, placeholder: "## How it works", hint: "Markdown is supported." },
];

export function ProjectFormFields({ values, onChange }) {
  return (
    <section aria-label="Project write-up" className="space-y-5 rounded-3xl border border-slate-700/65 bg-[#111521] p-5 sm:p-7">
      {fields.map(({ key, label, maxLength, rows, placeholder, hint }) => {
        const Field = rows ? "textarea" : "input";
        return (
          <label className="block space-y-2" key={key}>
            <span className="text-sm font-semibold text-slate-100">{label}</span>
            <Field required value={values[key]} onChange={(event) => onChange(key, event.target.value)} className={`${projectControl} ${key === "body" ? "font-mono leading-7" : ""}`} rows={rows} maxLength={maxLength} placeholder={placeholder} />
            {hint && <span className="block text-xs text-slate-400">{hint}</span>}
          </label>
        );
      })}
    </section>
  );
}

export function ProjectLinksFields({ values, onChange }) {
  return (
    <div className="space-y-4">
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-slate-100">GitHub repository URL</span>
        <input type="url" required maxLength={500} value={values.githubUrl} onChange={(event) => onChange("githubUrl", event.target.value)} placeholder="https://github.com/owner/repository" className={projectControl} />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold text-slate-100">Live demo URL <span className="font-normal text-slate-400">(optional)</span></span>
        <input type="url" maxLength={500} value={values.liveUrl} onChange={(event) => onChange("liveUrl", event.target.value)} placeholder="https://demo.example.com" className={projectControl} />
      </label>
    </div>
  );
}

export function ProjectAccountFields({ accounts, onAdd, onChange, onRemove }) {
  return (
    <section aria-labelledby="project-demo-accounts" className="space-y-4 rounded-3xl border border-slate-700/65 bg-[#111521] p-5 sm:p-7">
      <h2 id="project-demo-accounts" className="text-lg font-semibold">Demo accounts <span className="text-sm font-normal text-slate-400">(optional)</span></h2>
      <p className="text-sm text-slate-300">Use dedicated test accounts. Signed-in readers can see these credentials after publishing.</p>
      {accounts.map(({ id, role, username, password }, index) => (
        <fieldset key={id} className="space-y-3 rounded-xl border border-slate-700/65 p-4">
          <legend className="px-1 text-sm font-medium">Demo account {index + 1}</legend>
          <label className="block space-y-2 text-sm">
            <span>Role {accounts.length === 1 && "(optional)"}</span>
            <input className={projectControl} required={accounts.length > 1} maxLength={60} value={role} placeholder="For example, Recruiter" onChange={(event) => onChange(id, "role", event.target.value)} />
          </label>
          <label className="block space-y-2 text-sm">
            <span>Demo username or email</span>
            <input className={projectControl} required maxLength={150} value={username} onChange={(event) => onChange(id, "username", event.target.value)} />
          </label>
          <label className="block space-y-2 text-sm">
            <span>Demo password</span>
            <input className={projectControl} required type="password" autoComplete="new-password" maxLength={200} value={password} onChange={(event) => onChange(id, "password", event.target.value)} />
          </label>
          <button type="button" onClick={() => onRemove(id)} className="rounded text-sm font-medium text-red-300 hover:text-red-200">Remove account</button>
        </fieldset>
      ))}
      {accounts.length < 10 && <Button onClick={onAdd}>{accounts.length ? "Add another role" : "Add demo account"}</Button>}
    </section>
  );
}
