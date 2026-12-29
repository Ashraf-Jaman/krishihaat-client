"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AlertTriangle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BD_DISTRICTS } from "@/data/bd-districts";
import { apiFetch, type CropItem, type UserProfile } from "@/lib/api";

export default function AddBatchPage() {
  const router = useRouter();
  const [me, setMe] = useState<UserProfile | null>(null);
  const [crops, setCrops] = useState<CropItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const [cropId, setCropId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [district, setDistrict] = useState("Rajshahi");
  const [harvestDate, setHarvestDate] = useState("");
  const [totalKg, setTotalKg] = useState("500");
  const [pricePerKg, setPricePerKg] = useState("120");
  const [minOrderKg, setMinOrderKg] = useState("5");
  const [deliveryCharge, setDeliveryCharge] = useState("100");

  useEffect(() => {
    Promise.all([
      apiFetch<{ user: UserProfile }>("/api/users/me", { auth: true }),
      apiFetch<{ crops: CropItem[] }>("/api/crops?activeOnly=true"),
    ])
      .then(([uRes, cRes]) => {
        setMe(uRes.user);
        setCrops(cRes.crops || []);
        if (cRes.crops?.length) {
          setCropId(cRes.crops[0]._id);
          setImage(cRes.crops[0].image);
        }
        if (uRes.user.district) setDistrict(uRes.user.district);
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  const selectedCrop = crops.find((c) => c._id === cropId);

  async function handleAiDescribe() {
    if (!selectedCrop) return;
    setAiLoading(true);
    try {
      const res = await apiFetch<{ description: string }>(
        "/api/ai/describe-batch",
        {
          method: "POST",
          auth: true,
          body: JSON.stringify({
            cropName: selectedCrop.name,
            district,
            keywords: title,
          }),
        }
      );
      setDescription(res.description);
      toast.success("AI description generated!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "AI generation failed.");
    } finally {
      setAiLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const missing: string[] = [];
    if (!cropId) {
      missing.push(crops.length === 0 ? "Crop (no active crops exist yet)" : "Crop");
    }
    if (!title.trim()) missing.push("Batch Title");
    if (!description.trim()) missing.push("Description");
    if (!image.trim()) missing.push("Batch Image URL");
    if (!harvestDate) missing.push("Expected Harvest Date");

    if (missing.length > 0) {
      toast.error(`Please fill required fields: ${missing.join(", ")}.`);
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch("/api/batches", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          cropId,
          title: title.trim(),
          description: description.trim(),
          image: image.trim() || selectedCrop?.image,
          district,
          harvestDate,
          totalKg: Number(totalKg),
          pricePerKg: Number(pricePerKg),
          minOrderKg: Number(minOrderKg),
          deliveryCharge: Number(deliveryCharge),
        }),
      });
      toast.success("Harvest batch created!");
      router.push("/dashboard/operator/my-batches");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create batch.");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="h-72 animate-pulse rounded-2xl bg-white" />;
  }

  if (me && !me.isVerified) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-amber-300 bg-amber-50 p-8 text-center text-amber-950">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-700" />
        <h1 className="mt-3 text-xl font-extrabold">
          Admin Verification Required
        </h1>
        <p className="mt-2 text-sm">
          Your operator account is waiting for admin verification. You can
          create harvest batches once an admin verifies your account.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#dce8dd] bg-white p-6 shadow-xs sm:p-8">
      <h1 className="text-2xl font-extrabold text-[#14251b]">
        Create New Harvest Batch
      </h1>
      <p className="mt-1 text-sm text-[#4f6456]">
        Posting as <strong>{me?.farmName || me?.name}</strong> ({me?.email})
      </p>

      {crops.length === 0 && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <p className="font-bold">No active crops available</p>
            <p className="mt-0.5">
              An admin must add at least one active crop from{" "}
              <span className="font-semibold">Manage Crops</span> before you
              can publish a harvest batch.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Crop (Active) *
            </label>
            <select
              required
              value={cropId}
              onChange={(e) => {
                setCropId(e.target.value);
                const c = crops.find((item) => item._id === e.target.value);
                if (c) setImage(c.image);
              }}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] bg-white px-3 text-sm outline-none focus:border-[#2f7b40]"
            >
              {crops.length === 0 && (
                <option value="">No active crops — ask admin to add crops</option>
              )}
              {crops.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              District *
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] bg-white px-3 text-sm outline-none focus:border-[#2f7b40]"
            >
              {BD_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#3f5e47]">
            Batch Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Rajshahi Himsagar Mango — Early Harvest"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-xs font-bold text-[#3f5e47]">
              Description *
            </label>
            <button
              type="button"
              disabled={aiLoading || !selectedCrop}
              onClick={handleAiDescribe}
              className="inline-flex items-center gap-1 rounded-full bg-[#edf6ef] px-3 py-1 text-[11px] font-bold text-[#1f5c2c] hover:bg-[#dcefe0] disabled:opacity-50"
            >
              <Sparkles className="h-3 w-3" />
              {aiLoading ? "Writing..." : "Write with Gemini AI"}
            </button>
          </div>
          <textarea
            rows={3}
            required
            placeholder="Quality, orchard details, packing..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#d6e4d8] p-3 text-sm outline-none focus:border-[#2f7b40]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Batch Image URL *
            </label>
            <input
              type="url"
              required
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Expected Harvest Date *
            </label>
            <input
              type="date"
              required
              value={harvestDate}
              onChange={(e) => setHarvestDate(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Total Kg *
            </label>
            <input
              type="number"
              min={1}
              required
              value={totalKg}
              onChange={(e) => setTotalKg(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Price / Kg (BDT) *
            </label>
            <input
              type="number"
              min={1}
              required
              value={pricePerKg}
              onChange={(e) => setPricePerKg(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Min Order (Kg) *
            </label>
            <input
              type="number"
              min={1}
              required
              value={minOrderKg}
              onChange={(e) => setMinOrderKg(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Delivery (BDT) *
            </label>
            <input
              type="number"
              min={0}
              required
              value={deliveryCharge}
              onChange={(e) => setDeliveryCharge(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || crops.length === 0}
          className="h-11 rounded-full bg-[#1f5c2c] px-7 text-sm font-bold text-white transition hover:bg-[#174822] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? "Publishing Batch..." : "Publish Harvest Batch"}
        </button>
      </form>
    </div>
  );
}
