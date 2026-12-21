import stars from "../assets/matariki.json";
import { MoonTransition } from "./MoonTransition";

// The supplied star positions are drawn for the southern sky.
export function Matariki({ south }: { south: boolean }) {
  return (
    <MoonTransition identity={String(south)} className="matariki">
      <svg
        aria-hidden="true"
        width="45"
        height="32"
        viewBox="24 38 398 264"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        style={{ transform: south ? undefined : "rotate(180deg)" }}
      >
        {stars.map(({ transform, path }, i) => (
          <g key={transform} transform={transform}>
            <path
              d={path}
              style={{
                animationDelay: (south ? i : stars.length - 1 - i) * 110 + "ms",
              }}
            />
          </g>
        ))}
      </svg>
    </MoonTransition>
  );
}
