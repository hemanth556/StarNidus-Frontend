import { useEffect, useState } from "react";
import { getHiringCompanies } from "../api/employerJobs";

export default function useHiringCompanies() {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    getHiringCompanies(controller.signal)
      .then((companies) => {
        if (!controller.signal.aborted) setResult({ attempt, companies });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ attempt, failed: true });
      });

    return () => controller.abort();
  }, [attempt]);

  return {
    current: result?.attempt === attempt ? result : null,
    retry: () => setAttempt((previous) => previous + 1),
  };
}