import { useEffect, useState } from "react";
import { getProject } from "../api/projects";

export default function useProject(id, own = false) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();

    getProject(id, controller.signal, own)
      .then((project) => {
        if (!controller.signal.aborted) setResult({ id, own, attempt, project });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ id, own, attempt, error });
      });

    return () => controller.abort();
  }, [id, own, attempt]);

  const current = result && result.id === id && result.own === own && result.attempt === attempt ? result : null;
  return { project: current?.project, error: current?.error, loading: Boolean(id && !current), retry: () => setAttempt((value) => value + 1) };
}
