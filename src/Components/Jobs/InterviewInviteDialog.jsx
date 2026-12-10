import { useEffect, useId, useRef, useState } from "react";
import Button from "../Common/Button";

const control =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-indigo-400";

export default function InterviewInviteDialog({ onSubmit, onCancel, isPending, error }) {
  const dialog = useRef(null);
  const titleId = useId();
  const timezoneId = useId();
  const [fieldError, setFieldError] = useState("");
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;

    const fields = new FormData(event.currentTarget);
    const localTime = fields.get("startsAt");
    const startsAt = new Date(localTime);
    const location = fields.get("location").trim();

    if (!location || !Number.isFinite(startsAt.getTime()) || startsAt <= new Date()) {
      setFieldError("Enter a future date and time and a location or meeting link.");
      return;
    }

    const localValue = new Date(startsAt.getTime() - startsAt.getTimezoneOffset() * 60_000)
      .toISOString().slice(0, 16);
    if (localValue !== localTime) {
      setFieldError("Choose a time that exists in your time zone.");
      return;
    }

    setFieldError("");
    onSubmit({ startsAt: startsAt.toISOString(), timeZone, location });
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!isPending) onCancel();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-gray-950 p-4 text-white shadow-2xl backdrop:bg-black/70 sm:p-8"
    >
      <h2 id={titleId} className="text-2xl font-semibold">Invite to interview</h2>
      <form onSubmit={handleSubmit} className="mt-5">
        <fieldset disabled={isPending} className="space-y-4">
          <label className="block space-y-2 text-sm font-medium text-gray-200">
            <span>Date and time</span>
            <input type="datetime-local" name="startsAt" required aria-describedby={timezoneId} className={`${control} scheme-dark`} />
          </label>
          <p id={timezoneId} className="text-sm text-gray-400">Times use your device’s time zone ({timeZone}).</p>
          <label className="block space-y-2 text-sm font-medium text-gray-200">
            <span>Location or meeting link</span>
            <textarea name="location" rows={2} maxLength={500} required className={control} />
          </label>
        </fieldset>
        {(fieldError || error) && <p role="alert" className="mt-4 text-sm text-red-300">{fieldError || error}</p>}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <Button onClick={onCancel} disabled={isPending}>Cancel</Button>
          <Button type="submit" variant="primary" loading={isPending}>Send invitation</Button>
        </div>
      </form>
    </dialog>
  );
}
