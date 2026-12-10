import Api from "./api_instance";

export async function getHiringCompanies(signal) {
  const response = await Api.get("/companies/mine", { signal });
  return response.data.companies;
}

export async function createJobDraft({ companyId, ...details }) {
  const response = await Api.post(
    `/companies/${encodeURIComponent(companyId)}/jobs`,
    details
  );

  return response.data;
}


export async function getEmployerJobs(companyId, page, signal) {
  const response = await Api.get(`/companies/${companyId}/jobs`, {
    params: { page },
    signal,
  });

  return response.data;
}

export async function publishEmployerJob({ companyId, jobId }) {
  const response = await Api.patch(`/companies/${companyId}/jobs/${jobId}/publish`);

  return response.data;
}

function employerJobPath(companyId, jobId) {
  return `/companies/${encodeURIComponent(companyId)}/jobs/${encodeURIComponent(jobId)}`;
}

export async function getEmployerJobDraft(companyId, jobId, signal) {
  const response = await Api.get(employerJobPath(companyId, jobId), { signal });
  return response.data;
}

export async function updateEmployerJobDraft({ companyId, jobId, ...details }) {
  const response = await Api.patch(employerJobPath(companyId, jobId), details);
  return response.data;
}

export async function closeEmployerJob({ companyId, jobId }) {
  const response = await Api.patch(`${employerJobPath(companyId, jobId)}/close`);
  return response.data;
}

export async function getEmployerApplications({ companyId, jobId, page, filter, sort, requirementId, signal }) {
  const companyPath = encodeURIComponent(companyId);
  const jobPath = encodeURIComponent(jobId);
  const response = await Api.get(`/companies/${companyPath}/jobs/${jobPath}/applications`, {
    params: { page, filter, sort, requirementId },
    signal,
  });

  return response.data;
}

export async function updateApplicationShortlist({ companyId, jobId, applicationId, shortlisted }) {
  const applicationPath = encodeURIComponent(applicationId);
  const response = await Api.patch(
    `${employerJobPath(companyId, jobId)}/applications/${applicationPath}/shortlist`,
    { shortlisted }
  );

  return response.data;
}

export async function updateEmployerApplicationStatus({
  companyId, jobId, applicationId, status, expectedStatus, interview,
}) {
  const companyPath = encodeURIComponent(companyId);
  const jobPath = encodeURIComponent(jobId);
  const applicationPath = encodeURIComponent(applicationId);
  const response = await Api.patch(
    `/companies/${companyPath}/jobs/${jobPath}/applications/${applicationPath}/status`,
    { status, expectedStatus, interview }
  );

  return response.data;
}
