import type { Metadata } from "next";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { LINKS } from "@/lib/content";
import { bevelIn, bevelOut } from "@/lib/retro-styles";

export const metadata: Metadata = {
  title: "Internet",
  description: "Contact Ujjwal Kumar — LinkedIn, GitHub, portfolio, and email.",
};

export default function InternetPage() {
  return (
    <RetroWindow title="Internet Explorer — Bookmarks" emoji="🌐" width={640}>
      {/* Fake browser chrome */}
      <div style={{ ...bevelOut, padding: 6, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 15 }}>Address:</span>
        <div style={{ ...bevelIn, flex: 1, padding: "3px 8px", fontSize: 16, whiteSpace: "nowrap", overflow: "hidden" }}>
          http://www.ujjwal.exe/contact
        </div>
        <span style={{ fontSize: 16 }}>🔍 Go</span>
      </div>

      <div style={{ ...bevelIn, marginTop: 10, padding: 14, background: "#fff" }}>
        <div
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 13,
            color: "#0452FD",
            marginBottom: 12,
          }}
        >
          ★ FAVOURITES
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...bevelOut,
                padding: "10px 12px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                textDecoration: "none",
                color: "#000",
              }}
            >
              <span style={{ fontSize: 26 }}>{l.emoji}</span>
              <span>
                <span style={{ fontSize: 19, fontWeight: 700 }}>{l.label}</span>
                <br />
                <span style={{ fontSize: 15, color: "#0452FD", textDecoration: "underline" }}>{l.sub}</span>
              </span>
              <span style={{ marginLeft: "auto", fontSize: 16 }}>↗</span>
            </a>
          ))}
        </div>

        <div
          style={{
            marginTop: 16,
            fontSize: 15,
            color: "#444",
            background: "#ffffe1",
            border: "1px solid #808080",
            padding: "6px 10px",
          }}
        >
          💾 Resume: ping me on LinkedIn or email and I&apos;ll send the latest PDF — it changes
          more often than this website.
        </div>

        {/* Retro visitor counter */}
        <div style={{ marginTop: 16, textAlign: "center", fontSize: 15, color: "#808080" }}>
          You are visitor{" "}
          <span
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 12,
              background: "#000",
              color: "#00ff00",
              padding: "2px 6px",
              letterSpacing: 2,
            }}
          >
            013370
          </span>{" "}
          — thanks for stopping by!
        </div>
      </div>
    </RetroWindow>
  );
}
