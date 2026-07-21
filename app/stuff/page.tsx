import type { Metadata } from "next";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { SIDE_PROJECTS } from "@/lib/content";
import { bevelOut } from "@/lib/retro-styles";

export const metadata: Metadata = {
  title: "My Stuff",
  description:
    "Side projects and experiments by Ujjwal Kumar — AI video pipelines, QA suites, knowledge vaults, PWAs, and tooling.",
};

export default function StuffPage() {
  return (
    <RetroWindow title="My Stuff — side projects" emoji="📁" width={760} gridPaper>
      <p style={{ fontSize: 18, margin: "2px 0 14px", color: "#444" }}>
        The workbench: experiments, tools, and things built for the joy of it.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 12,
        }}
      >
        {SIDE_PROJECTS.map((p) => {
          const card = (
            <div
              key={p.name}
              style={{
                ...bevelOut,
                padding: 12,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                height: "100%",
                color: "#000",
              }}
            >
              <div style={{ fontSize: 32 }}>{p.emoji}</div>
              <div style={{ fontSize: 19, fontWeight: 700 }}>{p.name}</div>
              <div style={{ fontSize: 16, color: "#333", lineHeight: 1.35 }}>{p.desc}</div>
              <div style={{ marginTop: "auto", paddingTop: 6 }}>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      display: "inline-block",
                      fontSize: 13,
                      background: "#e8e8e8",
                      border: "1px solid #808080",
                      padding: "1px 6px",
                      marginRight: 4,
                      marginBottom: 4,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
          return p.href ? (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              {card}
            </a>
          ) : (
            card
          );
        })}
      </div>
    </RetroWindow>
  );
}
