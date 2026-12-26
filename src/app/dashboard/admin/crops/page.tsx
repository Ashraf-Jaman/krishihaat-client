"use client";

import { useEffect, useState } from "react";
import { Edit2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import ConfirmModal from "@/components/dashboard/ConfirmModal";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { apiFetch, type CropCategory, type CropItem } from "@/lib/api";

const CATEGORIES: CropCategory[] = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

export default function AdminCropsPage() {
  const [crops, setCrops] = useState<CropItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CropItem | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<CropCategory>("Fruit");
  const [image, setImage] = useState("");
  const [season, setSeason] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<CropItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  function loadCrops() {
    setLoading(true);
    apiFetch<{ crops: CropItem[] }>("/api/crops")
      .then((res) => setCrops(res.crops || []))
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadCrops();
  }, []);

  function openCreate() {
    setEditing(null);
    setName("");
    setCategory("Fruit");
    setImage("");
    setSeason("");
    setDescription("");
    setModalOpen(true);
  }

  function openEdit(crop: CropItem) {
    setEditing(crop);
    setName(crop.name);
    setCategory(crop.category);
    setImage(crop.image);
    setSeason(crop.season);
    setDescription(crop.description);
    setModalOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await apiFetch(`/api/crops/${editing._id}`, {
          method: "PATCH",
          auth: true,
          body: JSON.stringify({ name, category, image, season, description }),
        });
        toast.success("Crop updated!");
      } else {
        await apiFetch("/api/crops", {
          method: "POST",
          auth: true,
          body: JSON.stringify({ name, category, image, season, description }),
        });
        toast.success("Crop created!");
      }
      setModalOpen(false);
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save crop.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(crop: CropItem) {
    try {
      await apiFetch(`/api/crops/${crop._id}`, {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({ isActive: !crop.isActive }),
      });
      toast.success(
        crop.isActive ? "Crop deactivated." : "Crop activated."
      );
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed.");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await apiFetch(`/api/crops/${deleteTarget._id}`, {
        method: "DELETE",
        auth: true,
      });
      toast.success("Crop deleted.");
      setDeleteTarget(null);
      loadCrops();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Cannot delete crop.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Manage Crops
          </h1>
          <p className="text-sm text-[#4f6456]">
            Master crop catalog used by verified operators to publish batches.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1f5c2c] px-4 text-xs font-bold text-white hover:bg-[#174822]"
        >
          <Plus className="h-4 w-4" />
          Add Crop
        </button>
      </div>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl bg-white" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#dce8dd] bg-white">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#e6efe7] bg-[#f7faf7] text-xs font-bold uppercase text-[#54705c]">
              <tr>
                <th className="px-4 py-3.5">Crop</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Season</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf3ee]">
              {crops.map((c) => (
                <tr key={c._id}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-10 w-12 rounded-lg object-cover"
                      />
                      <span className="font-bold text-[#14251b]">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">{c.category}</td>
                  <td className="px-4 py-3.5 text-[#4f6456]">{c.season}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={c.isActive ? "active" : "inactive"} />
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(c)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#d6e4d8] px-2.5 py-1 text-xs font-bold"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(c)}
                        className="rounded-lg border border-[#d6e4d8] px-2.5 py-1 text-xs font-bold text-[#1f5c2c]"
                      >
                        {c.isActive ? "Deactivate" : "Activate"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(c)}
                        aria-label="Delete crop"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-extrabold text-[#14251b]">
              {editing ? "Edit Crop" : "Add New Crop"}
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Crop Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CropCategory)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] bg-white px-3 text-sm"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Season *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. May to July"
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3f5e47]">
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#3f5e47]">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#d6e4d8] p-3 text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 rounded-full border border-[#d6e4d8] px-4 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-10 rounded-full bg-[#1f5c2c] px-5 text-xs font-bold text-white"
              >
                {saving ? "Saving..." : "Save Crop"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Crop?"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? Crops used by existing batches cannot be deleted.`}
        confirmLabel="Delete Crop"
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
