// useLunarEngine - this runs the Luna show
// This is how the App behaves with the data
import { useState, useEffect } from 'react';
import { fetchMoonData, LunarLocationData } from '../services/fetchMoonset';
import { alignFullMoonDate, estimateLunarIndex, getLunarIndexFromAngle } from '../utils/lunarMath';

export const useLunarEngine = (selectedDate: Date) => {
  const dateKey = selectedDate.toDateString();
  const [result, setResult] = useState<{ dateKey: string; data: LunarLocationData } | null>(null);
  const lunarData = result?.data;
  const phaseData = result?.dateKey === dateKey ? lunarData : null;
  const apiIndex = getLunarIndexFromAngle(phaseData?.moonAngle);

  // Fetch data when date changes
  useEffect(() => {
    let ignore = false;
    const loadData = async () => {
      const data = await fetchMoonData(selectedDate);
      if (!ignore) setResult({ dateKey, data });
    };
    loadData();
    return () => { ignore = true; };
  }, [dateKey]);

  return { 
    index: alignFullMoonDate(selectedDate, apiIndex ?? estimateLunarIndex(selectedDate)),
    moonAngle: phaseData?.moonAngle,
    moonriseTime: phaseData?.moonrise || null,
    moonsetTime: phaseData?.moonset || null,
    isDetectedSouthern: lunarData?.isSouthern || false,
    location: lunarData?.location || null
  };
};
