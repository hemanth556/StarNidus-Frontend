/* eslint-disable react-refresh/only-export-components -- React Router consumes the exported route fragments as configuration. */
import { Navigate, Route, useLocation, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import PageNotFound from "../Components/Common/PageNotFound";
import SectionNavigation from "../Components/Common/SectionNavigation";
import AdminCompanyReviews from "../Pages/Jobs/AdminCompanyReviews";
import CompanyVerification from "../Pages/Jobs/CompanyVerification";
import CreateJob from "../Pages/Jobs/CreateJob";
import EditJob from "../Pages/Jobs/EditJob";
import EmployerApplications from "../Pages/Jobs/EmployerApplications";
import EmployerJobs from "../Pages/Jobs/EmployerJobs";
import JobApplication from "../Pages/Jobs/JobApplication";
import JobDetails from "../Pages/Jobs/JobDetails";
import Jobs from "../Pages/Jobs/Jobs";
import MyApplications from "../Pages/Jobs/MyApplications";
import { getJobApplicationIntent } from "./jobApplicationIntent";
import RequireUser from "./RequireUser";

const jobLinks = [
  { to: "/jobs", label: "Jobs" },
  { to: "/applications", label: "My Applications" },
  { to: "/employer/jobs/new", label: "Create Job" },
];

function JobSection() {
  const signedIn = useSelector((state) => state.user != null);
  return <SectionNavigation label="Jobs navigation" links={signedIn ? jobLinks : jobLinks.slice(0, 1)} />;
}

function JobApplicationRoute() {
  const isLoggedIn = useSelector((state) => state.user != null);
  const { jobId } = useParams();
  const { state } = useLocation();
  const jobApplication = getJobApplicationIntent({ jobId, jobsSearch: state?.jobsSearch });

  if (!jobApplication) return <PageNotFound />;
  if (isLoggedIn) return <JobApplication />;

  return <Navigate to="/login" replace state={{ jobApplication }} />;
}

export const jobRoutes = (
  <Route element={<JobSection />}>
    <Route path="/jobs" element={<Jobs />} />
    <Route path="/jobs/:jobId" element={<JobDetails />} />
    <Route path="/jobs/:jobId/apply" element={<JobApplicationRoute />} />
    <Route element={<RequireUser />}>
      <Route path="applications" element={<MyApplications />} />
      <Route path="employer/jobs" element={<EmployerJobs />} />
      <Route path="employer/jobs/new" element={<CreateJob />} />
      <Route path="employer/verification" element={<CompanyVerification />} />
      <Route path="employer/companies/:companyId/jobs/:jobId/edit" element={<EditJob />} />
      <Route path="employer/companies/:companyId/jobs/:jobId/applications" element={<EmployerApplications />} />
      <Route path="admin/companies" element={<AdminCompanyReviews />} />
    </Route>
  </Route>
);
