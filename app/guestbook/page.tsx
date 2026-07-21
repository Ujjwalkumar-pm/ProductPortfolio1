import type { Metadata } from "next";
import { GuestbookApp } from "@/components/guestbook/GuestbookApp";
import { fetchProfiles } from "./actions";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Build a Y2K profile card and pin it to the wall — sign the guestbook.",
};

export const dynamic = "force-dynamic";

export default async function GuestbookPage() {
  let profiles: Awaited<ReturnType<typeof fetchProfiles>> = [];
  try {
    profiles = await fetchProfiles();
  } catch {
    // DB unreachable — the wall still renders with seeded filler cards.
  }
  return <GuestbookApp serverProfiles={profiles} />;
}
