import { useState } from "react";
import { Link } from "react-router-dom";
import { submitJobApplication } from "../../api/jobs";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

const control =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-indigo-400 disabled:opacity-60";

export default function ApplicationForm({ job }) {
  const { addToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: submitJobApplication,
    onSuccess: () => {
      setSubmitted(true);
      addToast({ type: "success", message: "Application submitted." });
    },
  });

  const response = error?.response;
  const alreadyApplied = response?.status === 409;
  const fieldErrors = response?.data?.errors;

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending || alreadyApplied) return;

    const fields = new FormData(event.currentTarget);

    mutate({
      jobId: job._id,
      requirementId: fields.get("requirementId"),
      projectUrl: fields.get("projectUrl").trim(),
      contribution: fields.get("contribution").trim(),
    });
  }

  if (submitted || alreadyApplied) {
    return (
      <div role="status">
        <h2 className="text-xl font-semibold text-emerald-300">
          {submitted ? "Application submitted" : "You’ve already applied"}
        </h2>
        <p className="mt-2 text-gray-300">
          Your application for {job.title} is on file.
        </p>
        <Link
          to="/applications"
          className="mt-5 inline-flex rounded-xl border border-info/40 px-4 py-2 text-sm font-semibold text-info hover:border-info hover:text-white"
        >
          View my applications
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isPending} className="space-y-5">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Job requirement</span>
          <select
            name="requirementId"
            className={control}
            defaultValue=""
            aria-invalid={Boolean(fieldErrors?.requirementId)}
            required
          >
            <option value="" disabled className="bg-gray-950">
              Choose the requirement your project demonstrates
            </option>
            {job.requirements.map(({ _id, description }) => (
              <option key={_id} value={_id} className="bg-gray-950">
                {description}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">Project link</span>
          <input
            name="projectUrl"
            type="url"
            placeholder="https://..."
            className={control}
            maxLength={500}
            aria-invalid={Boolean(fieldErrors?.projectUrl)}
            required
          />
          <span className="block text-sm text-gray-400">
            Link to a demo, repository, or pull request.
          </span>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-gray-200">
            What did you personally build?
          </span>
          <textarea
            name="contribution"
            rows={5}
            className={control}
            maxLength={2000}
            aria-invalid={Boolean(fieldErrors?.contribution)}
            required
          />
        </label>

        {error && (
          <div role="alert" className="rounded-xl border border-red-400/20 p-4 text-sm text-red-300">
            <p>{response?.data?.message || "Could not submit your application. Please try again."}</p>
            {fieldErrors && (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {Object.entries(fieldErrors).map(([field, message]) => (
                  <li key={field}>{message}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <Button type="submit" variant="primary" loading={isPending}>
          Submit application
        </Button>
      </fieldset>
    </form>
  );
}
