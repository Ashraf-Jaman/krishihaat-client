"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, formatBdt, formatDate, type PaymentItem } from "@/lib/api";

export default function UserPaymentsPage() {
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ payments: PaymentItem[] }>("/api/payments/my", { auth: true })
      .then((res) => setPayments(res.payments || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#14251b]">
          Payment History
        </h1>
        <p className="text-sm text-[#4f6456]">
          All SSLCommerz transactions for your pre-orders.
        </p>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : payments.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c7dacb] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#14251b]">
            No payment records yet
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white shadow-xs">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Crop</th>
                <th className="px-4 py-3.5">Transaction ID</th>
                <th className="px-4 py-3.5">Method</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {payments.map((p) => (
                <tr key={p._id} className="hover:bg-[#fafcfa]">
                  <td className="px-4 py-3.5 font-bold text-[#14251b]">
                    {p.cropName}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#3f5e47]">
                    {p.tranId}
                  </td>
                  <td className="px-4 py-3.5 text-[#4f6456]">
                    {p.cardType || "SSLCommerz"}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#1f5c2c]">
                    {formatBdt(p.amount)}
                  </td>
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
