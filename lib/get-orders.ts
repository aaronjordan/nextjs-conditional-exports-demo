import { createClient } from "@repo/supabase/client";
import type { Tables } from "@repo/supabase/types";

export async function getAllOrders(): Promise<Tables<"orders">[]> {
  const supabase = await createClient();
  const orders = await supabase.from("orders").select("*");
  return orders.data ?? [];
}
