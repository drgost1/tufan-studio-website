"use client";

import { useEffect } from "react";

/**
 * Marks every `.scroll-section` that is out of view with `data-offscreen`, which
 * pauses the CSS animations inside it (rule in globals.css). The sections carry
 * glow pulses, glitch layers, marquees and embers that loop forever; paused
 * while unseen, they resume exactly where they stopped.
 */
export function useOffscreenPause() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".scroll-section"));
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        }
      },
      // Wake a section a little before it scrolls in, so it is never seen paused
      { root: document.querySelector(".scroll-container"), rootMargin: "20% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      sections.forEach((section) => section.removeAttribute("data-offscreen"));
    };
  }, []);
}
