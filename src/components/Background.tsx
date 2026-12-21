import { memo, useEffect, useRef } from "react";

// Repeatable positions keep the sky steady when the selected night changes.
function starSequence() {
  let seed = 271;
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current!;
    const observer = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = surface;
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = width * scale;
      surface.height = height * scale;
      const ctx = surface.getContext("2d");
      if (!ctx) return;
      ctx.scale(scale, scale);
      const random = starSequence();
      ctx.fillStyle = "#fff1da";
      for (let i = 0; i < width * height / 840; i++) {
        ctx.globalAlpha = .18 + random() * .62;
        ctx.beginPath();
        ctx.arc(random() * width, random() * height, .28 + random() ** 8, 0, 2 * Math.PI);
        ctx.fill();
      }
    });
    observer.observe(surface);
    return () => observer.disconnect();
  }, []);

  const random = starSequence();
  return <>
    <canvas ref={canvas} className="sky-stars" />
    {Array.from({ length: 21 }, (_, i) => (
      <i key={i} className="sky-glint" style={{
        left: random() * 100 + "%", top: random() * 94 + "%",
        animationDelay: -random() * 14 + "s", animationDuration: 8 + random() * 7 + "s",
      }} />
    ))}
  </>;
}

function Papa() {
  return (
    <svg className="sky-papa" viewBox="0 0 1000 100" preserveAspectRatio="none">
      <path fill="var(--sky-bottom)" d="M0 82 Q500 -60 1000 82 V100 H0Z" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} fill="none" stroke="var(--sky-rim)" strokeOpacity={.52 - i * .04}
          vectorEffect="non-scaling-stroke" strokeWidth=".8"
          d={`M0 ${86 + i * 2} Q${500 + 36 * Math.sin(i / 2)} ${-57 + i * 9} 1000 ${86 + i * 3}`} />
      ))}
      <path fill="none" stroke="#ffda99" strokeWidth="1" vectorEffect="non-scaling-stroke"
        d="M0 82 Q500 -60 1000 82" />
    </svg>
  );
}

export const Background = memo(function Background() {
  return <div aria-hidden="true" className="sky-base"><StarField /><Papa /></div>;
});
