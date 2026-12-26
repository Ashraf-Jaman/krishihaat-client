"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  MapPin,
  Package,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { BD_DISTRICTS } from "@/data/bd-districts";
import { apiFetch, type BatchItem, formatBdt, formatDate } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function BatchDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = useSession();

  const [batch, setBatch] = useState<BatchItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundErr, setNotFoundErr] = useState(false);

  const [quantityKg, setQuantityKg] = useState<number>(5);
  const [buyerPhone, setBuyerPhone] = useState("");
  const [deliveryDistrict, setDeliveryDistrict] = useState("Dhaka");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    setLoading(true);
    apiFetch<{ batch: BatchItem }>(`/api/batches/${params.id}`)
      .then((res) => {
        setBatch(res.batch);
        setQuantityKg(res.batch.minOrderKg || 1);
      })
      .catch(() => {
        setNotFoundErr(true);
      })
      .finally(() => setLoading(false));
  }, [params?.id]);

  useEffect(() => {
    const user = session?.user as
      | { phone?: string; district?: string; address?: string }
      | undefined;
    if (user) {
      if (user.phone && !buyerPhone) setBuyerPhone(user.phone);
      if (user.district) setDeliveryDistrict(user.district);
      if (user.address && !deliveryAddress) setDeliveryAddress(user.address);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1140px] px-4 py-16">
        <div className="h-96 animate-pulse rounded-3xl bg-[#edf4ee]" />
      </div>
    );
  }

  if (notFoundErr || !batch) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
        <Sprout className="h-12 w-12 text-[#2f7b40]" />
        <h1 className="mt-4 text-2xl font-extrabold text-[#14251b]">
          Harvest Batch Not Found
        </h1>
        <p className="mt-2 text-sm text-[#4f6456]">
          The batch you requested does not exist or has been removed.
        </p>
        <Link
          href="/batches"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1f5c2c] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Batches
        </Link>
      </div>
    );
  }

  const user = session?.user as
    | { name?: string; email?: string; role?: string }
    | undefined;
  const userRole = user?.role || "user";
  const harvestPassed = new Date(batch.harvestDate) <= new Date();
  const isSoldOut = batch.availableKg <= 0;
  const isClosed = batch.status !== "open";
  const soldKg = Math.max(0, batch.totalKg - batch.availableKg);
  const progressPct =
    batch.totalKg > 0 ? Math.round((soldKg / batch.totalKg) * 100) : 0;

  const canBuyerOrder =
    Boolean(user) &&
    userRole === "user" &&
    !isClosed &&
    !isSoldOut &&
    !harvestPassed;

  const safeQty = Number.isFinite(quantityKg) ? quantityKg : 0;
  const subtotal = safeQty * batch.pricePerKg;
  const totalAmount = subtotal + batch.deliveryCharge;

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!batch) return;

    if (!user) {
      router.push(`/login?callbackUrl=/batches/${batch._id}`);
      return;
    }

    if (!Number.isInteger(safeQty) || safeQty < batch.minOrderKg) {
      toast.error(`Quantity must be a whole number of at least ${batch.minOrderKg} kg.`);
      return;
    }
    if (safeQty > batch.availableKg) {
      toast.error(`Only ${batch.availableKg} kg is available in this batch.`);
      return;
    }
    if (!buyerPhone.trim() || !deliveryAddress.trim()) {
      toast.error("Please provide your phone number and delivery address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiFetch<{ gatewayUrl: string }>("/api/orders", {
        method: "POST",
        auth: true,
        body: JSON.stringify({
          batchId: batch._id,
          quantityKg: safeQty,
          buyerPhone: buyerPhone.trim(),
          deliveryDistrict,
          deliveryAddress: deliveryAddress.trim(),
        }),
      });
      toast.success("Pre-order created! Redirecting to SSLCommerz...");
      window.location.href = res.gatewayUrl;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Order failed.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/batches"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1f5c2c] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Harvest Batches
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Batch Details */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-[#dce8dd] bg-white shadow-sm">
            <div className="relative h-72 w-full bg-[#eef5ef] sm:h-96">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={batch.image}
                alt={batch.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-[#1f5c2c] shadow-sm">
                {batch.category} · {batch.cropName}
              </span>
              {isSoldOut && (
                <span className="absolute right-4 top-4 rounded-full bg-red-600 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-white shadow">
                  Sold Out
                </span>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#14251b] sm:text-3xl">
                {batch.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#476050] sm:text-base">
                {batch.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-[#e3eee5] bg-[#f8fbf8] p-4 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#627d6a]">
                    District
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-bold text-[#14251b]">
                    <MapPin className="h-3.5 w-3.5 text-[#2f7b40]" />
                    {batch.district}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#627d6a]">
                    Harvest Date
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-bold text-[#14251b]">
                    <Calendar className="h-3.5 w-3.5 text-[#2f7b40]" />
                    {formatDate(batch.harvestDate)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#627d6a]">
                    Min Order
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-bold text-[#14251b]">
                    <Package className="h-3.5 w-3.5 text-[#2f7b40]" />
                    {batch.minOrderKg} kg
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#627d6a]">
                    Delivery Fee
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-bold text-[#14251b]">
                    <Truck className="h-3.5 w-3.5 text-[#2f7b40]" />
                    {formatBdt(batch.deliveryCharge)}
                  </p>
                </div>
              </div>

              {/* Capacity Progress */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#3f5e47]">
                    {soldKg.toLocaleString()} kg pre-ordered ({progressPct}%)
                  </span>
                  <span className="text-[#1f5c2c]">
                    {batch.availableKg.toLocaleString()} /{" "}
                    {batch.totalKg.toLocaleString()} kg left
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#e6f0e8]">
                  <div
                    className="h-full rounded-full bg-[#2f7b40] transition-all"
                    style={{ width: `${Math.min(100, progressPct)}%` }}
                  />
                </div>
              </div>

              {/* Operator Summary */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#e3eee5] bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e6f4ea] text-[#1f5c2c]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#14251b]">
                      {batch.farmName}
                    </p>
                    <p className="text-xs text-[#54705c]">
                      Operator: {batch.operatorName} · {batch.district}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-[11px] font-bold text-[#1f5c2c]">
                  Verified Farm
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Pre-order Box */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#dce8dd] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-baseline justify-between border-b border-[#ebf2ec] pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#627d6a]">
                  Pre-order Rate
                </p>
                <p className="text-3xl font-black text-[#1f5c2c]">
                  {formatBdt(batch.pricePerKg)}
                  <span className="text-sm font-semibold text-[#54705c]">
                    {" "}
                    / kg
                  </span>
                </p>
              </div>
              <span className="rounded-full bg-[#edf6ef] px-3 py-1 text-xs font-bold uppercase text-[#1f5c2c]">
                {batch.status}
              </span>
            </div>

            {!user ? (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-[#4f6456]">
                  Log in as a buyer to reserve your share from this upcoming
                  harvest and pay securely via SSLCommerz.
                </p>
                <Link
                  href={`/login?callbackUrl=/batches/${batch._id}`}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#1f5c2c] text-sm font-bold text-white shadow-sm transition hover:bg-[#174822]"
                >
                  Pre-order Now (Login Required)
                </Link>
              </div>
            ) : userRole !== "user" ? (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold">Only buyers can place orders.</p>
                  <p className="mt-1 text-xs">
                    You are currently logged in with an{" "}
                    <strong>{userRole}</strong> account.
                  </p>
                </div>
              </div>
            ) : isSoldOut || isClosed || harvestPassed ? (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-bold">Pre-orders Unavailable</p>
                  <p className="mt-1 text-xs">
                    {isSoldOut
                      ? "This batch is completely sold out."
                      : isClosed
                        ? `This batch is marked as ${batch.status}.`
                        : "The expected harvest date for this batch has passed."}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#3f5e47]">
                      Buyer Name
                    </label>
                    <input
                      type="text"
                      value={user.name || ""}
                      readOnly
                      className="mt-1 h-10 w-full rounded-xl border border-[#e2ece4] bg-[#f4f8f5] px-3 text-sm text-[#4f6456]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#3f5e47]">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user.email || ""}
                      readOnly
                      className="mt-1 h-10 w-full rounded-xl border border-[#e2ece4] bg-[#f4f8f5] px-3 text-sm text-[#4f6456]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#3f5e47]">
                      Quantity (kg) *
                    </label>
                    <input
                      type="number"
                      min={batch.minOrderKg}
                      max={batch.availableKg}
                      step={1}
                      required
                      value={quantityKg}
                      onChange={(e) => setQuantityKg(Number(e.target.value))}
                      className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm font-bold text-[#14251b] outline-none focus:border-[#2f7b40]"
                    />
                    <p className="mt-1 text-[11px] text-[#5f7866]">
                      Min {batch.minOrderKg} kg · Max {batch.availableKg} kg
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3f5e47]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm text-[#14251b] outline-none focus:border-[#2f7b40]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f5e47]">
                    Delivery District *
                  </label>
                  <select
                    value={deliveryDistrict}
                    onChange={(e) => setDeliveryDistrict(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] bg-white px-3 text-sm text-[#14251b] outline-none focus:border-[#2f7b40]"
                  >
                    {BD_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f5e47]">
                    Delivery Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="House, road, area..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#d6e4d8] p-3 text-sm text-[#14251b] outline-none focus:border-[#2f7b40]"
                  />
                </div>

                {/* Live Price Summary */}
                <div className="rounded-2xl border border-[#dce8dd] bg-[#f7faf7] p-4 text-sm">
                  <div className="flex justify-between text-[#4f6456]">
                    <span>
                      {safeQty} kg × {formatBdt(batch.pricePerKg)}
                    </span>
                    <span className="font-semibold text-[#14251b]">
                      {formatBdt(subtotal)}
                    </span>
                  </div>
                  <div className="mt-1.5 flex justify-between text-[#4f6456]">
                    <span>Flat Delivery Charge</span>
                    <span className="font-semibold text-[#14251b]">
                      {formatBdt(batch.deliveryCharge)}
                    </span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-[#dce8dd] pt-2.5 text-base font-extrabold text-[#1f5c2c]">
                    <span>Total Payable</span>
                    <span>{formatBdt(totalAmount)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!canBuyerOrder || submitting}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#1f5c2c] text-sm font-bold text-white shadow-sm transition hover:bg-[#174822] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting
                    ? "Initializing SSLCommerz..."
                    : `Pre-order & Pay ${formatBdt(totalAmount)}`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
