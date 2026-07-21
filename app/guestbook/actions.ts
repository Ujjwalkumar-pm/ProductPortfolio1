"use server";

import { createHash, randomBytes } from "node:crypto";
import { and, desc, eq, gt, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { guestbookProfiles } from "@/db/schema";
import { getDb } from "@/lib/db";
import type { ProfileData } from "@/lib/guestbook";

const MAX_PER_HOUR_PER_IP = 5;

const decorationSchema = z.object({
  id: z.string().max(16),
  src: z.string().max(128).startsWith("/y2k/"),
  x: z.number().min(-200).max(1000),
  y: z.number().min(-200).max(1000),
  scale: z.number().min(0.2).max(3),
  rotate: z.number().min(-180).max(180),
});

const profileSchema = z.object({
  id: z.string().min(4).max(16).regex(/^[a-z0-9-]+$/),
  username: z.string().trim().min(2).max(28),
  mood: z.string().max(40).default(""),
  quote: z.string().max(80).default(""),
  likes: z.string().max(80).default(""),
  bffs: z.string().max(60).default(""),
  song: z.string().max(50).default(""),
  status: z.enum(["online", "away", "busy", "idle", "invisible"]).default("online"),
  photo: z
    .string()
    .max(200_000)
    .refine(
      (p) => p.startsWith("/y2k/") || p.startsWith("data:image/jpeg;base64,") || p.startsWith("data:image/png;base64,"),
      "photo must be a catalog avatar or an uploaded image"
    )
    .optional(),
  decorations: z.array(decorationSchema).max(20).default([]),
});

function sha256(s: string) {
  return createHash("sha256").update(s).digest("hex");
}

async function ipHash(): Promise<string> {
  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "local";
  return sha256(ip);
}

export interface SaveResult {
  ok: boolean;
  error?: string;
  ownerToken?: string;
}

export async function saveProfileAction(input: unknown): Promise<SaveResult> {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "That profile doesn't look right — check the fields and try again." };
  }
  const p = parsed.data;
  const db = await getDb();
  const ip = await ipHash();

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(guestbookProfiles)
    .where(and(eq(guestbookProfiles.createdIpHash, ip), gt(guestbookProfiles.createdAt, hourAgo)));
  if (count >= MAX_PER_HOUR_PER_IP) {
    return { ok: false, error: "Whoa there — the wall needs a breather. Try again in an hour." };
  }

  const existing = await db
    .select({ id: guestbookProfiles.id })
    .from(guestbookProfiles)
    .where(eq(guestbookProfiles.id, p.id));
  if (existing.length > 0) {
    return { ok: false, error: "That profile id is taken — rebuild and publish again." };
  }

  const ownerToken = randomBytes(24).toString("hex");
  await db.insert(guestbookProfiles).values({
    id: p.id,
    username: p.username,
    mood: p.mood,
    quote: p.quote,
    likes: p.likes,
    bffs: p.bffs,
    song: p.song,
    status: p.status,
    photo: p.photo ?? null,
    decorations: p.decorations,
    ownerTokenHash: sha256(ownerToken),
    createdIpHash: ip,
  });

  revalidatePath("/guestbook");
  return { ok: true, ownerToken };
}

export async function deleteProfileAction(id: string, ownerToken: string): Promise<{ ok: boolean; error?: string }> {
  if (typeof id !== "string" || typeof ownerToken !== "string" || !id || !ownerToken) {
    return { ok: false, error: "Missing credentials." };
  }
  const db = await getDb();
  const rows = await db
    .select({ id: guestbookProfiles.id, ownerTokenHash: guestbookProfiles.ownerTokenHash })
    .from(guestbookProfiles)
    .where(eq(guestbookProfiles.id, id));
  if (rows.length === 0) return { ok: false, error: "Profile not found." };
  if (rows[0].ownerTokenHash !== sha256(ownerToken)) {
    return { ok: false, error: "Only the creator can delete this profile." };
  }
  await db.delete(guestbookProfiles).where(eq(guestbookProfiles.id, id));
  revalidatePath("/guestbook");
  return { ok: true };
}

export async function fetchProfiles(): Promise<ProfileData[]> {
  const db = await getDb();
  const rows = await db
    .select({
      id: guestbookProfiles.id,
      username: guestbookProfiles.username,
      mood: guestbookProfiles.mood,
      quote: guestbookProfiles.quote,
      likes: guestbookProfiles.likes,
      bffs: guestbookProfiles.bffs,
      song: guestbookProfiles.song,
      status: guestbookProfiles.status,
      photo: guestbookProfiles.photo,
      decorations: guestbookProfiles.decorations,
      createdAt: guestbookProfiles.createdAt,
    })
    .from(guestbookProfiles)
    .orderBy(desc(guestbookProfiles.createdAt))
    .limit(500);

  return rows.map((r) => ({
    id: r.id,
    username: r.username,
    mood: r.mood,
    quote: r.quote,
    likes: r.likes,
    bffs: r.bffs,
    song: r.song,
    status: r.status,
    photo: r.photo ?? undefined,
    decorations: r.decorations ?? [],
    addedAt: r.createdAt.getTime(),
  }));
}
