import { useEffect, useState } from 'react';

export function useRequest(request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    request({ signal: controller.signal }).then(data => {
      if (!controller.signal.aborted) setResult({ request, attempt, data, error: false });
    }).catch(() => {
      if (!controller.signal.aborted) setResult({ request, attempt, data: null, error: true });
    });
    return () => controller.abort();
  }, [request, attempt]);

  const current = result?.request === request && result.attempt === attempt ? result : null;
  return {
    loading: current === null,
    error: current?.error ?? false,
    data: current?.data ?? null,
    retry: () => setAttempt(value => value + 1)
  };
}
