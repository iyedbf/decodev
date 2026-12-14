import "server-only";
import { localStore } from "./local-store";
import { supabaseStore } from "./supabase-store";
import type { DataStore } from "./types";

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getStore(): DataStore {
  return isSupabaseConfigured() ? supabaseStore : localStore;
}

export type { DataStore };
