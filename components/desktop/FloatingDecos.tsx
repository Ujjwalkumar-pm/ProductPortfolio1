"use client";

import { useEffect, useRef } from "react";

// Bright Y2K elements matching the references: lavender clouds, holographic butterflies,
// yellow 4-point stars, pink hearts — all on a bright background
const DECOS = [
  { char: "☁", color: "#c9b8f0", size: 28, weight: 3 },
  { char: "☁", color: "#b8d8f8", size: 22, weight: 2 },
  { char: "✦", color: "#ffd700", size: 18, weight: 4 },
  { char: "★", color: "#ffd700", size: 14, weight: 3 },
  { char: "✦", color: "#ff1493", size: 12, weight: 2 },
  { char: "🦋", color: "#c9b8f0", size: 20, weight: 2 },
  { char: "💖", color: "#ff69b4", size: 14, weight: 2 },
  { char: "⭐", color: "#ffd700", size: 16, weight: 2 },
  { char: "✧", color: "#ffffff", size: 10, weight: 3 },
  { char: "◆", color: "#ff1493", size: 10, weight: 2 },
];

interface Particle {
  x: number;
  y: number;
  char: string;
  color: string;
  size: number;
  speed: number;
  drift: number;
  opacity: number;
  opacityDir: number;
  rotation: number;
  rotSpeed: number;
}

function makeParticle(width: number, height: number): Particle {
  const deco = DECOS[Math.floor(Math.random() * DECOS.length)];
  const sizeScale = 0.7 + Math.random() * 0.6;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    char: deco.char,
    color: deco.color,
    size: deco.size * sizeScale,
    speed: Math.random() * 0.35 + 0.1,
    drift: (Math.random() - 0.5) * 0.25,
    opacity: 0.4 + Math.random() * 0.5,
    opacityDir: (Math.random() > 0.5 ? 1 : -1) * 0.004,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 0.5,
  };
}

export function FloatingDecos() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (particles.current.length === 0) {
        particles.current = Array.from({ length: 35 }, () =>
          makeParticle(canvas.width, canvas.height)
        );
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));
        ctx.font = `${p.size}px serif`;
        ctx.fillStyle = p.color;
        ctx.translate(p.x + p.size / 2, p.y + p.size / 2);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillText(p.char, -p.size / 2, p.size / 2);
        ctx.restore();

        p.y -= p.speed;
        p.x += p.drift;
        p.rotation += p.rotSpeed;
        p.opacity += p.opacityDir;
        if (p.opacity >= 0.9 || p.opacity <= 0.15) p.opacityDir *= -1;
        if (p.y < -40) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -40 || p.x > canvas.width + 40) { p.x = Math.random() * canvas.width; }
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.7,
      }}
    />
  );
}
