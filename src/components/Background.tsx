import { memo, useEffect, useRef, useState, useId } from "react";

// Repeatable positions keep the sky steady when the selected night changes.
function starSequence() {
  let seed = 271;
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const surface = canvas.current!;
    const paint = () => {
      const { clientWidth: width, clientHeight: height } = surface;
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = width * scale;
      surface.height = height * scale;
      const ctx = surface.getContext("2d");
      if (!ctx) return;
      ctx.scale(scale, scale);
      const random = starSequence();
      const style = getComputedStyle(surface);
      const ivory = style.getPropertyValue("--star-ivory").trim();
      const champagne = style.getPropertyValue("--star-champagne").trim();
      for (let i = 0; i < width * height / 840; i++) {
        ctx.globalAlpha = .18 + random() * .62;
        ctx.beginPath();
        const x = random() * width, y = random() * height, radius = .28 + random() ** 8;
        ctx.fillStyle = radius >= .55 ? champagne : ivory;
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fill();
      }
    };
    const observer = new ResizeObserver(paint);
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
  const surface = useRef<SVGSVGElement>(null);
  const id = useId();
  const [{ width, height }, setSize] = useState({ width: 1000, height: 100 });

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.width && contentRect.height) setSize(contentRect);
    });
    observer.observe(surface.current!);
    return () => observer.disconnect();
  }, []);

  // Keep the crest between the two lines of verse, even on narrow screens.
  const crest = height * .11;
  const rise = Math.min(height * .87, width * .082);
  const arc = `M0 ${crest + rise} Q${width / 2} ${crest - rise} ${width} ${crest + rise}`;
  const earth = `${arc} V${height} H0 Z`;
  const gradient = (name: string, colors: string[]) => (
    <linearGradient id={id + name}>
      {colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />)}
    </linearGradient>
  );

  return (
    <svg ref={surface} className="sky-papa" style={{ overflow: "visible" }}>
      <defs>
        <clipPath id={id + "earth"}><path d={earth} /></clipPath>
        {gradient("edge", ["#be7e87", "var(--champagne-edge)", "var(--champagne-crest)", "var(--champagne-edge)", "#be7e87"])}
        {gradient("lines", ["#bf78ae55", "var(--champagne-contour)", "#f5b2a330", "var(--champagne-contour)", "#bf78ae55"])}
      </defs>
      <g fill="none">
        <path d={arc} stroke="var(--papa-aura, #823bd4a8)" strokeWidth="80" transform="translate(0 10)" filter="blur(39px)" />
        <path d={arc} stroke="var(--papa-glow, #d196ffad)" strokeWidth="30" transform="translate(0 3)" filter="blur(16px)" />
        <path d={arc} stroke="var(--papa-light, #ffbcbaad)" strokeWidth="11" transform="translate(0 1)" filter="blur(6px)" />
        <path d={earth} fill="var(--sky-bottom)" />
        <g clipPath={`url(#${id}earth)`}>
          <path d={arc} stroke="var(--papa-reflection, #8b4bae88)" strokeWidth="24" filter="blur(12px)" />
          {[6, 14, 24, 37, 53, 72].map((offset, i) => (
            <path key={offset} d={arc} transform={`translate(0 ${offset * Math.min(1, height / 90)})`}
              stroke={`url(#${id}lines)`} opacity={.76 * (1 - i * .14)} />
          ))}
        </g>
        <path d={arc} stroke="var(--champagne-reflection)" strokeWidth="4" filter="blur(3px)" />
        <path d={arc} stroke={`url(#${id}edge)`} strokeWidth="2" />
      </g>
    </svg>
  );
}

export const Background = memo(function Background() {
  return <div aria-hidden="true" className="sky-base"><StarField /><Papa /></div>;
});
