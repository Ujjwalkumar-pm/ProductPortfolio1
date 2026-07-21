"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOTED_KEY = "y2k-booted-v1";

export function BootSplash({
  booting,
  onDone,
}: {
  booting: boolean;
  onDone: () => void;
}) {
  useEffect(() => {
    if (!booting) return;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(BOOTED_KEY, "1");
      } catch {}
      onDone();
    }, 2500);
    return () => clearTimeout(timer);
  }, [booting, onDone]);

  return (
    <AnimatePresence>
      {booting && (
        <motion.div
          key="boot-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed",
            inset: 0,
            background: "#000",
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontFamily: "'VT323', monospace",
            pointerEvents: "auto",
          }}
        >
          <div style={{ position: "relative", width: 560, maxWidth: "92vw", aspectRatio: "1 / 1" }}>
            <img
              src="/y2k/boot_splash_computer.png"
              alt="CRT monitor"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
            />
            {/* Screen content positioned over the CRT screen area */}
            <div
              style={{
                position: "absolute",
                left: "17.5%",
                right: "17.5%",
                top: "16.5%",
                bottom: "37%",
                background: "#000",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontFamily: "'VT323', monospace",
                borderRadius: "8px / 12px",
                boxShadow: "inset 0 0 40px rgba(0,255,180,0.08)",
              }}
            >
              <img
                src="/y2k/y2k-1.png"
                alt="Y2K OS"
                style={{ width: "32%", marginBottom: 14, filter: "drop-shadow(0 0 10px #ff1493)" }}
              />
              <div style={{ fontSize: 20, marginBottom: 14 }}>Starting UjjwalOS...</div>
              <div style={{ width: "55%", height: 16, border: "2px solid #fff", padding: 2, background: "#000" }}>
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "linear" }}
                  style={{ height: "100%", background: "#0452FD" }}
                />
              </div>
              {/* CRT scanlines */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background: "repeating-linear-gradient(to bottom, rgba(255,255,255,0.04) 0 1px, transparent 1px 3px)",
                  mixBlendMode: "screen",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function useBootState() {
  const [booting, setBooting] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alreadyBooted = false;
    try {
      alreadyBooted = sessionStorage.getItem(BOOTED_KEY) === "1";
    } catch {}
    if (!alreadyBooted) setBooting(true);
    setReady(true);
  }, []);

  return { booting, setBooting, ready };
}
