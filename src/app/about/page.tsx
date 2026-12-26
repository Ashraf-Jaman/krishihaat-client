import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Handshake,
  HeartHandshake,
  Leaf,
  Mail,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Sprout,
  Truck,
  Users,
} from "lucide-react";
import HowItWorks from "@/components/home/HowItWorks";
import MissionBanner from "@/components/home/MissionBanner";

export const metadata: Metadata = {
  title: "About — KrishiHaat",
  description:
    "Learn how KrishiHaat connects Bangladeshi farmers directly with households for fresher harvests and fairer prices.",
};

const PILLARS = [
  {
    icon: Handshake,
    eyebrow: "01 · Fair Value",
    title: "Fair prices for farmers",
    description:
      "By removing unnecessary middlemen, growers keep a fairer share of every harvest they cultivate.",
  },
  {
    icon: PackageCheck,
    eyebrow: "02 · Harvested to Order",
    title: "Picked at peak ripeness",
    description:
      "Pre-orders tell farmers what to harvest, so produce is picked at its best and less is wasted.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "03 · Verified Growers",
    title: "Trusted rural cooperatives",
    description:
      "Every seller is reviewed before publishing batches, keeping the marketplace transparent and dependable.",
  },
  {
    icon: Truck,
    eyebrow: "04 · Field to Doorstep",
    title: "Fresh, traceable delivery",
    description:
      "See the farm, district, price and harvest date upfront — then follow your order from harvest to delivery.",
  },
] as const;

const FARMER_POINTS = [
  "Publish harvest batches with your own price, stock and minimum order",
  "Reach city families directly instead of relying on middlemen",
  "Plan harvests around real pre-orders and reduce leftover produce",
] as const;

const FAMILY_POINTS = [
  "Reserve seasonal fruits, grains, fish and spices before harvest day",
  "Compare verified batches by district, price and harvest date",
  "Pay securely and track every order from confirmation to delivery",
] as const;

const MISSION_POINTS = [
  "Farmers set their own harvest prices",
  "Families pre-order before produce is picked",
  "Produce travels directly from farm to doorstep",
] as const;

