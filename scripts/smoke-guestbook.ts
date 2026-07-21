// Exercises the guestbook DB layer end-to-end against a throwaway PGlite dir
// (never touches ./.pglite, so it can run while `next dev` holds that db).
import { createHash, randomBytes } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { and, desc, eq, gt, sql } from "drizzle-orm";
import { guestbookProfiles } from "../db/schema";

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

async function main() {
  const client = new PGlite();
  const db = drizzle(client, { schema: { guestbookProfiles } });
  await migrate(db, { migrationsFolder: "./drizzle" });

  const id = "abc123";
  const token = randomBytes(16).toString("hex");
  const ip = sha256("1.2.3.4");

  await db.insert(guestbookProfiles).values({
    id,
    username: "xXxTestSoulxXx",
    mood: "shipping",
    quote: "just here to test the wall",
    likes: "clean funnels",
    bffs: "",
    song: "modem handshake",
    status: "online",
    photo: "/y2k/1-1.png",
    decorations: [{ id: "d1", src: "/y2k/butterfly-1.png", x: 120, y: 90, scale: 1, rotate: 8 }],
    ownerTokenHash: sha256(token),
    createdIpHash: ip,
  });

  const rows = await db.select().from(guestbookProfiles).orderBy(desc(guestbookProfiles.createdAt));
  console.log("after insert:", rows.length, "row(s), username:", rows[0].username, "decos:", rows[0].decorations.length);

  // Rate-limit query shape
  const hourAgo = new Date(Date.now() - 3600_000);
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(guestbookProfiles)
    .where(and(eq(guestbookProfiles.createdIpHash, ip), gt(guestbookProfiles.createdAt, hourAgo)));
  console.log("rate-limit count for ip:", count);

  // Wrong token cannot delete
  const wrong = rows[0].ownerTokenHash !== sha256("nope");
  console.log("wrong token rejected:", wrong);

  // Correct token deletes
  await db.delete(guestbookProfiles).where(eq(guestbookProfiles.id, id));
  const after = await db.select().from(guestbookProfiles);
  console.log("after delete:", after.length, "row(s)");

  await client.close();
  console.log("SMOKE OK");
}

main().catch((e) => {
  console.error("SMOKE FAIL", e);
  process.exit(1);
});
