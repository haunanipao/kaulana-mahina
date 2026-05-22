// useLunarEngine - this runs the Luna show
// This is how the App behaves with the data
import { useState, useEffect } from 'react';
import { fetchMoonData, LunarLocationData } from '../services/fetchMoonset';
import { calculateLunarIndex } from '../utils/lunarMath';

export const useLunarEngine = () => {
  const [index, setIndex] = useState<number | null>(null);
  const [lunarData, setLunarData] = useState<LunarLocationData | null>(null);

  useEffect(() => {
    const initEngine = async () => {
      const data = await fetchMoonData();
      setLunarData(data);

      const realNow = new Date();
      // We create a "Lunar Clock" that is exactly 24 hours behind if it's before 6am
      let effectiveDate = new Date(realNow.getTime());

      if (realNow.getHours() < 6) {
        effectiveDate.setDate(realNow.getDate() - 1);
        console.log("Midnight Shield Active: Using yesterday's date:", effectiveDate.toDateString());
      }

      // We pass the EFFECTIVE date (April 19) to the math
      const newIndex = calculateLunarIndex(effectiveDate, data.moonset);
      setIndex(newIndex);
    };

    initEngine();

    const timer = setInterval(() => {
      const realNow = new Date();
      let effectiveDate = new Date(realNow.getTime());

      if (realNow.getHours() < 6) {
        effectiveDate.setDate(realNow.getDate() - 1);
      }
      
      setIndex(calculateLunarIndex(effectiveDate, lunarData?.moonset || null));
    }, 60000);

    return () => clearInterval(timer);
  }, [lunarData?.moonset]);

  return { 
    index, 
    moonriseTime: lunarData?.moonrise || null,
    moonsetTime: lunarData?.moonset || null,
    isDetectedSouthern: lunarData?.isSouthern || false,
    location: lunarData?.location || null
  };
};