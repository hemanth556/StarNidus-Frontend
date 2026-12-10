import { useState } from "react";
import { ArrowRightOutlined, UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import ProfileExperience from "./ProfileExperience";

export default function CandidateProfileSummary({ candidate, fallbackName, profileState }) {
  const [unavailablePhoto, setUnavailablePhoto] = useState(null);
  const name = [candidate?.firstName, candidate?.lastName].filter(Boolean).join(" ") || fallbackName || "Applicant unavailable";
  const hasPhoto = candidate?.photoUrl && candidate.photoUrl !== unavailablePhoto;

  return (
    <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
      <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl border border-indigo-300/30 bg-indigo-400/10 text-lg text-indigo-200 sm:size-14">
        {hasPhoto ? <img src={candidate.photoUrl} alt="" loading="lazy" onError={() => setUnavailablePhoto(candidate.photoUrl)} className="size-full object-cover" /> : <UserOutlined aria-hidden="true" />}
      </span>
      <div className="min-w-0">
        <h2 className="text-xl font-semibold break-words sm:text-2xl">{name}</h2>
        {(candidate?.role || candidate?.location) && (
          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-300">
            {candidate.role && <span className="break-words">{candidate.role}</span>}
            {candidate.location && <span className="break-words text-slate-400">{candidate.location}</span>}
          </p>
        )}
        {candidate?.userId && (
          <Link to={`/profile/${encodeURIComponent(candidate.userId)}`} state={profileState} className="mt-2 inline-flex items-center gap-2 rounded text-sm font-semibold text-indigo-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
            View full profile <ArrowRightOutlined aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function CandidateProfileDetails({ candidate }) {
  const skills = [...new Set((candidate?.skills ?? []).filter(Boolean))];
  if (!candidate?.about?.trim() && !skills.length && !candidate?.experience?.length) return null;

  return (
    <div className="space-y-3">
      {candidate?.about?.trim() && <p className="max-w-2xl text-sm leading-6 break-words whitespace-pre-wrap text-slate-300">{candidate.about}</p>}
      {skills.length > 0 && (
        <ul aria-label="Candidate skills" className="flex flex-wrap gap-2">
          {skills.map((skill) => <li key={skill} className="max-w-full rounded-full border border-indigo-400/25 bg-indigo-400/10 px-3 py-1 text-xs break-words text-indigo-200">{skill}</li>)}
        </ul>
      )}
      <ProfileExperience experience={candidate?.experience} compact />
    </div>
  );
}
