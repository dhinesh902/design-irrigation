"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

export function MouseFollower() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const visibleRef = useRef(false);
  const interactiveRef = useRef(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring-trailed small outer ring + crisp center dot
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 26, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 26, mass: 0.35 });
  const dotX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.15 });
  const dotY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.15 });

  const enabled = isFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const interactiveSelector =
      'a, button, [role="button"], input, select, textarea, label, [data-cursor="interactive"]';

    let rafId = 0;
    let latestTarget: EventTarget | null = null;

    const flushInteractiveState = () => {
      rafId = 0;
      const el = latestTarget as HTMLElement | null;
      const nextInteractive = Boolean(el?.closest?.(interactiveSelector));
      if (nextInteractive !== interactiveRef.current) {
        interactiveRef.current = nextInteractive;
        setIsInteractive(nextInteractive);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      latestTarget = event.target;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(flushInteractiveState);
      }
    };

    const handleMouseLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setIsVisible(false);
      }
    };
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const ringScale = isPressed ? 0.8 : isInteractive ? 1.45 : 1;
  const dotScale = isPressed ? 0.75 : isInteractive ? 1.25 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Small outer rounded spring ring */}
      <motion.div
        style={{ x: ringX, y: ringY, willChange: "transform" }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: ringScale,
        }}
        transition={{
          opacity: { duration: 0.16 },
          scale: { type: "spring", stiffness: 380, damping: 24 },
        }}
        className="absolute left-0 top-0 -ml-3 -mt-3 h-6 w-6 rounded-full border-2 border-[#0076B6]/80 bg-[#0076B6]/15"
      />

      {/* Tiny inner animated dot */}
      <motion.div
        style={{ x: dotX, y: dotY, willChange: "transform" }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: dotScale,
        }}
        transition={{
          opacity: { duration: 0.12 },
          scale: { type: "spring", stiffness: 500, damping: 28 },
        }}
        className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-[#0076B6] ring-1 ring-[#26619C]/35"
      />
    </div>
  );
}
