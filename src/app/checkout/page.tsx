"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { useStore } from "@/context/store-context";
import { orderApi } from "@/lib/api";
import { formatPrice } from "@/data/catalog";
import type { Order } from "@/types/catalog";

const COUNTRIES = [
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "United Kingdom",
  "United States",
  "India",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user, cart, authLoading, refreshCart } = useStore();

  const [fullName, setFullName] = useState("");
  const [line1, setLine1] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("UAE");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?redirect=/checkout");
    }
  }, [authLoading, user, router]);

  const shippingFee = cart.subtotal >= 150 ? 0 : 25;
  const total = cart.subtotal + shippingFee;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const created = await orderApi.create({ fullName, line1, city, postalCode, country });
      setConfirmedOrder(created);
      await refreshCart();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place order");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      {/* <ShopAnnouncement /> */}
      <SiteHeader />
      <section className="mx-auto w-[calc(100%-38px)] py-12 md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
        <h1 className="mb-8 font-serif text-4xl font-normal tracking-[-1px]">Checkout</h1>

        {authLoading ? (
          <p className="text-xs text-[#77736b]">Loading...</p>
        ) : cart.items.length === 0 ? (
          <div className="py-10">
            <p className="mb-4 text-xs text-[#77736b]">Your bag is empty.</p>
            <Link href="/shop" className="inline-block border border-[#29281f] px-5 py-2.5 text-[10px]">
              Return to shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-xl font-normal">Shipping details</h2>
              <div>
                <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">FULL NAME</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">STREET ADDRESS</label>
                <input
                  type="text"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">CITY</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">POSTAL CODE</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">COUNTRY</label>
                <select
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full border border-[#d4cfc5] bg-[#f7f5ef] px-3 py-3 text-xs outline-none focus:border-[#29281f]"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {error && <p className="text-xs text-[#9b3b2e]">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#29281f] py-4 text-[11px] text-white hover:bg-[#53664e] disabled:opacity-60"
              >
                {submitting ? "Placing order..." : `Place order · ${formatPrice(total)}`}
              </button>
            </form>

            <div className="bg-[#eeece4] p-6">
              <h2 className="mb-4 font-serif text-xl font-normal">Order summary</h2>
              <ul className="space-y-3 border-b border-[#d9d4c9] pb-4">
                {cart.items.map((item) => (
                  <li key={item.id} className="flex justify-between text-xs">
                    <span>
                      {item.name} ({item.color}) × {item.quantity}
                    </span>
                    <span>{formatPrice(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#77736b]">
                  <span>Subtotal</span>
                  <span>{formatPrice(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#77736b]">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? "Complimentary" : formatPrice(shippingFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#d9d4c9] pt-3 text-sm font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {confirmedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#29281f]/45 p-4">
          <div
            className="w-full max-w-[460px] border border-[#d9d4c9] bg-[#f7f5ef] p-7 text-[#29281f] shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-confirmed-heading"
          >
            <p className="mb-2 text-[9px] font-semibold tracking-[1.65px] text-[#53664e]">
              ORDER CONFIRMED
            </p>
            <h2 id="order-confirmed-heading" className="mb-2 font-serif text-3xl font-normal">
              Thank you for your order.
            </h2>
            <p className="mb-5 text-xs text-[#77736b]">
              Order #{confirmedOrder._id.slice(-6).toUpperCase()} has been placed and is being prepared.
            </p>

            <div className="mb-6 space-y-2 border-y border-[#e6e2d9] py-4 text-xs">
              <div className="flex justify-between text-[#77736b]">
                <span>Items ({confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>{formatPrice(confirmedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#77736b]">
                <span>Shipping</span>
                <span>
                  {confirmedOrder.shippingFee === 0
                    ? "Complimentary"
                    : formatPrice(confirmedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 font-medium">
                <span>Total</span>
                <span>{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link
                href={`/orders/${confirmedOrder._id}`}
                className="flex-1 bg-[#29281f] py-3 text-center text-[11px] text-white hover:bg-[#53664e]"
              >
                View order details
              </Link>
              <Link
                href="/shop"
                className="flex-1 border border-[#29281f] py-3 text-center text-[11px] text-[#29281f] hover:bg-[#eeece4]"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}
