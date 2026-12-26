"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sprout } from "lucide-react";
import BatchCard from "@/components/batches/BatchCard";
import { apiFetch, type BatchItem } from "@/lib/api";

export default function OpenBatchesSection() {
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch<{ batches: BatchItem[] }>("/api/batches?home=true")
      .then((res) => {
        if (active) setBatches(res.batches || []);
      })
      .catch(() => {
        if (active) setBatches([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f5c2c]">
            <Sprout className="h-3.5 w-3.5" />
            Live Harvests
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14251b] sm:text-4xl">
            Open Harvest Batches
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4f6456] sm:text-base">
            Reserve fresh seasonal produce directly from verified Bangladeshi
            farmer cooperatives before it is picked.
          </p>
        </div>

        <Link
          href="/batches"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#2f7b40] bg-white px-5 py-2.5 text-sm font-bold text-[#1f5c2c] transition hover:bg-[#edf6ef]"
        >
          View All Batches
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[430px] animate-pulse rounded-2xl border border-[#e3ece5] bg-white p-5"
            >
              <div className="h-48 rounded-xl bg-[#edf4ee]" />
              <div className="mt-4 h-4 w-1/3 rounded bg-[#edf4ee]" />
              <div className="mt-3 h-6 w-4/5 rounded bg-[#edf4ee]" />
              <div className="mt-4 h-4 w-2/3 rounded bg-[#edf4ee]" />
            </div>
          ))}
        </div>
      ) : batches.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[#c7dacb] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#14251b]">
            No open harvest batches right now
          </p>
          <p className="mt-1 text-sm text-[#56705d]">
            Check back soon as verified farmer cooperatives publish upcoming
            harvests.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {batches.map((batch, index) => (
            <BatchCard key={batch._id} batch={batch} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
