/**
 * Initialise la base Supabase avec le contenu de départ (src/data/seed.ts).
 *
 *   npm run seed:supabase              → paramètres, catégories, services, réalisations, collection, articles
 *   npm run seed:supabase -- --minimal → paramètres, catégories et services uniquement (sans contenus d'illustration)
 *
 * Les lignes déjà présentes (même id) ne sont jamais écrasées.
 */
import { createClient } from "@supabase/supabase-js";
import { createSeedDatabase } from "../src/data/seed.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent être définies (fichier .env.local).");
  process.exit(1);
}

const minimal = process.argv.includes("--minimal");
const supabase = createClient(url, key, { auth: { persistSession: false } });
const db = createSeedDatabase();

const toRow = (entity: object) =>
  Object.fromEntries(Object.entries(entity).map(([k, v]) => [k.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`), v]));

async function insert(table: string, rows: object[]) {
  if (rows.length === 0) return;
  const { error, count } = await supabase
    .from(table)
    .upsert(rows.map(toRow), { onConflict: "id", ignoreDuplicates: true, count: "exact" });
  if (error) throw new Error(`${table} : ${error.message}`);
  console.log(`✓ ${table.padEnd(12)} ${count ?? rows.length} ligne(s) ajoutée(s)`);
}

const { data: existing } = await supabase.from("site_settings").select("id").eq("id", 1).maybeSingle();
if (!existing) {
  const { error } = await supabase.from("site_settings").insert({ id: 1, data: db.settings });
  if (error) throw new Error(`site_settings : ${error.message}`);
  console.log("✓ site_settings initialisés");
} else {
  console.log("• site_settings déjà présents (conservés)");
}

await insert("categories", db.categories);
await insert("services", db.services);
if (!minimal) {
  await insert("projects", db.projects);
  await insert("products", db.products);
  await insert("articles", db.articles);
}
console.log(minimal ? "Terminé (mode minimal)." : "Terminé.");
