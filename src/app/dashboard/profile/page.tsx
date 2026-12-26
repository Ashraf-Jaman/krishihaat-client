"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BD_DISTRICTS } from "@/data/bd-districts";
import { apiFetch, type UserProfile } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [farmName, setFarmName] = useState("");

  useEffect(() => {
    apiFetch<{ user: UserProfile }>("/api/users/me", { auth: true })
      .then((res) => {
        setProfile(res.user);
        setName(res.user.name || "");
        setImage(res.user.image || "");
        setPhone(res.user.phone || "");
        setDistrict(res.user.district || "");
        setAddress(res.user.address || "");
        setFarmName(res.user.farmName || "");
      })
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiFetch<{ user: UserProfile }>("/api/users/me", {
        method: "PATCH",
        auth: true,
        body: JSON.stringify({
          name: name.trim(),
          image: image.trim(),
          phone: phone.trim(),
          district,
          address: address.trim(),
          farmName: profile?.role === "operator" ? farmName.trim() : undefined,
        }),
      });
      setProfile(res.user);
      // Update BetterAuth session user so navbar & topbar update immediately
      await authClient.updateUser({
        name: res.user.name,
        image: res.user.image,
      });
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="h-64 animate-pulse rounded-2xl bg-white" />;
  }

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-[#dce8dd] bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-4 border-b border-[#ebf2ec] pb-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image || "/images/default-avatar.svg"}
          alt={name}
          className="h-16 w-16 rounded-full border border-[#dce8dd] object-cover"
        />
        <div>
          <h1 className="text-2xl font-extrabold text-[#14251b]">
            Profile Settings
          </h1>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2f7b40]">
            Role: {profile?.role}
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Email (Read-only)
            </label>
            <input
              type="email"
              value={profile?.email || ""}
              readOnly
              className="mt-1 h-10 w-full rounded-xl border border-[#e2ece4] bg-[#f4f8f5] px-3 text-sm text-[#54705c]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#3f5e47]">
            Profile Photo URL
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://i.ibb.co/..."
            className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              District
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] bg-white px-3 text-sm outline-none focus:border-[#2f7b40]"
            >
              <option value="">Select District</option>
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
            Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
          />
        </div>

        {profile?.role === "operator" && (
          <div>
            <label className="block text-xs font-bold text-[#3f5e47]">
              Farm / Group Name
            </label>
            <input
              type="text"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-[#d6e4d8] px-3 text-sm outline-none focus:border-[#2f7b40]"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="h-11 rounded-full bg-[#1f5c2c] px-6 text-sm font-bold text-white transition hover:bg-[#174822] disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
