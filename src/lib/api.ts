import type {
  AuthUser,
  CartState,
  Category,
  Order,
  PaginationMeta,
  Product,
  ShippingAddress,
} from "@/types/catalog";

const API_BASE =
  typeof window === "undefined"
    ? process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api"
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

let refreshPromise: Promise<boolean> | null = null;

async function tryRefreshToken(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (!refreshPromise) {
    refreshPromise = fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  allowRefresh = true
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (
    res.status === 401 &&
    allowRefresh &&
    typeof window !== "undefined" &&
    path !== "/auth/login" &&
    path !== "/auth/register" &&
    path !== "/auth/refresh"
  ) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      return apiFetch<T>(path, options, false);
    }
  }

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined" && !path.startsWith("/auth/")) {
      window.dispatchEvent(new Event("store:unauthorized"));
    }
    throw new ApiError(payload.error || "Request failed", res.status);
  }

  return payload as T;
}

function normalizeProduct(product: Product & { _id?: string }): Product {
  return {
    ...product,
    id: product.id || String(product._id || product.slug),
  };
}

export async function fetchCategories(): Promise<Category[]> {
  const res = await apiFetch<{ ok: boolean; data: Category[] }>("/categories", {
    cache: "no-store",
  });
  return res.data;
}

export async function fetchProducts(params?: {
  category?: string;
  search?: string;
  tag?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  page?: number;
  limit?: number;
}): Promise<{ products: Product[]; pagination: PaginationMeta }> {
  const query = new URLSearchParams();
  if (params?.category) query.set("category", params.category);
  if (params?.search) query.set("search", params.search);
  if (params?.tag) query.set("tag", params.tag);
  if (params?.sort) query.set("sort", params.sort);
  if (params?.minPrice) query.set("minPrice", params.minPrice);
  if (params?.maxPrice) query.set("maxPrice", params.maxPrice);
  if (params?.page) query.set("page", String(params.page));
  if (params?.limit) query.set("limit", String(params.limit));

  const qs = query.toString();
  const res = await apiFetch<{
    ok: boolean;
    data: Array<Product & { _id?: string }>;
    pagination: PaginationMeta;
  }>(`/products${qs ? `?${qs}` : ""}`, { cache: "no-store" });

  return {
    products: res.data.map(normalizeProduct),
    pagination: res.pagination,
  };
}

export async function fetchProductBySlug(
  slug: string
): Promise<{ product: Product; related: Product[] } | null> {
  try {
    const res = await apiFetch<{
      ok: boolean;
      data: Product & { _id?: string };
      related: Array<Product & { _id?: string }>;
    }>(`/products/${encodeURIComponent(slug)}`, { cache: "no-store" });

    return {
      product: normalizeProduct(res.data),
      related: res.related.map(normalizeProduct),
    };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    throw err;
  }
}

export const authApi = {
  me: async () => {
    const res = await apiFetch<{ ok: boolean; user: AuthUser }>("/auth/me");
    return res.user;
  },
  login: async (email: string, password: string) => {
    const res = await apiFetch<{ ok: boolean; user: AuthUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    return res.user;
  },
  register: async (name: string, email: string, password: string) => {
    const res = await apiFetch<{ ok: boolean; user: AuthUser }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    return res.user;
  },
  logout: async () => {
    await apiFetch<{ ok: boolean }>("/auth/logout", { method: "POST" });
  },
};

export const cartApi = {
  get: async () => {
    const res = await apiFetch<{ ok: boolean; data: CartState }>("/cart");
    return res.data;
  },
  addItem: async (productId: string, color: string, quantity = 1) => {
    const res = await apiFetch<{ ok: boolean; data: CartState }>("/cart/items", {
      method: "POST",
      body: JSON.stringify({ productId, color, quantity }),
    });
    return res.data;
  },
  updateItem: async (itemId: string, quantity: number) => {
    const res = await apiFetch<{ ok: boolean; data: CartState }>(`/cart/items/${itemId}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    });
    return res.data;
  },
  removeItem: async (itemId: string) => {
    const res = await apiFetch<{ ok: boolean; data: CartState }>(`/cart/items/${itemId}`, {
      method: "DELETE",
    });
    return res.data;
  },
  clear: async () => {
    const res = await apiFetch<{ ok: boolean; data: CartState }>("/cart", {
      method: "DELETE",
    });
    return res.data;
  },
};

export const orderApi = {
  create: async (shippingAddress: ShippingAddress) => {
    const res = await apiFetch<{ ok: boolean; data: Order }>("/orders", {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
    });
    return res.data;
  },
  list: async () => {
    const res = await apiFetch<{ ok: boolean; data: Order[] }>("/orders");
    return res.data;
  },
  getById: async (id: string) => {
    const res = await apiFetch<{ ok: boolean; data: Order }>(`/orders/${encodeURIComponent(id)}`);
    return res.data;
  },
};
