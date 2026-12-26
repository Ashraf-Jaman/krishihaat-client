"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Edit2, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ConfirmModal from "@/components/dashboard/ConfirmModal";
import StatusBadge from "@/components/dashboard/StatusBadge";
import {
  apiFetch,
  type BatchItem,
  type BatchStatus,
  formatBdt,
  formatDate,
} from "@/lib/api";

export default function OperatorMyBatchesPage() {
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<BatchItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTotalKg, setEditTotalKg] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  const [confirmAction, setConfirmAction] = useState<{
    type: "delete" | "cancel";
    batch: BatchItem;
  } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  function loadBatches() {
    setLoading(true);
    apiFetch<{ batches: BatchItem[] }>("/api/batches/operator/my", {
      auth: true,
    })
      .then((res) => setBatches(res.batches || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadBatches();
  }, []);

  async function handleStatusChange(batch: BatchItem, status: BatchStatus) {
    try {
      await apiFetch(`/api/batches/${batch._id}/status`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ status }),
      });
      toast.success(`Batch marked as ${status}.`);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Status update failed.");
    }
  }

  async function handleEditSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    try {
      await apiFetch(`/api/batches/${editing._id}`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({
          title: editTitle.trim(),
          totalKg: Number(editTotalKg),
          pricePerKg: Number(editPrice),
        }),
      });
      toast.success("Batch updated!");
      setEditing(null);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirm() {
    if (!confirmAction) return;
    setActionLoading(true);
    try {
      if (confirmAction.type === "delete") {
        await apiFetch(`/api/batches/${confirmAction.batch._id}`, {
          method: "DELETE",
          auth: true,
        });
        toast.success("Batch deleted.");
      } else {
        await apiFetch(`/api/batches/${confirmAction.batch._id}/status`, {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ status: "cancelled" }),
        });
        toast.success("Batch cancelled. Paid orders marked Refund Pending.");
      }
      setConfirmAction(null);
      loadBatches();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">My Batches</h1>
          <p className="text-sm text-[#4f6456]">
            Update harvest status, edit capacity, or inspect pre-orders.
          </p>
        </div>
        <Link
          href="/dashboard/operator/add-batch"
          className="inline-flex h-10 items-center rounded-full bg-[#1f5c2c] px-4 text-xs font-bold text-white hover:bg-[#174822]"
        >
          + Add Batch
        </Link>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : batches.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#c7dacb] bg-white p-12 text-center">
          <p className="text-base font-bold text-[#14251b]">
            No batches created yet
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white shadow-xs">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Batch</th>
                <th className="px-4 py-3.5">Crop</th>
                <th className="px-4 py-3.5">Harvest Date</th>
                <th className="px-4 py-3.5">Sold / Total</th>
                <th className="px-4 py-3.5">Price/kg</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {batches.map((b) => {
                const sold = b.totalKg - b.availableKg;
                return (
                  <tr key={b._id} className="hover:bg-[#fafcfa]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={b.image}
                          alt={b.title}
                          className="h-11 w-14 rounded-lg object-cover"
                        />
                        <span className="max-w-[200px] truncate font-bold text-[#14251b]">
                          {b.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#3f5e47]">{b.cropName}</td>
                    <td className="px-4 py-3.5 text-[#4f6456]">
                      {formatDate(b.harvestDate)}
                    </td>
                    <td className="px-4 py-3.5 font-semibold">
                      {sold} / {b.totalKg} kg
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#1f5c2c]">
                      {formatBdt(b.pricePerKg)}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Link
                          href={`/dashboard/operator/my-batches/${b._id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#d6e4d8] px-2.5 py-1 text-xs font-bold text-[#1f5c2c] hover:bg-[#edf6ef]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Orders
                        </Link>

                        {b.status === "open" && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setEditing(b);
                                setEditTitle(b.title);
                                setEditTotalKg(String(b.totalKg));
                                setEditPrice(String(b.pricePerKg));
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#d6e4d8] px-2.5 py-1 text-xs font-bold text-[#14251b] hover:bg-[#f4f8f5]"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(b, "dispatched")}
                              className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-blue-700"
                            >
                              Mark Dispatched
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmAction({ type: "cancel", batch: b })
                              }
                              className="rounded-lg bg-amber-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-amber-700"
                            >
                              Cancel
                            </button>
                          </>
                        )}

                        {b.status === "dispatched" && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(b, "delivered")}
                            className="rounded-lg bg-teal-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-teal-700"
                          >
                            Mark Delivered
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setConfirmAction({ type: "delete", batch: b })
                          }
                          aria-label="Delete batch"
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <form
            onSubmit={handleEditSave}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-extrabold text-[#14251b]">
              Edit Harvest Batch
            </h3>
            <div>
              <label className="block text-xs font-bold text-[#3f5e47]">
                Title
              </label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Total Kg
                </label>
                <input
                  type="number"
                  required
                  value={editTotalKg}
                  onChange={(e) => setEditTotalKg(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Price / Kg (BDT)
                </label>
                <input
                  type="number"
                  required
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-10 rounded-full border border-[#d6e4d8] px-4 text-xs font-bold text-[#1f5c2c]"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="h-10 rounded-full bg-[#1f5c2c] px-5 text-xs font-bold text-white"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(confirmAction)}
        title={
          confirmAction?.type === "cancel"
            ? "Cancel Harvest Batch?"
            : "Delete Harvest Batch?"
        }
        message={
          confirmAction?.type === "cancel"
            ? "Cancelling this batch will mark all confirmed paid orders as Refund Pending. This cannot be undone."
            : "Are you sure you want to delete this batch? Batches with confirmed orders cannot be deleted."
        }
        confirmLabel={
          confirmAction?.type === "cancel" ? "Yes, Cancel Batch" : "Delete"
        }
        loading={actionLoading}
        onCancel={() => setConfirmAction(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
