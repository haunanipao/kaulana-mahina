import { useId, type CSSProperties } from "react";
import { moonArtworkFrames } from "../data/moonArtwork";

interface MoonArtworkProps {
  night: number;
  appearance?: { illuminatedFraction: number; waxing: boolean };
  transparentShadow?: boolean;
  alt: string;
  className?: string;
  style?: CSSProperties;
}

const textureUrl = "/moons/15.png";
const textureSize = 2130;
const rimInnerRadius = 980;
const moonCropRadius = 1040;
const edgeFadeWidth = 24;
const shadowOpacity = 0.75;

export function MoonArtwork({ night, appearance, transparentShadow = false, alt, className, style }: MoonArtworkProps) {
  const textureId = useId();
  const maskId = useId();
  const shadowId = useId();
  const rimId = useId();
  const cropId = useId();
  const edgeGradientId = useId();
  const edgeMaskId = useId();
  const frame = moonArtworkFrames[appearance ? 14 : night - 1];
  const moonCenterX = frame.texture[0] + 1071;
  const moonCenterY = frame.texture[1] + 1070;

  // The projected terminator is half an ellipse. Its signed horizontal
  // radius determines the illuminated fraction of the disc.
  const r = moonCropRadius;
  const terminator = appearance ? (2 * appearance.illuminatedFraction - 1) * r : 0;
  // Extend the shadow past the limb so the disc mask alone defines the rim.
  const phaseShadow = (
    <path
      d={`M 0 ${-r} V ${-2 * r} H ${-2 * r} V ${2 * r} H 0 V ${r}
        A ${Math.abs(terminator)} ${r} 0 0 ${terminator > 0 ? 1 : 0} 0 ${-r} Z`}
      transform={`translate(${moonCenterX} ${moonCenterY}) scale(${appearance?.waxing ? 1 : -1} 1)`}
      fill="black"
    />
  );
  // Keep a visible marker when a nearly unlit moon has no readable crescent.
  const showNewMoonMarker = transparentShadow && appearance && appearance.illuminatedFraction < 0.005;
  const hasDrawnShadow = !appearance && frame.transform;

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
        {appearance && (
          <>
            <radialGradient id={edgeGradientId}>
              <stop offset={1 - edgeFadeWidth / r} stopColor="white" />
              <stop offset={1} stopColor="white" stopOpacity={0} />
            </radialGradient>
            <mask id={edgeMaskId} maskUnits="userSpaceOnUse" style={{ maskType: transparentShadow ? "luminance" : "alpha" }}>
              <circle cx={moonCenterX} cy={moonCenterY} r={r} fill={`url(#${edgeGradientId})`} />
              {transparentShadow && phaseShadow}
            </mask>
          </>
        )}
        <image
          id={textureId}
          href={textureUrl}
          x={frame.texture[0]}
          y={frame.texture[1]}
          width={textureSize}
          height={textureSize}
        />
        {hasDrawnShadow && (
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
      {showNewMoonMarker && (
        <circle cx={moonCenterX} cy={moonCenterY} r={r - edgeFadeWidth} fill="black" fillOpacity={0.34}
          stroke="white" strokeOpacity={0.20} strokeWidth={22} />
      )}
      <g clipPath={`url(#${cropId})`} mask={appearance ? `url(#${edgeMaskId})` : undefined}>
        <use href={`#${textureId}`} style={!appearance && frame.fullyShaded ? { filter: `brightness(${1 - shadowOpacity})` } : undefined} />
        {appearance && !transparentShadow && (
          <g opacity={shadowOpacity}>{phaseShadow}</g>
        )}
        {hasDrawnShadow && (
          <g mask={`url(#${maskId})`} fill="black" opacity={shadowOpacity}>
            <use href={`#${shadowId}`} />
            {/* Extend the shadow only at the rim so the center of the phase keeps its original shape. */}
            <use href={`#${shadowId}`} clipPath={`url(#${rimId})`} stroke="black" strokeWidth={46} strokeLinejoin="round" />
          </g>
        )}
      </g>
    </svg>
  );
}
