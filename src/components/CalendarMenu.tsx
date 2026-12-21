import type { TimeFormat } from "../utils/timeUtils";
import { usePreference } from "../hooks/usePreference";
import { useRef, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Info, Moon, X } from "lucide-react";
import { format } from "date-fns";
import { StarField } from "./Background";
import { Matariki } from "./Matariki";
import { MoonArtwork } from "./MoonArtwork";
import { MoonTransition } from "./MoonTransition";
import { moonDescription, type Moon as LunarNight } from "../data/moons";
import { palettes, paletteIds, type Palette } from "../data/palettes";
import type { getCalendarMoonAppearance } from "../utils/lunarMath";
import guide from "../data/getting-started.json";

export type PaletteControls = {
  palette: Palette;
  onPalette: (value: Palette) => void;
};
type Preview = {
  angle: number;
  date: Date;
  moon: LunarNight;
  appearance: ReturnType<typeof getCalendarMoonAppearance>;
  south: boolean;
};
export type MenuProps = PaletteControls &
  Preview & {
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

function OrbitPreview({ angle, date, moon, appearance, south }: Preview) {
  return (
    <div className="orbit-preview">
      <div
        className="mini-orbit"
        style={{ "--turn": angle + "deg" } as CSSProperties}
      >
        <MoonTransition identity={String(south)}>
          <MoonArtwork
            night={moon.id}
            appearance={appearance}
            alt=""
            className={south ? "rotate-180" : ""}
          />
        </MoonTransition>
      </div>
      <div>
        <small>
          <span>
            {format(date, "d MMM yyyy")} · Night {moon.id}
          </span>
          <span>{Math.round(appearance.illuminatedFraction * 100)}%</span>
        </small>
        <strong lang="haw">{moon.name}</strong>
        <span className="moon-meaning">{moonDescription(moon)}</span>
      </div>
    </div>
  );
}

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
        <Matariki south={south} />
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
        <h2 id="hemi-title">Hemisphere</h2>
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
                style={{ transform: i ? "rotate(-90deg)" : "rotate(90deg)" }}
              />
              {name}
            </button>
          ))}
        </div>
        <h2 id="time-format-title">Time format</h2>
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
          Appearance <output>{palettes[palette]}</output>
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
        <h2>Take the moon with you</h2>
        <OrbitPreview {...controls} />
        <details>
          <summary>Widgets &amp; calendar</summary>
          <p>
            Preview only. Website and iPhone widgets and calendar integration
            are planned.
          </p>
        </details>
        <div className="menu-rule" aria-hidden>
          ✦
        </div>
        <h2>Explore</h2>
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
      </div>
    </>
  );
}
