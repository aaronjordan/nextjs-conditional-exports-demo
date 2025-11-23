import type { Tables } from "@/lib/supabase/db.types";
import { Button } from "./ui/button";

interface OrderActionsProps {
  order: Tables<"orders">;
}

export function OrderActions(props: OrderActionsProps) {
  return (
    <div className="space-x-2">
      <Button
        size="sm"
        className="bg-green-600 hover:bg-green-700"
        onClick={() => console.log("Complete order:", props.order.id)}
      >
        Complete
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => console.log("Cancel order:", props.order.id)}
      >
        Cancel
      </Button>
    </div>
  );
}
