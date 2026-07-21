"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WINDOWS } from "@/lib/desktop";

export function DesktopIcons() {
  const pathname = usePathname();

  return (
    <div
      className="y2k-icons"
      style={{
        width: 96,
        padding: "16px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        flexShrink: 0,
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 36,
        zIndex: 50,
        overflowY: "auto",
      }}
    >
      {WINDOWS.map((w) => {
        const active = pathname === w.route || pathname.startsWith(w.route + "/");
        return (
          <Link
            key={w.id}
            href={w.route}
            prefetch
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              userSelect: "none",
              textDecoration: "none",
              position: "relative",
            }}
          >
            <img
              src={w.icon}
              alt={w.title}
              style={{
                width: w.iconLabel ? 52 : 64,
                height: w.iconLabel ? 52 : 64,
                objectFit: "contain",
                filter: active
                  ? "drop-shadow(2px 2px 8px rgba(255,102,184,0.8))"
                  : "drop-shadow(2px 2px 4px rgba(0,0,0,0.35))",
                transition: "all 0.2s ease",
              }}
            />
            {w.iconLabel && (
              <span
                style={{
                  marginTop: 3,
                  fontFamily: "'VT323', monospace",
                  fontSize: 14,
                  lineHeight: 1,
                  color: "#000",
                  background: "rgba(255,255,255,0.82)",
                  padding: "1px 5px",
                  border: "1px solid rgba(0,0,0,0.55)",
                  whiteSpace: "nowrap",
                }}
              >
                {w.iconLabel}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
