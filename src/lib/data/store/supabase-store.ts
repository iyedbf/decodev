import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { CollectionName, EntityOf, SiteSettings } from "@/types";
import { mergeSettings } from "./local-store";
import type { DataStore } from "./types";

let client: SupabaseClient | null = null;

/** Client « service role » : uniquement côté serveur, jamais exposé au navigateur. */
export function getServiceClient(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase n'est pas configuré (URL ou clé service manquante).");
  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  return client;
}

const toSnake = (key: string) => key.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
const toCamel = (key: string) => key.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());

function rowToEntity<T>(row: Record<string, unknown>): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(row)) out[toCamel(key)] = value;
  return out as T;
}

function entityToRow(entity: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(entity)) {
    if (value !== undefined) out[toSnake(key)] = value;
  }
  return out;
}

function fail(action: string, error: { message: string } | null): never {
  throw new Error(`Supabase — ${action} : ${error?.message ?? "erreur inconnue"}`);
}

export const supabaseStore: DataStore = {
  kind: "supabase",

  async list(collection) {
    const { data, error } = await getServiceClient()
      .from(collection)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) fail(`lecture ${collection}`, error);
    return (data ?? []).map((row) => rowToEntity<EntityOf<typeof collection>>(row));
  },

  async get(collection, id) {
    const { data, error } = await getServiceClient().from(collection).select("*").eq("id", id).maybeSingle();
    if (error) fail(`lecture ${collection}`, error);
    return data ? rowToEntity<EntityOf<typeof collection>>(data) : null;
  },

  async insert(collection, entity) {
    const { data, error } = await getServiceClient()
      .from(collection)
      .insert(entityToRow(entity as unknown as Record<string, unknown>))
      .select("*")
      .single();
    if (error) fail(`création ${collection}`, error);
    return rowToEntity<EntityOf<typeof collection>>(data);
  },

  async update(collection, id, patch) {
    const row = entityToRow(patch as Record<string, unknown>);
    delete row.id;
    const { data, error } = await getServiceClient()
      .from(collection)
      .update(row)
      .eq("id", id)
      .select("*")
      .maybeSingle();
    if (error) fail(`mise à jour ${collection}`, error);
    return data ? rowToEntity<EntityOf<typeof collection>>(data) : null;
  },

  async remove(collection: CollectionName, id: string) {
    const { error } = await getServiceClient().from(collection).delete().eq("id", id);
    if (error) fail(`suppression ${collection}`, error);
  },

  async getSettings() {
    const { data, error } = await getServiceClient()
      .from("site_settings")
      .select("data")
      .eq("id", 1)
      .maybeSingle();
    if (error) fail("lecture des paramètres", error);
    return mergeSettings((data?.data as Partial<SiteSettings>) ?? undefined);
  },

  async saveSettings(settings) {
    const merged = mergeSettings(settings);
    const { error } = await getServiceClient()
      .from("site_settings")
      .upsert({ id: 1, data: merged, updated_at: new Date().toISOString() });
    if (error) fail("enregistrement des paramètres", error);
    return merged;
  },
};
