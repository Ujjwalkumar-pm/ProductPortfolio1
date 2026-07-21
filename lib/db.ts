import * as schema from "@/db/schema";

// Neon (DATABASE_URL set — production/preview) or PGlite (local dev fallback),
// same pattern as the MICE project.
type Db = ReturnType<typeof import("drizzle-orm/neon-http").drizzle<typeof schema>>;

let dbPromise: Promise<Db> | null = null;

async function createDb(): Promise<Db> {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { drizzle } = await import("drizzle-orm/neon-http");
    return drizzle(url, { schema });
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const path = process.env.PGLITE_PATH || "./.pglite";
  const client = new PGlite(path);
  return drizzle(client, { schema }) as unknown as Db;
}

export function getDb(): Promise<Db> {
  if (!dbPromise) dbPromise = createDb();
  return dbPromise;
}
