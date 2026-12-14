/**
 * Applique supabase/schema.sql (idempotent) sur la base Postgres de Supabase.
 * Exécuté automatiquement avant chaque build Vercel (voir vercel.json) ; ignoré sans base configurée.
 *
 * Usage manuel : npm run db:migrate
 */
import { readFileSync } from "node:fs";
import postgres from "postgres";

const url = process.env.POSTGRES_URL_NON_POOLING;
if (!url) {
  console.log("[migrate] POSTGRES_URL_NON_POOLING absent : migration ignorée.");
  process.exit(0);
}

const sql = postgres(url.replace(/[?&]supa=[^&]*/, ""), { ssl: "require", max: 1, onnotice: () => {} });
try {
  await sql.unsafe(readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8"));
  const tables = await sql`select table_name from information_schema.tables where table_schema = 'public' order by 1`;
  console.log(`[migrate] Schéma appliqué : ${tables.map((t) => t.table_name).join(", ")}`);
} finally {
  await sql.end();
}
