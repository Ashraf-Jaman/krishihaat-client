"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { XCircle } from "lucide-react";

function PaymentFailContent() {
  const searchParams = useSearchParams();
  const batchId = searchParams.get("batchId");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg items-center justify-center px-4 py-12">
      <div className="w-full rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-700">
          <XCircle className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#14251b]">
          Payment Failed
        </h1>
        <p className="mt-2 text-sm text-[#4f6456]">
          Your payment could not be completed. Nothing was charged to your
          account.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={batchId ? `/batches/${batchId}` : "/batches"}
            className="inline-flex h-11 items-center rounded-full bg-[#1f5c2c] px-6 text-sm font-bold text-white transition hover:bg-[#174822]"
          >
            Back to Batch
          </Link>
          <Link
            href="/dashboard/user/orders"
            className="inline-flex h-11 items-center rounded-full border border-[#d6e4d8] bg-white px-6 text-sm font-bold text-[#1f5c2c]"
          >
            My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading...</div>}>
      <PaymentFailContent />
    </Suspense>
  );
}
