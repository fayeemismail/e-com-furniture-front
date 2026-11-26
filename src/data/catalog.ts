import type { Category, Product } from "@/types/catalog";

export const categories: Category[] = [
  { name: "Living", slug: "living", count: "12 pieces", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80" },
  { name: "Dining", slug: "dining", count: "08 pieces", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80" },
  { name: "Bedroom", slug: "bedroom", count: "10 pieces", image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=700&q=80" },
  { name: "Objects", slug: "objects", count: "16 pieces", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80" },
];

export const products: Product[] = [
  { id: "marlow", slug: "marlow-sofa", name: "The Marlow Sofa", description: "Linen · Natural oat", material: "100% EUROPEAN LINEN", price: 2490, tag: "BESTSELLER", category: "living", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85", detail: "A generous, easygoing sofa with a solid hardwood frame and relaxed linen upholstery. Designed for long afternoons and even longer conversations.", dimensions: "W 86 × D 38 × H 32 in", colors: ["Natural oat", "Olive", "Warm sand"] },
  { id: "ellis", slug: "ellis-lounge-chair", name: "Ellis Lounge Chair", description: "Solid oak · Warm walnut", material: "SOLID AMERICAN OAK", price: 1280, tag: "MADE TO ORDER", category: "living", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85", detail: "A sculptural solid oak frame meets a deep, comfortable seat. Ellis brings a quiet, grounded presence to a reading nook or living room.", dimensions: "W 30 × D 33 × H 29 in", colors: ["Warm walnut", "Natural oak"] },
  { id: "sunday", slug: "sunday-coffee-table", name: "Sunday Coffee Table", description: "Travertine · Honed finish", material: "HONED TRAVERTINE", price: 890, tag: "A STUDIO FAVORITE", category: "living", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85", detail: "A softly rounded silhouette carved from honed travertine. Every stone top carries a one-of-a-kind pattern shaped by nature.", dimensions: "W 42 × D 26 × H 15 in", colors: ["Ivory travertine"] },
  { id: "rowan", slug: "rowan-dining-chair", name: "Rowan Dining Chair", description: "Solid ash · Natural oil", material: "SUSTAINABLE ASH", price: 540, tag: "LAST CHANCE", category: "dining", image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85", detail: "An everyday dining chair with a curved back, considered proportions, and a hand-finished ash frame made to age beautifully.", dimensions: "W 20 × D 21 × H 30 in", colors: ["Natural ash", "Smoked ash"] },
];

export const findProduct = (slug: string) => products.find((product) => product.slug === slug);

export const formatPrice = (price: number) =>
  `AED ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(price)}`;
