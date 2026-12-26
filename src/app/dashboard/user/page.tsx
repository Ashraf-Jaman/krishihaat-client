"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CreditCard, Package, ShoppingBag, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { apiFetch, formatBdt } from "@/lib/api";

type UserStats = {
  totalOrders: number;
  activeOrders: number;
  totalKgPurchased: number;
  totalSpent: number;
};

export default function UserOverviewPage() {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ stats: UserStats }>("/api/orders/stats", { auth: true })
      .then((res) => setStats(res.stats))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: "Total Orders",
      value: stats?.totalOrders ?? 0,
      icon: ShoppingBag,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Active Orders",
      value: stats?.activeOrders ?? 0,
      icon: Package,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Kg Purchased",
      value: `${(stats?.totalKgPurchased ?? 0).toLocaleString()} kg`,
      icon: Package,
      color: "bg-teal-50 text-teal-700",
    },
    {
      label: "Total Spent",
      value: formatBdt(stats?.totalSpent ?? 0),
      icon: CreditCard,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Buyer Overview
          </h1>
          <p className="text-sm text-[#4f6456]">
            Track your pre-orders, harvest deliveries, and payments.
          </p>
        </div>
        <div className="flex gap-2.5">
          <Link
            href="/ai-assistant"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#2f7b40] bg-white px-4 text-xs font-bold text-[#1f5c2c] hover:bg-[#edf6ef]"
          >
            <Sparkles className="h-4 w-4" />
            AI Assistant
          </Link>
          <Link
            href="/batches"
            className="inline-flex h-10 items-center rounded-full bg-[#1f5c2c] px-4 text-xs font-bold text-white hover:bg-[#174822]"
          >
            Browse Batches
          </Link>
        </div>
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
