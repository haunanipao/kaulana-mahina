import { useState, useEffect, useMemo } from 'react';
import { fetchMoonData, LunarLocationData, readCachedMoonData, readCachedMoonLocation } from '../services/fetchMoonset';

export const useMoonObservations = (selectedDate: Date, fetchAutomatically: boolean) => {
  const dateKey = selectedDate.toDateString();
  const cached = useMemo(() => readCachedMoonData(selectedDate), [dateKey]);
  const [request, setRequest] = useState<{ dateKey: string } | null>(null);
  const [result, setResult] = useState<{ dateKey: string; data: LunarLocationData | null } | null>(null);
  const [recentLocation, setRecentLocation] = useState(readCachedMoonLocation);
  const currentResult = result?.dateKey === dateKey ? result : null;
  const observations = currentResult?.data ?? cached;
  const location = observations?.location ?? recentLocation;
  const requesting = request?.dateKey === dateKey;

  useEffect(() => {
    if (!fetchAutomatically && !requesting) return;
    let ignore = false;
    const loadData = async () => {
      const data = await fetchMoonData(selectedDate);
      if (ignore) return;
      setResult({ dateKey, data });
      if (data?.location) setRecentLocation(data.location);
      if (requesting) setRequest(null);
    };
    loadData();
    return () => { ignore = true; };
  }, [dateKey, fetchAutomatically, requesting]);

  return {
    moonriseTime: observations?.moonrise || null,
    moonsetTime: observations?.moonset || null,
    isDetectedSouthern: location ? location.lat < 0 : false,
    location,
    hasObservationData: observations !== null,
    observationsLoading: !observations && !currentResult && (fetchAutomatically || requesting),
    observationsFailed: currentResult?.data === null,
    requestObservations: () => {
      setResult(null);
      setRequest({ dateKey });
    },
  };
};
