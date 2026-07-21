"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  AVATARS,
  STICKERS,
  STATUS_OPTIONS,
  generateUsername,
  type Decoration,
  type ProfileData,
} from "@/lib/guestbook";

function randomId() {
  return Math.random().toString(36).slice(2, 9);
}

// Uploaded photos are downscaled client-side so a card stays a few dozen KB.
function downscalePhoto(file: File, maxDim = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("no canvas"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = () => reject(new Error("bad image"));
      img.src = ev.target?.result as string;
    };
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(file);
  });
}

// ── Pixel-art helpers: render tiny blocky sprites from a 0/1 grid via box-shadow ──
const PIXEL_HEART = [
  "0110110",
  "1111111",
  "1111111",
  "0111110",
  "0011100",
  "0001000",
];
const PIXEL_STAR = [
  "0001000",
  "0001000",
  "1111111",
  "0111110",
  "0011100",
  "0100010",
];
const PIXEL_SMILEY = [
  "0111110",
  "1011101",
  "1011101",
  "1000001",
  "1100011",
  "0111110",
];

function buildPixelShadow(grid: string[], unit: number, color: string): string {
  const parts: string[] = [];
  grid.forEach((row, y) => {
    row.split("").forEach((cell, x) => {
      if (cell === "1") parts.push(`${x * unit}px ${y * unit}px 0 ${color}`);
    });
  });
  return parts.join(", ");
}

function PixelSprite({ grid, unit = 3, color, style }: { grid: string[]; unit?: number; color: string; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        width: unit,
        height: unit,
        boxShadow: buildPixelShadow(grid, unit, color),
        imageRendering: "pixelated",
        ...style,
      }}
    />
  );
}

const PIXEL_CONFETTI = [
  { l: "16%", t: "30%", c: "#ff6fc8", s: 5 },
  { l: "44%", t: "18%", c: "#7fd6ff", s: 4 },
  { l: "70%", t: "44%", c: "#ffe45e", s: 6 },
  { l: "22%", t: "82%", c: "#b388ff", s: 5 },
  { l: "88%", t: "62%", c: "#ff6fc8", s: 4 },
  { l: "55%", t: "66%", c: "#7fffd4", s: 5 },
  { l: "34%", t: "48%", c: "#ffe45e", s: 4 },
  { l: "78%", t: "16%", c: "#b388ff", s: 5 },
  { l: "10%", t: "58%", c: "#7fd6ff", s: 4 },
  { l: "64%", t: "86%", c: "#ff9ed8", s: 6 },
  { l: "92%", t: "38%", c: "#7fffd4", s: 4 },
  { l: "40%", t: "90%", c: "#ffe45e", s: 5 },
];

interface Props {
  profile: ProfileData;
  onChange?: (p: ProfileData) => void;
  onFinish?: () => void;
  readOnly?: boolean;
  title?: string;
  onClose?: () => void;
  onFocus?: () => void;
  publishing?: boolean;
}

