import type { CollectionName, EntityOf, SiteSettings } from "@/types";

export interface DataStore {
  readonly kind: "local" | "supabase";
  list<C extends CollectionName>(collection: C): Promise<EntityOf<C>[]>;
  get<C extends CollectionName>(collection: C, id: string): Promise<EntityOf<C> | null>;
  insert<C extends CollectionName>(collection: C, entity: EntityOf<C>): Promise<EntityOf<C>>;
  update<C extends CollectionName>(
    collection: C,
    id: string,
    patch: Partial<EntityOf<C>>,
  ): Promise<EntityOf<C> | null>;
  remove(collection: CollectionName, id: string): Promise<void>;
  getSettings(): Promise<SiteSettings>;
  saveSettings(settings: SiteSettings): Promise<SiteSettings>;
}
