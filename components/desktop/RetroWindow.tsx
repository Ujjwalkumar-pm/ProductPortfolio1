"use client";

import React, { useRef, useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { DesktopContext } from "./DesktopShell";

/**
 * Win98-style window chrome (ported from the Y2K export's MyStuffWindow):
 * blue title bar with _ □ ✕, gray bevel frame, draggable by the title bar.
 * Close navigates back to the empty desktop at "/".
 */
export function RetroWindow({
  title,
  emoji,
  width = 720,
  children,
  contentStyle,
  gridPaper = false,
}: {
  title: string;
  emoji?: string;
  width?: number;
  children: React.ReactNode;
  contentStyle?: React.CSSProperties;
  gridPaper?: boolean;
}) {
  const router = useRouter();
  const { focusWindow } = useContext(DesktopContext);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const onTitleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    focusWindow();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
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

  return (
    <div
      onMouseDown={focusWindow}
      style={{
        width: "100%",
        maxWidth: width,
        margin: "0 auto",
        background: "#c0c0c0",
        border: "2px solid",
        borderColor: "#ffffff #808080 #808080 #ffffff",
        filter: "drop-shadow(4px 4px 0 rgba(0,0,0,0.3))",
        display: "flex",
        flexDirection: "column",
        height: "calc(100dvh - 120px)",
        minHeight: 400,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        position: "relative",
        zIndex: 100,
      }}
    >
      {/* Title bar */}
      <div
        onMouseDown={onTitleMouseDown}
        style={{
          background: "#0452FD",
          padding: "3px 8px",
          display: "flex",
          alignItems: "center",
          userSelect: "none",
          cursor: "move",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <span style={{ color: "#fff", fontSize: 13, fontFamily: "'VT323', monospace" }}>
          {emoji} {title}
        </span>
        <div style={{ display: "flex", gap: 2 }}>
          {["_", "□", "✕"].map((c) => (
            <span
              key={c}
              onClick={c === "✕" ? () => router.push("/") : undefined}
              style={{
                background: "#c0c0c0",
                color: "#000",
                fontSize: 8,
                width: 14,
                height: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid",
                borderColor: "#fff #808080 #808080 #fff",
                fontFamily: "monospace",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#fff",
          ...(gridPaper
            ? {
                backgroundImage:
                  "linear-gradient(#e0e0e0 1px, transparent 1px), linear-gradient(90deg, #e0e0e0 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }
            : {}),
          border: "2px solid",
          borderColor: "#808080 #fff #fff #808080",
          margin: "4px",
          padding: 16,
          overflowY: "auto",
          fontFamily: "'VT323', monospace",
          ...contentStyle,
        }}
      >
        {children}
      </div>
    </div>
  );
}
