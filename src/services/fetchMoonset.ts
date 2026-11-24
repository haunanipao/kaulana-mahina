// src/services/fetchMoonset.ts
// This is an api call to ipgeolocation.io for moon data
// The location data is cached for 24 hours to be kind to the API credits from IPGeolocation

export interface LunarLocationData {
  moonrise: string | null;
  moonset: string | null;
  moonAngle: unknown;
  isSouthern: boolean;
  location: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  } | null;
}

export const fetchMoonData = async (date?: Date): Promise<LunarLocationData> => {
  const apiKey = import.meta.env.VITE_IPGEOLOCATION_API_KEY;
  const targetDate = date || new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const dateStr = `${targetDate.getFullYear()}-${pad(targetDate.getMonth() + 1)}-${pad(targetDate.getDate())}`;
  const CACHE_KEY = `lunar_data_${dateStr}`;
  const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

  // 1. Check Cache First
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      const isFresh = Date.now() - timestamp < CACHE_DURATION;
      const hasValidLocation = data && data.location && data.location.city && data.location.city !== "undefined";
      
      if (isFresh && hasValidLocation && data.moonAngle !== undefined) {
        console.log("Using cached lunar data for:", dateStr, data.location.city);
        return data;
      }
    }
  } catch (e) {
    console.warn("Cache read failed:", e);
  }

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
      isSouthern: data.location ? parseFloat(data.location.latitude) < 0 : false,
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
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        data: result,
        timestamp: Date.now()
      }));
    } catch (error) {
      console.warn("Cache write failed:", error);
    }

    return result;
  } catch (error) {
    console.error("Fetch failed:", error);
    return {
      moonrise: null,
      moonset: null,
      moonAngle: null,
      isSouthern: false,
      location: null
    };
  }
};
