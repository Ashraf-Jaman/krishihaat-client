import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import SiteShell from "@/components/shared/SiteShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KrishiHaat — Farm-to-Home Harvest Pre-Order Platform",
  description:
    "Pre-order fresh seasonal harvests directly from verified Bangladeshi farmer cooperatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f7faf2] text-[#14251b]">
        <SiteShell>{children}</SiteShell>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
