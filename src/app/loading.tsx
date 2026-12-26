export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-4 py-16">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#d6ead8] border-t-[#1f5c2c]" />
      <p className="mt-4 text-sm font-semibold text-[#3f5e47]">
        Loading fresh harvest data...
      </p>
    </div>
  );
}