export function BuilderWizard({ profile, onChange = () => {}, onFinish = () => {}, readOnly = false, title = "Profile builder", onClose, onFocus = () => {}, publishing = false }: Props) {
  const canFinish = profile.username.trim().length >= 2 && !!profile.mood && !publishing;
  const status = STATUS_OPTIONS.find((s) => s.id === profile.status) || STATUS_OPTIONS[0];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const onTitleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y };
    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      setPos({
        x: dragRef.current.origX + (ev.clientX - dragRef.current.startX),
        y: dragRef.current.origY + (ev.clientY - dragRef.current.startY),
      });
    };
    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const SURFACE_BGS = [
    "linear-gradient(160deg, #fce8ff 0%, #e8d4ff 30%, #d4c0ff 60%, #c8b4f8 100%)",
    "linear-gradient(160deg, #ffe1f0 0%, #ffc4dd 40%, #ffaad0 100%)",
    "linear-gradient(160deg, #d6f0ff 0%, #b8d8ff 40%, #c4c0ff 100%)",
    "linear-gradient(160deg, #fff7d6 0%, #ffd6e8 50%, #d6e8ff 100%)",
    "linear-gradient(160deg, #e0ffe8 0%, #c8f0ff 50%, #d4c0ff 100%)",
    "linear-gradient(160deg, #ffd9b8 0%, #ffb8d4 50%, #d4b8ff 100%)",
  ];
  const [bgIndex, setBgIndex] = useState(0);
  const randomizeBg = () => {
    let next = Math.floor(Math.random() * SURFACE_BGS.length);
    while (next === bgIndex && SURFACE_BGS.length > 1) next = Math.floor(Math.random() * SURFACE_BGS.length);
    setBgIndex(next);
  };

  const randomizeAvatar = () => {
    let next = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    if (profile.photo === next && AVATARS.length > 1) {
      while (next === profile.photo) {
        next = AVATARS[Math.floor(Math.random() * AVATARS.length)];
      }
    }
    onChange({ ...profile, photo: next });
    randomizeBg();
  };

  useEffect(() => {
    if (!profile.photo) {
      onChange({ ...profile, photo: AVATARS[Math.floor(Math.random() * AVATARS.length)] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await downscalePhoto(file);
      onChange({ ...profile, photo: dataUrl });
      randomizeBg();
    } catch {
      // keep the current photo if the file can't be read
    }
  };

  const cycleStatus = () => {
    const i = STATUS_OPTIONS.findIndex((s) => s.id === profile.status);
    const next = STATUS_OPTIONS[(i + 1) % STATUS_OPTIONS.length];
    onChange({ ...profile, status: next.id });
  };

  const gen = () => {
    let i = 0;
    const iv = setInterval(() => {
      onChange({ ...profile, username: generateUsername() });
      if (++i >= 8) clearInterval(iv);
    }, 90);
  };

  const inlineInput: React.CSSProperties = {
    flex: 1,
    background: "transparent",
    border: "none",
    borderBottom: "1px dotted rgba(106,48,144,0.35)",
    color: "#ff1493",
    fontFamily: "'VT323', monospace",
    fontSize: 17,
    outline: "none",
    padding: "1px 2px",
    lineHeight: 1.3,
    minWidth: 0,
  };

  const labelCell: React.CSSProperties = {
    width: 60,
    fontSize: 15,
    color: "#000",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 4,
  };

  const addSticker = (src: string) => {
    const newDeco: Decoration = {
      id: randomId(),
      src,
      x: 100 + Math.random() * 100,
      y: 100 + Math.random() * 100,
      scale: 1,
      rotate: (Math.random() - 0.5) * 20,
    };
    onChange({ ...profile, decorations: [...(profile.decorations || []), newDeco] });
  };

  const updateSticker = (id: string, updates: Partial<Decoration>) => {
    if (!profile.decorations) return;
    const updated = profile.decorations.map((d) => (d.id === id ? { ...d, ...updates } : d));
    onChange({ ...profile, decorations: updated });
  };

  const deleteSticker = (id: string) => {
    if (!profile.decorations) return;
    onChange({ ...profile, decorations: profile.decorations.filter((d) => d.id !== id) });
  };

  return (
    <div style={{
      width: "100%",
      maxWidth: readOnly ? 620 : 960,
      fontFamily: "'VT323', monospace",
      border: "2px solid",
      borderColor: "#ffffff #808080 #808080 #ffffff",
      filter: "drop-shadow(4px 4px 0 rgba(0,0,0,0.3))",
      transform: `translate(${pos.x}px, ${pos.y}px)`,
      position: "relative",
      zIndex: 100,
      background: "#c0c0c0",
    }}>
      {/* Title bar */}
      <div onMouseDown={onTitleMouseDown} style={{ background: "#0452FD", padding: "3px 8px", display: "flex", alignItems: "center", justifyContent: "space-between", userSelect: "none", cursor: "move" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span style={{ color: "#fff", fontSize: 13, fontFamily: "'VT323', monospace" }}>
            💻 {title}
          </span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {["_", "□", "✕"].map((c) => (
            <span
              key={c}
              onClick={c === "✕" && onClose ? (e) => { e.stopPropagation(); onClose(); } : undefined}
              onMouseDown={(e) => e.stopPropagation()}
              style={{ background: "#c0c0c0", color: "#000", fontSize: 8, width: 14, height: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid", borderColor: "#fff #808080 #808080 #fff", cursor: c === "✕" && onClose ? "pointer" : "default", fontFamily: "monospace", fontWeight: "bold" }}
            >{c}</span>
          ))}
        </div>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: readOnly ? 0 : 16,
        backgroundColor: readOnly ? "transparent" : "#fff",
        backgroundImage: readOnly ? "none" : "url(/y2k/Wall_gallery_window_BG.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        border: readOnly ? "none" : "2px solid",
        borderColor: readOnly ? "transparent" : "#808080 #fff #fff #808080",
        margin: readOnly ? 0 : "4px",
        padding: readOnly ? 0 : "32px 20px",
      }}>

      <div style={{ display: "flex", gap: readOnly ? 0 : 20, flexWrap: "wrap" }}>

      {/* Left Column: Elements */}
      {!readOnly && (
        <div style={{ width: 340, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            background: SURFACE_BGS[bgIndex],
            transition: "background 0.4s ease",
            position: "relative",
            border: "2px solid rgba(255,255,255,0.4)",
            height: 440,
            borderRadius: 8,
            overflow: "hidden",
          }}>
            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
              <div style={{ padding: "16px 16px 8px", fontSize: 14, color: "#6a3090", fontFamily: "'VT323', monospace", lineHeight: 1.2 }}>
                Click an avatar to select your profile picture!
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
                gap: 8,
                padding: "0 16px 16px",
              }}>
                {AVATARS.map((av) => (
                  <img
                    key={av}
                    src={av}
                    alt=""
                    onClick={() => { onChange({ ...profile, photo: av }); randomizeBg(); }}
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      objectFit: "cover",
                      cursor: "pointer",
                      border: profile.photo === av ? "2px solid #fff" : "2px solid transparent",
                      background: "rgba(255,255,255,0.4)",
                      borderRadius: 4,
                    }}
                  />
                ))}
              </div>

              <div style={{ padding: "8px 16px 16px", fontSize: 14, color: "#6a3090", fontFamily: "'VT323', monospace", lineHeight: 1.2 }}>
                Click a sticker to add it! Drag placed stickers to move them. Click &apos;✕&apos; to remove.
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(70px, 1fr))",
                gap: 8,
                padding: "0 16px 16px",
              }}>
                {STICKERS.map((s) => (
                  <div
                    key={s}
                    onClick={() => addSticker(s)}
                    style={{
                      aspectRatio: "1",
                      background: "rgba(255,255,255,0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      padding: 4,
                      borderRadius: 4,
                    }}
                  >
                    <img src={s} alt="" style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right Column: Profile Card */}
      <div style={{ flex: 1, minWidth: 300, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          background: SURFACE_BGS[bgIndex],
          transition: "background 0.4s ease",
          position: "relative",
          fontFamily: "'VT323', monospace",
          border: "2px solid rgba(255,255,255,0.4)",
          height: 440,
          overflow: "hidden",
          borderRadius: 8,
        }}>
          {/* Checker stripe along top edge */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 14,
              background: "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%) 0 0 / 14px 14px",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />
          {/* Metallic holographic shimmer */}
          <div style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            background: "linear-gradient(115deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 45%, rgba(255,210,255,0.35) 50%, rgba(180,220,255,0.45) 55%, rgba(255,255,255,0) 70%)",
            backgroundSize: "250% 250%",
            mixBlendMode: "screen",
            opacity: 0.55,
            animation: "shimmer 7s ease-in-out infinite",
          }} />
          <div style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
            background: "conic-gradient(from 0deg at 50% 50%, rgba(255,200,240,0.18), rgba(200,220,255,0.18), rgba(220,255,230,0.18), rgba(255,235,200,0.18), rgba(255,200,240,0.18))",
            mixBlendMode: "soft-light",
            opacity: 0.7,
          }} />

          {/* Y2K shape decorations */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
            <div style={{
              position: "absolute", left: "-6%", top: "-10%", width: 160, height: 160,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,180,230,0.55), rgba(255,180,230,0) 70%)",
              filter: "blur(2px)",
            }} />
            <div style={{
              position: "absolute", right: "-8%", bottom: "-12%", width: 200, height: 200,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(180,200,255,0.55), rgba(180,200,255,0) 70%)",
              filter: "blur(2px)",
            }} />
            <div style={{
              position: "absolute", left: "35%", top: "55%", width: 140, height: 140,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(190,255,240,0.45), rgba(190,255,240,0) 70%)",
              filter: "blur(3px)",
            }} />
            <div style={{
              position: "absolute", right: "8%", top: "10%", width: 60, height: 60,
              background: "radial-gradient(circle, #fff 0%, rgba(255,255,255,0) 60%)",
              clipPath: "polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)",
              opacity: 0.65,
            }} />
            <span style={{
              position: "absolute", left: "62%", bottom: "12%",
              fontSize: 28, color: "#ff9ed8",
              filter: "drop-shadow(0 0 6px rgba(255,158,216,0.7))",
              transform: "rotate(-12deg)",
              opacity: 0.7,
            }}>♥</span>
            <span style={{
              position: "absolute", left: "8%", bottom: "20%",
              fontSize: 18, color: "#c69cff",
              filter: "drop-shadow(0 0 4px rgba(198,156,255,0.7))",
              transform: "rotate(14deg)",
              opacity: 0.7,
            }}>♥</span>
            <span style={{ position: "absolute", left: "26%", top: "60%", fontSize: 20, color: "#fff", opacity: 0.8, filter: "drop-shadow(0 0 4px #fff)" }}>✧</span>
            <span style={{ position: "absolute", right: "20%", bottom: "32%", fontSize: 16, color: "#fff5b8", opacity: 0.8, filter: "drop-shadow(0 0 4px #fff5b8)" }}>+</span>
          </div>

          {/* Pixel-art decorations layer */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
            <PixelSprite grid={PIXEL_HEART} unit={3} color="#ff4fa8" style={{ left: "14%", top: "16%", opacity: 0.85, transform: "rotate(-8deg)", filter: "drop-shadow(1px 1px 0 rgba(0,0,0,0.15))" }} />
            <PixelSprite grid={PIXEL_STAR} unit={3} color="#ffd62e" style={{ right: "16%", top: "70%", opacity: 0.9, filter: "drop-shadow(1px 1px 0 rgba(0,0,0,0.15))" }} />
            <PixelSprite grid={PIXEL_HEART} unit={2} color="#9b6bff" style={{ left: "82%", top: "26%", opacity: 0.8 }} />
            <PixelSprite grid={PIXEL_STAR} unit={2} color="#54d6ff" style={{ left: "30%", top: "78%", opacity: 0.85 }} />
            <PixelSprite grid={PIXEL_SMILEY} unit={3} color="#ff8fd6" style={{ left: "50%", top: "40%", opacity: 0.7 }} />
            <PixelSprite grid={PIXEL_HEART} unit={2} color="#7fffd4" style={{ left: "6%", top: "44%", opacity: 0.8, transform: "rotate(10deg)" }} />
            {PIXEL_CONFETTI.map((px, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: px.l,
                  top: px.t,
                  width: px.s,
                  height: px.s,
                  background: px.c,
                  opacity: 0.8,
                  boxShadow: `0 0 2px ${px.c}`,
                }}
              />
            ))}
          </div>

          {/* Twinkling stars background layer */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
            {[
              { l: "6%", t: "20%", s: 14, c: "#fff", d: 0 },
              { l: "12%", t: "70%", s: 10, c: "#ffd6f5", d: 0.6 },
              { l: "30%", t: "12%", s: 12, c: "#fff", d: 1.2 },
              { l: "48%", t: "78%", s: 16, c: "#fff5b8", d: 0.3 },
              { l: "60%", t: "30%", s: 9, c: "#fff", d: 1.8 },
              { l: "72%", t: "60%", s: 13, c: "#e9d6ff", d: 0.9 },
              { l: "85%", t: "22%", s: 11, c: "#fff", d: 1.5 },
              { l: "92%", t: "70%", s: 15, c: "#ffd6f5", d: 0.4 },
              { l: "40%", t: "50%", s: 8, c: "#fff", d: 2 },
              { l: "20%", t: "42%", s: 10, c: "#fff8d4", d: 1.1 },
              { l: "78%", t: "86%", s: 9, c: "#fff", d: 0.7 },
              { l: "55%", t: "8%", s: 11, c: "#e9d6ff", d: 1.4 },
            ].map((st, i) => (
              <span key={i} style={{
                position: "absolute",
                left: st.l,
                top: st.t,
                fontSize: st.s,
                color: st.c,
                filter: `drop-shadow(0 0 4px ${st.c})`,
                animation: `twinkle 2.4s ease-in-out infinite`,
                animationDelay: `${st.d}s`,
              }}>✦</span>
            ))}
          </div>

          {/* ── Left: BIG portrait avatar ── */}
          <div style={{ width: 250, flexShrink: 0, padding: "40px 10px 12px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, position: "relative", zIndex: 1 }}>
            <div style={{
              width: "100%",
              aspectRatio: "3/4",
              background: "linear-gradient(160deg, #ffd0f0 0%, #e8b8ff 40%, #c89cf0 80%, #a878d8 100%)",
              border: "3px solid",
              borderColor: "#ffffff #8844cc #8844cc #ffffff",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 8,
              boxShadow: "inset 0 0 24px rgba(255,255,255,0.5)",
            }}>
              {["✦", "✧", "✦", "✧"].map((s, i) => (
                <span key={i} style={{
                  position: "absolute",
                  fontSize: 16,
                  color: "#ff69b4",
                  top: i < 2 ? 6 : undefined,
                  bottom: i >= 2 ? 6 : undefined,
                  left: i % 2 === 0 ? 6 : undefined,
                  right: i % 2 === 1 ? 6 : undefined,
                  filter: "drop-shadow(0 0 3px #fff)",
                }}>{s}</span>
              ))}
              <span style={{ position: "absolute", top: "18%", right: "14%", fontSize: 14, opacity: 0.7 }}>💗</span>
              <span style={{ position: "absolute", bottom: "22%", left: "12%", fontSize: 12, opacity: 0.7 }}>💜</span>
              <span style={{ position: "absolute", top: "55%", left: "8%", fontSize: 10, opacity: 0.7 }}>⭐</span>

              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="profile"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              ) : (
                <span style={{ fontSize: 92, filter: "drop-shadow(2px 2px 4px rgba(106,48,144,0.4))" }}>
                  ✨
                </span>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                style={{ display: "none" }}
              />
            </div>

            {!readOnly && (<div style={{ display: "flex", gap: 6, zIndex: 2 }}>
              {[
                { label: "refresh", onClick: randomizeAvatar, title: "refresh avatar" },
                { label: "upload", onClick: () => fileInputRef.current?.click(), title: "upload your own photo" },
              ].map((b) => (
                <button
                  key={b.label}
                  onClick={b.onClick}
                  title={b.title}
                  style={{
                    fontSize: 14,
                    color: "#fff",
                    fontFamily: "'VT323', monospace",
                    background: "linear-gradient(180deg, #ff8fd6 0%, #d77fff 50%, #8b6df0 100%)",
                    padding: "4px 14px",
                    border: "2px solid #fff",
                    borderRadius: 999,
                    cursor: "pointer",
                    textShadow: "1px 1px 0 rgba(106,48,144,0.6)",
                    boxShadow: "0 0 8px rgba(216,143,255,0.7), inset 0 0 6px rgba(255,255,255,0.6)",
                    letterSpacing: 0.5,
                  }}
                >
                  {b.label}
                </button>
              ))}
            </div>)}
          </div>

          {/* ── Right: profile fields ── */}
          <div style={{ flex: 1, padding: "40px 16px 14px 6px", display: "flex", flexDirection: "column", minWidth: 0, position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: readOnly ? 14 : 0 }}>
              {/* Username */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>username:</span>
                <input
                  type="text"
                  value={profile.username}
                  onChange={(e) => onChange({ ...profile, username: e.target.value })}
                  placeholder="xXxYourNameHerexXx"
                  maxLength={28}
                  style={inlineInput}
                  readOnly={readOnly}
                />
                {!readOnly && <button onClick={gen} title="random username" style={{
                  padding: "2px 6px",
                  background: "transparent",
                  border: "1px solid rgba(106,48,144,0.4)",
                  color: "#6a3090",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: 6,
                  cursor: "pointer",
                  flexShrink: 0,
                  lineHeight: 1.4,
                }}>✦</button>}
              </div>

              {/* Mood */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>mood:</span>
                <input
                  type="text"
                  value={profile.mood}
                  onChange={(e) => onChange({ ...profile, mood: e.target.value })}
                  placeholder="type ur mood..."
                  maxLength={40}
                  style={inlineInput}
                  readOnly={readOnly}
                />
              </div>

              {/* Status */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>status:</span>
                <button onClick={readOnly ? undefined : cycleStatus} style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px dotted rgba(106,48,144,0.35)",
                  color: "#ff1493",
                  fontFamily: "'VT323', monospace",
                  fontSize: 17,
                  outline: "none",
                  padding: "1px 2px",
                  textAlign: "left",
                  cursor: readOnly ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}>
                  <span style={{
                    width: 9, height: 9, borderRadius: "50%",
                    background: status.dot, display: "inline-block",
                    boxShadow: `0 0 4px ${status.dot}`,
                    animation: status.id === "online" ? "onlinePulse 1.6s ease-in-out infinite" : undefined,
                  }} />
                  {status.id}
                </button>
              </div>

              {/* Quote */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>quote:</span>
                <input
                  type="text"
                  value={profile.quote}
                  onChange={(e) => onChange({ ...profile, quote: e.target.value })}
                  placeholder='"iam reinventing myself"'
                  maxLength={80}
                  style={{ ...inlineInput, fontStyle: "italic" }}
                  readOnly={readOnly}
                />
              </div>

              {/* Likes */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>likes:</span>
                <input
                  type="text"
                  value={profile.likes}
                  onChange={(e) => onChange({ ...profile, likes: e.target.value })}
                  placeholder="glitter, flip phones, butterflies"
                  maxLength={80}
                  style={inlineInput}
                  readOnly={readOnly}
                />
              </div>

              {/* BFFs */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>BFFs:</span>
                <input
                  type="text"
                  value={profile.bffs || ""}
                  onChange={(e) => onChange({ ...profile, bffs: e.target.value })}
                  placeholder="ur best friends 4ever"
                  maxLength={60}
                  style={inlineInput}
                  readOnly={readOnly}
                />
              </div>

              {/* Song */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={labelCell}>song:</span>
                <input
                  type="text"
                  value={profile.song}
                  onChange={(e) => onChange({ ...profile, song: e.target.value })}
                  placeholder="now playing: dreams and not me"
                  maxLength={50}
                  style={inlineInput}
                  readOnly={readOnly}
                />
              </div>
            </div>
          </div>

          {/* Checker stripe along bottom edge */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 14,
              background: "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%) 0 0 / 14px 14px",
              zIndex: 2,
              pointerEvents: "none",
            }}
          />

          {/* Render Stickers ON TOP OF THE PROFILE CARD */}
          {profile.decorations?.map((dec) => (
            <motion.div
              key={dec.id}
              drag={!readOnly}
              dragMomentum={false}
              onDragEnd={(_e, info) => {
                updateSticker(dec.id, { x: dec.x + info.offset.x, y: dec.y + info.offset.y });
              }}
              initial={{ x: dec.x, y: dec.y, rotate: dec.rotate }}
              animate={{ x: dec.x, y: dec.y, rotate: dec.rotate }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 80,
                height: 80,
                zIndex: 1000,
                cursor: readOnly ? "default" : "grab",
              }}
              whileHover={!readOnly ? { scale: 1.1 } : {}}
              whileDrag={{ scale: 1.1, cursor: "grabbing" }}
            >
              <img src={dec.src} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none", filter: "drop-shadow(2px 2px 4px rgba(0,0,0,0.3))" }} />
              {!readOnly && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSticker(dec.id);
                  }}
                  style={{
                    position: "absolute",
                    top: -8,
                    right: -8,
                    background: "#c0c0c0",
                    color: "#000",
                    fontSize: 10,
                    width: 16,
                    height: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid",
                    borderColor: "#fff #808080 #808080 #fff",
                    cursor: "pointer",
                    fontFamily: "monospace",
                    fontWeight: "bold",
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  ✕
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      </div>

      {/* Publish button — centered inside builder body */}
      {!readOnly && (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <button
            onClick={onFinish}
            disabled={!canFinish}
            style={{
              padding: "8px 24px",
              background: canFinish ? "#ff1493" : "#a0a0a0",
              border: "2px solid",
              borderColor: canFinish ? "#ff85c1 #800030 #800030 #ff85c1" : "#c0c0c0 #808080 #808080 #c0c0c0",
              color: "#fff",
              fontFamily: "'VT323', monospace",
              fontSize: 18,
              cursor: canFinish ? "pointer" : "default",
              boxShadow: "2px 2px 0 rgba(0,0,0,0.2)",
            }}
          >
            {publishing ? "publishing..." : "*ੈ✩‧₊˚ Create profile *ੈ✩‧₊˚"}
          </button>
        </div>
      )}
      </div>

      <style>{`
        @keyframes shimmer {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.35; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes onlinePulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 4px #00cc55; }
          50% { opacity: 0.55; box-shadow: 0 0 10px #00cc55; }
        }
      `}</style>
    </div>
  );
}
