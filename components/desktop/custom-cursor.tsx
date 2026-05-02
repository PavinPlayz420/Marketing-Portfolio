"use client";

import { useEffect, useRef, useState } from "react";

function isPointerFineAndMotionOk(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

interface CustomCursorProps {
  accent: string;
}

export function CustomCursor({ accent }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);

  useEffect(() => {
    if (!isPointerFineAndMotionOk()) return;

    const onMove = (e: MouseEvent) => {
      // Enable cursor on first actual mouse move to avoid position glitch at (0,0)
      setEnabled(true);
      dotPos.current = { x: e.clientX, y: e.clientY };
    };
    document.addEventListener("mousemove", onMove);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    function animate() {
      ringPos.current.x = lerp(ringPos.current.x, dotPos.current.x, 0.14);
      ringPos.current.y = lerp(ringPos.current.y, dotPos.current.y, 0.14);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 12}px, ${ringPos.current.y - 12}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    }
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: accent,
          pointerEvents: "none",
          zIndex: 9999,
          willChange: "transform",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 24,
          height: 24,
          borderRadius: "50%",
          border: `1.5px solid ${accent}`,
          pointerEvents: "none",
          zIndex: 9998,
          willChange: "transform",
          opacity: 0.6,
        }}
      />
    </>
  );
}
