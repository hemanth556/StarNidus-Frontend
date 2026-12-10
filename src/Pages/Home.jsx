import { ArrowRightOutlined, CodeOutlined, FileTextOutlined, PlusOutlined, SolutionOutlined, TeamOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getBlogs } from "../api/blogs";
import { listCollaborations } from "../api/collaborations";
import { getJobs } from "../api/jobs";
import { listProjects } from "../api/projects";
import { HomeContentPreview, HomeJobPreview } from "../Components/Home/HomePreview";
import HomeSection from "../Components/Home/HomeSection";
import { JobsLayout, focus } from "./Jobs/JobsLayout";

const getPostId = (post) => post.postId;

function seatsAvailable(opening) {
  const seats = opening.roles.reduce((total, role) => total + (role.closed ? 0 : Math.max(0, role.capacity - role.filled)), 0);
  if (seats === 0) return "No spots available";
  return seats === 1 ? "1 spot available" : `${seats} spots available`;
}

export default function Home() {
  const firstName = useSelector((state) => state.user?.firstName);

  return (
    <JobsLayout>
      <div className="space-y-6 sm:space-y-8">
        <header className="overflow-hidden rounded-3xl border border-indigo-300/20 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.30),transparent_62%),linear-gradient(135deg,#171d35,#101421)] px-5 py-7 sm:px-9 sm:py-10">
          <h1 className="text-3xl font-semibold tracking-tight break-words sm:text-5xl">{firstName ? `Welcome back, ${firstName}` : "Welcome to StarNidus"}</h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">Share what you build, meet developers through their work, and find your next opportunity.</p>
          <nav aria-label="Home shortcuts" className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/projects/me/new" className={`inline-flex min-h-10 items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 ${focus}`}><PlusOutlined aria-hidden="true" /> Add a project</Link>
            <Link to="/connections?scope=discover" className={`inline-flex min-h-10 items-center gap-2 rounded-xl border border-indigo-300/35 bg-slate-950/40 px-4 py-2 text-sm font-semibold text-indigo-100 hover:bg-indigo-400/15 ${focus}`}>Find developers <ArrowRightOutlined aria-hidden="true" /></Link>
            <Link to="/applications" className={`rounded px-2 py-2 text-sm font-medium text-slate-300 hover:text-white ${focus}`}>My applications</Link>
          </nav>
        </header>

        <div className="grid items-start gap-5 md:grid-cols-2">
          <HomeSection id="home-projects" title="Latest projects" browseLabel="Browse projects" to="/projects" Icon={CodeOutlined} getPage={listProjects} emptyText="Newly published projects will appear here." getItemKey={getPostId}
            renderItem={(post) => <HomeContentPreview post={post} to={`/projects/${encodeURIComponent(post.postId)}`} />} />
          <HomeSection id="home-collaborations" title="Collaborations" browseLabel="Browse collaborations" to="/collaborations" Icon={TeamOutlined} getPage={listCollaborations} emptyText="Collaboration posts will appear here as teams share them." getItemKey={getPostId}
            renderItem={(post) => <HomeContentPreview post={post} to={`/collaborations/${encodeURIComponent(post.postId)}`} summary={seatsAvailable(post)} />} />
          <HomeSection id="home-blogs" title="Technical blogs" browseLabel="Browse blogs" to="/blogs" Icon={FileTextOutlined} getPage={getBlogs} emptyText="Newly published blogs will appear here." getItemKey={getPostId}
            renderItem={(post) => <HomeContentPreview post={post} to={`/blogs/${encodeURIComponent(post.slug)}`} />} />
          <HomeSection id="home-jobs" title="Verified jobs" browseLabel="Browse jobs" to="/jobs" Icon={SolutionOutlined} getPage={getJobs} emptyText="Open roles from verified companies will appear here." getItemKey={(job) => job._id}
            renderItem={(job) => <HomeJobPreview job={job} />} />
        </div>
      </div>
    </JobsLayout>
  );
}
