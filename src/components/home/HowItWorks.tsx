import type { ReactNode } from "react";

type StepItem = {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
  readonly icon: ReactNode;
};

const STEPS: readonly StepItem[] = [
  {
    stepNumber: "1",
    title: "1. Choose Harvest",
    description: "Browse seasonal produce",
    icon: (
      <span className="text-lg font-extrabold tracking-tight text-white">
        1
      </span>
    ),
  },
  {
    stepNumber: "2",
    title: "2. Pre-order",
    description: "Book your quantity",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 text-white"
      >
        <path
          d="M7 4h10l1.5 4.5v10a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 18.5v-10L7 4Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M5.5 8.5h13M9.5 12.5l1.8 1.8 3.4-3.4"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    stepNumber: "3",
    title: "3. Pay Securely",
    description: "With SSLCommerz",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 text-white"
      >
        <rect
          x="3.5"
          y="5.5"
          width="17"
          height="13"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M3.5 10h17M7.5 14.5h4"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    stepNumber: "4",
    title: "4. Get Delivery",
    description: "Fresh at your doorstep",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 text-white"
      >
        <path
          d="M3.5 7.5h10.5v8.5H3.5V7.5ZM14 10h3.6l2.9 3v3H14v-6Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="7.5" cy="17.5" r="1.8" fill="currentColor" />
        <circle cx="17" cy="17.5" r="1.8" fill="currentColor" />
      </svg>
    ),
  },
];

function LeafAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 3.5C12.4 3.6 5.2 7.9 4.4 14.3c-.4 3.1.8 5.3 2.3 6.2 1.1-4.6 4-8.5 8.2-11.3-3.3 3.2-5.3 7.2-6 12 1.9.7 4.2.4 6.2-.8 4-2.5 5.7-8.2 5.4-16.9Z" />
    </svg>
  );
}

function StepArrow() {
  return (
    <svg
      viewBox="0 0 36 16"
      fill="none"
      aria-hidden="true"
      className="hidden h-4 w-9 shrink-0 text-[#5b7a61]/55 lg:block"
    >
      <path
        d="M2 8h30M27 3l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#f7faf2] via-[#f5f9ef] to-[#eef5e6] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3">
            <LeafAccent className="h-5 w-5 -scale-x-100 text-[#4aa82c] sm:h-6 sm:w-6" />
            <h2
              id="how-it-works-heading"
              className="text-2xl font-extrabold tracking-tight text-[#174a26] sm:text-3xl lg:text-[34px]"
            >
              How KrishiHaat Works?
            </h2>
            <LeafAccent className="h-5 w-5 text-[#4aa82c] sm:h-6 sm:w-6" />
          </div>
          <p className="mt-2.5 text-sm font-medium text-[#526958] sm:text-base">
            Simple steps to get fresh harvest
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-12 lg:flex lg:items-start lg:justify-between lg:gap-4">
          {STEPS.map((step, index) => (
            <li
              key={step.stepNumber}
              className="flex flex-1 items-start justify-center gap-4"
            >
              <div className="group flex w-full max-w-[240px] flex-col items-center rounded-2xl border border-transparent px-4 py-5 text-center transition-all duration-200 hover:border-[#dce8dd] hover:bg-white/75 hover:shadow-[0_10px_28px_rgba(24,74,36,0.06)]">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#3ea329] to-[#1f5c2c] shadow-[0_8px_18px_rgba(31,92,44,0.22)] ring-4 ring-[#e5f1dc] transition-transform duration-200 group-hover:-translate-y-0.5">
                  {step.icon}
                </div>
                <h3 className="mt-4 text-[17px] font-bold tracking-tight text-[#174a26]">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#5a7060]">
                  {step.description}
                </p>
              </div>

              {index < STEPS.length - 1 ? (
                <div className="mt-11 hidden items-center lg:flex">
                  <StepArrow />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
