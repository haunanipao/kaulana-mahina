// useLunarEngine - this runs the Luna show
// This is how the App behaves with the data
import { useState, useEffect } from 'react';
import { fetchMoonData, LunarLocationData } from '../services/fetchMoonset';
import { calculateLunarIndex } from '../utils/lunarMath';

export const useLunarEngine = (selectedDate: Date = new Date()) => {
  const [index, setIndex] = useState<number | null>(null);
  const [lunarData, setLunarData] = useState<LunarLocationData | null>(null);

  // Fetch data when date changes
  useEffect(() => {
    const loadData = async () => {
      const data = await fetchMoonData(selectedDate);
      setLunarData(data);
    };
    loadData();
  }, [selectedDate.toDateString()]);

  // Update index based on selectedDate and moonset
  useEffect(() => {
    setIndex(calculateLunarIndex(selectedDate));
    
    // Only set up a timer if we are looking at "Today"
    const isToday = selectedDate.toDateString() === new Date().toDateString();
    
    if (isToday) {
      const timer = setInterval(() => {
        setIndex(calculateLunarIndex(new Date()));
      }, 60000);
      return () => clearInterval(timer);
    }
  }, [selectedDate.toDateString(), lunarData?.moonset]);

  return { 
    index, 
    moonriseTime: lunarData?.moonrise || null,
    moonsetTime: lunarData?.moonset || null,
    isDetectedSouthern: lunarData?.isSouthern || false,
    location: lunarData?.location || null
  };
};