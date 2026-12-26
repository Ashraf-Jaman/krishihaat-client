"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api";
import { signIn, useSession } from "@/lib/auth-client";
import {
  AUTH_INPUT_CLASSES,
  AUTH_PRIMARY_BUTTON_CLASSES,
  LockIcon,
  MailIcon,
} from "./AuthShell";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();

  const callbackUrl = searchParams.get("callbackUrl") || "";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const user = session?.user as { role?: string } | undefined;
    if (user) {
      const dest =
        callbackUrl ||
        (user.role === "admin"
          ? "/dashboard/admin"
          : user.role === "operator"
            ? "/dashboard/operator"
            : "/dashboard/user");
      router.replace(dest);
    }
  }, [session, callbackUrl, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please enter your email address and password.");
      return;
    }

    setIsSubmitting(true);
    clearApiToken();
    try {
      const { data, error } = await signIn.email({
        email: email.trim(),
        password,
        rememberMe,
      });

      if (error) {
        toast.error(error.message || "Invalid email or password.");
        return;
      }

      toast.success("Logged in successfully!");
      const role = (data?.user as { role?: string } | undefined)?.role || "user";
      const dest =
        callbackUrl ||
        (role === "admin"
          ? "/dashboard/admin"
          : role === "operator"
            ? "/dashboard/operator"
            : "/dashboard/user");
      router.push(dest);
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to sign in."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  async function handleGoogleLogin() {
    clearApiToken();
    try {
      await signIn.social({
        provider: "google",
        callbackURL: callbackUrl || "/dashboard/user",
      });
    } catch {
      toast.error("Google sign-in is not configured in this environment.");
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="sr-only">
            Email Address
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <MailIcon />
            </span>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email Address"
              className={AUTH_INPUT_CLASSES}
            />
          </div>
        </div>

        <div>
          <label htmlFor="login-password" className="sr-only">
            Password
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center">
              <LockIcon />
            </span>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              className={AUTH_INPUT_CLASSES}
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-xs sm:text-sm">
          <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[#4a6251]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-[#b8ceb9] accent-[#1f5c2c]"
            />
            Remember me
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={AUTH_PRIMARY_BUTTON_CLASSES}
        >
          {isSubmitting ? "Signing in..." : "Login"}
        </button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-[#e2ece4]" />
        <span className="mx-3 shrink text-xs font-semibold text-[#6b8272]">
          OR
        </span>
        <div className="flex-grow border-t border-[#e2ece4]" />
      </div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#d6e4d8] bg-white text-sm font-bold text-[#14251b] transition hover:bg-[#f5f9f6]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.4 7.4 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.4 0 3.3 2.6 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"
          />
        </svg>
        Continue with Google
      </button>

      <p className="text-center text-xs text-[#54705c] sm:text-sm">
        New to KrishiHaat?{" "}
        <Link
          href="/register"
          className="font-bold text-[#1f5c2c] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function LoginForm() {
  return (
    <Suspense fallback={<div className="h-48 animate-pulse rounded-xl bg-[#edf4ee]" />}>
      <LoginFormInner />
    </Suspense>
  );
}
