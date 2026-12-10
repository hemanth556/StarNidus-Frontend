import { useEffect, useState } from "react";
import { getJob } from "../api/jobs";

export default function useJob(jobId, loadJob = getJob) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    loadJob(jobId, controller.signal)
      .then((job) => {
        if (!controller.signal.aborted) {
          setResult({ jobId, attempt, loadJob, job });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ jobId, attempt, loadJob, error });
        }
      });

    return () => controller.abort();
  }, [jobId, attempt, loadJob]);

  const current =
    result && result.jobId === jobId && result.attempt === attempt && result.loadJob === loadJob
      ? result : null;

  return {
    job: current?.job,
    error: current?.error,
    isLoading: !current,
    retry: () => setAttempt((previous) => previous + 1),
  };
}
