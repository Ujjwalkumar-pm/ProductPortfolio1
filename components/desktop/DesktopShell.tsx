"use client";

import React, { createContext, useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";
import { windowForPath } from "@/lib/desktop";
import { BootSplash, useBootState } from "./BootSplash";
import { CursorTrail } from "./CursorTrail";
import { FloatingDecos } from "./FloatingDecos";
import { Decorations } from "./Decorations";
import { DesktopIcons } from "./DesktopIcons";
import { Taskbar } from "./Taskbar";

export const DesktopContext = createContext<{
  windowOnTop: boolean;
  focusWindow: () => void;
}>({ windowOnTop: false, focusWindow: () => {} });

export function DesktopShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { booting, setBooting } = useBootState();
  const [windowOnTop, setWindowOnTop] = useState(false);
  const activeWindow = windowForPath(pathname);

  // A freshly opened window starts below the decorations, like the export
  useEffect(() => {
    setWindowOnTop(false);
  }, [pathname]);

  const focusWindow = useCallback(() => setWindowOnTop(true), []);

  return (
    <DesktopContext.Provider value={{ windowOnTop, focusWindow }}>
      {/* Wallpaper */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: "url(/y2k/Y2K_background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -1,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          minHeight: "100dvh",
          width: "100%",
          position: "relative",
          fontFamily: "'VT323', monospace",
          paddingBottom: 40,
        }}
      >
        <Toaster position="top-center" />
        <BootSplash booting={booting} onDone={() => setBooting(false)} />
        <CursorTrail />

        {!activeWindow?.hideDecos && (
          <>
            <FloatingDecos />
            <Decorations windowOnTop={windowOnTop} />
          </>
        )}

        {/* ===== DESKTOP LAYOUT ===== */}
        <div
          className="y2k-layout"
          style={{
            position: "relative",
            zIndex: windowOnTop ? 300 : 30,
            display: "flex",
            minHeight: "calc(100dvh - 58px)",
            paddingLeft: 96,
          }}
        >
          <DesktopIcons />

          {/* Main content — the currently open window */}
          <div
            className="y2k-main"
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "calc(100dvh - 94px)",
              padding: "12px 16px 40px",
            }}
          >
            {children}
          </div>
        </div>

        <Taskbar onReboot={() => setBooting(true)} />
      </div>
    </DesktopContext.Provider>
  );
}
