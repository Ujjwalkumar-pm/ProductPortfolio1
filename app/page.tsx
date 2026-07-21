import Link from "next/link";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { WINDOWS } from "@/lib/desktop";

const win98Button: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 12px",
  background: "#c0c0c0",
  border: "2px solid",
  borderColor: "#ffffff #808080 #808080 #ffffff",
  fontFamily: "'VT323', monospace",
  fontSize: 18,
  color: "#000",
  textDecoration: "none",
  cursor: "pointer",
};

export default function Home() {
  return (
    <RetroWindow title="Welcome.txt — Notepad" emoji="👋" width={620}>
      <div style={{ fontSize: 20, lineHeight: 1.45, maxWidth: 560 }}>
        <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: 22, lineHeight: 1.6, margin: "8px 0 16px", color: "#ff1493" }}>
          UjjwalOS 2000
        </h1>
        <p>
          Hi, I&apos;m <b>Ujjwal Kumar</b> — a product manager who ships. This desktop is my
          portfolio: the products I&apos;ve built, the experiments I tinker with, and a
          guestbook where you can leave a Y2K profile card of your own.
        </p>
        <p style={{ color: "#444" }}>
          Open an icon on the left, or take a shortcut:
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
          {WINDOWS.map((w) => (
            <Link key={w.id} href={w.route} style={win98Button}>
              {w.emoji} {w.title}
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 24, fontSize: 16, color: "#808080" }}>
          Best viewed at 800×600 in Netscape Navigator 4.0 (kidding — it&apos;s responsive).
        </p>
      </div>
    </RetroWindow>
  );
}
