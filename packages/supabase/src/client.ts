import { createBrowserClient } from "@supabase/ssr";
import type { CreateClientFn } from "./create";
import type { Database } from "./db.types";

export const createClient: CreateClientFn = async () => {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string
  );
};
