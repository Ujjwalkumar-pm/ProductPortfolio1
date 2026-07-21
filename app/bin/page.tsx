import type { Metadata } from "next";
import { RetroWindow } from "@/components/desktop/RetroWindow";
import { BIN_ITEMS } from "@/lib/content";
import { bevelIn } from "@/lib/retro-styles";
import { RestoreButton } from "./RestoreButton";

export const metadata: Metadata = {
  title: "Recycle Bin",
  description: "The graveyard of deprecated features — every PM has one.",
};

export default function BinPage() {
  return (
    <RetroWindow title="Recycle Bin — 6 object(s)" emoji="🗑️" width={680}>
      <p style={{ fontSize: 18, margin: "2px 0 12px", color: "#444" }}>
        Every product has a graveyard. A good PM visits it often enough to not refill it.
      </p>

      <div style={{ ...bevelIn, padding: 0 }}>
        {/* Explorer-style header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(180px, 1fr) 2fr",
            background: "#c0c0c0",
            borderBottom: "2px solid #808080",
            fontSize: 15,
          }}
        >
          <div style={{ padding: "3px 10px", borderRight: "1px solid #808080" }}>Name</div>
          <div style={{ padding: "3px 10px" }}>Reason for deletion</div>
        </div>
        {BIN_ITEMS.map((item, i) => (
          <div
            key={item.file}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(180px, 1fr) 2fr",
              fontSize: 16,
              background: i % 2 ? "#f4f4f4" : "#fff",
            }}
          >
            <div style={{ padding: "6px 10px", borderRight: "1px solid #e0e0e0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              🗋 {item.file}
            </div>
            <div style={{ padding: "6px 10px", color: "#333" }}>{item.note}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 10, alignItems: "center" }}>
        <RestoreButton />
        <span style={{ fontSize: 15, color: "#808080" }}>6 object(s) · 404 KB of lessons learned</span>
      </div>
    </RetroWindow>
  );
}
