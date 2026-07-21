"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  color: string;
  char: string;
  size: number;
  life: number;
}

const SPARKLE_CHARS = ["✦", "✧", "★", "☆", "✨", "💫", "⭐", "✩", "✪", "✫"];
const SPARKLE_COLORS = ["#ff69b4", "#00bfff", "#ffff00", "#ff4500", "#7fff00", "#da70d6", "#ff1493", "#00ffff"];

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<Sparkle[]>([]);
  const counterRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 8) return;
      lastPos.current = { x: e.clientX, y: e.clientY };

      sparklesRef.current.push({
        id: counterRef.current++,
        x: e.clientX + (Math.random() - 0.5) * 16,
        y: e.clientY + (Math.random() - 0.5) * 16,
        color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
        char: SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)],
        size: Math.random() * 14 + 8,
        life: 1,
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const tick = () => {
      sparklesRef.current = sparklesRef.current
        .map((s) => ({ ...s, life: s.life - 0.04 }))
        .filter((s) => s.life > 0);

      if (containerRef.current) {
        const existing = containerRef.current.querySelectorAll(".sparkle-dot");
        existing.forEach((el) => el.remove());
        sparklesRef.current.forEach((s) => {
          const el = document.createElement("span");
          el.className = "sparkle-dot";
          el.textContent = s.char;
          el.style.cssText = `
            position: fixed;
            left: ${s.x}px;
            top: ${s.y}px;
            color: ${s.color};
            font-size: ${s.size}px;
            opacity: ${s.life};
            pointer-events: none;
            transform: translate(-50%, -50%) scale(${s.life * 1.2 + 0.2}) rotate(${(1 - s.life) * 180}deg);
            z-index: 9999;
            user-select: none;
            text-shadow: 0 0 6px ${s.color};
          `;
          containerRef.current!.appendChild(el);
        });
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return <div ref={containerRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9998 }} />;
}
