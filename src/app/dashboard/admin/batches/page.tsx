"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, type BatchItem, formatDate } from "@/lib/api";

const STATUS_FILTERS = [
  "all",
  "open",
  "dispatched",
  "delivered",
  "cancelled",
] as const;

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [status, setStatus] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = status === "all" ? "" : `?status=${status}`;
    apiFetch<{ batches: BatchItem[] }>(`/api/admin/batches${query}`, {
      auth: true,
    })
      .then((res) => setBatches(res.batches || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            All Harvest Batches
          </h1>
          <p className="text-sm text-[#4f6456]">
            Platform-wide view of all operator harvest batches.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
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
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Batch</th>
                <th className="px-4 py-3.5">Operator / Farm</th>
                <th className="px-4 py-3.5">Crop</th>
                <th className="px-4 py-3.5">Harvest Date</th>
                <th className="px-4 py-3.5">Sold / Total</th>
                <th className="px-4 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {batches.map((b) => (
                <tr key={b._id}>
                  <td className="px-4 py-3.5 font-bold text-[#14251b]">
                    {b.title}
                  </td>
                  <td className="px-4 py-3.5 text-[#3f5e47]">{b.farmName}</td>
                  <td className="px-4 py-3.5">{b.cropName}</td>
                  <td className="px-4 py-3.5 text-[#4f6456]">
                    {formatDate(b.harvestDate)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold">
                    {b.totalKg - b.availableKg} / {b.totalKg} kg
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={b.status} />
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
