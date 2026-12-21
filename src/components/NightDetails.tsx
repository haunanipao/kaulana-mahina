import { MoonArtwork } from "./MoonArtwork";
import type { Moon } from "../data/moons";
import type { getCalendarMoonAppearance } from "../utils/lunarMath";

interface NightDetailsProps {
  activeMoon: Moon;
  isSouthernHemisphere: boolean;
  appearance: ReturnType<typeof getCalendarMoonAppearance>;
}

export function NightDetails({ activeMoon, appearance, isSouthernHemisphere }: NightDetailsProps) {
  const illumination = Math.round(appearance.illuminatedFraction * 100);
  const [group, meaning] = activeMoon.anahulu.split("/");
  // Strip redundant moon name from the start of the description
  const cleanTraditional = activeMoon.traditional
    .replace(new RegExp(`^${activeMoon.name}[:\\s]*(means\\s+)?`, 'i'), (match) => {
      return match.toLowerCase().includes('means') ? 'Means ' : '';
    });

  return (
    <section id="night-details" aria-labelledby="night-title" tabIndex={-1}>
      <div className="night-reading">
        <div className="night-overview">
          <MoonArtwork
            night={activeMoon.id}
            appearance={appearance}
            alt=""
            className={isSouthernHemisphere ? "rotate-180" : "rotate-0"}
          />
          <div>
            <h2 id="night-title" lang="haw">{activeMoon.name}</h2>
            <p className="night-meta">
              <span className="night-label">{appearance.phaseName}</span> · <span className="whitespace-nowrap">{illumination}% illuminated</span>
            </p>
            <p className="night-meta">
              <span className="night-label" lang="haw">Anahulu</span>: <span lang="haw">{group}</span> / {meaning}
            </p>
          </div>
        </div>
        <p className="night-copy">{cleanTraditional}</p>
      </div>
    </section>
  );
}
