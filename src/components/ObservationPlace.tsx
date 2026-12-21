import { useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, LocateFixed, MapPin, X } from 'lucide-react';
import { deviceZone } from '../hooks/useMoonObservations';
import { placeGroups, places, placeLabel, validPlace, type Place } from '../services/observations';

export interface PlaceProps {
  place: Place | null;
  remembered: boolean;
  onChoose: (next: Place | null, remember: boolean) => void;
}

const groups = placeGroups.map(({ label, options }) => ({
  label,
  options: [...options].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' })),
}));
const zones = Array.from(new Set([deviceZone, 'UTC', ...places.map(p => p.zone),
  ...(Intl.supportedValuesOf?.('timeZone') ?? [])])).sort();
const field = 'w-full mt-1 rounded-lg border border-white/25 bg-[#201c32] px-3 py-2 text-base text-white';

export function ObservationPlace({ place, remembered, onChoose }: PlaceProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Place>(places[0]);
  const [remember, setRemember] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const request = useRef(0);

  function edit(value: Place) {
    request.current++;
    setBusy(false);
    setError('');
    setDraft(value);
  }

  function locate() {
    if (!navigator.geolocation) {
      setError('Location unavailable. Choose a place or enter coordinates.');
      return;
    }
    const id = ++request.current;
    setBusy(true);
    setError('');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (id !== request.current) return;
      edit({ name: 'My location', lat: +coords.latitude.toFixed(3),
        lon: +coords.longitude.toFixed(3), zone: deviceZone });
      setRemember(false);
    }, () => {
      if (id !== request.current) return;
      setBusy(false);
      setError('Could not get your location. Choose a place or enter coordinates.');
    }, { timeout: 10000, maximumAge: 300000 });
  }

  function toggle(next: boolean) {
    edit(place ?? places[0]);
    setRemember(remembered);
    setOpen(next);
  }

  return (
    <Dialog.Root open={open} onOpenChange={toggle}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={place ? 'Change location, ' + placeLabel(place) : 'Choose location'}
          className="inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1 text-base md:text-lg leading-tight font-body font-semibold text-white/90 hover:bg-white/10 focus-visible:outline-2">
          <MapPin size={17} aria-hidden="true" />
          <span className="text-center text-balance">{place ? placeLabel(place) : 'Choose location'}</span>
          <ChevronDown size={17} aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/65 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[201] max-h-[90dvh] w-[min(92vw,26rem)] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-3xl border border-white/20 bg-[#171428] p-6 font-body text-sm text-white shadow-2xl">
          <Dialog.Close aria-label="Close" className="absolute top-5 right-5 rounded-full p-1 hover:bg-white/10"><X size={19}/></Dialog.Close>
          <Dialog.Title className="text-xl font-semibold">Observing location</Dialog.Title>
          <Dialog.Description className="mt-2 leading-relaxed text-white/75">
            The calendar, moonrise and moonset follow local time at this place.
          </Dialog.Description>
          <form className="mt-5 grid gap-4" onSubmit={event => {
            event.preventDefault();
            if (!validPlace(draft) || busy) return;
            onChoose(draft, remember);
            toggle(false);
          }}>
            <label>Place
              <select className={field} value={places.find(p => p.name === draft.name)?.name ?? ''}
                onChange={e => edit(places.find(p => p.name === e.target.value) ?? { ...draft, name: 'Custom location' })}>
                {groups.map(({ label, options }) => (
                  <optgroup key={label} label={label}>
                    {options.map(p => <option key={p.name} value={p.name}>{placeLabel(p)}</option>)}
                  </optgroup>
                ))}
                <option value="">Custom coordinates</option>
              </select>
            </label>
            <button type="button" onClick={locate} disabled={busy} className="flex items-center justify-center gap-2 rounded-full border border-white/25 py-2 hover:bg-white/10">
              <LocateFixed size={16}/>{busy ? 'Locating…' : 'Use my location'}
            </button>
            <div className="grid grid-cols-2 gap-3">
              {(['lat','lon'] as const).map(key => {
                const max = key === 'lat' ? 90 : 180;
                return <label key={key}>{key === 'lat' ? 'Latitude' : 'Longitude'}
                  <input className={field} type="number" required step="any" min={-max} max={max}
                    value={Number.isFinite(draft[key]) ? draft[key] : ''}
                    onChange={e => edit({ ...draft, name: 'Custom location', [key]: e.target.valueAsNumber })}/>
                </label>;
              })}
            </div>
            <label>Time zone
              <select className={field} value={draft.zone}
                onChange={e => edit({ ...draft, name: 'Custom location', zone: e.target.value })}>
                {zones.map(zone => <option key={zone}>{zone}</option>)}
              </select>
            </label>
            <p className="text-xs leading-relaxed text-white/70">Use negative values for south and west. Browser location uses your device time zone. Check it before applying.</p>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/>
              Remember this place on this device
            </label>
            {error && <p role="alert" className="text-rose-200">{error}</p>}
            <button disabled={busy || !validPlace(draft)} className="rounded-full bg-[#f5a2cd] py-3 font-semibold text-[#20152e] disabled:opacity-50">Apply location</button>
            {place && <button type="button" onClick={() => { onChoose(null, false); toggle(false); }}
              className="text-xs text-white/80 underline underline-offset-4">Clear location and saved coordinates</button>}
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
