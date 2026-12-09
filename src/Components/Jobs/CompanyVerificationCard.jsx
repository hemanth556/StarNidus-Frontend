import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Common/Button";
import CompanyVerificationForm from "./CompanyVerificationForm";

const statuses = {
  pending: { label: "Pending review", color: "border-indigo-400/30 bg-indigo-400/10 text-indigo-200" },
  changes_requested: { label: "Changes requested", color: "border-amber-400/30 bg-amber-400/10 text-amber-200" },
  verified: { label: "Verified", color: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" },
  rejected: { label: "Rejected", color: "border-red-400/30 bg-red-400/10 text-red-200" },
  suspended: { label: "Suspended", color: "border-red-400/30 bg-red-400/10 text-red-200" },
};

export default function CompanyVerificationCard({ company, onSaved }) {
  const [editing, setEditing] = useState(false);
  const { verificationStatus, legalName, websiteUrl, linkedinCompanyUrl, reviewReason } = company;
  const { label, color } = statuses[verificationStatus] ?? statuses.pending;

  return (
    <article className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="break-words text-xl font-semibold">{legalName}</h3>
        <span className={`rounded-full border px-3 py-1 text-sm font-medium ${color}`}>{label}</span>
      </header>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-indigo-200">
        <a href={websiteUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Company website</a>
        <a href={linkedinCompanyUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">LinkedIn company page</a>
      </div>

      {verificationStatus !== "pending" && reviewReason && (
        <div className="mt-4 rounded-xl border border-white/10 bg-black/15 p-4">
          <h4 className="text-sm font-semibold">Reviewer feedback</h4>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-gray-300">{reviewReason}</p>
        </div>
      )}

      {verificationStatus === "changes_requested" && (
        <div className="mt-5">
          {editing ? (
            <CompanyVerificationForm company={company} onCancel={() => setEditing(false)} onSaved={onSaved} />
          ) : <Button variant="primary" onClick={() => setEditing(true)}>Edit and resubmit</Button>}
        </div>
      )}

      {verificationStatus === "verified" && (
        <Link to={`/employer/jobs?company=${encodeURIComponent(company._id)}`} className="mt-5 inline-block text-sm font-semibold text-indigo-200 underline underline-offset-4">
          Manage jobs
        </Link>
      )}
    </article>
  );
}
