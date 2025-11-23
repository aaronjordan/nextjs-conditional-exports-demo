"use client";

import type { Tables } from "@/lib/supabase/db.types";
import { OrderActions } from "./order-actions";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function OrdersTable() {
  const orders: Tables<"orders">[] = [
    { id: 101, name: "Aaron", drink: "Chai Latte", size: "medium", hot: true },
    { id: 102, name: "Juan", drink: "Cappucino", size: null, hot: null },
  ];

  return (
    <div className="flex-1 flex flex-col gap-4">
      <Button variant="outline">Refresh Orders</Button>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Actions</TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Drink</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Hot</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="w-44">
                <OrderActions order={order} />
              </TableCell>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.name}</TableCell>
              <TableCell>{order.drink}</TableCell>
              <TableCell>{order.size || "N/A"}</TableCell>
              <TableCell>{order.hot ? "Yes" : "No"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
