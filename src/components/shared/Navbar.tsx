"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

type NavItem = {
  readonly label: string;
  readonly href: string;
};

type NavbarProps = {
  className?: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Harvests", href: "/harvests" },
  { label: "About", href: "/about" },
  { label: "AI Assistant", href: "/ai-assistant" },
];

const SEARCH_ACTION = "/harvests";
const LOGIN_HREF = "/login";
const SIGN_UP_HREF = "/signup";

const AUTH_BUTTON_BASE =
  "inline-flex items-center justify-center rounded-full text-[13px] font-bold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const LOGIN_BUTTON_STYLES = `${AUTH_BUTTON_BASE} border-[1.5px] border-[#2f7b40] bg-white text-[#1c5a2e] shadow-[0_1px_2px_rgba(22,74,36,0.06)] hover:border-[#1f5f30] hover:bg-[#f1f8f2] focus-visible:ring-[#2f7b40]`;

const SIGN_UP_BUTTON_STYLES = `${AUTH_BUTTON_BASE} bg-[#1f5c2c] text-white shadow-[0_4px_12px_rgba(31,92,44,0.24)] hover:bg-[#184b24] hover:shadow-[0_6px_16px_rgba(31,92,44,0.3)] focus-visible:ring-[#1f5c2c]`;

const SEARCH_INPUT_STYLES =
  "w-full rounded-full border border-[#cfdfd2] bg-white font-medium text-[#1c3425] placeholder:text-[#6b7d71] shadow-[inset_0_1px_2px_rgba(24,65,36,0.03)] outline-none transition-[border-color,box-shadow] duration-200 hover:border-[#a9c9b0] focus:border-[#3f8f4a] focus:ring-4 focus:ring-[#3f8f4a]/10";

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
  const [mobileOpen, setMobileOpen] = useState(false);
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
        "sticky top-0 z-50 px-3 pt-3 sm:px-4 lg:px-5 lg:pt-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white via-white/80 to-transparent"
      />

      <div className="relative mx-auto max-w-[1360px] rounded-[26px] border border-[#dce8dd] bg-white/95 font-sans shadow-[0_8px_28px_rgba(24,74,36,0.08),0_1px_2px_rgba(24,74,36,0.04)] backdrop-blur-xl transition-[border-color,box-shadow] duration-300 lg:rounded-full">
        <div className="flex h-16 items-center gap-3 px-4 sm:px-5 lg:h-[68px] lg:px-8 xl:px-11">
          <div className="flex min-w-0 items-center gap-8 xl:gap-32 2xl:gap-36">
            <Brand onNavigate={closeMobileMenu} />

            <nav
              aria-label="Primary"
              className="hidden items-center gap-0.5 lg:flex xl:gap-1"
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
          </div>

          <div className="ml-auto hidden shrink-0 items-center gap-3 lg:flex xl:gap-4">
            <form
              role="search"
              action={SEARCH_ACTION}
              method="get"
              className="w-[184px] xl:w-[200px] 2xl:w-[236px]"
            >
              <label htmlFor="navbar-desktop-search" className="sr-only">
                Search harvests
              </label>
              <input
                id="navbar-desktop-search"
                name="q"
                type="search"
                placeholder="Search harvests..."
                autoComplete="off"
                className={`${SEARCH_INPUT_STYLES} h-10 px-4 text-[13px]`}
              />
            </form>

            <div className="flex items-center gap-2.5">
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
                Sign Up
              </Link>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-2.5 lg:hidden">
            <form
              role="search"
              action={SEARCH_ACTION}
              method="get"
              onSubmit={closeMobileMenu}
              className="hidden w-52 md:block"
            >
              <label htmlFor="navbar-tablet-search" className="sr-only">
                Search harvests
              </label>
              <input
                id="navbar-tablet-search"
                name="q"
                type="search"
                placeholder="Search harvests..."
                autoComplete="off"
                className={`${SEARCH_INPUT_STYLES} h-10 px-4 text-[13px]`}
              />
            </form>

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
              <form
                role="search"
                action={SEARCH_ACTION}
                method="get"
                onSubmit={closeMobileMenu}
                className="pb-2.5 md:hidden"
              >
                <label htmlFor="navbar-mobile-search" className="sr-only">
                  Search harvests
                </label>
                <input
                  id="navbar-mobile-search"
                  name="q"
                  type="search"
                  placeholder="Search harvests..."
                  autoComplete="off"
                  className={`${SEARCH_INPUT_STYLES} h-11 px-4 text-sm`}
                />
              </form>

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
                  Sign Up
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
