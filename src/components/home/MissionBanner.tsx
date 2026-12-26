import Image from "next/image";
import Link from "next/link";

type MissionBannerProps = {
  readonly ctaHref?: string;
  readonly ctaLabel?: string;
};

export default function MissionBanner({
  ctaHref = "/signup",
  ctaLabel = "Join Our Mission",
}: MissionBannerProps) {
  return (
    <section
      aria-labelledby="mission-banner-heading"
      className="relative overflow-hidden bg-[#eef5e6]"
    >
      <div className="relative mx-auto min-h-[260px] w-full max-w-[1600px] sm:min-h-[300px] lg:min-h-[340px]">
        <Image
          src="/images/hero/hero-traditional-farming.webp"
          alt="Lush green agricultural fields and a rural Bangladeshi homestead under morning sunlight"
          fill
          sizes="(min-width: 1600px) 1600px, 100vw"
          className="object-cover object-center"
        />

        {/* Soft top fade into the section above and subtle contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#eef5e6] via-[#eef5e6]/25 to-transparent"
          style={{ height: "38%" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e3519]/40 via-transparent to-[#0e3519]/20"
        />

        <div className="relative z-10 mx-auto flex min-h-[260px] max-w-[1280px] flex-col justify-end px-4 py-8 sm:min-h-[300px] sm:px-6 sm:py-10 lg:min-h-[340px] lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-12">
          <div className="max-w-2xl rounded-2xl border border-white/15 bg-[#154b23]/88 px-6 py-5 text-white shadow-[0_14px_34px_rgba(12,44,20,0.28)] backdrop-blur-sm sm:px-8 sm:py-6">
            <h2
              id="mission-banner-heading"
              className="text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[28px]"
            >
              Support Farmers, Build a Greener Bangladesh
            </h2>
            <p className="mt-2 text-sm font-medium text-[#dcf0df] sm:text-base">
              Together, let&apos;s create a fairer and fresher food system.
            </p>
          </div>

          <div className="mt-5 shrink-0 lg:mt-0 lg:mb-2">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#174a26] shadow-[0_10px_24px_rgba(12,44,20,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4faef] hover:shadow-[0_14px_28px_rgba(12,44,20,0.28)] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#154b23]"
            >
              <span>{ctaLabel}</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <path
                  d="M4.2 10h11.6M11 5.2 15.8 10 11 14.8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
