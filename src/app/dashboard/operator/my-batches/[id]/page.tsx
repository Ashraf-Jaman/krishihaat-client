"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, type BatchItem, formatBdt, type OrderItem } from "@/lib/api";

export default function OperatorBatchOrdersPage() {
  const params = useParams<{ id: string }>();
  const [batch, setBatch] = useState<BatchItem | null>(null);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [summary, setSummary] = useState({
    totalOrders: 0,
    totalKgSold: 0,
    kgLeft: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params?.id) return;
    apiFetch<{
      batch: BatchItem;
      orders: OrderItem[];
      summary: {
        totalOrders: number;
        totalKgSold: number;
        kgLeft: number;
        revenue: number;
      };
    }>(`/api/batches/${params.id}/orders`, { auth: true })
      .then((res) => {
        setBatch(res.batch);
        setOrders(res.orders || []);
        setSummary(res.summary);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [params?.id]);

  if (loading) {
    return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard/operator/my-batches"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1f5c2c] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to My Batches
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold text-[#14251b]">
          {batch?.title || "Batch Orders"}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-4">
          <p className="text-xs font-bold text-[#54705c]">Total Orders</p>
          <p className="mt-1 text-2xl font-black">{summary.totalOrders}</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-4">
          <p className="text-xs font-bold text-[#54705c]">Total Kg Sold</p>
          <p className="mt-1 text-2xl font-black">{summary.totalKgSold} kg</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-4">
          <p className="text-xs font-bold text-[#54705c]">Kg Left</p>
          <p className="mt-1 text-2xl font-black">{summary.kgLeft} kg</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-4">
          <p className="text-xs font-bold text-[#54705c]">Batch Revenue</p>
          <p className="mt-1 text-2xl font-black text-[#1f5c2c]">
            {formatBdt(summary.revenue)}
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c7dacb] bg-white p-12 text-center">
          <p className="text-sm font-bold text-[#14251b]">
            No buyers have ordered from this batch yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Buyer</th>
                <th className="px-4 py-3.5">Phone</th>
                <th className="px-4 py-3.5">Delivery Location</th>
                <th className="px-4 py-3.5">Kg</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Order</th>
                <th className="px-4 py-3.5">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="px-4 py-3.5 font-bold">{o.buyerName}</td>
                  <td className="px-4 py-3.5">{o.buyerPhone}</td>
                  <td className="px-4 py-3.5 text-xs text-[#4f6456]">
                    {o.deliveryDistrict} — {o.deliveryAddress}
                  </td>
                  <td className="px-4 py-3.5 font-bold">{o.quantityKg} kg</td>
                  <td className="px-4 py-3.5 font-bold text-[#1f5c2c]">
                    {formatBdt(o.totalAmount)}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={o.paymentStatus} />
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
