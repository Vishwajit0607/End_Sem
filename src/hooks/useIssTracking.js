import { useEffect, useRef, useCallback, useState } from 'react';
import { fetchIssLocation } from '../api/iss';
import { haversine, calculateSpeed } from '../utils/haversine';
import { useAppContext } from './useAppContext';
import toast from 'react-hot-toast';

export function useIssTracking() {
  const {
    issPositions,
    issCurrent,
    issLastUpdated,
    issSpeedHistory,
    addIssPosition,
    addSpeed,
  } = useAppContext();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const prevPosRef = useRef(null);
  const intervalRef = useRef(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchIssLocation();
      const data = result.data;
      setUsingFallback(result.fallback);
      if (result.fallback) {
        toast('Using simulated ISS data (API unavailable)', { icon: 'ℹ️' });
      }

      const { latitude, longitude } = data.iss_position;
      const lat = parseFloat(latitude);
      const lon = parseFloat(longitude);
      const position = { lat, lon, timestamp: Date.now() };

      if (prevPosRef.current) {
        const distance = haversine(
          prevPosRef.current.lat,
          prevPosRef.current.lon,
          lat,
          lon
        );
        const timeSeconds = (position.timestamp - prevPosRef.current.timestamp) / 1000;
        const speed = calculateSpeed(distance, timeSeconds);
        addSpeed(speed);
      }

      prevPosRef.current = position;
      addIssPosition(position);
    } catch (err) {
      setError(err.message || 'Failed to fetch ISS location');
      toast.error('Failed to fetch ISS location');
    } finally {
      setLoading(false);
    }
  }, [addIssPosition, addSpeed]);

  useEffect(() => {
    const initTimer = setTimeout(() => refresh(), 0);
    intervalRef.current = setInterval(refresh, 15000);
    return () => {
      clearTimeout(initTimer);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const currentSpeed =
    issSpeedHistory.length > 0
      ? issSpeedHistory[issSpeedHistory.length - 1].speed
      : 0;

  return {
    current: issCurrent,
    positions: issPositions,
    speedHistory: issSpeedHistory,
    currentSpeed,
    lastUpdated: issLastUpdated,
    totalTracked: issPositions.length,
    loading,
    error,
    usingFallback,
    refresh,
  };
}
