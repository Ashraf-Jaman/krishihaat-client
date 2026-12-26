export default function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();

  let style = "bg-gray-100 text-gray-800 border-gray-200";
  if (["open", "confirmed", "paid", "valid", "active", "verified"].includes(s)) {
    style = "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (["dispatched", "pending"].includes(s)) {
    style = "bg-blue-50 text-blue-700 border-blue-200";
  } else if (["delivered"].includes(s)) {
    style = "bg-teal-50 text-teal-800 border-teal-200";
  } else if (["refund_pending", "unpaid"].includes(s)) {
    style = "bg-amber-50 text-amber-800 border-amber-200";
  } else if (["cancelled", "failed", "inactive"].includes(s)) {
    style = "bg-red-50 text-red-700 border-red-200";
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${style}`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}
