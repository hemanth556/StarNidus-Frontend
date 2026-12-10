import { useState } from "react";
import { Link } from "react-router-dom";
import { sendCollaborationRequest, updateCollaborationRole } from "../../api/collaborations";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";
import CollaborationRequestAction from "./CollaborationRequestAction";
import CollaborationRoleCapacity from "./CollaborationRoleCapacity";
import PortfolioProjectPicker from "./PortfolioProjectPicker";
import { inputClass, linkClass, requestStatus } from "./collaborationStyles";

function OwnerRoleControls({ openingId, role, onChanged }) {
  const [capacity, setCapacity] = useState(String(role.capacity));
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: (details) => updateCollaborationRole(openingId, role.roleId, details),
    onSuccess: (updated) => {
      setCapacity(String(updated.capacity));
      onChanged();
    },
  });

  return (
    <div className="space-y-3 border-t border-slate-700/65 pt-4">
      <form onSubmit={(event) => { event.preventDefault(); mutate({ capacity: Number(capacity) }); }} className="flex flex-wrap items-end gap-3">
        <label className="block max-w-36 space-y-2 text-sm"><span className="block font-medium">People needed</span><input type="number" min={Math.max(1, role.filled)} max={50} value={capacity} onChange={(event) => setCapacity(event.target.value)} className={inputClass} required /></label>
        <Button type="submit" disabled={Number(capacity) === role.capacity || isPending}>Update spots</Button>
        <Button variant={role.closed ? "success" : "default"} disabled={isPending} onClick={() => mutate({ closed: !role.closed })}>{role.closed ? "Reopen role" : "Close role"}</Button>
      </form>
      <Link to={`/collaborations/${openingId}/requests?role=${encodeURIComponent(role.roleId)}`} className={linkClass}>Review requests for this role</Link>
      {error && <p role="alert" className="text-sm text-red-300">{error.response?.data?.message || "Could not update the role."}</p>}
    </div>
  );
}

function JoinRoleForm({ openingId, roleId, onChanged, onCancel }) {
  const [note, setNote] = useState("");
  const [projects, setProjects] = useState([]);
  const { addToast } = useToast();
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: () => sendCollaborationRequest(openingId, roleId, { note: note.trim(), projects }),
    onSuccess: () => {
      addToast({ type: "success", message: "Join request sent." });
      onChanged();
      onCancel();
    },
  });

  return (
    <form onSubmit={(event) => { event.preventDefault(); if (note.trim()) mutate(); }} className="space-y-4 border-t border-slate-700/65 pt-4">
      <fieldset disabled={isPending} className="space-y-4">
        <label className="block space-y-2 text-sm"><span className="block font-semibold">What would you contribute?</span><textarea value={note} onChange={(event) => setNote(event.target.value)} maxLength={2000} rows={4} required className={inputClass} /></label>
        <PortfolioProjectPicker selected={projects} onChange={setProjects} multiple />
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-300">{error.response?.data?.message || "Could not send your request."}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary" loading={isPending} disabled={!note.trim()}>Send request</Button>
        <Button onClick={onCancel} disabled={isPending}>Cancel</Button>
      </div>
    </form>
  );
}

export default function CollaborationRole({ role, openingId, request, owner, signedIn, onChanged }) {
  const [showForm, setShowForm] = useState(false);
  const active = request?.status === "pending" || request?.status === "accepted";
  const canApply = !owner && !active && role.status === "open";

  return (
    <section className="space-y-4 rounded-2xl border border-slate-700/65 bg-slate-950/40 p-4 sm:p-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-lg font-semibold break-words">{role.title}</h3>
        <CollaborationRoleCapacity role={role} />
      </header>
      <p className="text-sm leading-6 break-words whitespace-pre-wrap text-slate-300">{role.responsibilities}</p>
      {role.skills?.length > 0 && <ul aria-label="Skills" className="flex flex-wrap gap-2">{role.skills.map((skill) => <li key={skill} className="rounded-full bg-indigo-400/10 px-3 py-1 text-xs text-indigo-200">{skill}</li>)}</ul>}
      {owner && <OwnerRoleControls key={`${role.roleId}:${role.capacity}`} openingId={openingId} role={role} onChanged={onChanged} />}
      {request && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-700/65 pt-4">
          <p className="text-sm text-indigo-200">Your request · {requestStatus[request.status]}</p>
          {active && <CollaborationRequestAction openingId={openingId} requestId={request.requestId} action={request.status === "accepted" ? "leave" : "withdraw"} onChanged={onChanged} />}
        </div>
      )}
      {canApply && (signedIn ? (
        showForm ? <JoinRoleForm openingId={openingId} roleId={role.roleId} onChanged={onChanged} onCancel={() => setShowForm(false)} />
          : <Button variant="primary" onClick={() => setShowForm(true)}>Request to join</Button>
      ) : <Link to="/login" className={linkClass}>Sign in to request</Link>)}
    </section>
  );
}
