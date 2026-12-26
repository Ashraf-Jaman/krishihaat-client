"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertTriangle, Banknote, Package, PlusCircle, Sprout } from "lucide-react";
import { toast } from "sonner";
import { apiFetch, formatBdt, type UserProfile } from "@/lib/api";

type OperatorStats = {
  totalBatches: number;
  openBatches: number;
  totalKgSold: number;
  totalRevenue: number;
};

export default function OperatorOverviewPage() {
  const [stats, setStats] = useState<OperatorStats | null>(null);
  const [me, setMe] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch<{ stats: OperatorStats }>("/api/operator/stats", { auth: true }),
      apiFetch<{ user: UserProfile }>("/api/users/me", { auth: true }),
    ])
      .then(([sRes, uRes]) => {
        setStats(sRes.stats);
        setMe(uRes.user);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: "Total Batches",
      value: stats?.totalBatches ?? 0,
      icon: Package,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Open Batches",
      value: stats?.openBatches ?? 0,
      icon: Sprout,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Kg Sold",
      value: `${(stats?.totalKgSold ?? 0).toLocaleString()} kg`,
      icon: Package,
      color: "bg-teal-50 text-teal-700",
    },
    {
      label: "Total Revenue",
      value: formatBdt(stats?.totalRevenue ?? 0),
      icon: Banknote,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      {me && !me.isVerified && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="text-sm font-extrabold">
              Verification Pending
            </p>
            <p className="mt-0.5 text-xs">
              Your account is waiting for admin verification. You can create
              batches after you are verified.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Operator Overview
          </h1>
          <p className="text-sm text-[#4f6456]">
            {me?.farmName ? `${me.farmName} · ` : ""}Manage your harvest batches
            and pre-order fulfillment.
          </p>
        </div>

        {me?.isVerified && (
          <Link
            href="/dashboard/operator/add-batch"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1f5c2c] px-4 text-xs font-bold text-white hover:bg-[#174822]"
          >
            <PlusCircle className="h-4 w-4" />
            Add Harvest Batch
          </Link>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="rounded-2xl border border-[#dce8dd] bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#54705c]">
                    {c.label}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${c.color}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-black text-[#14251b]">
                  {c.value}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
