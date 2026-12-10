import { ArrowRightOutlined, SafetyCertificateOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { focus } from "../../Pages/Jobs/JobsLayout";
import ContentCardAuthor from "../Common/ContentCardAuthor";

const cardClass = "overflow-hidden rounded-2xl border border-white/10 bg-[#111521] transition-colors hover:border-indigo-400/35";
const linkClass = `group flex min-w-0 items-center justify-between gap-3 rounded text-slate-100 hover:text-indigo-200 ${focus}`;
const arrangements = { remote: "Remote", hybrid: "Hybrid", on_site: "On-site" };
const homeOrigin = { fromHome: true };

export function HomeContentPreview({ post, to, summary }) {
  const image = post.photos?.[0];

  return (
    <article className={cardClass}>
      <ContentCardAuthor userId={post.authorId ?? post.ownerId} name={post.authorName} photoUrl={post.authorPhotoUrl} status={post.connectionStatus} />
      <div className="flex min-w-0 items-start gap-3 px-4 pt-3 pb-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <h3 className="text-base leading-snug font-semibold">
            <Link to={to} state={homeOrigin} className={linkClass}>
              <span className="line-clamp-2 break-words">{post.title}</span>
              <ArrowRightOutlined aria-hidden="true" className="shrink-0 text-xs text-indigo-200" />
            </Link>
          </h3>
          {post.excerpt && <p className="mt-1 line-clamp-2 text-sm leading-5 break-words text-slate-400">{post.excerpt}</p>}
          {summary && <p className="mt-2 text-xs leading-5 font-medium text-indigo-200">{summary}</p>}
        </div>
        {image?.url && <img src={image.url} alt={image.alt ?? ""} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="size-14 shrink-0 rounded-lg border border-white/10 bg-slate-950 object-cover sm:size-16" />}
      </div>
    </article>
  );
}

export function HomeJobPreview({ job }) {
  const work = [arrangements[job.workArrangement], job.location].filter(Boolean).join(" · ");

  return (
    <article className={cardClass}>
      <Link to={`/jobs/${encodeURIComponent(job._id)}`} state={homeOrigin} className={`flex min-w-0 items-start gap-3 rounded-2xl p-4 sm:p-5 ${focus}`}>
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><SafetyCertificateOutlined /></span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold break-words text-slate-100">{job.title}</h3>
          <p className="mt-0.5 text-sm break-words text-indigo-200">{job.company.legalName}</p>
          {work && <p className="mt-2 text-xs break-words text-slate-400">{work}</p>}
        </div>
        <ArrowRightOutlined aria-hidden="true" className="mt-1 shrink-0 text-xs text-indigo-200" />
      </Link>
    </article>
  );
}
