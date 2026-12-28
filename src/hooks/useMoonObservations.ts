import { useEffect, useMemo, useState } from 'react';
import { observe, places, validPlace, type Place } from '../services/observations';

const key = 'kaulana.observer';
export const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

const regionalPlace = places.find(p => p.zone === deviceZone && Math.abs(p.lat) < 90) ?? null;

function savedObserver() {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (validPlace(saved)) return { place: saved, remembered: true };
  } catch { /* Storage is optional. */ }
  return null;
}

export function useObserver() {
  const [manual, setManual] = useState(savedObserver);
  const [detected, setDetected] = useState<Place | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/location', { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(location => {
        if (!controller.signal.aborted && validPlace(location)) setDetected(location);
      })
      .catch(() => { /* Offline or local preview: keep the regional reference. */ });
    return () => controller.abort();
  }, []);
  const automatic = detected ?? regionalPlace;
  const place = manual?.place ?? automatic;
  function choose(next: Place | null, remember: boolean) {
    let saved = false;
    try {
      if (next && remember) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      saved = !!next && remember;
    } catch { /* Keep using the selection in memory. */ }
    setManual(next ? { place: next, remembered: saved } : null);
  }
  return { place, automatic, remembered: !!manual?.remembered, zone: place?.zone ?? deviceZone, choose };
}

export function useMoonObservations(date: Date, place: Place | null) {
  return useMemo(() => place ? observe(date, place) : null, [date, place]);
}
