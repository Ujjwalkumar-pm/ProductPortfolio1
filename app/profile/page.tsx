import type { Metadata } from "next";
import Link from "next/link";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { PROFILE } from "@/lib/content";
import { bevelIn, bevelOut, chip, pixelHeading, sectionLabel, win98Button } from "@/lib/retro-styles";

export const metadata: Metadata = {
  title: "My Profile",
  description:
    "Ujjwal Kumar — product manager, 6+ years across AI/ML, IoT, healthcare and workspace tech. Bio, skills, and experience.",
};

export default function ProfilePage() {
  return (
    <RetroWindow title="My Profile" emoji="💻" width={760}>
      {/* Profile header card */}
      <div style={{ ...bevelOut, padding: 12, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
        <div
          style={{
            ...bevelIn,
            width: 84,
            height: 84,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            background: "linear-gradient(135deg, #ffe3f3, #d9ecff)",
            flexShrink: 0,
          }}
        >
          🧑‍💻
        </div>
        <div style={{ minWidth: 220, flex: 1 }}>
          <h1 style={{ ...pixelHeading, fontSize: 16, margin: 0 }}>{PROFILE.name}</h1>
          <div style={{ fontSize: 19, marginTop: 6 }}>
            {PROFILE.role} · {PROFILE.experience} · {PROFILE.location}
          </div>
          <div style={{ fontSize: 16, marginTop: 4, color: "#008000" }}>{PROFILE.status}</div>
        </div>
      </div>

      {/* MySpace-style vitals strip */}
      <div style={{ ...bevelIn, marginTop: 10, padding: "8px 10px", fontSize: 16, background: "#ffffe1" }}>
        <b>mood:</b> {PROFILE.mood} &nbsp;·&nbsp; <b>likes:</b> {PROFILE.likes}
        <br />
        <b>currently playing:</b> ♫ {PROFILE.song}
      </div>

      <div style={sectionLabel}>ABOUT.TXT</div>
      {PROFILE.bio.map((p) => (
        <p key={p.slice(0, 24)} style={{ fontSize: 19, lineHeight: 1.45, margin: "0 0 10px" }}>
          {p}
        </p>
      ))}

      <div style={sectionLabel}>SKILLS.INI</div>
      <div>
        {PROFILE.skills.map((s) => (
          <span key={s} style={chip}>
            {s}
          </span>
        ))}
      </div>

      <div style={sectionLabel}>EXPERIENCE.LOG</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {PROFILE.timeline.map((t) => (
          <div key={t.org} style={{ ...bevelOut, padding: "8px 10px" }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>▸ {t.org}</div>
            <div style={{ fontSize: 17, color: "#333", marginTop: 2 }}>{t.what}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link href="/work" style={win98Button}>
          💿 See my work
        </Link>
        <Link href="/internet" style={win98Button}>
          🌐 Contact & links
        </Link>
      </div>
    </RetroWindow>
  );
}
