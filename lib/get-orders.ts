import { createClient } from "./supabase/client";
import type { Tables } from "./supabase/db.types";

export async function getAllOrders(): Promise<Tables<"orders">[]> {
  const supabase = createClient();
  const orders = await supabase.from("orders").select("*");
  return orders.data ?? [];
}
