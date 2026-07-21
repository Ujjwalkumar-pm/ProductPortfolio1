"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { WINDOWS } from "@/lib/desktop";

export function Taskbar({ onReboot }: { onReboot: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
      );
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: 36,
        background: "#c0c0c0",
        borderTop: "2px solid #fff",
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "0 4px",
        zIndex: 999,
      }}
    >
      {/* Start button */}
      <button
        onClick={onReboot}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "2px 8px",
          background: "#c0c0c0",
          border: "2px solid",
          borderColor: "#ffffff #808080 #808080 #ffffff",
          fontFamily: "'VT323', monospace",
          fontSize: 15,
          cursor: "pointer",
          fontWeight: "bold",
          letterSpacing: 0.5,
        }}
      >
        <span style={{ fontSize: 14 }}>🪟</span> Start
      </button>

      <div style={{ width: 1, height: 24, background: "#808080", borderRight: "1px solid #fff" }} />

      {/* window buttons */}
      <div style={{ display: "flex", gap: 4, overflowX: "auto", flex: 1, alignItems: "center" }}>
        {WINDOWS.map((w) => {
          const active = pathname === w.route || pathname.startsWith(w.route + "/");
          return (
            <button
              key={w.id}
              onClick={() => router.push(w.route)}
              style={{
                padding: "2px 10px",
                background: active ? "#a0a0a0" : "#c0c0c0",
                border: "2px solid",
                borderColor: active ? "#808080 #fff #fff #808080" : "#fff #808080 #808080 #fff",
                fontFamily: "'VT323', monospace",
                fontSize: 13,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {w.emoji} {w.title}
            </button>
          );
        })}
      </div>

      {/* system tray */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "2px 8px",
          background: "#c0c0c0",
          border: "1px solid",
          borderColor: "#808080 #fff #fff #808080",
          fontFamily: "'VT323', monospace",
          fontSize: 13,
          flexShrink: 0,
        }}
      >
        <span>🔊</span>
        <span>📶</span>
        <span style={{ fontSize: 12, minWidth: 52, textAlign: "center" }}>{time}</span>
      </div>
    </div>
  );
}
