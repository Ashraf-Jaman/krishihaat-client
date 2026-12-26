"use client";

import { motion } from "motion/react";
import { ShieldCheck, Sprout, Truck, Wallet } from "lucide-react";

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    title: "Verified Farmer Cooperatives",
    description:
      "Every operator is reviewed and verified by our admin team before publishing a harvest batch.",
  },
  {
    icon: Sprout,
    title: "Zero Middlemen Markup",
    description:
      "Produce moves directly from orchard, paddy field, or river landing to your doorstep.",
  },
  {
    icon: Wallet,
    title: "SSLCommerz Protected Pay",
    description:
      "Pay safely in BDT via bKash, Nagad, or cards. Failed harvests automatically trigger refunds.",
  },
  {
    icon: Truck,
    title: "Harvest-Day Dispatch",
    description:
      "Track your pre-order from Confirmed to Dispatched and Delivered right after harvest.",
  },
] as const;

export default function WhyKrishiHaat() {
  return (
    <section className="border-y border-[#e2ede4] bg-white py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1f5c2c]">
            Direct & Traceable
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#14251b] sm:text-4xl">
            Why City Buyers & Farmers Trust KrishiHaat
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#4f6456] sm:text-base">
            Built for Bangladesh&apos;s seasonal harvests — fair prices for
            growers and guaranteed freshness for families.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="flex flex-col rounded-2xl border border-[#e3eee5] bg-[#f8fbf8] p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1f5c2c] text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#14251b]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4f6456]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
