import type React from "react";

// Shared Win98/Y2K style fragments used across window content.

export const bevelOut: React.CSSProperties = {
  background: "#c0c0c0",
  border: "2px solid",
  borderColor: "#ffffff #808080 #808080 #ffffff",
};

export const bevelIn: React.CSSProperties = {
  background: "#fff",
  border: "2px solid",
  borderColor: "#808080 #fff #fff #808080",
};

export const pixelHeading: React.CSSProperties = {
  fontFamily: "'Press Start 2P', monospace",
  lineHeight: 1.6,
  color: "#ff1493",
};

export const sectionLabel: React.CSSProperties = {
  fontFamily: "'Press Start 2P', monospace",
  fontSize: 11,
  color: "#0452FD",
  letterSpacing: 0.5,
  margin: "18px 0 8px",
};

export const chip: React.CSSProperties = {
  display: "inline-block",
  padding: "2px 8px",
  background: "#ffd700",
  border: "1px solid #808080",
  fontSize: 15,
  marginRight: 6,
  marginBottom: 6,
};

export const win98Button: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 12px",
  background: "#c0c0c0",
  border: "2px solid",
  borderColor: "#ffffff #808080 #808080 #ffffff",
  fontFamily: "'VT323', monospace",
  fontSize: 17,
  color: "#000",
  textDecoration: "none",
  cursor: "pointer",
};
