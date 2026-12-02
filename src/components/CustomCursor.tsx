"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = "a, button, [role='button'], input, .glass-card, .portfolio-card, .team-card";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const shownRef = useRef(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressing, setPressing] = useState(false);

  useEffect(() => {
    // Only show custom cursor on devices with fine pointer (no touch)
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const onMove = (event: MouseEvent) => {
      if (!shownRef.current) {
        shownRef.current = true;
        setVisible(true);
      }
      if (cursorRef.current) {
        cursorRef.current.style.left = `${event.clientX}px`;
        cursorRef.current.style.top = `${event.clientY}px`;
      }
      if (trailRef.current) {
        trailRef.current.style.left = `${event.clientX}px`;
        trailRef.current.style.top = `${event.clientY}px`;
      }
    };

    // One delegated listener instead of a listener pair on every link and card.
    // That needed a MutationObserver to re-bind after each DOM change, which
    // re-scanned the whole page many times a second while things animated.
    const onOver = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const onDown = () => setPressing(true);
    const onUp = () => setPressing(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("blur", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("blur", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className={`custom-cursor ${hovering ? "hovering" : ""} ${pressing ? "pressing" : ""}`}
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={trailRef}
        className={`custom-cursor-trail ${pressing ? "pressing" : ""}`}
        style={{ opacity: visible ? 1 : 0 }}
      />
    </>
  );
}
