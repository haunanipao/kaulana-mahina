// useLunarEngine - this runs the Lunar show
// This is how the App behaves with the data

import { useState, useEffect } from 'react';
import { fetchMoonset } from '../services/fetchMoonset';
import { calculateLunarIndex } from '../utils/lunarMath';

export const useLunarEngine = () => {
  const [index, setIndex] = useState<number | null>(null);
  const [moonsetTime, setMoonsetTime] = useState<string | null>(null);

  useEffect(() => {
    const initEngine = async () => {
      const time = await fetchMoonset();
      setMoonsetTime(time);
      setIndex(calculateLunarIndex(new Date(), time));
    };

    initEngine();

    const timer = setInterval(() => {
      setIndex(calculateLunarIndex(new Date(), moonsetTime));
    }, 60000);

    return () => clearInterval(timer);
  }, [moonsetTime]);

  return { index, moonsetTime };
};