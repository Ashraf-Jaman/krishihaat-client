import Image from "next/image";
import type { ReactNode } from "react";

type AuthShellProps = {
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly title: string;
  readonly subtitle: string;
  readonly children: ReactNode;
};

export const AUTH_INPUT_CLASSES =
  "h-11 w-full rounded-xl border border-[#cfdfd2] bg-white pl-10 pr-4 text-sm font-medium text-[#1c3425] placeholder:text-[#7c8f82] outline-none transition-[border-color,box-shadow] duration-200 hover:border-[#a9c9b0] focus:border-[#2f7b40] focus:ring-4 focus:ring-[#2f7b40]/10";

export const AUTH_PRIMARY_BUTTON_CLASSES =
  "inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#1f5c2c] px-5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(31,92,44,0.22)] transition-all duration-200 hover:bg-[#184b24] hover:shadow-[0_8px_20px_rgba(31,92,44,0.28)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f5c2c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export function MailIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 text-[#6d8273]"
    >
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m3.5 6 6.5 4.8L16.5 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 text-[#6d8273]"
    >
      <rect
        x="4"
        y="8.5"
        width="12"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.8 8.5V6.3a3.2 3.2 0 1 1 6.4 0v2.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 text-[#6d8273]"
    >
      <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.2 16.5a5.8 5.8 0 0 1 11.6 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AuthShell({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  children,
}: AuthShellProps) {
  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-br from-[#f2f8ee] via-[#f7faf2] to-[#e9f3e3] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="w-full max-w-[920px] overflow-hidden rounded-[28px] border border-[#dce8dd] bg-white p-3 shadow-[0_24px_60px_rgba(24,74,36,0.1)] sm:p-4">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-8">
          <div className="relative min-h-[240px] overflow-hidden rounded-[20px] bg-[#e9f2e4] md:col-span-5 md:min-h-[470px]">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 380px, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-center px-3 py-4 sm:px-6 md:col-span-7 md:py-6 md:pr-8">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#174a26] sm:text-[28px]">
                {title}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-[#5a7060]">
                {subtitle}
              </p>
            </div>

            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </main>
  );
}
