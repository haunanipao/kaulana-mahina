import type { TimeFormat } from "../utils/timeUtils";
import { usePreference } from "../hooks/usePreference";
import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Info, Moon, RotateCcw, X } from "lucide-react";
import { StarField } from "./Background";
import { Matariki } from "./Matariki";
import { palettes, paletteIds, type Palette } from "../data/palettes";
import guide from "../data/getting-started.json";

export type PaletteControls = {
  palette: Palette;
  onPalette: (value: Palette) => void;
};
export type MenuProps = PaletteControls & {
  onReset?: () => void;
  tradition: "Hawaiian" | "Gregorian";
  onTradition: (value: "Hawaiian" | "Gregorian") => void;
  south: boolean | undefined;
  mobile: boolean;
  timeFormat: TimeFormat;
  onTimeFormat: (value: TimeFormat) => void;
  onHemisphere: (south: boolean) => void;
};
export const sections = [
  ["moondial", "Moon Calendar"],
  ["about", "About"],
  ["inspiration", "Inspiration"],
  ["contact", "Contact"],
] as const;

function GettingStarted({
  mobile,
  dismiss,
}: {
  mobile: boolean;
  dismiss: () => void;
}) {
  return (
    <section id="getting-started">
      <h2>Getting started</h2>
      <button
        className="dismiss"
        aria-label="Dismiss getting started"
        onClick={dismiss}
      >
        <X size={18} />
      </button>
      <p>{guide.welcome}</p>
      <ul>
        {[mobile ? guide.mobile : guide.desktop, ...guide.steps].map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ul>
      <p>{guide.closing}</p>
    </section>
  );
}

export function CalendarMenu({
  controls,
  active,
  onNavigate,
}: {
  controls: MenuProps;
  active: string;
  onNavigate: (id: string) => void;
}) {
  const { palette, onPalette, south, onHemisphere, mobile } = controls;
  const [status, setStatus] = usePreference(
    "sessionStorage",
    "kaulana.help",
    ["shown", "hidden"] as const,
    "shown",
  );
  const help = status === "shown";
  const scrollArea = useRef<HTMLDivElement>(null);
  const guideButton = useRef<HTMLButtonElement>(null);
  function showHelp(visible: boolean) {
    setStatus(visible ? "shown" : "hidden");
    if (visible) scrollArea.current?.scrollTo(0, 0);
    else guideButton.current?.focus();
  }
  return (
    <>
      <StarField />
      <header>
        <Matariki south={!!south} />
        <Dialog.Title>Menu</Dialog.Title>
        <button
          id="guide-toggle"
          ref={guideButton}
          aria-label="Getting started"
          aria-expanded={help}
          aria-controls={help ? "getting-started" : undefined}
          onClick={() => showHelp(!help)}
        >
          <Info size={32} />
        </button>
        <Dialog.Close aria-label="Close menu">
          <ArrowRight size={30} strokeWidth={1.5} />
        </Dialog.Close>
      </header>
      <div className="menu-scroll" ref={scrollArea}>
        {help && (
          <GettingStarted mobile={mobile} dismiss={() => showHelp(false)} />
        )}
        <div className="menu-section-heading">
          <h2 tabIndex={-1} id="settings-title">Moon Calendar Settings</h2>
          {controls.onReset && (
            <button type="button" aria-label="Reset moon calendar settings" onClick={() => {
              document.getElementById("settings-title")?.focus({ preventScroll: true });
              controls.onReset?.();
            }}>
              <RotateCcw size={14} aria-hidden /> Reset
            </button>
          )}
        </div>
        <h2 id="tradition-title">Moon Timekeeping Tradition</h2>
        <div className="hemi-toggle" role="group" aria-labelledby="tradition-title">
          {(["Hawaiian", "Gregorian"] as const).map(mode => (
            <button key={mode} type="button" aria-pressed={controls.tradition === mode}
              onClick={() => controls.onTradition(mode)}>
              {mode}
            </button>
          ))}
        </div>
        <h2 id="hemi-title">Hemisphere Perspective</h2>
        <div className="hemi-toggle" role="group" aria-labelledby="hemi-title">
          {["North", "South"].map((name, i) => (
            <button
              key={name}
              aria-pressed={south === Boolean(i)}
              onClick={() => onHemisphere(Boolean(i))}
            >
              <Moon
                aria-hidden
                size={17}
                style={{ transform: i ? "rotate(-90deg)" : "scaleX(-1) rotate(-90deg)" }}
              />
              {name}
            </button>
          ))}
        </div>
        <h2 id="time-format-title">Time Format</h2>
        <div className="hemi-toggle" role="group" aria-labelledby="time-format-title">
          {(["12", "24"] as const).map(mode => (
            <button
              key={mode}
              type="button"
              aria-pressed={controls.timeFormat === mode}
              onClick={() => controls.onTimeFormat(mode)}
            >
              {mode}-hour
            </button>
          ))}
        </div>
        <h2 id="palette-title">
          Appearance Preference <output>{palettes[palette]}</output>
        </h2>
        <div
          className="sky-options"
          role="group"
          aria-labelledby="palette-title"
        >
          {paletteIds.map((id) => (
            <button
              key={id}
              data-sky={id}
              title={palettes[id]}
              aria-label={palettes[id]}
              aria-pressed={palette === id}
              onClick={() => onPalette(id)}
            >
              <i />
            </button>
          ))}
        </div>
        <div className="menu-rule" aria-hidden>
          ✦
        </div>
        <div className="menu-section-heading"><h2>Explore</h2></div>
        <nav aria-label="Explore">
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                onNavigate(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-islands" aria-hidden="true" data-tradition={controls.tradition} />
      </div>
    </>
  );
}
