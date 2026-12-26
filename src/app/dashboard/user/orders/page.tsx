"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, formatBdt, formatDate, type OrderItem } from "@/lib/api";

const STATUS_FILTERS = [
  "all",
  "confirmed",
  "dispatched",
  "delivered",
  "cancelled",
  "failed",
] as const;

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = filter === "all" ? "" : `?status=${filter}`;
    apiFetch<{ orders: OrderItem[] }>(`/api/orders/my${query}`, { auth: true })
      .then((res) => setOrders(res.orders || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">My Orders</h1>
          <p className="text-sm text-[#4f6456]">
            Follow every harvest pre-order from confirmation to delivery.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                filter === s
                  ? "bg-[#1f5c2c] text-white"
                  : "border border-[#d6e4d8] bg-white text-[#3f5e47] hover:bg-[#edf6ef]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c7dacb] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#14251b]">No orders found</p>
          <p className="mt-1 text-sm text-[#54705c]">
            Browse open harvest batches to place your first pre-order.
          </p>
          <Link
            href="/batches"
            className="mt-4 inline-flex h-10 items-center rounded-full bg-[#1f5c2c] px-5 text-xs font-bold text-white"
          >
            Explore Batches
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white shadow-xs">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Harvest Batch</th>
                <th className="px-4 py-3.5">Farm</th>
                <th className="px-4 py-3.5">Quantity</th>
                <th className="px-4 py-3.5">Total</th>
                <th className="px-4 py-3.5">Harvest Date</th>
                <th className="px-4 py-3.5">Order Status</th>
                <th className="px-4 py-3.5">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-[#fafcfa]">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={order.image}
                        alt={order.batchTitle}
                        className="h-11 w-14 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#14251b]">
                          {order.batchTitle}
                        </p>
                        <p className="text-xs text-[#54705c]">
                          {order.cropName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#3f5e47]">{order.farmName}</td>
                  <td className="px-4 py-3.5 font-bold">
                    {order.quantityKg} kg
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#1f5c2c]">
                    {formatBdt(order.totalAmount)}
                  </td>
                  <td className="px-4 py-3.5 text-[#4f6456]">
                    {formatDate(order.harvestDate)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={order.paymentStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