const CONTACT_TOPICS = [
  "Becoming a verified farmer or cooperative",
  "Questions about pre-orders, payments or refunds",
  "Partnerships and community programmes",
] as const;

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col bg-[#f7faf2]">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-6 h-72 w-72 rounded-full bg-[#dcefc9]/70 blur-3xl" />
          <div className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-[#e8f3d8]/80 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-[#fff2c9]/40 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#cfe3d3] bg-white/90 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1f5c2c] shadow-sm backdrop-blur-sm">
              <Leaf className="h-3.5 w-3.5" />
              About KrishiHaat
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14251b] sm:text-5xl lg:text-[56px]">
              From Bangladesh&apos;s Fields{" "}
              <span className="text-[#2f7b40]">
                to Your Family&apos;s Table.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#425b49] sm:text-lg">
              KrishiHaat is a farm-to-home pre-order marketplace built to make
              seasonal produce fresher for families and fairer for the farmers
              who grow it.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#566e5c] sm:text-base">
              Instead of harvesting first and hoping it sells, verified grower
              cooperatives publish upcoming harvests and families reserve what
              they need — keeping more value in rural communities and less food
              out of the waste bin.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/batches"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#1f5c2c] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(31,92,44,0.7)] transition-all duration-200 hover:bg-[#184b24] hover:shadow-[0_14px_28px_-10px_rgba(31,92,44,0.8)]"
              >
                Browse Harvests
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-[#2f7b40] bg-white px-6 py-3 text-sm font-bold text-[#1c5a2e] transition-colors duration-200 hover:bg-[#eef7ef]"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#dce8dd] bg-white/75 px-3.5 py-2.5 text-xs font-bold text-[#25452d] backdrop-blur-sm">
                <BadgeCheck className="h-4 w-4 shrink-0 text-[#2f7b40]" />
                Verified farmer groups
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#dce8dd] bg-white/75 px-3.5 py-2.5 text-xs font-bold text-[#25452d] backdrop-blur-sm">
                <Handshake className="h-4 w-4 shrink-0 text-[#2f7b40]" />
                No middlemen markup
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[#dce8dd] bg-white/75 px-3.5 py-2.5 text-xs font-bold text-[#25452d] backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#2f7b40]" />
                Secure SSLCommerz pay
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
              <div className="relative rounded-[32px] border border-white bg-white p-2 shadow-[0_24px_60px_-24px_rgba(24,74,36,0.35)]">
                <div className="relative h-[340px] overflow-hidden rounded-[24px] min-[420px]:h-[380px] sm:h-[450px] lg:h-[500px]">
                  <Image
                    src="/images/hero/hero-farmer.webp"
                    alt="Smiling Bangladeshi farmer in a woven bamboo mathal hat holding a basket of freshly harvested green vegetables in a sunlit field"
                    fill
                    priority
                    sizes="(min-width: 1024px) 540px, 90vw"
                    className="object-cover"
                    style={{ objectPosition: "60% 40%" }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b2a16]/55 via-transparent to-transparent"
                  />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#1f5c2c] shadow-sm backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5" />
                    Farm-direct marketplace
                  </div>

                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#10391d]/80 p-4 text-white backdrop-blur-sm">
                    <p className="text-sm font-extrabold">
                      Fresh Harvest. Fair Price.
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#d5e8d8]">
                      Pre-order directly from verified Bangladeshi growers.
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-7 -right-2 hidden w-44 rounded-2xl border border-white bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(24,74,36,0.4)] sm:block lg:-right-6 lg:w-52">
                <div className="relative h-24 overflow-hidden rounded-xl lg:h-28">
                  <Image
                    src="/images/hero/hero-seasonal-fruits.webp"
                    alt="Woven bamboo baskets filled with ripe golden mangoes, jackfruit, pineapples, lychees and bananas in warm morning orchard sunlight"
                    fill
                    sizes="208px"
                    className="object-cover"
                    style={{ objectPosition: "60% 50%" }}
                  />
                </div>
                <p className="px-2 pb-1 pt-2 text-[11px] font-bold leading-snug text-[#174a26]">
                  Seasonal picks, reserved before harvest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and who it serves */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[#174a26] p-7 text-white shadow-[0_20px_50px_-24px_rgba(23,74,38,0.55)] sm:p-9 lg:col-span-5 lg:p-10">
            <Leaf
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -right-6 h-52 w-52 rotate-12 text-white/[0.07]"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d9f2c8]">
              <Sprout className="h-3.5 w-3.5" />
              Our Mission
            </span>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              A fairer harvest — from field to family.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#cfe3d2] sm:text-[15px]">
              Bangladesh&apos;s seasonal harvests are some of the freshest in
              the world, yet too much value is lost between the grower and the
              kitchen. KrishiHaat shortens that journey.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#cfe3d2] sm:text-[15px]">
              We give farmer cooperatives a direct storefront and give families
              a simple way to reserve real harvests before they are picked.
            </p>

            <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
              {MISSION_POINTS.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9be654]" />
                  <span className="text-sm font-medium text-[#e3f0e4]">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col rounded-[28px] border border-[#dce8dd] bg-white p-7 shadow-[0_14px_36px_-24px_rgba(24,74,36,0.4)] sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#1f5c2c]">
                <Users className="h-5 w-5" />
              </div>
              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6b8272]">
                For Farmers &amp; Cooperatives
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#14251b]">
                Sell what you grow, directly.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526958]">
                A straightforward storefront for verified growers to reach
                households across Bangladesh without losing margin to middlemen.
              </p>
              <ul className="mt-5 space-y-3">
                {FARMER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3d8f3f]" />
                    <span className="text-sm leading-relaxed text-[#3d5645]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col rounded-[28px] border border-[#dce8dd] bg-white p-7 shadow-[0_14px_36px_-24px_rgba(24,74,36,0.4)] sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff3d6] text-[#8a5a12]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6b8272]">
                For Families &amp; Buyers
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#14251b]">
                Know exactly where your food comes from.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526958]">
                Reserve seasonal harvests with clear pricing, honest harvest
                dates and a secure checkout — then track them to your door.
              </p>
              <ul className="mt-5 space-y-3">
                {FAMILY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3d8f3f]" />
                    <span className="text-sm leading-relaxed text-[#3d5645]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values / pillars */}
      <section className="border-y border-[#e2ede4] bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f5c2c]">
                <Leaf className="h-3.5 w-3.5" />
                What We Stand For
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14251b] sm:text-4xl">
                Built around freshness, fairness and trust.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#4f6456] sm:text-base">
              Every part of KrishiHaat — from how batches are published to how
              orders are delivered — is designed to shorten the journey from
              farm to kitchen.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="group flex flex-col rounded-3xl border border-[#e0ebe2] bg-[#f8fbf8] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#b9d8be] hover:bg-white hover:shadow-[0_16px_36px_-20px_rgba(24,74,36,0.35)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1f5c2c] text-white shadow-[0_8px_18px_-8px_rgba(31,92,44,0.8)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-right text-[10px] font-extrabold uppercase leading-tight tracking-[0.12em] text-[#7a9480]">
                      {pillar.eyebrow}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold text-[#14251b]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4f6456]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div id="how-it-works" className="scroll-mt-24">
        <HowItWorks />
      </div>

      {/* Contact */}
      <section
        id="contact"
        className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[32px] border border-[#d6e5d6] bg-white shadow-[0_24px_60px_-32px_rgba(24,74,36,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f5c2c]">
                <Mail className="h-3.5 w-3.5" />
                Get In Touch
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#14251b] sm:text-3xl">
                Have a question or want to sell your harvest?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#526958] sm:text-base">
                Whether you are planning your next harvest or your next family
                meal, our team is happy to help you get started with KrishiHaat.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:support@krishihaat.com"
                  className="group flex items-center gap-3 rounded-2xl border border-[#dce8dd] bg-[#f8fbf8] p-4 transition hover:border-[#9fc5a5] hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f5c2c] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6b8272]">
                      Email us
                    </span>
                    <span className="block truncate text-sm font-extrabold text-[#174a26]">
                      support@krishihaat.com
                    </span>
                  </span>
                </a>

                <Link
                  href="/register"
                  className="group flex items-center gap-3 rounded-2xl border border-[#dce8dd] bg-[#f8fbf8] p-4 transition hover:border-[#9fc5a5] hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1f5c2c] text-white">
                    <Users className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#6b8272]">
                      Become a seller
                    </span>
                    <span className="flex items-center gap-1.5 text-sm font-extrabold text-[#174a26]">
                      Create an operator account
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#1f5c2c] p-7 text-white sm:p-10 lg:col-span-5 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#9be654]/15 blur-2xl"
              />
              <h3 className="relative text-lg font-extrabold">
                We usually help with
              </h3>
              <ul className="relative mt-5 space-y-4">
                {CONTACT_TOPICS.map((topic) => (
                  <li key={topic} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9be654]" />
                    <span className="text-sm leading-relaxed text-[#d8ebd9]">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/batches"
                className="group relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#174a26] transition hover:bg-[#eef7ef]"
              >
                Browse open harvests
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <MissionBanner ctaHref="/register" ctaLabel="Join Our Mission" />
    </main>
  );
}
