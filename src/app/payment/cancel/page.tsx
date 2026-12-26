"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Ban } from "lucide-react";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const batchId = searchParams.get("batchId");

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg items-center justify-center px-4 py-12">
      <div className="w-full rounded-3xl border border-[#dce8dd] bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <Ban className="h-8 w-8" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-[#14251b]">
          Payment Cancelled
        </h1>
        <p className="mt-2 text-sm text-[#4f6456]">
          You cancelled the payment process. Nothing was charged to your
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
            href="/batches"
            className="inline-flex h-11 items-center rounded-full border border-[#d6e4d8] bg-white px-6 text-sm font-bold text-[#1f5c2c]"
          >
            Browse Harvests
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={<div className="py-16 text-center text-sm">Loading...</div>}>
      <PaymentCancelContent />
    </Suspense>
  );
}
