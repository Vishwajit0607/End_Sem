import { useEffect, useState } from 'react';
import { fetchAstros } from '../api/astros';
import { useAppContext } from './useAppContext';
import toast from 'react-hot-toast';

export function useAstros() {
  const { astrosData, setAstrosData } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (astrosData) return;
      setLoading(true);
      setError(null);
      try {
        const result = await fetchAstros();
        if (!cancelled) {
          setAstrosData(result.data);
          setUsingFallback(result.fallback);
          if (result.fallback) {
            toast('Live API unavailable, showing fallback astronaut data', { icon: 'ℹ️' });
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to fetch astronauts');
          toast.error('Failed to fetch astronauts');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAstros();
      setAstrosData(result.data);
      setUsingFallback(result.fallback);
      toast.success(result.fallback ? 'Fallback astronaut data loaded' : 'Astronaut data refreshed');
    } catch (err) {
      setError(err.message || 'Failed to fetch astronauts');
      toast.error('Failed to fetch astronauts');
    } finally {
      setLoading(false);
    }
  };

  return { data: astrosData, loading, error, usingFallback, refresh };
}
