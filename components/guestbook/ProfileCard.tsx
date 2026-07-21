"use client";

import { motion } from "motion/react";
import { fallbackFor, hashString, type ProfileData } from "@/lib/guestbook";

interface ProfileCardProps {
  profile: ProfileData;
  compact?: boolean;
}

const SURFACES = [
  { bg: "linear-gradient(160deg, #ffd0f0 0%, #ffb3df 50%, #e8b8ff 100%)", banner: "#ff66b8", text: "#3d0033" },
  { bg: "linear-gradient(160deg, #c4e0ff 0%, #a8c8ff 50%, #b8b0ff 100%)", banner: "#5588ff", text: "#001a4d" },
  { bg: "linear-gradient(160deg, #3a2a55 0%, #2a1840 60%, #14081f 100%)", banner: "#ff66b8", text: "#ffe5fa" },
  { bg: "linear-gradient(160deg, #fff7d6 0%, #ffd6e8 50%, #d6e8ff 100%)", banner: "#ff66b8", text: "#3d0033" },
  { bg: "linear-gradient(160deg, #ffb3d9 0%, #c8a8ff 50%, #a8d8ff 100%)", banner: "#9966ff", text: "#2d005a" },
  { bg: "linear-gradient(160deg, #2a1845 0%, #5a2580 100%)", banner: "#ff66b8", text: "#ffe0f7" },
];

function surfaceFor(id: string) {
  return SURFACES[hashString(id) % SURFACES.length];
}

export function ProfileCard({ profile, compact = false }: ProfileCardProps) {
  const w = compact ? 140 : 260;
  const surface = surfaceFor(profile.id || profile.username);

  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ width: w, fontFamily: "'VT323', monospace", position: "relative" }}
    >
      <div
        style={{
          background: surface.bg,
          border: "2px solid rgba(0,0,0,0.25)",
          borderRadius: 18,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          color: surface.text,
          filter: compact ? undefined : "drop-shadow(3px 3px 0 rgba(0,0,0,0.3))",
          position: "relative",
        }}
      >
        {/* metallic surface sheen */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 25%, rgba(255,255,255,0) 55%, rgba(255,255,255,0.3) 70%, rgba(0,0,0,0.1) 100%)",
          mixBlendMode: "overlay",
        }} />
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.35,
          backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          mixBlendMode: "overlay",
        }} />
        {/* sparkle decorations scattered */}
        <span style={{ position: "absolute", top: 28, left: 10, fontSize: 14, color: "#ff66b8", opacity: 0.9, pointerEvents: "none" }}>✦</span>
        <span style={{ position: "absolute", top: 50, right: 14, fontSize: 12, color: "#fff", opacity: 0.9, pointerEvents: "none" }}>✧</span>
        <span style={{ position: "absolute", top: 100, left: 18, fontSize: 10, color: "#fff", opacity: 0.8, pointerEvents: "none" }}>✦</span>
        <span style={{ position: "absolute", bottom: 70, right: 10, fontSize: 11, color: "#ff66b8", opacity: 0.9, pointerEvents: "none" }}>✧</span>
        <span style={{ position: "absolute", bottom: 40, left: 14, fontSize: 13, color: "#fff", opacity: 0.85, pointerEvents: "none" }}>✦</span>

        {/* Avatar with decorative frame */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          padding: compact ? "6px 6px 0" : "10px 10px 0",
          position: "relative",
          zIndex: 2,
        }}>
          <div style={{
            width: "100%",
            aspectRatio: "1 / 1",
            background: "rgba(255,255,255,0.35)",
            border: "3px solid rgba(255,255,255,0.85)",
            borderRadius: 12,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 0 2px rgba(255,102,184,0.6), 0 0 12px rgba(255,102,184,0.4)",
            position: "relative",
          }}>
            <img
              draggable={false}
              src={profile.photo || fallbackFor(profile.id || profile.username)}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }}
            />
          </div>
        </div>

        <div style={{
          display: "flex",
          justifyContent: "center",
          padding: compact ? "4px 4px 1px" : "6px 8px 2px",
        }}>
          <div style={{
            background: surface.banner,
            color: "#fff",
            padding: compact ? "2px 10px" : "4px 14px",
            borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.7)",
            fontSize: compact ? 12 : 15,
            textShadow: "1px 1px 0 rgba(0,0,0,0.3)",
            maxWidth: "90%",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}>
            ♡ {profile.username || "unnamed"} ♡
          </div>
        </div>
        {profile.mood && (
          <div style={{
            padding: compact ? "1px 4px 5px" : "2px 10px 8px",
            fontSize: compact ? 12 : 15,
            color: surface.text,
            textAlign: "center",
            opacity: 0.9,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            position: "relative",
            zIndex: 2,
          }}>
            mood: {profile.mood}
          </div>
        )}

        {/* Stickers / Decorations */}
        {profile.decorations?.map((dec) => {
          const scaleFactor = compact ? 140 / 520 : 260 / 520;
          return (
            <img
              key={dec.id}
              src={dec.src}
              alt=""
              style={{
                position: "absolute",
                top: dec.y * scaleFactor,
                left: dec.x * scaleFactor,
                width: 80 * scaleFactor,
                height: 80 * scaleFactor,
                transform: `rotate(${dec.rotate}deg)`,
                pointerEvents: "none",
                zIndex: 10,
                filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.4))",
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
