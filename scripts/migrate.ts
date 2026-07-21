// Applies ./drizzle migrations to DATABASE_URL (Neon) or the local PGlite dir.
async function main() {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { drizzle } = await import("drizzle-orm/neon-http");
    const { migrate } = await import("drizzle-orm/neon-http/migrator");
    const db = drizzle(url);
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("migrated: neon");
  } else {
    const { PGlite } = await import("@electric-sql/pglite");
    const { drizzle } = await import("drizzle-orm/pglite");
    const { migrate } = await import("drizzle-orm/pglite/migrator");
    const client = new PGlite(process.env.PGLITE_PATH || "./.pglite");
    const db = drizzle(client);
    await migrate(db, { migrationsFolder: "./drizzle" });
    await client.close();
    console.log("migrated: pglite");
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
