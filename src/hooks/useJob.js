import { useEffect, useState } from "react";
import { getJob } from "../api/jobs";

export default function useJob(jobId) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getJob(jobId, controller.signal)
      .then((job) => {
        if (!controller.signal.aborted) {
          setResult({ jobId, attempt, job });
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ jobId, attempt, error });
        }
      });

    return () => controller.abort();
  }, [jobId, attempt]);

  const current =
    result?.jobId === jobId && result.attempt === attempt ? result : null;

  return {
    job: current?.job,
    error: current?.error,
    isLoading: !current,
    retry: () => setAttempt((previous) => previous + 1),
  };
}