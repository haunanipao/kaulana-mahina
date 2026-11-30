import { useId, type CSSProperties } from "react";
import { moonArtworkFrames } from "../data/moonArtwork";

interface MoonArtworkProps {
  night: number;
  alt: string;
  className?: string;
  style?: CSSProperties;
}

const textureUrl = "/moons/15.png";
const textureSize = 2130;
const rimInnerRadius = 980;
const moonCropRadius = 1040;

export function MoonArtwork({ night, alt, className, style }: MoonArtworkProps) {
  const textureId = useId();
  const maskId = useId();
  const shadowId = useId();
  const rimId = useId();
  const cropId = useId();
  const frame = moonArtworkFrames[night - 1];
  const moonCenterX = frame.texture[0] + 1071;
  const moonCenterY = frame.texture[1] + 1070;

  return (
    <svg
      className={className}
      style={style}
      width={1065}
      height={1065}
      viewBox={frame.viewBox}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
    >
      <defs>
        <clipPath id={cropId}>
          <circle cx={moonCenterX} cy={moonCenterY} r={moonCropRadius} />
        </clipPath>
        <image
          id={textureId}
          href={textureUrl}
          x={frame.texture[0]}
          y={frame.texture[1]}
          width={textureSize}
          height={textureSize}
        />
        {frame.transform && (
          <>
            <mask id={maskId} maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }}>
              <use href={`#${textureId}`} />
            </mask>
            <g id={shadowId} transform={`matrix(${frame.transform})`}>
              {frame.paths?.map(({ d, fillRule }) => <path key={d} d={d} fillRule={fillRule} />)}
            </g>
            <clipPath id={rimId}>
              <path
                clipRule="evenodd"
                d={`M0 0 H2200 V2200 H0 Z
                  M ${moonCenterX - rimInnerRadius} ${moonCenterY}
                  a ${rimInnerRadius} ${rimInnerRadius} 0 1 0 ${rimInnerRadius * 2} 0
                  a ${rimInnerRadius} ${rimInnerRadius} 0 1 0 ${-rimInnerRadius * 2} 0 Z`}
              />
            </clipPath>
          </>
        )}
      </defs>
      <g clipPath={`url(#${cropId})`}>
        <use href={`#${textureId}`} style={frame.fullyShaded ? { filter: "brightness(0.15)" } : undefined} />
        {frame.transform && (
          <g mask={`url(#${maskId})`} fill="black" opacity={0.85}>
            <use href={`#${shadowId}`} />
            {/* Extend the shadow only at the rim so the center of the phase keeps its original shape. */}
            <use href={`#${shadowId}`} clipPath={`url(#${rimId})`} stroke="black" strokeWidth={46} strokeLinejoin="round" />
          </g>
        )}
      </g>
    </svg>
  );
}
