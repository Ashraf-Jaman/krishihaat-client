import Link from "next/link";
import { useId } from "react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Harvests", href: "/harvests" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/about#contact" },
] as const;

const FARMER_LINKS = [
  { label: "Become a Seller", href: "/signup" },
  { label: "Seller Guide", href: "/about#how-it-works" },
  { label: "Support", href: "/about#contact" },
] as const;

function FooterBrandMark() {
  const gradientId = `kh-footer-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className="h-9 w-9 shrink-0"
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
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.7V13h2.7v8h3.1Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.2 3.5h2.9l-6.3 7.2 7.4 9.8h-5.8l-4.5-6-5.2 6H3.8l6.7-7.7L3.4 3.5h5.9l4.1 5.4 4.8-5.4Zm-1 15.2h1.6L8.4 5.2H6.7l10.5 13.5Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M6.5 8.5A1.9 1.9 0 1 1 6.5 4.7a1.9 1.9 0 0 1 0 3.8ZM4.8 10h3.4v9.5H4.8V10Zm5.4 0h3.2v1.3h.1c.5-.9 1.6-1.6 3.2-1.6 3.4 0 4 2.2 4 5.1v4.7h-3.4v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.4V10Z" />
      </svg>
    ),
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#174624] text-[#dceadf]">
      {/* Subtle decorative leaf watermark on bottom right */}
      <svg
        viewBox="0 0 120 120"
        fill="currentColor"
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-4 h-36 w-36 text-[#2c6d3e]/35"
      >
        <path d="M102 18C62 19 26 40 22 72c-2 15 4 26 11 31 6-23 20-43 41-57-16 16-26 36-30 60 10 3 21 2 31-4 20-13 28-41 27-84Z" />
      </svg>

      <div className="relative mx-auto max-w-[1280px] px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9be654] focus-visible:ring-offset-2 focus-visible:ring-offset-[#174624]"
            >
              <FooterBrandMark />
              <span className="text-xl font-extrabold tracking-tight text-white">
                KrishiHaat
              </span>
            </Link>
            <p className="mt-3 text-sm font-medium text-[#b9d4c0]">
              Fresh Harvest. Fair Price.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#c5ddca] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">
              For Farmers
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {FARMER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#c5ddca] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">
              Follow Us
            </h3>
            <div className="mt-3.5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-[#e4f3e7] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 hover:text-white"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-[#b5cfb9] sm:flex-row sm:items-center">
          <p>&copy; 2026 KrishiHaat. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/about" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/about" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
