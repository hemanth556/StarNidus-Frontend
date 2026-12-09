import { useCallback, useEffect, useRef, useState } from "react";

export default function useAxiosMutation({ mutationFn, onSuccess, onError }) {
  const [isPending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const pendingCount = useRef(0);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const mutateAsync = useCallback(async (variables) => {
    pendingCount.current += 1;
    setPending(true);
    setError(null);
    try {
      const result = await mutationFn(variables);
      await onSuccess?.(result, variables);
      return result;
    } catch (err) {
      if (mounted.current) setError(err);
      await onError?.(err, variables);
      throw err;
    } finally {
      pendingCount.current -= 1;
      if (mounted.current) setPending(pendingCount.current > 0);
    }
  }, [mutationFn, onSuccess, onError]);

  const mutate = useCallback((variables) => {
    // Event handlers use mutate, while callers that handle errors await mutateAsync.
    void mutateAsync(variables).catch(() => {});
  }, [mutateAsync]);

  return { mutate, mutateAsync, isPending, isLoading: isPending, error };
}
