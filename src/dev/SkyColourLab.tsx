import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  defaultSkyFrames, interpolateSky, isHexColour, minutesPerDay, minutesPerFrame,
  parseSkyPalette, serializeSkyPalette, skyFrameNames, type SkyFrame,
} from "./skyPalette";
import { createAucklandSkyClock } from "./aucklandSkyClock";
import "./sky-colour-lab.css";

const storageKey = "kaulana-mahina:sky-palette:v2";
const readClock = createAucklandSkyClock();

function readPalette() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? parseSkyPalette(saved) : defaultSkyFrames;
  } catch {
    return defaultSkyFrames;
  }
}

function formatTime(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(Math.floor(minute % 60)).padStart(2, "0")}`;
}

function ColourField({ label, value, onChange }: { label: string; value: string; onChange: (colour: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div className="sky-lab-colour">
      <label>
        {label}
        <input type="color" value={value} onChange={(event) => {
          setDraft(null);
          onChange(event.target.value);
        }} />
      </label>
      <input
        aria-label={`${label} hex`}
        aria-invalid={draft !== null && !isHexColour(draft)}
        type="text"
        value={draft ?? value}
        maxLength={7}
        spellCheck={false}
        onChange={(event) => {
          const next = event.target.value;
          setDraft(next);
          if (isHexColour(next)) onChange(next);
        }}
        onBlur={() => setDraft(null)}
        onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }}
      />
    </div>
  );
}

export default function SkyColourLab({ renderPage }: { renderPage: (skyStyle: CSSProperties) => ReactNode }) {
  const [frames, setFrames] = useState(readPalette);
  const [frameIndex, setFrameIndex] = useState(0);
  const [minute, setMinute] = useState(0);
  const [clock, setClock] = useState<ReturnType<typeof readClock> | null>(null);
  const automatic = clock !== null;
  const [editorRevision, setEditorRevision] = useState(0);
  const [notice, setNotice] = useState("");
  const [importError, setImportError] = useState("");
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, serializeSkyPalette(frames));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [frames]);

  useEffect(() => {
    if (!automatic) return;
    const timer = window.setInterval(() => setClock(readClock(new Date())), 1000);
    return () => window.clearInterval(timer);
  }, [automatic]);

  const previewMinute = clock?.paletteMinute ?? minute;
  const preview = interpolateSky(frames, previewMinute);
  const frame = frames[frameIndex];
  const skyStyle = {
    "--sky-base": preview.base,
    "--sky-glow": preview.glow,
    "--sky-horizon": preview.horizon,
    "--sky-glow-strength": preview.glowStrength,
    "--sky-horizon-strength": preview.horizonStrength,
  } as CSSProperties;

  function updateFrame(patch: Partial<SkyFrame>) {
    setFrames((current) => current.map((item, index) => index === frameIndex ? { ...item, ...patch } : item));
    setNotice("");
  }

  function selectFrame(index: number) {
    setFrameIndex(index);
    setClock(null);
    setMinute(index * minutesPerFrame);
  }

  function exportPalette() {
    const url = URL.createObjectURL(new Blob([serializeSkyPalette(frames)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "kaulana-mahina-sky-palette.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function importPalette(file: File) {
    setNotice("");
    setImportError("");
    try {
      if (file.size > 64_000) throw new Error("Choose a palette JSON file under 64 KB.");
      setFrames(parseSkyPalette(await file.text()));
      setEditorRevision((revision) => revision + 1);
      setNotice("Palette imported.");
    } catch (error) {
      setImportError(error instanceof SyntaxError ? "This file is not valid JSON."
        : error instanceof Error ? error.message : "Could not import the palette.");
    }
  }

  const gradient = [...frames, frames[0]].map((item) => item.base).join(", ");

  return (
    <>
      {renderPage(skyStyle)}
      <aside className="sky-lab" aria-label="Sky Colour Lab">
        <details>
          <summary><span>Sky Colour Lab</span><time>{formatTime(clock?.minute ?? minute)}</time></summary>
          <div className="sky-lab-body">
            <div className="sky-lab-toolbar">
              <label htmlFor="sky-preview-time">{automatic ? "Palette position" : "Preview time"}</label>
              <label className="sky-lab-auto">
                <input type="checkbox" checked={automatic} onChange={(event) => {
                  setMinute(Math.floor(previewMinute));
                  setClock(event.target.checked ? readClock(new Date()) : null);
                }} />
                Auckland clock
              </label>
            </div>
            {clock?.sunset !== undefined && <p className="sky-lab-sunset">Auckland sunset {formatTime(Math.round(clock.sunset))}</p>}
            <input
              id="sky-preview-time"
              type="range" min={0} max={minutesPerDay} step={1}
              value={Math.floor(previewMinute)}
              aria-valuetext={formatTime(previewMinute)}
              style={{ "--sky-lab-gradient": `linear-gradient(to right in oklab, ${gradient})` } as CSSProperties}
              onChange={(event) => {
                setClock(null);
                setMinute(Number(event.target.value));
              }}
            />
            <div className="sky-lab-ticks" aria-hidden="true"><span>00:00</span><span>12:00</span><span>24:00</span></div>

            <label className="sky-lab-frame">
              Keyframe
              <select value={frameIndex} onChange={(event) => {
                const index = Number(event.target.value);
                if (automatic) setFrameIndex(index);
                else selectFrame(index);
              }}>
                {skyFrameNames.map((name, index) => (
                  <option key={name} value={index}>
                    {formatTime(Math.round(clock?.anchors?.[index] ?? index * minutesPerFrame))} · {name}
                  </option>
                ))}
              </select>
            </label>
            <button className="sky-lab-jump" type="button" onClick={() => selectFrame(frameIndex)}>Preview keyframe</button>

            <div className="sky-lab-colours" key={`${frameIndex}-${editorRevision}`}>
              <ColourField label="Base" value={frame.base} onChange={(value) => updateFrame({ base: value })} />
              <ColourField label="Glow" value={frame.glow} onChange={(value) => updateFrame({ glow: value })} />
              <ColourField label="Horizon" value={frame.horizon} onChange={(value) => updateFrame({ horizon: value })} />
            </div>

            {([
              ["Glow intensity", "glowStrength", 2],
              ["Horizon intensity", "horizonStrength", 2],
            ] as const).map(([label, field, maximum]) => (
              <label className="sky-lab-strength" key={field}>
                <span>{label}</span>
                <input type="range" min={0} max={maximum} step={0.01} value={frame[field]}
                  aria-valuetext={`${Math.round(frame[field] * 100)} percent`}
                  onChange={(event) => updateFrame({ [field]: Number(event.target.value) })} />
                <span aria-hidden="true">{Math.round(frame[field] * 100)}%</span>
              </label>
            ))}

            <div className="sky-lab-actions">
              <button type="button" onClick={exportPalette}>Export JSON</button>
              <label className="sky-lab-import">
                Import JSON
                <input type="file" aria-label="Import JSON" accept=".json,application/json" onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) void importPalette(file);
                }} />
              </label>
              <button type="button" onClick={() => {
                setFrames(defaultSkyFrames);
                setEditorRevision((revision) => revision + 1);
                setImportError("");
                setNotice("Palette reset to defaults.");
              }}>Reset palette</button>
            </div>
            {notice && <p role="status">{notice}</p>}
            {importError && <p role="alert">{importError}</p>}
            {storageError && <p role="status">Local storage is unavailable. Export to keep your edits.</p>}
          </div>
        </details>
      </aside>
    </>
  );
}
