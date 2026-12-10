const objectIdPattern = /^[a-f0-9]{24}$/i;

export function getJobApplicationIntent(intent) {
  const { jobId, jobsSearch } = intent ?? {};
  if (typeof jobId !== "string" || !objectIdPattern.test(jobId)) return null;

  return {
    jobId,
    jobsSearch: typeof jobsSearch === "string" && jobsSearch.startsWith("?") ? jobsSearch : "",
  };
}
