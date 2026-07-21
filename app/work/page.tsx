import type { Metadata } from "next";
import Link from "next/link";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { CASE_STUDIES } from "@/lib/content";
import { bevelOut } from "@/lib/retro-styles";

export const metadata: Metadata = {
  title: "My Work",
  description:
    "Product case studies by Ujjwal Kumar — MICE meeting-room console, Nexus ops portal, cafe feedback, JobPilot, and the FY27 roadmap.",
};

export default function WorkPage() {
  return (
    <RetroWindow title="My Work — 5 object(s)" emoji="💿" width={860} gridPaper>
      <p style={{ fontSize: 18, margin: "2px 0 14px", color: "#444" }}>
        Double-click a disc to open the case study. Each one is a real product — two have live
        demos you can click around.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: 14,
        }}
      >
        {CASE_STUDIES.map((cs) => (
          <Link
            key={cs.slug}
            href={`/work/${cs.slug}`}
            style={{
              ...bevelOut,
              padding: 12,
              textDecoration: "none",
              color: "#000",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src="/y2k/1-4.png" alt="" style={{ width: 40, height: 40, objectFit: "contain" }} />
              <span style={{ fontSize: 30 }}>{cs.emoji}</span>
            </div>
            <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 11, lineHeight: 1.5, color: "#0452FD" }}>
              {cs.title}
            </div>
            <div style={{ fontSize: 16, color: "#333" }}>{cs.subtitle}</div>
            <div style={{ fontSize: 15, color: "#ff1493", marginTop: "auto" }}>“{cs.tagline}”</div>
          </Link>
        ))}
      </div>
    </RetroWindow>
  );
}
