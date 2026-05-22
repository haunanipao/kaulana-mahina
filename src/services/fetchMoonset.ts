// src/services/fetchMoonset.ts
// This is an api call to ipgeolocation.io for moon data
// The location data is cached for 24 hours to be kind to the API credits from IPGeolocation

export interface LunarLocationData {
  moonrise: string | null;
  moonset: string | null;
  isSouthern: boolean;
  location: {
    city: string;
    country: string;
    lat: number;
    lon: number;
  } | null;
}

export const fetchMoonData = async (): Promise<LunarLocationData> => {
  const apiKey = import.meta.env.VITE_IPGEOLOCATION_API_KEY;
  const CACHE_KEY = 'lunar_location_cache';
  const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

  // 1. Check Cache First
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      const isFresh = Date.now() - timestamp < CACHE_DURATION;
      const hasValidLocation = data && data.location && data.location.city && data.location.city !== "undefined";
      
      if (isFresh && hasValidLocation) {
        console.log("Using cached lunar location data:", data.location.city);
        return data;
      }
      
      // If we have a cache but it's invalid/undefined, we'll fall through to fetch fresh data
      console.log("Cache invalid or incomplete, fetching fresh data...");
    }
  } catch (e) {
    console.warn("Cache read failed:", e);
  }

  try {
    // Calling without lat/long defaults to the user's IP location
    const response = await fetch(
      `https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}`
    );
    const data = await response.json();

    const result: LunarLocationData = {
      moonrise: data.moonrise && data.moonrise !== "-:-" ? data.moonrise : null,
      moonset: data.moonset && data.moonset !== "-:-" ? data.moonset : null,
      isSouthern: data.location ? parseFloat(data.location.latitude) < 0 : false,
      location: data.location ? {
        city: data.location.city || "your city",
        country: data.location.country_name || "",
        lat: parseFloat(data.location.latitude),
        lon: parseFloat(data.location.longitude)
      } : null
    };

    console.log("New lunar data fetched for:", result.location?.city);

    // 2. Save to Cache
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      data: result,
      timestamp: Date.now()
    }));

    return result;
  } catch (error) {
    console.error("Fetch failed:", error);
    return {
      moonrise: null,
      moonset: null,
      isSouthern: false,
      location: null
    };
  }
};
