"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BD_DISTRICTS } from "@/data/bd-districts";
import { clearApiToken } from "@/lib/api";
import { signUp, useSession } from "@/lib/auth-client";
import {
  AUTH_INPUT_CLASSES,
  AUTH_PRIMARY_BUTTON_CLASSES,
  LockIcon,
  MailIcon,
  UserIcon,
} from "./AuthShell";

type AccountRole = "user" | "operator";

export default function SignUpForm() {
  const router = useRouter();
  const { data: session } = useSession();

  const [role, setRole] = useState<AccountRole>("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [farmName, setFarmName] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const user = session?.user as { role?: string } | undefined;
    if (user) {
      const dest =
        user.role === "admin"
          ? "/dashboard/admin"
          : user.role === "operator"
            ? "/dashboard/operator"
            : "/dashboard/user";
      router.replace(dest);
    }
  }, [session, router]);

  function validatePassword(val: string): string | null {
    if (val.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(val))
      return "Password must include at least one uppercase letter.";
    if (!/[a-z]/.test(val))
      return "Password must include at least one lowercase letter.";
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const pwErr = validatePassword(password);
    setPasswordError(pwErr);

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !phone.trim() ||
      !district ||
      !address.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (pwErr) {
      toast.error(pwErr);
      return;
    }

    if (role === "operator" && !farmName.trim()) {
      toast.error("Please enter your Farm / Group Name.");
      return;
    }

    setIsSubmitting(true);
    clearApiToken();
    try {
      const { error } = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        role,
        phone: phone.trim(),
        district,
        address: address.trim(),
        farmName: role === "operator" ? farmName.trim() : undefined,
      });

      if (error) {
        toast.error(error.message || "Could not create account.");
        return;
      }

      toast.success("Account created successfully!");
      router.push(
        role === "operator" ? "/dashboard/operator" : "/dashboard/user"
      );
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      <div
        role="radiogroup"
        aria-label="Account type"
        className="grid grid-cols-2 gap-2 rounded-xl border border-[#dce8dd] bg-[#f5f9f2] p-1"
      >
        <button
          type="button"
          onClick={() => setRole("user")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
            role === "user"
              ? "bg-[#1f5c2c] text-white shadow-sm"
              : "text-[#3f5e47] hover:bg-white/60"
          }`}
        >
          User (Buyer)
        </button>
        <button
          type="button"
          onClick={() => setRole("operator")}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition-all sm:text-sm ${
            role === "operator"
              ? "bg-[#1f5c2c] text-white shadow-sm"
              : "text-[#3f5e47] hover:bg-white/60"
          }`}
        >
          Operator (Farmer Group)
        </button>
      </div>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
          <UserIcon />
        </span>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className={AUTH_INPUT_CLASSES}
        />
      </div>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
          <MailIcon />
        </span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          className={AUTH_INPUT_CLASSES}
        />
      </div>

      <div>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
            <LockIcon />
          </span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => {
              const val = e.target.value;
              setPassword(val);
              setPasswordError(val ? validatePassword(val) : null);
            }}
            placeholder="Password (min 6 chars, A-Z & a-z)"
            className={AUTH_INPUT_CLASSES}
          />
        </div>
        {passwordError && (
          <p className="mt-1 text-xs font-semibold text-red-600">
            {passwordError}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone (017XXXXXXXX)"
          className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3.5 text-sm text-[#14251b] outline-none focus:border-[#2f7b40] focus:bg-white"
        />
        <select
          required
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3.5 text-sm text-[#14251b] outline-none focus:border-[#2f7b40] focus:bg-white"
        >
          <option value="">Select District</option>
          {BD_DISTRICTS.map((dist) => (
            <option key={dist} value={dist}>
              {dist}
            </option>
          ))}
        </select>
      </div>

      <input
        type="text"
        required
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder={
          role === "operator" ? "Farm / Cooperative Address" : "Delivery Address"
        }
        className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3.5 text-sm text-[#14251b] outline-none focus:border-[#2f7b40] focus:bg-white"
      />

      {role === "operator" && (
        <input
          type="text"
          required
          value={farmName}
          onChange={(e) => setFarmName(e.target.value)}
          placeholder="Farm / Group Name (e.g. Barind Mango Growers)"
          className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3.5 text-sm text-[#14251b] outline-none focus:border-[#2f7b40] focus:bg-white"
        />
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className={AUTH_PRIMARY_BUTTON_CLASSES}
      >
        {isSubmitting ? "Creating Account..." : "Register"}
      </button>

      <p className="text-center text-xs text-[#54705c] sm:text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-[#1f5c2c] hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
