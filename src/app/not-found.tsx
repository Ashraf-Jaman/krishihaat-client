import Link from "next/link";
import { Sprout, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e9f5eb] text-[#1f5c2c]">
        <Sprout className="h-10 w-10" />
      </div>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#2f7b40]">
        404 · Field Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#14251b] sm:text-4xl">
        This harvest plot does not exist
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#4f6456]">
        The batch or page you are looking for may have been harvested, moved,
        or the link is incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#1f5c2c] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#174822]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/batches"
          className="inline-flex items-center rounded-full border border-[#2f7b40] bg-white px-6 py-3 text-sm font-bold text-[#1f5c2c] transition hover:bg-[#f1f8f2]"
        >
          Browse Harvest Batches
        </Link>
      </div>
    </div>
  );
}
