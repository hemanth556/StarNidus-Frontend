import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCollaboration } from "../../api/collaborations";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../../Components/Common/Button";
import BlogPostDialog from "../../Components/Blogs/BlogPostDialog";
import PortfolioProjectPicker from "../../Components/Collaborations/PortfolioProjectPicker";
import { inputClass, panelClass } from "../../Components/Collaborations/collaborationStyles";
import { JobsLayout } from "../Jobs/JobsLayout";

function RoleFields({ id, position, remove }) {
  return (
    <fieldset className="space-y-4 rounded-2xl border border-slate-700/60 p-4 sm:p-5">
      <legend className="px-1 text-sm font-semibold text-indigo-200">Role {position}</legend>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_9rem]">
        <label className="space-y-2 text-sm"><span className="block font-semibold">Role title</span><input name={`${id}.title`} required maxLength={100} className={inputClass} placeholder="Frontend developer" /></label>
        <label className="space-y-2 text-sm"><span className="block font-semibold">People needed</span><input name={`${id}.capacity`} type="number" min={1} max={50} defaultValue={1} required className={inputClass} /></label>
      </div>
      <label className="block space-y-2 text-sm"><span className="block font-semibold">Responsibilities</span><textarea name={`${id}.responsibilities`} rows={3} required maxLength={1500} className={inputClass} /></label>
      <label className="block space-y-2 text-sm"><span className="block font-semibold">Skills <span className="font-normal text-slate-400">(optional)</span></span><input name={`${id}.skills`} placeholder="React, Accessibility" className={inputClass} /></label>
      {remove && <button type="button" onClick={remove} className="rounded text-sm font-medium text-red-300 hover:text-red-200">Remove role</button>}
    </fieldset>
  );
}

export default function CreateCollaboration() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [roles, setRoles] = useState([0]);
  const [linked, setLinked] = useState([]);
  const [details, setDetails] = useState(null);
  const nextId = useRef(1);
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: createCollaboration,
    onSuccess: ({ collaborationId }) => {
      addToast({ type: "success", message: "Collaboration published." });
      navigate(`/collaborations/${collaborationId}`, { replace: true });
    },
  });

  function previewPublication(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setDetails({
      title: fields.get("title").trim(),
      description: fields.get("description").trim(),
      projectId: linked[0],
      roles: roles.map((id) => ({
        title: fields.get(`${id}.title`).trim(),
        responsibilities: fields.get(`${id}.responsibilities`).trim(),
        capacity: Number(fields.get(`${id}.capacity`)),
        skills: fields.get(`${id}.skills`).split(",").map((skill) => skill.trim()).filter(Boolean),
      })),
    });
  }

  return (
    <JobsLayout backTo="/collaborations" backLabel="All collaborations">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">New collaboration</h1>
        <form onSubmit={previewPublication} className="space-y-5">
          <fieldset disabled={isPending} className={`${panelClass} space-y-5`}>
            <label className="block space-y-2 text-sm"><span className="block font-semibold">Collaboration title</span><input name="title" required maxLength={120} className={inputClass} /></label>
            <label className="block space-y-2 text-sm"><span className="block font-semibold">What are you building?</span><textarea name="description" required rows={5} maxLength={4000} className={inputClass} /></label>
            <PortfolioProjectPicker selected={linked} onChange={setLinked} />
          </fieldset>
          <fieldset disabled={isPending} className={`${panelClass} space-y-4`}>
            <h2 className="text-lg font-semibold">Roles</h2>
            {roles.map((id, index) => <RoleFields key={id} id={id} position={index + 1} remove={roles.length > 1 ? () => setRoles((current) => current.filter((role) => role !== id)) : undefined} />)}
            {roles.length < 10 && <Button onClick={() => { const id = nextId.current++; setRoles((current) => [...current, id]); }}>Add another role</Button>}
          </fieldset>
          {error && <p role="alert" className="text-sm text-red-300">{error.response?.data?.message || "Could not publish this opening."}</p>}
          <Button type="submit" variant="primary" loading={isPending}>Publish collaboration</Button>
        </form>
        {details && (
          <BlogPostDialog heading="Publish this collaboration?" confirmText="Publish collaboration" onCancel={() => setDetails(null)} onConfirm={() => { mutate(details); setDetails(null); }}>
            People can view the opening and send requests for roles with available spots.
          </BlogPostDialog>
        )}
      </div>
    </JobsLayout>
  );
}
