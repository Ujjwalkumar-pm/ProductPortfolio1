import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Keep the DB drivers out of the bundle — they load from node_modules at runtime
  // (Node runtime only). PGlite ships a WASM binary; Neon opens WebSockets. Neither
  // should be traced/bundled by the compiler (Turbopack mis-resolves PGlite's fs path).
  serverExternalPackages: ["@electric-sql/pglite", "@neondatabase/serverless"],
};

export default nextConfig;
