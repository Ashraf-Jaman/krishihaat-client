"use client";

import { useEffect, useState } from "react";
import { Banknote, Package, UserCheck, Users } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { apiFetch, formatBdt } from "@/lib/api";

type AdminStats = {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  totalRevenue: number;
  revenueByCategory: Array<{
    category: string;
    revenue: number;
    orders: number;
  }>;
};

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ stats: AdminStats }>("/api/admin/stats", { auth: true })
      .then((res) => setStats(res.stats))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-80 animate-pulse rounded-2xl bg-white" />;
  }

  const cards = [
    {
      label: "Total Users",
      value: stats?.totalUsers ?? 0,
      sub: "All registered accounts",
      icon: Users,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Total Operators",
      value: stats?.totalOperators ?? 0,
      sub: `${stats?.pendingOperators ?? 0} awaiting verification`,
      icon: UserCheck,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Total Batches",
      value: stats?.totalBatches ?? 0,
      sub: "Across all crops",
      icon: Package,
      color: "bg-teal-50 text-teal-700",
    },
    {
      label: "Total Revenue",
      value: formatBdt(stats?.totalRevenue ?? 0),
      sub: "Validated SSLCommerz payments",
      icon: Banknote,
      color: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#14251b]">
          Admin Analytics Overview
        </h1>
        <p className="text-sm text-[#4f6456]">
          Platform-wide metrics computed via MongoDB aggregation pipelines.
        </p>
      </div>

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
              <p className="mt-1 text-xs font-medium text-[#54705c]">{c.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#dce8dd] bg-white p-6 shadow-xs">
        <h2 className="text-lg font-extrabold text-[#14251b]">
          Revenue by Crop Category (BDT)
        </h2>
        <p className="text-xs text-[#54705c]">
          Aggregated from validated pre-order payments
        </p>

        <div className="mt-6 h-72 w-full">
          {stats?.revenueByCategory?.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.revenueByCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e6efe7" />
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#1f5c2c" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[#54705c]">
              No validated revenue data yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
