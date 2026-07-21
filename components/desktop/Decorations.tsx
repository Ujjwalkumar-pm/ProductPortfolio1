"use client";

// Fixed decorative layer from the Y2K export: clouds, holographic butterflies,
// the pink flip phone, and spinning star accents. `windowOnTop` drops them
// behind the active window once the user grabs it.
export function Decorations({ windowOnTop }: { windowOnTop: boolean }) {
  return (
    <div className="y2k-decos">
      {/* Clouds – behind the window */}
      <img
        src="/y2k/clouds-1.png"
        alt=""
        style={{
          position: "fixed",
          left: "10%",
          top: "34%",
          width: 240,
          pointerEvents: "none",
          zIndex: windowOnTop ? 6 : 200,
          opacity: 0.95,
        }}
      />
      {/* Clouds – small echo top-right */}
      <img
        src="/y2k/clouds-1.png"
        alt=""
        style={{
          position: "fixed",
          right: "1%",
          top: "18%",
          width: 160,
          pointerEvents: "none",
          zIndex: windowOnTop ? 6 : 200,
          opacity: 0.85,
          transform: "scaleX(-1)",
        }}
      />

      {/* Holographic butterfly – upper right, in front of window */}
      <img
        src="/y2k/butterfly-1.png"
        alt=""
        style={{
          position: "fixed",
          right: "12%",
          top: "10%",
          width: 130,
          pointerEvents: "none",
          zIndex: windowOnTop ? 20 : 200,
          filter: "drop-shadow(0 0 8px rgba(200,150,255,0.6))",
          animation: "flapFloat 4s ease-in-out infinite",
        }}
      />
      {/* Small butterfly near title */}
      <img
        src="/y2k/butterfly-1.png"
        alt=""
        style={{
          position: "fixed",
          left: "18%",
          top: "14%",
          width: 70,
          pointerEvents: "none",
          zIndex: windowOnTop ? 20 : 200,
          opacity: 0.85,
          animation: "flapFloatMirror 5s ease-in-out infinite 1s",
        }}
      />

      {/* Pink flip phone – bottom right, overlapping window */}
      <img
        src="/y2k/phone-1.png"
        alt=""
        style={{
          position: "fixed",
          right: "3%",
          bottom: "6%",
          width: 280,
          pointerEvents: "none",
          zIndex: windowOnTop ? 22 : 200,
          transform: "rotate(8deg)",
          filter: "drop-shadow(4px 4px 12px rgba(255,100,180,0.4))",
        }}
      />

      {/* Extra star accents */}
      <span style={{ position: "fixed", left: "7%", top: "46%", fontSize: 32, zIndex: 18, pointerEvents: "none", color: "#9966ff", filter: "drop-shadow(0 0 6px #9966ff)", animation: "spinStar 6s linear infinite" }}>✦</span>
      <span style={{ position: "fixed", right: "6%", bottom: "18%", fontSize: 28, zIndex: 18, pointerEvents: "none", color: "#ffd700", filter: "drop-shadow(0 0 6px #ffd700)", animation: "spinStar 8s linear infinite reverse" }}>★</span>
      <span style={{ position: "fixed", left: "13%", bottom: "18%", fontSize: 22, zIndex: 18, pointerEvents: "none", color: "#4488ff", filter: "drop-shadow(0 0 5px #4488ff)", animation: "spinStar 5s linear infinite" }}>✦</span>
    </div>
  );
}
