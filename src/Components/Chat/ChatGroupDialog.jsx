import { useState } from "react";
import { changeChatGroup } from "../../api/chat";
import Button from "../Common/Button";
import ChatAvatar from "./ChatAvatar";
import ChatDialog from "./ChatDialog";

export default function ChatGroupDialog({ chat, viewerId, connected, onClose, onInvite, onChanged, onLeave }) {
  const owner = chat.members.some((member) => member.userId === viewerId && member.role === "owner");
  const [name, setName] = useState(chat.title);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  async function update(data) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await changeChatGroup(chat.id, data);
      setConfirmation(null);
      if (data.action === "leave") onLeave();
      else await onChanged();
    } catch (error) {
      setError(error.response?.data?.message || "Could not update the group. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ChatDialog title="Group details" onClose={onClose} busy={busy}>
      <div className="space-y-4">
        {owner && (
          <form onSubmit={(event) => { event.preventDefault(); update({ action: "rename", name: name.trim() }); }} className="space-y-2">
            <label className="block space-y-1 text-sm text-slate-200"><span>Group name</span><input value={name} maxLength={80} onChange={(event) => setName(event.target.value)} required className="min-h-11 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 text-white focus:border-indigo-400 focus:outline-none" /></label>
            <Button type="submit" variant="primary" disabled={busy || !name.trim() || name.trim() === chat.title}>Rename</Button>
          </form>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{chat.members.length} members</h3>{owner && <Button onClick={onInvite} disabled={busy || chat.members.length >= 32}>Add members</Button>}</div>
        <ul className="max-h-56 space-y-1 overflow-y-auto overscroll-contain">
          {chat.members.map((person) => (
            <li key={person.userId} className="flex min-w-0 items-center gap-2 rounded-xl bg-white/5 p-2">
              <ChatAvatar name={person.name} photo={person.photoUrl} online={connected && person.online} size="size-8" />
              <div className="min-w-0 flex-1"><p className="truncate text-sm">{person.name}{person.userId === viewerId && " (you)"}</p>{person.role === "owner" && <p className="text-xs text-indigo-200">Owner</p>}</div>
              {owner && person.userId !== viewerId && <button type="button" className="min-h-10 shrink-0 rounded-lg px-2 text-xs text-rose-200 hover:bg-rose-400/10" disabled={busy} onClick={() => setConfirmation({ action: "remove", memberId: person.userId, name: person.name })}>Remove</button>}
            </li>
          ))}
        </ul>
        {error && <p role="alert" className="text-sm text-rose-200">{error}</p>}
        {confirmation ? (
          <section className="space-y-2 rounded-xl border border-rose-300/25 p-3">
            <p className="text-sm [overflow-wrap:anywhere]">{confirmation.action === "leave" ? (owner && chat.members.length > 1 ? "Leave and pass ownership to the next member?" : "Leave this group?") : `Remove ${confirmation.name} from the group?`}</p>
            <div className="flex flex-wrap gap-2"><Button disabled={busy} onClick={() => setConfirmation(null)}>Cancel</Button><Button variant="error" loading={busy} onClick={() => update({ action: confirmation.action, memberId: confirmation.memberId })}>Confirm</Button></div>
          </section>
        ) : <Button variant="error" disabled={busy} onClick={() => setConfirmation({ action: "leave" })}>Leave group</Button>}
      </div>
    </ChatDialog>
  );
}
