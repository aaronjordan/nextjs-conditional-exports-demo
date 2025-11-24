import { createClient } from "#supabase";
import type { Tables } from "./supabase/db.types";

export async function getAllOrders(): Promise<Tables<"orders">[]> {
  const supabase = await createClient();
  const orders = await supabase.from("orders").select("*");
  return orders.data ?? [];
}
