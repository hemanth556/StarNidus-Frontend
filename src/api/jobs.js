import Api from "./api_instance";

export async function getJobs(page, signal, { q, workArrangement } = {}) {
  const response = await Api.get("/jobs", {
    params: { page, q: q || undefined, workArrangement: workArrangement || undefined },
    signal,
  });

  return response.data;
}

export async function getJob(jobId, signal) {
  const response = await Api.get(`/jobs/${encodeURIComponent(jobId)}`, {
    signal,
  });

  return response.data;
}

export function getNextJobsPage(lastPage) {
  return lastPage.hasMore ? lastPage.page + 1 : undefined;
}

export async function getMyApplications(page, signal) {
  const response = await Api.get("/jobs/applications/mine", {
    params: { page },
    signal,
  });

  return response.data;
}

export async function submitJobApplication({ jobId, ...evidence }) {
  const response = await Api.post(
    `/jobs/${encodeURIComponent(jobId)}/applications`,
    evidence
  );

  return response.data;
}
