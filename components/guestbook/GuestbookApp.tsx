"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { SEEDED_PROFILES, type ProfileData } from "@/lib/guestbook";
import { saveProfileAction, deleteProfileAction } from "@/app/guestbook/actions";
import { BuilderWizard } from "./BuilderWizard";
import { IdentityWall } from "./IdentityWall";

const OWNED_KEY = "y2k-guestbook-owned-v1";

const win98ToastStyle = {
  background: "#c0c0c0",
  border: "2px solid",
  borderColor: "#ffffff #808080 #808080 #ffffff",
  fontFamily: "'VT323', monospace",
  fontSize: 18,
  color: "#000",
  borderRadius: 0,
} as const;

// Ownership is per-browser: profile id -> secret token issued at creation.
function loadOwned(): Record<string, string> {
  try {
    const raw = localStorage.getItem(OWNED_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {};
}

function saveOwned(map: Record<string, string>) {
  try {
    localStorage.setItem(OWNED_KEY, JSON.stringify(map));
  } catch {}
}

function randomId() {
  return Math.random().toString(36).slice(2, 9);
}

function emptyProfile(): ProfileData {
  return {
    id: randomId(),
    username: "",
    mood: "",
    quote: "",
    likes: "",
    bffs: "",
    song: "",
    status: "online",
    decorations: [],
  };
}

export function GuestbookApp({ serverProfiles }: { serverProfiles: ProfileData[] }) {
  const router = useRouter();
  const [view, setView] = useState<"wall" | "builder">("wall");
  const [draft, setDraft] = useState<ProfileData>(() => emptyProfile());
  const [publishing, setPublishing] = useState(false);
  // Local copy so publishes/deletes reflect instantly (server refresh follows).
  const [profiles, setProfiles] = useState<ProfileData[]>(serverProfiles);

  const gallery = useMemo(() => {
    const owned = typeof window !== "undefined" ? loadOwned() : {};
    const seen = new Set(profiles.map((p) => p.id));
    const seeds = SEEDED_PROFILES.filter((p) => !seen.has(p.id));
    return [...profiles, ...seeds].map((p) => ({ ...p, isOwner: !!owned[p.id] }));
  }, [profiles]);

  const handleFinish = useCallback(async () => {
    setPublishing(true);
    const profile: ProfileData = { ...draft, addedAt: Date.now() };
    const res = await saveProfileAction({
      id: profile.id,
      username: profile.username,
      mood: profile.mood,
      quote: profile.quote,
      likes: profile.likes,
      bffs: profile.bffs ?? "",
      song: profile.song,
      status: profile.status,
      photo: profile.photo,
      decorations: profile.decorations ?? [],
    });
    setPublishing(false);
    if (res.ok && res.ownerToken) {
      const owned = loadOwned();
      owned[profile.id] = res.ownerToken;
      saveOwned(owned);
      setProfiles((prev) => [profile, ...prev.filter((p) => p.id !== profile.id)]);
      setView("wall");
      toast.success("Your card is on the wall! 🎉", { style: win98ToastStyle });
      router.refresh();
    } else {
      toast.error(res.error || "Couldn't publish your profile. Try again.", { style: win98ToastStyle });
    }
  }, [draft, router]);

  const handleDelete = useCallback(
    async (id: string) => {
      const owned = loadOwned();
      const token = owned[id];
      if (!token) {
        toast.error("Only the creator can delete this profile.", { style: win98ToastStyle });
        return;
      }
      const res = await deleteProfileAction(id, token);
      if (res.ok) {
        delete owned[id];
        saveOwned(owned);
        setProfiles((prev) => prev.filter((p) => p.id !== id));
        toast.success("Profile deleted successfully!", { style: win98ToastStyle });
        router.refresh();
      } else {
        toast.error(res.error || "Couldn't delete that profile.", { style: win98ToastStyle });
      }
    },
    [router]
  );

  return (
    <div style={{ width: "100%" }}>
      <AnimatePresence mode="wait">
        {view === "builder" ? (
          <motion.div
            key="builder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            {/* Page headline */}
            <div style={{ textAlign: "center", padding: "10px 16px 4px" }}>
              <img
                src="/y2k/Build_your_profile_headline.png"
                alt="build ur profile"
                style={{
                  maxWidth: "min(420px, 56vw)",
                  width: "100%",
                  height: "auto",
                  display: "inline-block",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: 18,
                alignItems: "center",
                justifyContent: "center",
                flexWrap: "wrap",
                padding: "8px 12px 30px",
                width: "100%",
                maxWidth: 960,
              }}
            >
              <BuilderWizard
                profile={draft}
                onChange={setDraft}
                onFinish={handleFinish}
                onClose={() => setView("wall")}
                publishing={publishing}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="wall"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ width: "100%" }}
          >
            <IdentityWall
              profiles={gallery}
              onBack={() => {
                setDraft(emptyProfile());
                setView("builder");
              }}
              onClose={() => router.push("/")}
              onDelete={handleDelete}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
