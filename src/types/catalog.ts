export type Category = {
  _id?: string;
  name: string;
  slug: string;
  count: string;
  productCount?: number;
  image: string;
};

export type Product = {
  _id?: string;
  id: string;
  slug: string;
  name: string;
  description: string;
  material: string;
  price: number;
  tag: string;
  category: string;
  image: string;
  detail: string;
  dimensions: string;
  colors: string[];
  stock?: number;
};

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
};

export type CartItem = {
  id: string;
  productId: string;
  slug: string;
  name: string;
  material: string;
  image: string;
  price: number;
  color: string;
  quantity: number;
  stock: number;
  lineTotal: number;
};

export type CartState = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  color: string;
  quantity: number;
  image: string;
};

export type ShippingAddress = {
  fullName: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
};

export type Order = {
  _id: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
  createdAt: string;
};
