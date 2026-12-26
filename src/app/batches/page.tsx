"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal } from "lucide-react";
import BatchCard from "@/components/batches/BatchCard";
import { BD_DISTRICTS } from "@/data/bd-districts";
import { apiFetch, type BatchItem } from "@/lib/api";

const CATEGORIES = [
  "All",
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
] as const;

function BatchesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") || "";
  const urlCategory = searchParams.get("category") || "All";
  const urlDistrict = searchParams.get("district") || "All";
  const urlSort = searchParams.get("sort") || "newest";
  const urlPage = Math.max(1, Number(searchParams.get("page") || "1"));

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [batches, setBatches] = useState<BatchItem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const params = new URLSearchParams();
    if (urlSearch) params.set("search", urlSearch);
    if (urlCategory !== "All") params.set("category", urlCategory);
    if (urlDistrict !== "All") params.set("district", urlDistrict);
    if (urlSort) params.set("sort", urlSort);
    params.set("page", String(urlPage));
    params.set("limit", "9");

    apiFetch<{
      batches: BatchItem[];
      total: number;
      page: number;
      totalPages: number;
    }>(`/api/batches?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setBatches(res.batches || []);
        setTotal(res.total || 0);
        setTotalPages(res.totalPages || 1);
      })
      .catch(() => {
        if (!active) return;
        setBatches([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [urlSearch, urlCategory, urlDistrict, urlSort, urlPage]);

  function updateQuery(next: Record<string, string>, resetPage = true) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([key, val]) => {
      if (!val || val === "All") {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    });
    if (resetPage) {
      params.set("page", "1");
    }
    router.push(`/batches?${params.toString()}`);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateQuery({ search: searchInput.trim() }, true);
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-[#e2ede4] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2f7b40]">
            Direct Farm Marketplace
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#14251b] sm:text-4xl">
            Open Harvest Batches
          </h1>
          <p className="mt-1 text-sm text-[#4f6456]">
            Search, filter, and pre-order seasonal harvests directly from
            verified farmer groups.
          </p>
        </div>
        <p className="text-sm font-semibold text-[#3f5e47]">
          Showing <span className="font-extrabold text-[#14251b]">{total}</span>{" "}
          open batches
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-6 rounded-2xl border border-[#dce8dd] bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <form onSubmit={handleSearchSubmit} className="md:col-span-5">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#5f7866]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by crop or batch title..."
                className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] pl-10 pr-24 text-sm text-[#14251b] outline-none transition focus:border-[#2f7b40] focus:bg-white"
              />
              <button
                type="submit"
                className="absolute right-1.5 h-8 rounded-lg bg-[#1f5c2c] px-3 text-xs font-bold text-white transition hover:bg-[#174822]"
              >
                Search
              </button>
            </div>
          </form>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by category"
              value={urlCategory}
              onChange={(e) => updateQuery({ category: e.target.value }, true)}
              className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3 text-sm font-medium text-[#14251b] outline-none focus:border-[#2f7b40]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Categories" : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by district"
              value={urlDistrict}
              onChange={(e) => updateQuery({ district: e.target.value }, true)}
              className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] px-3 text-sm font-medium text-[#14251b] outline-none focus:border-[#2f7b40]"
            >
              <option value="All">All Districts</option>
              {BD_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-[#5f7866]" />
              <select
                aria-label="Sort batches"
                value={urlSort}
                onChange={(e) => updateQuery({ sort: e.target.value }, true)}
                className="h-11 w-full rounded-xl border border-[#d6e4d8] bg-[#f9fcf9] pl-9 pr-3 text-sm font-medium text-[#14251b] outline-none focus:border-[#2f7b40]"
              >
                <option value="newest">Sort: Latest Batches</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="harvest-asc">Harvest Date: Soonest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[430px] animate-pulse rounded-2xl border border-[#e3ece5] bg-white p-5"
            >
              <div className="h-48 rounded-xl bg-[#edf4ee]" />
              <div className="mt-4 h-4 w-1/3 rounded bg-[#edf4ee]" />
              <div className="mt-3 h-6 w-4/5 rounded bg-[#edf4ee]" />
            </div>
          ))}
        </div>
      ) : batches.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[#c7dacb] bg-white p-14 text-center">
          <p className="text-lg font-extrabold text-[#14251b]">
            No harvest batches match your filters
          </p>
          <p className="mt-1 text-sm text-[#56705d]">
            Try clearing your search or selecting a different district or
            category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              router.push("/batches");
            }}
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#1f5c2c] px-5 text-xs font-bold text-white transition hover:bg-[#174822]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch, index) => (
              <BatchCard key={batch._id} batch={batch} index={index} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={urlPage <= 1}
                onClick={() =>
                  updateQuery({ page: String(urlPage - 1) }, false)
                }
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[#d4e3d6] bg-white px-4 text-xs font-bold text-[#1f5c2c] transition hover:bg-[#edf6ef] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const active = pageNum === urlPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() =>
                      updateQuery({ page: String(pageNum) }, false)
                    }
                    className={`h-10 min-w-[40px] rounded-full px-3 text-xs font-bold transition ${
                      active
                        ? "bg-[#1f5c2c] text-white shadow-sm"
                        : "border border-[#d4e3d6] bg-white text-[#1f5c2c] hover:bg-[#edf6ef]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={urlPage >= totalPages}
                onClick={() =>
                  updateQuery({ page: String(urlPage + 1) }, false)
                }
                className="inline-flex h-10 items-center gap-1 rounded-full border border-[#d4e3d6] bg-white px-4 text-xs font-bold text-[#1f5c2c] transition hover:bg-[#edf6ef] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function BatchesPage() {
  return (
    <div className="flex flex-1 flex-col bg-[#f7faf2]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1280px] px-4 py-16 text-center text-sm font-semibold text-[#3f5e47]">
            Loading harvest batches...
          </div>
        }
      >
        <BatchesContent />
      </Suspense>
    </div>
  );
}
