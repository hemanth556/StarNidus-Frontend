import { saveVerificationRequest } from "../../api/companyVerification";
import useAxiosMutation from "../../api/useAxiosMutation";
import { useToast } from "../../ContextApi/Toastprovider";
import Button from "../Common/Button";

const fields = [
  { name: "legalName", label: "Legal company name", type: "text", maxLength: 160, autoComplete: "organization" },
  { name: "websiteUrl", label: "Official website", type: "url", maxLength: 500, autoComplete: "url" },
  { name: "linkedinCompanyUrl", label: "LinkedIn company page URL", type: "url", maxLength: 500, placeholder: "https://www.linkedin.com/company/your-company" },
  { name: "requesterWorkEmail", label: "Your work email", type: "email", maxLength: 254, autoComplete: "email" },
  { name: "requesterTitle", label: "Your job title", type: "text", maxLength: 100, autoComplete: "organization-title" },
];

const control = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-indigo-400";

export default function CompanyVerificationForm({ company, onSaved, onCancel }) {
  const { addToast } = useToast();
  const { mutate, isPending, error } = useAxiosMutation({
    mutationFn: saveVerificationRequest,
    onSuccess: () => {
      addToast({ type: "success", message: company ? "Company request resubmitted." : "Company submitted for verification." });
      onSaved();
    },
  });
  const response = error?.response?.data;

  function handleSubmit(event) {
    event.preventDefault();
    if (isPending) return;

    const form = new FormData(event.currentTarget);
    const details = Object.fromEntries(fields.map(({ name }) => [name, form.get(name).trim()]));
    mutate({ companyId: company?._id, details });
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isPending} className="grid gap-4 sm:grid-cols-2">
        {fields.map(({ name, label, ...inputProps }) => (
          <label key={name} className={`block space-y-2 ${name === "linkedinCompanyUrl" ? "sm:col-span-2" : ""}`}>
            <span className="text-sm font-medium text-gray-200">{label}</span>
            <input
              {...inputProps}
              name={name}
              defaultValue={company?.[name] ?? ""}
              required
              className={control}
              aria-invalid={Boolean(response?.errors?.[name])}
            />
            {response?.errors?.[name] && (
              <span className="block text-sm text-red-300">{response.errors[name]}</span>
            )}
          </label>
        ))}
      </fieldset>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-300">
          {response?.message || "Could not save the company request. Please try again."}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <Button type="submit" variant="primary" loading={isPending}>
          {company ? "Resubmit for verification" : "Submit for verification"}
        </Button>
        {company && <Button onClick={onCancel} disabled={isPending}>Cancel</Button>}
      </div>
    </form>
  );
}
