"use client";

import { useEffect, useRef, useState } from "react";
import KitsuneLogo from "./KitsuneLogo";
import { hasPageBooted, markIntroBypassed, markIntroDone, resetIntro } from "@/lib/intro";

/**
 * The intro runs on CSS, not on JavaScript: the counter, the bar and the seam
 * start with the first paint, and a CSS fail-safe opens the shutter on its own
 * if the scripts are slow or never arrive. JavaScript only opens it early, as
 * soon as the page is interactive. The loader used to wait for hydration to
 * even start counting, so a slow link sat on a frozen "000".
 *
 * Timings mirror the `.intro` rules in globals.css. Change both together.
 */
const FIRST_VISIT_MS = 1600;
const REPEAT_VISIT_MS = 650;
const FAILSAFE_MS = 5000;
const SHUTTER_MS = 800;

/**
 * Runs while the HTML is parsed, before the loader paints: a visitor who has
 * already seen the intro this session gets the short version. It has to be an
 * inline script because the counter starts before React does.
 */
const INTRO_BOOT_SCRIPT =
  '(function(){try{var k="tufan:intro-seen";if(sessionStorage.getItem(k)==="1"){document.currentScript.parentElement.dataset.intro="fast"}else{sessionStorage.setItem(k,"1")}}catch(e){}})()';

type Phase = "counting" | "opening" | "gone";

/** Milliseconds since the loader's CSS animations started. */
function readIntroClock(root: HTMLElement): number {
  const failsafe = root
    .getAnimations?.()
    .find((animation) => animation instanceof CSSAnimation && animation.animationName === "intro-failsafe");
  const elapsed = failsafe?.currentTime;
  // No Web Animations support: time since navigation start is close enough
  return typeof elapsed === "number" ? elapsed : performance.now();
}

export default function LoadingScreen() {
  const [skipIntro] = useState(hasPageBooted);
  const [phase, setPhase] = useState<Phase>(skipIntro ? "gone" : "counting");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    resetIntro();
    const root = rootRef.current;
    if (skipIntro || !root) {
      markIntroDone();
      return;
    }

    const timers: number[] = [];
    const later = (callback: () => void, delay: number) => {
      timers.push(window.setTimeout(callback, Math.max(delay, 0)));
    };
    const elapsed = readIntroClock(root);

    if (elapsed >= FAILSAFE_MS) {
      // CSS already opened the shutter. Leave the page as the visitor sees it
      // and just clear the loader out once its own animation has finished.
      markIntroBypassed();
      markIntroDone();
      later(() => setPhase("gone"), FAILSAFE_MS + SHUTTER_MS - elapsed);
    } else {
      const duration = root.dataset.intro === "fast" ? REPEAT_VISIT_MS : FIRST_VISIT_MS;
      later(() => {
        setPhase("opening");
        markIntroDone();
        later(() => setPhase("gone"), SHUTTER_MS + 50);
      }, duration - elapsed);
    }

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [skipIntro]);

  if (phase === "gone") return null;

  return (
    <div
      ref={rootRef}
      className={`intro fixed inset-0 z-[100] ${phase === "opening" ? "is-open" : ""}`}
      aria-hidden="true"
      // The boot script may add data-intro before React hydrates this node
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />

      {/* Shutter halves split open to reveal the hero */}
      <div className="intro-shutter intro-shutter--top" />
      <div className="intro-shutter intro-shutter--bottom" />

      {/* The seam the shutter opens along */}
      <div className="intro-seam absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-storm-red to-transparent shadow-[0_0_20px_#E63946]" />

      <div className="intro-content absolute inset-0 flex flex-col items-center justify-center">
        <div className="relative mask-breathe mb-8">
          <div className="absolute inset-0 -m-8 rounded-full bg-storm-red/20 blur-2xl" />
          <KitsuneLogo size={88} priority className="relative drop-shadow-[0_0_24px_rgba(230,57,70,0.5)]" />
        </div>

        <div className="flex items-end gap-4 sm:gap-6">
          <span className="text-[10px] sm:text-[11px] tracking-[0.3em] sm:tracking-[0.45em] uppercase text-storm-muted pb-1">Summoning the storm</span>
          <span className="intro-count font-heading text-4xl leading-none text-storm-light tabular-nums" />
        </div>

        <div className="mt-3 w-56 sm:w-64 h-px bg-white/10 overflow-hidden">
          <div className="intro-bar h-full bg-storm-red shadow-[0_0_10px_#E63946]" />
        </div>
      </div>
    </div>
  );
}
