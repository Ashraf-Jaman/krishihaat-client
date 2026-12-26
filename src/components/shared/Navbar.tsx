"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api";
import { signOut, useSession } from "@/lib/auth-client";

type NavItem = {
  readonly label: string;
  readonly href: string;
};

type NavbarProps = {
  className?: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Harvest Batches", href: "/batches" },
  { label: "AI Assistant", href: "/ai-assistant" },
  { label: "About", href: "/about" },
];

const LOGIN_HREF = "/login";
const SIGN_UP_HREF = "/register";

const AUTH_BUTTON_BASE =
  "inline-flex items-center justify-center rounded-full text-[13px] font-bold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const LOGIN_BUTTON_STYLES = `${AUTH_BUTTON_BASE} border-[1.5px] border-[#2f7b40] bg-white text-[#1c5a2e] shadow-[0_1px_2px_rgba(22,74,36,0.06)] hover:border-[#1f5f30] hover:bg-[#f1f8f2] focus-visible:ring-[#2f7b40]`;

const SIGN_UP_BUTTON_STYLES = `${AUTH_BUTTON_BASE} bg-[#1f5c2c] text-white shadow-[0_4px_12px_rgba(31,92,44,0.24)] hover:bg-[#184b24] hover:shadow-[0_6px_16px_rgba(31,92,44,0.3)] focus-visible:ring-[#1f5c2c]`;

