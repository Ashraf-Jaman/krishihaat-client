"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Calendar, MapPin, Package, Sprout } from "lucide-react";
import { type BatchItem, formatBdt, formatDate } from "@/lib/api";

export default function BatchCard({
  batch,
  index = 0,
}: {
  batch: BatchItem;
  index?: number;
}) {
  const isSoldOut = batch.availableKg <= 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={{ y: -4 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce8dd] bg-white shadow-[0_6px_24px_rgba(20,50,28,0.05)] transition-shadow hover:shadow-[0_14px_34px_rgba(20,50,28,0.1)]"
    >
      <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#eef5ef]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={batch.image}
          alt={batch.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#1c5a2e] shadow-sm backdrop-blur">
          <Sprout className="h-3.5 w-3.5" />
          <span>{batch.cropName}</span>
        </div>
        {isSoldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white shadow">
            Sold Out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#54705c]">
          <span className="truncate">{batch.farmName}</span>
          <span className="shrink-0 rounded-full bg-[#edf6ef] px-2.5 py-0.5 text-[11px] font-bold text-[#1f5c2c]">
            {batch.category}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-2 min-h-[3rem] text-lg font-extrabold leading-snug text-[#14251b]">
          {batch.title}
        </h3>

        <div className="mt-3 grid grid-cols-2 gap-y-2 text-xs font-medium text-[#476050]">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2f7b40]" />
            <span className="truncate">{batch.district}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#2f7b40]" />
            <span className="truncate">{formatDate(batch.harvestDate)}</span>
          </div>
          <div className="col-span-2 flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5 shrink-0 text-[#2f7b40]" />
            <span>
              Available:{" "}
              <strong className="text-[#14251b]">
                {batch.availableKg.toLocaleString()} kg
              </strong>{" "}
              / {batch.totalKg.toLocaleString()} kg
            </span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[#ebf2ec] pt-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#627d6a]">
              Farm Price
            </p>
            <p className="text-xl font-black text-[#1f5c2c]">
              {formatBdt(batch.pricePerKg)}
              <span className="text-xs font-semibold text-[#54705c]">/kg</span>
            </p>
          </div>

          <Link
            href={`/batches/${batch._id}`}
            className={`inline-flex h-10 items-center justify-center rounded-full px-4 text-xs font-bold transition ${
              isSoldOut
                ? "border border-[#d1dbd3] bg-[#f3f6f4] text-[#5c7062] hover:bg-[#e8eee9]"
                : "bg-[#1f5c2c] text-white shadow-sm hover:bg-[#174822]"
            }`}
          >
            {isSoldOut ? "View Batch" : "View Details"}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
