import { jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export interface DecorationJson {
  id: string;
  src: string;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export const guestbookProfiles = pgTable("guestbook_profiles", {
  id: text("id").primaryKey(),
  username: text("username").notNull(),
  mood: text("mood").notNull().default(""),
  quote: text("quote").notNull().default(""),
  likes: text("likes").notNull().default(""),
  bffs: text("bffs").notNull().default(""),
  song: text("song").notNull().default(""),
  status: text("status").notNull().default("online"),
  photo: text("photo"),
  decorations: jsonb("decorations").$type<DecorationJson[]>().notNull().default([]),
  // Only the sha256 of the owner token is stored; the raw token goes back to the
  // creating browser once and is required to delete the profile.
  ownerTokenHash: text("owner_token_hash").notNull(),
  createdIpHash: text("created_ip_hash"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
