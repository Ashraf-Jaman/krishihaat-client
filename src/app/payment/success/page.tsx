"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { apiFetch, formatBdt, type OrderItem } from "@/lib/api";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const tranId = searchParams.get("tranId") || "";
  const oversold = searchParams.get("oversold") === "true";

  const [order, setOrder] = useState<OrderItem | null>(null);
  const [loading, setLoading] = useState(Boolean(tranId));

  useEffect(() => {
    if (!tranId) return;
    apiFetch<{ order: OrderItem }>(`/api/orders/by-tran/${encodeURIComponent(tranId)}`, {
      auth: true,
    })
      .then((res) => setOrder(res.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [tranId]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4 py-12">
      <div className="w-full rounded-3xl border border-[#dce8dd] bg-white p-8 text-center shadow-sm">
        {oversold ? (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-[#14251b]">
              Batch Sold Out — Refund Pending
            </h1>
            <p className="mt-2 text-sm text-[#4f6456]">
              Your payment was received, but another buyer completed the final
              kilograms just before you. Your order has been marked as{" "}
              <strong>Refund Pending</strong> and our team will refund your
              amount.
            </p>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f4ea] text-[#1f5c2c]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-[#14251b]">
              Pre-Order Confirmed!
            </h1>
            <p className="mt-2 text-sm text-[#4f6456]">
              Thank you! Your SSLCommerz payment has been validated and your
              harvest share is reserved.
            </p>
          </>
        )}

        {loading ? (
          <div className="mt-6 h-24 animate-pulse rounded-2xl bg-[#f1f6f2]" />
        ) : order ? (
          <div className="mt-6 space-y-2 rounded-2xl border border-[#e3eee5] bg-[#f8fbf8] p-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-[#54705c]">Batch</span>
              <span className="font-bold text-[#14251b]">{order.batchTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#54705c]">Quantity</span>
              <span className="font-bold text-[#14251b]">{order.quantityKg} kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#54705c]">Total Paid</span>
              <span className="font-bold text-[#1f5c2c]">
                {formatBdt(order.totalAmount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#54705c]">Transaction ID</span>
              <span className="font-mono text-xs font-bold text-[#14251b]">
                {order.tranId}
              </span>
            </div>
          </div>
        ) : tranId ? (
          <p className="mt-4 font-mono text-xs text-[#54705c]">
            Transaction ID: {tranId}
          </p>
        ) : null}

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard/user/orders"
            className="inline-flex h-11 items-center rounded-full bg-[#1f5c2c] px-6 text-sm font-bold text-white transition hover:bg-[#174822]"
          >
            Go to My Orders
          </Link>
          <Link
            href="/batches"
            className="inline-flex h-11 items-center rounded-full border border-[#d6e4d8] bg-white px-6 text-sm font-bold text-[#1f5c2c] transition hover:bg-[#f2f8f3]"
          >
            Browse More Batches
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading payment status...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
