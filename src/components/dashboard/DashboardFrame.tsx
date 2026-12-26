"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PlusCircle,
  ShoppingBag,
  Sprout,
  UserCheck,
  UserCircle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api";
import { signOut, useSession } from "@/lib/auth-client";

type NavLinkItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const USER_MENU: NavLinkItem[] = [
  { label: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
  { label: "My Orders", href: "/dashboard/user/orders", icon: ShoppingBag },
  {
    label: "Payment History",
    href: "/dashboard/user/payments",
    icon: CreditCard,
  },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

const OPERATOR_MENU: NavLinkItem[] = [
  { label: "Overview", href: "/dashboard/operator", icon: LayoutDashboard },
  {
    label: "Add Batch",
    href: "/dashboard/operator/add-batch",
    icon: PlusCircle,
  },
  { label: "My Batches", href: "/dashboard/operator/my-batches", icon: Package },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

const ADMIN_MENU: NavLinkItem[] = [
  { label: "Overview Analytics", href: "/dashboard/admin", icon: BarChart3 },
  { label: "Manage Crops", href: "/dashboard/admin/crops", icon: Sprout },
  { label: "Manage Users", href: "/dashboard/admin/users", icon: UserCheck },
  { label: "All Batches", href: "/dashboard/admin/batches", icon: Package },
  {
    label: "Transactions",
    href: "/dashboard/admin/transactions",
    icon: CreditCard,
  },
  { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
];

export default function DashboardFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = session?.user as
    | { name?: string; email?: string; image?: string; role?: string }
    | undefined;
  const role = user?.role || "user";

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace(`/login?callbackUrl=${encodeURIComponent(pathname || "/dashboard")}`);
      return;
    }

    if (pathname?.startsWith("/dashboard/admin") && role !== "admin") {
      router.replace(`/dashboard/${role === "operator" ? "operator" : "user"}`);
    } else if (
      pathname?.startsWith("/dashboard/operator") &&
      role !== "operator"
    ) {
      router.replace(`/dashboard/${role === "admin" ? "admin" : "user"}`);
    } else if (pathname?.startsWith("/dashboard/user") && role !== "user") {
      router.replace(`/dashboard/${role === "admin" ? "admin" : "operator"}`);
    }
  }, [isPending, session, role, pathname, router]);

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7faf2]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#d6ead8] border-t-[#1f5c2c]" />
      </div>
    );
  }

  const menu =
    role === "admin"
      ? ADMIN_MENU
      : role === "operator"
        ? OPERATOR_MENU
        : USER_MENU;

  async function handleLogout() {
    clearApiToken();
    await signOut();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#f7faf2] text-[#14251b]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#dce8dd] bg-[#163f22] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-lg">
            <Sprout className="h-6 w-6 text-[#9be654]" />
            <span>KrishiHaat</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-white/80 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {menu.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== `/dashboard/${role}` &&
                item.href !== "/dashboard/profile" &&
                pathname?.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#9be654] text-[#11311a]"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/10"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-red-200 hover:bg-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#dce8dd] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Toggle sidebar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce8dd] text-[#1f5c2c] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-bold uppercase tracking-wider text-[#2f7b40]">
              {role} Dashboard
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 rounded-full border border-[#dce8dd] bg-[#f7faf7] py-1 pl-1 pr-3 hover:border-[#2f7b40]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user?.image || "/images/default-avatar.svg"}
                alt={user?.name || "User"}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold leading-none text-[#14251b]">
                  {user?.name}
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase text-[#2f7b40]">
                  {role}
                </p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
