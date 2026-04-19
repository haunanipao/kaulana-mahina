// src/services/fetchMoonset.ts
// This is an api call to ipgeolocation.io for moon data

export const fetchMoonset = async () => {
  const apiKey = import.meta.env.VITE_IPGEOLOCATION_API_KEY;
  const lat = "-36.8485";
  const lon = "174.7633";

  try {
    const response = await fetch(
      `https://api.ipgeolocation.io/astronomy?apiKey=${apiKey}&lat=${lat}&long=${lon}`
    );
    const data = await response.json();
    return data.moonset && data.moonset !== "-:-" ? data.moonset : null;
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
};