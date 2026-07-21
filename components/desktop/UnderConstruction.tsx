export function UnderConstruction({ what }: { what: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        gap: 12,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 40 }}>🚧</div>
      <div
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 14,
          color: "#ff6600",
          background: "repeating-linear-gradient(45deg, #000 0 10px, #ffd700 10px 20px)",
          padding: "4px 8px",
        }}
      >
        <span style={{ background: "#fff", padding: "2px 8px" }}>UNDER CONSTRUCTION</span>
      </div>
      <p style={{ fontSize: 18, color: "#444", maxWidth: 380 }}>{what} is being assembled. Check back after the next reboot.</p>
    </div>
  );
}
