import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Common/Button";
import { createJobDraft, updateEmployerJobDraft } from "../../api/employerJobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";

const control =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-indigo-400 disabled:opacity-60";

export default function CreateJobForm({ companies = [], initialCompanyId, draftToEdit }) {
  const { addToast } = useToast();
  const [draft, setDraft] = useState(null);
  const [requirementsError, setRequirementsError] = useState("");
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: draftToEdit ? updateEmployerJobDraft : createJobDraft,
    onSuccess: (savedDraft) => {
      setDraft(savedDraft);
      addToast({ type: "success", message: "Job draft saved." });
    },
    onError: (requestError) => {
      const response = requestError.response?.data;
      if (response?.errors) return;

      addToast({
        type: "error",
        message: response?.message || "Could not save the draft. Please try again.",
      });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;

    const fields = new FormData(event.currentTarget);
    const requirements = fields.get("requirements")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((description) => ({ description }));

    if (requirements.length < 1 || requirements.length > 10) {
      setRequirementsError("Enter between 1 and 10 requirements, one per line.");
      return;
    }

    if (requirements.some(({ description }) => description.length > 300)) {
      setRequirementsError("Keep each requirement to 300 characters or fewer.");
      return;
    }

    setRequirementsError("");
    mutate({
      companyId: draftToEdit?.companyId ?? fields.get("companyId"),
      ...(draftToEdit && { jobId: draftToEdit.jobId, revision: draftToEdit.revision }),
      title: fields.get("title").trim(),
      description: fields.get("description").trim(),
      workArrangement: fields.get("workArrangement"),
      location: fields.get("location").trim(),
      requirements,
    });
  }

  if (draft) {
    return (
      <div>
        <div role="status">
          <h2 className="text-xl font-semibold text-emerald-300">Draft saved</h2>
          <p className="mt-2 text-gray-300">
            {draft.title} is saved and will become visible when you publish it.
          </p>
        </div>
        <Link
          to={`/employer/jobs?company=${encodeURIComponent(draft.companyId)}`}
          className="mt-5 inline-flex rounded-xl border border-info/40 px-4 py-2 text-sm font-semibold text-info hover:border-info hover:text-white"
        >
          Back to jobs
        </Link>
      </div>
    );
  }

  const serverError = error?.response?.data;
  const selectedCompany = companies.find(({ companyId }) => companyId === initialCompanyId);
  const defaultCompanyId = selectedCompany?.companyId ??
    (companies.length === 1 ? companies[0].companyId : "");

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isPending} className="space-y-5">
        {!draftToEdit && <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Company</span>
          <select
            name="companyId"
            className={control}
            defaultValue={defaultCompanyId}
            required
          >
            <option value="" disabled className="bg-gray-950">
              Select a company
            </option>
            {companies.map(({ companyId, legalName }) => (
              <option key={companyId} value={companyId} className="bg-gray-950">
                {legalName}
              </option>
            ))}
          </select>
        </label>}

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Job title</span>
          <input name="title" className={control} defaultValue={draftToEdit?.title ?? ""} required maxLength={120} />
        </label>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-gray-200">
              Work arrangement
            </span>
            <select name="workArrangement" className={control} defaultValue={draftToEdit?.workArrangement ?? ""} required>
              <option value="" disabled className="bg-gray-950">Select an arrangement</option>
              <option value="remote" className="bg-gray-950">Remote</option>
              <option value="hybrid" className="bg-gray-950">Hybrid</option>
              <option value="on_site" className="bg-gray-950">On-site</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-gray-200">Location (optional)</span>
            <input name="location" className={control} defaultValue={draftToEdit?.location ?? ""} maxLength={160} />
          </label>
        </div>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Job description</span>
          <textarea name="description" className={control} defaultValue={draftToEdit?.description ?? ""} rows={5} required maxLength={5000} />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Requirements</span>
          <span id="requirements-help" className="block text-sm text-gray-400">
            Add one requirement per line. Candidates will attach project evidence to a requirement.
          </span>
          <textarea
            name="requirements"
            className={control}
            rows={4}
            defaultValue={draftToEdit?.requirements.map(({ description }) => description).join("\n") ?? ""}
            aria-describedby="requirements-help"
            required
          />
        </label>

        {requirementsError && <p role="alert" className="text-sm text-red-300">{requirementsError}</p>}

        {error && (
          <div role="alert" className="rounded-xl border border-red-400/20 p-4 text-sm text-red-300">
            <p>{serverError?.message || "Could not save the draft. Please try again."}</p>
            {serverError?.errors && (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {Object.entries(serverError.errors).map(([field, message]) => (
                  <li key={field}>{message}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Button type="submit" variant="primary" loading={isPending}>
          {draftToEdit ? "Save changes" : "Save as draft"}
        </Button>
      </fieldset>
    </form>
  );
}
