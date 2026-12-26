const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim() || "http://localhost:5000";

export type UserRole = "user" | "operator" | "admin";

export type UserProfile = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  phone?: string;
  district?: string;
  address?: string;
  farmName?: string;
  isVerified: boolean;
  createdAt: string;
};

export type CropCategory =
  | "Fruit"
  | "Vegetable"
  | "Rice & Grain"
  | "Fish"
  | "Honey & Dairy"
  | "Spice";

export type CropItem = {
  _id: string;
  name: string;
  category: CropCategory;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
  createdAt: string;
};

export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

export type BatchItem = {
  _id: string;
  cropId: string;
  cropName: string;
  category: CropCategory;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "dispatched"
  | "delivered"
  | "failed"
  | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "refund_pending";

export type OrderItem = {
  _id: string;
  batchId: string;
  batchTitle: string;
  cropName: string;
  image: string;
  harvestDate: string;
  operatorEmail: string;
  farmName: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryAddress: string;
  deliveryDistrict: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  tranId: string;
  createdAt: string;
};

export type PaymentItem = {
  _id: string;
  orderId: string;
  batchId: string;
  tranId: string;
  valId?: string;
  amount: number;
  currency: string;
  status: "VALID" | "FAILED" | "CANCELLED";
  cardType?: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  createdAt: string;
};

let cachedToken: string | null = null;

export function clearApiToken() {
  cachedToken = null;
}

export async function getApiToken(forceRefresh = false): Promise<string | null> {
  if (cachedToken && !forceRefresh) {
    return cachedToken;
  }

  try {
    const res = await fetch("/api/auth/token", {
      credentials: "include",
      cache: "no-store",
    });
    if (!res.ok) {
      cachedToken = null;
      return null;
    }
    const data = (await res.json()) as { token?: string };
    cachedToken = data.token || null;
    return cachedToken;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const { auth = false, headers: customHeaders, ...rest } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(customHeaders as Record<string, string> | undefined),
  };

  if (auth) {
    const token = await getApiToken();
    if (!token) {
      throw new Error("Please log in to continue.");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    credentials: "include",
    headers,
  });

  const payload = (await response.json()) as T & {
    success?: boolean;
    message?: string;
  };

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
}

export function formatBdt(amount: number): string {
  return `৳${Number(amount || 0).toLocaleString("en-BD")}`;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