function isActiveRoute(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function BrandMark() {
  const gradientId = `kh-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className="h-9 w-9 shrink-0 drop-shadow-[0_3px_6px_rgba(45,130,36,0.24)] transition-transform duration-300 group-hover:scale-[1.04]"
    >
      <defs>
        <radialGradient
          id={gradientId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(12.5 9.5) rotate(48) scale(36)"
        >
          <stop stopColor="#9be654" />
          <stop offset="0.55" stopColor="#62c431" />
          <stop offset="1" stopColor="#3c9f24" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill={`url(#${gradientId})`} />
      <circle
        cx="20"
        cy="20"
        r="19.25"
        fill="none"
        stroke="#2e8b1f"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path
        d="M20 22C18.8 15.8 15 11.2 8.8 9.5 9.2 16.7 13.4 21.2 20 22Z"
        fill="#176a2d"
      />
      <path
        d="M20 22C21.2 15.8 25 11.2 31.2 9.5 30.8 16.7 26.6 21.2 20 22Z"
        fill="#0f5222"
      />
      <path
        d="M20 21.5v9.5"
        stroke="#0f5222"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M15.5 30.5c3-1.1 6-1.1 9 0"
        fill="none"
        stroke="#0f5222"
        strokeOpacity="0.72"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Brand({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="KrishiHaat home"
      className="group flex shrink-0 items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#2f7b40] focus-visible:ring-offset-4"
    >
      <BrandMark />
      <span className="font-sans text-[22px] font-extrabold leading-none tracking-[-0.045em] text-[#14251b] transition-colors duration-200 group-hover:text-[#1c5a2e] sm:text-[24px] xl:text-[25px]">
        KrishiHaat
      </span>
    </Link>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#8aa08f] transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-[#2f7a3f]"
    >
      <path
        d="m7.5 5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar({ className = "" }: NavbarProps) {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const userRole =
    (session?.user as { role?: string } | undefined)?.role || "user";
  const dashboardHref =
    userRole === "admin"
      ? "/dashboard/admin"
      : userRole === "operator"
        ? "/dashboard/operator"
        : "/dashboard/user";

  async function handleLogout() {
    setDropdownOpen(false);
    setMobileOpen(false);
    clearApiToken();
    await signOut();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  }

  const avatarSrc = session?.user?.image || "/images/default-avatar.svg";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuId = `navbar-mobile-menu-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const closeMobileMenu = () => setMobileOpen(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);
    return () =>
      desktopQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 bg-white px-3 py-3 sm:px-4 lg:px-5 lg:py-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative mx-auto max-w-[1360px] rounded-[26px] border border-[#dce8dd] bg-white font-sans shadow-[0_8px_28px_rgba(24,74,36,0.08),0_1px_2px_rgba(24,74,36,0.04)] transition-[border-color,box-shadow] duration-300 lg:rounded-full">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-5 lg:h-[68px] lg:px-8 xl:px-11">
          <div className="flex min-w-0 items-center lg:flex-1">
            <Brand onNavigate={closeMobileMenu} />
          </div>

          <nav
            aria-label="Primary"
            className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
          >
              {NAV_ITEMS.map((item) => {
                const active = isActiveRoute(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-2.5 py-2 text-[13px] font-semibold tracking-[-0.01em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#2f7b40] focus-visible:ring-offset-2 ${
                      active
                        ? "text-[#1d5b2b]"
                        : "text-[#283f30] hover:text-[#1d5b2b]"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-[7px] h-[2px] rounded-full bg-[#77c955] transition-all duration-300 ${
                        active
                          ? "scale-x-100 opacity-100"
                          : "scale-x-50 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

          <div className="ml-auto hidden shrink-0 items-center justify-end gap-3 lg:flex lg:flex-1 xl:gap-4">
            <div className="flex items-center gap-2.5">
              {session?.user ? (
                <div ref={dropdownRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((v) => !v)}
                    aria-expanded={dropdownOpen}
                    aria-label="Open profile menu"
                    className="inline-flex items-center gap-2 rounded-full border border-[#dce8dd] bg-[#f7faf2] py-1 pl-1 pr-3 transition-all hover:border-[#2f7b40] hover:bg-[#edf5ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f7b40] focus-visible:ring-offset-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatarSrc}
                      alt={session.user.name || "User profile"}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span className="max-w-[120px] truncate text-xs font-bold text-[#174a26]">
                      {session.user.name}
                    </span>
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#dce8dd] bg-white p-2 shadow-xl">
                      <div className="border-b border-[#edf3ee] px-3 py-2">
                        <p className="truncate text-sm font-bold text-[#14251b]">
                          {session.user.name}
                        </p>
                        <span className="mt-1 inline-block rounded-full bg-[#e8f5ea] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#1c5a2e]">
                          {userRole}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-col gap-0.5">
                        <Link
                          href={dashboardHref}
                          onClick={() => setDropdownOpen(false)}
                          className="rounded-xl px-3 py-2 text-sm font-semibold text-[#1f3b28] transition hover:bg-[#f2f8f3]"
                        >
                          Dashboard
                        </Link>
                        <Link
                          href="/dashboard/profile"
                          onClick={() => setDropdownOpen(false)}
                          className="rounded-xl px-3 py-2 text-sm font-semibold text-[#1f3b28] transition hover:bg-[#f2f8f3]"
                        >
                          Profile Settings
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="rounded-xl px-3 py-2 text-left text-sm font-semibold text-red-700 transition hover:bg-red-50"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : isPending ? (
                <div className="h-10 w-36 animate-pulse rounded-full bg-[#edf5ec]" />
              ) : (
                <>
                  <Link
                    href={LOGIN_HREF}
                    className={`${LOGIN_BUTTON_STYLES} h-10 px-3.5`}
                  >
                    Login
                  </Link>
                  <Link
                    href={SIGN_UP_HREF}
                    className={`${SIGN_UP_BUTTON_STYLES} h-10 px-3.5`}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-2.5 lg:hidden">
            {session?.user ? (
              <Link
                href="/dashboard"
                aria-label="Go to dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-[#dce8dd] bg-[#f7faf2] py-1 pl-1 pr-2.5 transition-all hover:border-[#2f7b40]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={avatarSrc}
                  alt={session.user.name || "User profile"}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span className="max-w-[90px] truncate text-xs font-bold text-[#174a26]">
                  {session.user.name}
                </span>
              </Link>
            ) : null}

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileMenuId}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d4e3d6] bg-white text-[#173f24] transition-all duration-200 hover:border-[#b4d1ba] hover:bg-[#f2f8f3] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f7b40] focus-visible:ring-offset-2 lg:hidden"
            >
              <span
                aria-hidden="true"
                className="relative block h-4 w-5"
              >
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen ? "top-[7px] rotate-45" : "top-[3px]"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-[2px] w-5 rounded-full bg-current transition-all duration-200 ${
                    mobileOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen ? "top-[7px] -rotate-45" : "top-[11px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id={mobileMenuId}
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
            mobileOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <nav
              aria-label="Mobile"
              className="border-t border-[#e2ede4] px-4 pb-4 pt-3 sm:px-5"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActiveRoute(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMobileMenu}
                      aria-current={active ? "page" : undefined}
                      className={`group flex min-h-12 items-center justify-between rounded-2xl px-4 text-[15px] font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#2f7b40] focus-visible:ring-inset ${
                        active
                          ? "bg-[#edf6ef] text-[#1d5b2b]"
                          : "text-[#233b2b] hover:bg-[#f3f8f4] hover:text-[#1d5b2b]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#5dbb34]"
                          />
                        )}
                        {item.label}
                      </span>
                      <ChevronRightIcon />
                    </Link>
                  );
                })}
              </div>

              {session?.user ? (
                <div className="mt-3 border-t border-[#e6efe7] pt-3">
                  <Link
                    href="/dashboard"
                    onClick={closeMobileMenu}
                    className="flex min-w-0 items-center gap-2.5 rounded-2xl p-2 transition-colors hover:bg-[#f3f8f4]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatarSrc}
                      alt={session.user.name || "User profile"}
                      className="h-10 w-10 shrink-0 rounded-full border border-[#dce8dd] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#174a26]">
                        {session.user.name}
                      </p>
                      <p className="truncate text-xs text-[#5a7060]">
                        {session.user.email}
                      </p>
                    </div>
                  </Link>
                </div>
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#e6efe7] pt-3">
                  <Link
                    href={LOGIN_HREF}
                    onClick={closeMobileMenu}
                    className={`${LOGIN_BUTTON_STYLES} h-12 px-5 text-sm`}
                  >
                    Login
                  </Link>
                  <Link
                    href={SIGN_UP_HREF}
                    onClick={closeMobileMenu}
                    className={`${SIGN_UP_BUTTON_STYLES} h-12 px-5 text-sm`}
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
