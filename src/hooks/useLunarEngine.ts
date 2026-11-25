// useLunarEngine - this runs the Luna show
// This is how the App behaves with the data
import { useState, useEffect, useMemo } from 'react';
import { fetchMoonData, LunarLocationData, readCachedMoonData, readCachedMoonLocation } from '../services/fetchMoonset';
import { alignFullMoonDate, estimateLunarIndex, getLunarIndexFromAngle } from '../utils/lunarMath';

export const useLunarEngine = (selectedDate: Date, fetchAutomatically: boolean) => {
  const dateKey = selectedDate.toDateString();
  const cached = useMemo(() => readCachedMoonData(selectedDate), [dateKey]);
  const [request, setRequest] = useState<{ dateKey: string } | null>(null);
  const [result, setResult] = useState<{ dateKey: string; data: LunarLocationData | null } | null>(null);
  const [recentLocation, setRecentLocation] = useState(readCachedMoonLocation);
  const currentResult = result?.dateKey === dateKey ? result : null;
  const phaseData = currentResult?.data ?? cached;
  const location = phaseData?.location ?? recentLocation;
  const requesting = request?.dateKey === dateKey;
  const apiIndex = getLunarIndexFromAngle(phaseData?.moonAngle);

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
    index: alignFullMoonDate(selectedDate, apiIndex ?? estimateLunarIndex(selectedDate)),
    moonriseTime: phaseData?.moonrise || null,
    moonsetTime: phaseData?.moonset || null,
    isDetectedSouthern: location ? location.lat < 0 : false,
    location,
    hasObservationData: phaseData !== null,
    observationsLoading: !phaseData && !currentResult && (fetchAutomatically || requesting),
    observationsFailed: currentResult?.data === null,
    requestObservations: () => {
      setResult(null);
      setRequest({ dateKey });
    },
  };
};
