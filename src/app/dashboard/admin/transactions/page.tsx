"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, formatBdt, formatDate, type PaymentItem } from "@/lib/api";

const STATUS_FILTERS = ["all", "VALID", "FAILED", "CANCELLED"] as const;

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [totalValidRevenue, setTotalValidRevenue] = useState(0);
  const [status, setStatus] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = status === "all" ? "" : `?status=${status}`;
    apiFetch<{ payments: PaymentItem[]; totalValidRevenue: number }>(
      `/api/admin/payments${query}`,
      { auth: true }
    )
      .then((res) => {
        setPayments(res.payments || []);
        setTotalValidRevenue(res.totalValidRevenue || 0);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Platform Transactions
          </h1>
          <p className="text-sm text-[#4f6456]">
            Total Valid Revenue:{" "}
            <strong className="text-[#1f5c2c]">
              {formatBdt(totalValidRevenue)}
            </strong>
          </p>
        </div>

        <div className="flex gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                status === s
                  ? "bg-[#1f5c2c] text-white"
                  : "border border-[#d6e4d8] bg-white text-[#3f5e47]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Transaction ID</th>
                <th className="px-4 py-3.5">Buyer</th>
                <th className="px-4 py-3.5">Operator</th>
                <th className="px-4 py-3.5">Crop</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Method</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {payments.map((p) => (
                <tr key={p._id}>
                  <td className="px-4 py-3.5 font-mono text-xs">{p.tranId}</td>
                  <td className="px-4 py-3.5 text-xs">{p.buyerEmail}</td>
                  <td className="px-4 py-3.5 text-xs">{p.operatorEmail}</td>
                  <td className="px-4 py-3.5 font-semibold">{p.cropName}</td>
                  <td className="px-4 py-3.5 font-bold text-[#1f5c2c]">
                    {formatBdt(p.amount)}
                  </td>
                  <td className="px-4 py-3.5">{p.cardType || "SSLCommerz"}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3.5 text-[#4f6456]">
                    {formatDate(p.createdAt)}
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
