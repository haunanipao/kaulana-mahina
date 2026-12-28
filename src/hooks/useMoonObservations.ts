import { useEffect, useMemo, useRef, useState } from 'react';
import { observe, places, validPlace, type Place } from '../services/observations';

const key = 'kaulana.observer';
export const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

function initialPlace(): { place: Place | null; remembered: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (validPlace(saved)) return { place: saved, remembered: true };
  } catch { /* Storage is optional. */ }
  // A visible regional reference, never a claim to know the user's position.
  return { place: places.find(p => p.zone === deviceZone && Math.abs(p.lat) < 90) ?? null, remembered: false };
}

export function useObserver() {
  const [{ place, remembered }, setPlace] = useState(initialPlace);
  const manual = useRef(remembered);
  useEffect(() => {
    if (manual.current) return;
    const controller = new AbortController();
    fetch('/api/location', { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(location => {
        if (!controller.signal.aborted && !manual.current && validPlace(location)) {
          setPlace({ place: location, remembered: false });
        }
      })
      .catch(() => { /* Offline or local preview: keep the regional reference. */ });
    return () => controller.abort();
  }, []);
  function choose(next: Place | null, remember: boolean) {
    manual.current = true;
    let saved = false;
    try {
      if (next && remember) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      saved = !!next && remember;
    } catch { /* Keep using the selection in memory. */ }
    setPlace({ place: next, remembered: saved });
  }
  return { place, remembered, zone: place?.zone ?? deviceZone, choose };
}

export function useMoonObservations(date: Date, place: Place | null) {
  return useMemo(() => place ? observe(date, place) : null, [date, place]);
}
