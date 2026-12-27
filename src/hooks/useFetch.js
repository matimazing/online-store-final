import { useCallback, useEffect, useState } from 'react';
import { request } from '../services/api.js';

/**
 * useFetch('/products') -> { data, loading, error, refetch }
 * Сам запрос выполняет services/api.js. Если path = null — запрос пропускается.
 */
export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!path) {
      setData(null);
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setData(null);

    request(path, { signal: controller.signal })
      .then((result) => setData(result))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Не удалось загрузить данные');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [path, reloadKey]);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, loading, error, refetch };
}
