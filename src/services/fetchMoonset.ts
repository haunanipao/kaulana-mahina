// src/services/fetchMoonset.ts
// This is an api call to ipgeolocation.io for moon data
// The location data is cached for 24 hours to be kind to the API credits from IPGeolocation
import { format } from 'date-fns';

export interface LunarLocationData {
  moonrise: string | null;
  moonset: string | null;
  moonAngle: unknown;
  location: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  } | null;
}

const CACHE_DURATION = 24 * 60 * 60 * 1000;
const LOCATION_CACHE_KEY = 'lunar_last_location';
const inFlight = new Map<string, Promise<LunarLocationData | null>>();

const readCache = <T>(key: string): T | null => {
  try {
    const cached = localStorage.getItem(key);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_DURATION) return data;
    }
  } catch (e) {
    console.warn("Cache read failed:", e);
  }
  return null;
};

export const readCachedMoonData = (date: Date): LunarLocationData | null => {
  const data = readCache<LunarLocationData>(`lunar_data_${format(date, 'yyyy-MM-dd')}`);
  return data?.location?.city && data.location.city !== "undefined" && data.moonAngle !== undefined
    ? data
    : null;
};

export const readCachedMoonLocation = () => readCache<LunarLocationData['location']>(LOCATION_CACHE_KEY);

const requestMoonData = async (dateStr: string): Promise<LunarLocationData | null> => {
  const apiKey = import.meta.env.VITE_IPGEOLOCATION_API_KEY;
  try {
    // Calling with date parameter
    const url = `https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&date=${dateStr}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Astronomy API returned HTTP ${response.status}`);
    const data = await response.json();

    const result: LunarLocationData = {
      moonrise: data.moonrise && data.moonrise !== "-:-" ? data.moonrise : null,
      moonset: data.moonset && data.moonset !== "-:-" ? data.moonset : null,
      moonAngle: data.moon_angle ?? null,
      location: data.location ? {
        city: data.location.city || "your city",
        country: data.location.country_name || "",
        lat: parseFloat(data.location.latitude),
        lon: parseFloat(data.location.longitude)
      } : null
    };

    console.log("New lunar data fetched for:", dateStr, result.location?.city);

    // 2. Save to Cache
    try {
      localStorage.setItem(`lunar_data_${dateStr}`, JSON.stringify({
        data: result,
        timestamp: Date.now()
      }));
      if (result.location) {
        localStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify({ data: result.location, timestamp: Date.now() }));
      }
    } catch (error) {
      console.warn("Cache write failed:", error);
    }

    return result;
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
};

export const fetchMoonData = (date: Date): Promise<LunarLocationData | null> => {
  const cached = readCachedMoonData(date);
  if (cached) return Promise.resolve(cached);

  const dateStr = format(date, 'yyyy-MM-dd');
  const pending = inFlight.get(dateStr);
  if (pending) return pending;

  const request = requestMoonData(dateStr).finally(() => inFlight.delete(dateStr));
  inFlight.set(dateStr, request);
  return request;
};
