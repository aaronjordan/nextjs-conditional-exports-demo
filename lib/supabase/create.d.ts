import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./db.types";

export declare function createClient(): Promise<SupabaseClient<Database>>;
export type CreateClientFn = typeof createClient;
