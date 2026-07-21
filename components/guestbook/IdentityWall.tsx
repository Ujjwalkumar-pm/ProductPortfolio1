"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { ProfileData } from "@/lib/guestbook";
import { ProfileCard } from "./ProfileCard";
import { BuilderWizard } from "./BuilderWizard";

interface Props {
  profiles: ProfileData[];
  onBack: () => void;
  onClose?: () => void;
  onDelete?: (id: string) => void;
}

const PAGE_SIZE = 24;

export function IdentityWall({ profiles, onBack, onClose, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [featured, setFeatured] = useState<ProfileData | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const onTitleMouseDown = (e: React.MouseEvent) => {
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

  const filtered = profiles.filter(
    (p) =>
      !search ||
      p.username.toLowerCase().includes(search.toLowerCase()) ||
      p.quote.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => {
    if (a.isOwner && !b.isOwner) return -1;
    if (!a.isOwner && b.isOwner) return 1;
    return 0;
  });

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  return (
    <div style={{ width: "100%", fontFamily: "'VT323', monospace", padding: "12px 16px 40px" }}>
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          background: "#c0c0c0",
          border: "2px solid",
          borderColor: "#ffffff #808080 #808080 #ffffff",
          filter: "drop-shadow(4px 4px 0 rgba(0,0,0,0.3))",
          display: "flex",
          flexDirection: "column",
          height: "calc(100dvh - 110px)",
          minHeight: 480,
          transform: `translate(${pos.x}px, ${pos.y}px)`,
          position: "relative",
          zIndex: 100,
        }}
      >
        {/* Title bar */}
        <div onMouseDown={onTitleMouseDown} style={{
          background: "#0452FD",
          padding: "3px 8px",
          display: "flex",
          alignItems: "center",
          userSelect: "none",
          cursor: "move",
          justifyContent: "space-between",
          flexShrink: 0,
        }}>
          <span style={{ color: "#fff", fontSize: 9, fontFamily: "'Press Start 2P', monospace" }}>
            📟 Guestbook wall
          </span>
          <div style={{ display: "flex", gap: 2 }}>
            {["_", "□", "✕"].map((c) => (
              <span
                key={c}
                onClick={c === "✕" ? (e) => { e.stopPropagation(); (onClose ?? onBack)(); } : undefined}
                onMouseDown={(e) => e.stopPropagation()}
                style={{ background: "#c0c0c0", color: "#000", fontSize: 8, width: 14, height: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid", borderColor: "#fff #808080 #808080 #fff", fontFamily: "monospace", fontWeight: "bold", cursor: c === "✕" ? "pointer" : "default" }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Toolbar: search + build */}
        <div style={{ background: "#c0c0c0", padding: "8px 12px", display: "flex", gap: 8, alignItems: "center", borderBottom: "1px solid #808080", flexShrink: 0 }}>
          <span style={{ fontSize: 14, color: "#000", marginRight: 4 }}>
            {filtered.length} souls
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, background: "rgba(0,255,68,0.18)", border: "1px solid #00aa44", padding: "1px 6px" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00ff44", display: "inline-block", animation: "blinkit2 1s infinite" }} />
            online
          </span>
          <div style={{ flex: 1, border: "1px solid", borderColor: "#808080 #fff #fff #808080", background: "#fff", display: "flex", alignItems: "center", padding: "1px 2px" }}>
            <span style={{ padding: "0 6px", fontSize: 13, color: "#666" }}>🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setVisible(PAGE_SIZE); }}
              placeholder="search usernames or quotes..."
              style={{ flex: 1, border: "none", background: "transparent", fontFamily: "'VT323', monospace", fontSize: 15, color: "#000", outline: "none", padding: "3px 4px" }}
            />
          </div>
          <button
            onClick={onBack}
            style={{
              padding: "3px 12px",
              background: "#ff1493",
              color: "#fff",
              border: "2px solid",
              borderColor: "#ff85c1 #800030 #800030 #ff85c1",
              fontFamily: "'VT323', monospace",
              fontSize: 14,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            ✏️ Sign the wall
          </button>
        </div>

        {/* Scrollable card area */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          background: "linear-gradient(rgba(255,255,255,0.7), rgba(255,255,255,0.7)), url(/y2k/Wall_gallery_window_BG.png) center/cover no-repeat",
          padding: 16,
          position: "relative",
        }}>
          {/* Random floating background decals */}
          <img src="/y2k/1-2.png" alt="" style={{ position: "absolute", bottom: 60, left: "4%", width: 160, opacity: 0.8, pointerEvents: "none", zIndex: 2, transform: "rotate(-12deg)" }} />
          <img src="/y2k/2-2.png" alt="" style={{ position: "absolute", top: 350, right: "4%", width: 180, opacity: 0.85, pointerEvents: "none", zIndex: 0, transform: "rotate(15deg)" }} />
          <img src="/y2k/3-2.png" alt="" style={{ position: "absolute", top: 700, left: "6%", width: 150, opacity: 0.75, pointerEvents: "none", zIndex: 0, transform: "rotate(-8deg)" }} />
          <img src="/y2k/4-2.png" alt="" style={{ position: "absolute", top: 950, right: "8%", width: 170, opacity: 0.8, pointerEvents: "none", zIndex: 0, transform: "rotate(10deg)" }} />

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, 140px)",
            gap: 14,
            justifyContent: "center",
            maxWidth: 880,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}>
            <AnimatePresence>
              {shown.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1, transition: { delay: Math.min(i, 12) * 0.02 } }}
                  whileHover={{ scale: 1.04, zIndex: 5 }}
                  style={{ cursor: "pointer", position: "relative" }}
                  onClick={() => setFeatured(p)}
                >
                  {p.isOwner && (
                    <span style={{
                      position: "absolute",
                      top: -6,
                      right: -6,
                      zIndex: 6,
                      background: "#ffd700",
                      border: "1px solid #808080",
                      fontSize: 11,
                      padding: "0 5px",
                      fontFamily: "'VT323', monospace",
                    }}>
                      yours
                    </span>
                  )}
                  <ProfileCard profile={p} compact />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 40, color: "#888", fontSize: 18 }}>
              no identities found 💀 try a different search
            </div>
          )}

          {hasMore && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
              <button
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                style={{
                  padding: "6px 22px",
                  background: "#c0c0c0",
                  border: "2px solid",
                  borderColor: "#fff #808080 #808080 #fff",
                  fontFamily: "'VT323', monospace",
                  fontSize: 16,
                  cursor: "pointer",
                }}
              >
                Load more ({filtered.length - visible} left)
              </button>
            </div>
          )}
        </div>

        {/* Status bar */}
        <div style={{ background: "#c0c0c0", padding: "3px 10px", display: "flex", justifyContent: "space-between", borderTop: "1px solid #808080", flexShrink: 0 }}>
          <span style={{ fontSize: 12, color: "#000", fontFamily: "monospace" }}>
            Showing {shown.length} of {filtered.length}
          </span>
          <span style={{ fontSize: 12, color: "#000", fontFamily: "monospace" }}>Internet zone</span>
        </div>
      </div>

      {/* Featured modal */}
      <AnimatePresence>
        {featured && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,80,0.6)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}
            onClick={() => setFeatured(null)}
          >
            <motion.div
              initial={{ scale: 0.7, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.7 }}
              onClick={(e) => e.stopPropagation()}
              style={{ width: "min(620px, 94vw)" }}
            >
              <BuilderWizard profile={featured} readOnly title={featured.isOwner ? "My profile" : "Profile"} onClose={() => setFeatured(null)} />
              {featured.isOwner && onDelete && (
                <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
                  <button
                    onClick={() => {
                      onDelete(featured.id);
                      setFeatured(null);
                    }}
                    style={{
                      padding: "5px 16px",
                      background: "#c0c0c0",
                      border: "2px solid",
                      borderColor: "#fff #808080 #808080 #fff",
                      fontFamily: "'VT323', monospace",
                      fontSize: 15,
                      cursor: "pointer",
                    }}
                  >
                    🗑️ Delete my profile
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes blinkit2 { 0%,100%{opacity:1} 50%{opacity:0.1} }
      `}</style>
    </div>
  );
}
