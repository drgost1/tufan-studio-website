import type { CSSProperties } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

/** Rounded so the server and the browser print the same inline style. */
function round(value: number) {
  return Math.round(value * 100) / 100;
}

/**
 * Embers drifting up behind a section. The motion is a CSS keyframe (`.ember`
 * in globals.css) fed by per-ember variables, so it runs on the compositor and
 * costs no script time. It used to be one JS-driven animation per ember.
 */
export default function FloatingEmbers({ count = 15 }: { count?: number }) {
  const embers = Array.from({ length: count }, (_, index) => {
    const size = round(seededRandom(index * 7 + 1) * 3 + 1);
    return {
      width: size,
      height: size,
      left: `${round(seededRandom(index * 13 + 3) * 100)}%`,
      animationDelay: `${round(seededRandom(index * 17 + 5) * 8)}s`,
      animationDuration: `${round(6 + seededRandom(index * 23 + 7) * 10)}s`,
      "--ember-x": `${round((seededRandom(index * 29 + 11) - 0.5) * 150)}px`,
      "--ember-y": `${round(-(800 + seededRandom(index * 31 + 13) * 400))}px`,
    } as CSSProperties;
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]" aria-hidden="true">
      {embers.map((style, index) => (
        <span key={index} className="ember" style={style} />
      ))}
    </div>
  );
}
