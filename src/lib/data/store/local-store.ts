import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { createSeedDatabase, seedSettings } from "@/data/seed";
import type { CollectionName, Database, EntityOf, SiteSettings } from "@/types";
import type { DataStore } from "./types";

/**
 * Stockage fichier JSON pour le développement local et l'auto-hébergement
 * mono-instance. En production multi-instance ou serverless, utiliser Supabase.
 */
const dataDir = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR || "data");
const dbFile = path.join(dataDir, "db.json");

/** Sur Vercel, le disque n'est pas persistant : sans Supabase, le site fonctionne en lecture seule. */
const readOnly = Boolean(process.env.VERCEL);

export class ReadOnlyStoreError extends Error {
  constructor() {
    super("Enregistrement impossible : la base de données (Supabase) n'est pas encore configurée sur cet hébergement.");
  }
}

let queue: Promise<unknown> = Promise.resolve();

function serialize<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

async function readDb(): Promise<Database> {
  try {
    const raw = await fs.readFile(dbFile, "utf8");
    const db = JSON.parse(raw) as Database;
    db.settings = mergeSettings(db.settings);
    return db;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    const db = createSeedDatabase();
    if (!readOnly) await writeDb(db);
    return db;
  }
}

async function writeDb(db: Database): Promise<void> {
  if (readOnly) throw new ReadOnlyStoreError();
  await fs.mkdir(dataDir, { recursive: true });
  const json = JSON.stringify(db, null, 2);
  const tmp = `${dbFile}.${process.pid}.tmp`;
  await fs.writeFile(tmp, json, "utf8");
  try {
    await fs.rename(tmp, dbFile);
  } catch {
    // Windows / dossiers synchronisés : le fichier cible peut être verrouillé brièvement.
    await fs.writeFile(dbFile, json, "utf8");
    await fs.rm(tmp, { force: true });
  }
}

export function mergeSettings(partial: Partial<SiteSettings> | undefined): SiteSettings {
  const p = partial ?? {};
  // Ancien format : une seule image de fond (« image ») avant le diaporama (« images »).
  const hero: SiteSettings["hero"] & { image?: string } = { ...seedSettings.hero, ...(p.hero ?? {}) };
  delete hero.image;
  return {
    ...seedSettings,
    ...p,
    social: { ...seedSettings.social, ...(p.social ?? {}) },
    hero,
    about: { ...seedSettings.about, ...(p.about ?? {}) },
    whyUs: p.whyUs ?? seedSettings.whyUs,
  };
}

export const localStore: DataStore = {
  kind: "local",

  async list(collection) {
    const db = await readDb();
    return db[collection] as EntityOf<typeof collection>[];
  },

  async get(collection, id) {
    const db = await readDb();
    const items = db[collection] as { id: string }[];
    return (items.find((item) => item.id === id) as EntityOf<typeof collection>) ?? null;
  },

  insert(collection, entity) {
    return serialize(async () => {
      const db = await readDb();
      (db[collection] as unknown[]).unshift(entity);
      await writeDb(db);
      return entity;
    });
  },

  update(collection, id, patch) {
    return serialize(async () => {
      const db = await readDb();
      const items = db[collection] as { id: string }[];
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) return null;
      const next = { ...items[index], ...patch, id };
      items[index] = next;
      await writeDb(db);
      return next as EntityOf<typeof collection>;
    });
  },

  remove(collection: CollectionName, id: string) {
    return serialize(async () => {
      const db = await readDb();
      const tables = db as unknown as Record<CollectionName, { id: string }[]>;
      tables[collection] = tables[collection].filter((item) => item.id !== id);
      await writeDb(db);
    });
  },

  async getSettings() {
    const db = await readDb();
    return db.settings;
  },

  saveSettings(settings) {
    return serialize(async () => {
      const db = await readDb();
      db.settings = mergeSettings(settings);
      await writeDb(db);
      return db.settings;
    });
  },
};
