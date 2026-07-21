"use client";

import { toast } from "sonner";
import { win98Button } from "@/lib/retro-styles";

const win98Toast = {
  background: "#c0c0c0",
  border: "2px solid",
  borderColor: "#ffffff #808080 #808080 #ffffff",
  fontFamily: "'VT323', monospace",
  fontSize: 18,
  color: "#000",
  borderRadius: 0,
} as const;

export function RestoreButton() {
  return (
    <button
      style={win98Button}
      onClick={() =>
        toast.error("Access denied: some things are better left deprecated.", {
          style: win98Toast,
        })
      }
    >
      ♻️ Restore all
    </button>
  );
}
