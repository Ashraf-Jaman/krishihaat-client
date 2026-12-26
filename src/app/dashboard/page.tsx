"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/auth-client";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login");
      return;
    }
    const role = (session.user as { role?: string }).role || "user";
    if (role === "admin") router.replace("/dashboard/admin");
    else if (role === "operator") router.replace("/dashboard/operator");
    else router.replace("/dashboard/user");
  }, [isPending, session, router]);

  return (
    <div className="py-20 text-center text-sm font-semibold text-[#4f6456]">
      Redirecting to your dashboard...
    </div>
  );
}
