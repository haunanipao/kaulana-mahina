// src/services/fetchMoonset.ts
// This is an api call to ipgeolocation.io for moon data

export const fetchMoonset = async () => {
  const apiKey = import.meta.env.VITE_IPGEOLOCATION_API_KEY;
  const lat = "-19.8987";
  const lon = "155.6659";
// Hawaii coordinates for the api call, but this can be changed to be dynamic in the future if desired.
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