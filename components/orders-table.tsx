"use client";

import { useState } from "react";
import { getAllOrders } from "@/lib/get-orders";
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

interface OrdersTableProps {
  initialOrders: Tables<"orders">[];
}

export function OrdersTable(props: OrdersTableProps) {
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState(props.initialOrders);

  // Please use `react-query` instead of this in prod 🙂
  const onRefresh = async () => {
    if (loading) return;
    setLoading(true);
    const newOrders = getAllOrders();
    await new Promise((r) => setTimeout(r, 1800)); // ensure a little load time
    setOrders(await newOrders);
    setLoading(false);
  };

  return (
    <div className="flex-1 flex flex-col gap-4">
      <Button onClick={onRefresh} variant="outline">
        Refresh Orders
      </Button>
      <Table
        className="transition-opacity duration-300 ease-out opacity-100 data-[loading=true]:opacity-60 data-[loading=true]:pointer-events-none"
        data-loading={loading}
      >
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
