"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, formatDate, type UserProfile } from "@/lib/api";

const ROLE_FILTERS = ["all", "user", "operator", "admin"] as const;

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  function loadUsers() {
    setLoading(true);
    const query = roleFilter === "all" ? "" : `?role=${roleFilter}`;
    apiFetch<{ users: UserProfile[] }>(`/api/admin/users${query}`, {
      auth: true,
    })
      .then((res) => setUsers(res.users || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleFilter]);

  async function toggleVerify(user: UserProfile) {
    try {
      await apiFetch(`/api/admin/users/${user._id}/verify`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ isVerified: !user.isVerified }),
      });
      toast.success(
        user.isVerified ? "Operator unverified." : "Operator verified!"
      );
      loadUsers();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Manage Users & Operators
          </h1>
          <p className="text-sm text-[#4f6456]">
            Verify farmer cooperative accounts before they can post batches.
          </p>
        </div>

        <div className="flex gap-1.5">
          {ROLE_FILTERS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                roleFilter === r
                  ? "bg-[#1f5c2c] text-white"
                  : "border border-[#d6e4d8] bg-white text-[#3f5e47]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">User</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">District</th>
                <th className="px-4 py-3.5">Joined</th>
                <th className="px-4 py-3.5">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {users.map((u) => (
                <tr key={u._id}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={u.image || "/images/default-avatar.svg"}
                        alt={u.name}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#14251b]">{u.name}</p>
                        {u.farmName && (
                          <p className="text-xs text-[#54705c]">{u.farmName}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[#3f5e47]">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={u.role} />
                  </td>
                  <td className="px-4 py-3.5">{u.district || "—"}</td>
                  <td className="px-4 py-3.5 text-[#4f6456]">
                    {formatDate(u.createdAt)}
                  </td>
                  <td className="px-4 py-3.5">
                    {u.role === "operator" ? (
                      <div className="flex items-center gap-2">
                        <StatusBadge
                          status={u.isVerified ? "verified" : "pending"}
                        />
                        <button
                          type="button"
                          onClick={() => toggleVerify(u)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-bold text-white ${
                            u.isVerified
                              ? "bg-amber-600 hover:bg-amber-700"
                              : "bg-[#1f5c2c] hover:bg-[#174822]"
                          }`}
                        >
                          {u.isVerified ? "Unverify" : "Verify"}
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-[#6b8272]">N/A</span>
                    )}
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
