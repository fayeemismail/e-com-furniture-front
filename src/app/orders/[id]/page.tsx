"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { OrderStatusBadge, OrderStatusTracker } from "@/components/orders/order-status-badge";
import { PageLoader } from "@/components/ui/page-loader";
import { useStore } from "@/context/store-context";
import { orderApi } from "@/lib/api";
import { formatPrice } from "@/data/catalog";
import type { Order } from "@/types/catalog";

export default function OrderDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user, authLoading } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(`/orders/${params.id}`)}`);
      return;
    }

    orderApi
      .getById(params.id)
      .then(setOrder)
      .catch((err) => setError(err instanceof Error ? err.message : "Order not found"))
      .finally(() => setLoading(false));
  }, [authLoading, user, params.id, router]);

  return (
    <main>
      <ShopAnnouncement />
      <SiteHeader />
      <section className="mx-auto w-[calc(100%-38px)] py-10 md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
        <Link href="/profile" className="mb-6 inline-block text-[10px] text-[#77736b] hover:text-[#29281f]">
          ← Back to profile & orders
        </Link>

        {loading || authLoading ? (
          <PageLoader label="Loading order..." />
        ) : error || !order ? (
          <div className="border border-[#e6e2d9] py-12 text-center">
            <p className="mb-4 text-xs text-[#77736b]">{error || "Order not found"}</p>
            <Link href="/profile" className="inline-block border border-[#29281f] px-5 py-2.5 text-[10px]">
              Return to profile
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e6e2d9] pb-6">
              <div>
                <p className="mb-2 text-[9px] font-semibold tracking-[1.65px] text-[#89857c]">
                  ORDER DETAILS
                </p>
                <h1 className="m-0 font-serif text-4xl font-normal tracking-[-1px]">
                  Order #{order._id.slice(-6).toUpperCase()}
                </h1>
                <p className="mt-2 text-xs text-[#77736b]">
                  Placed on{" "}
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>

            <OrderStatusTracker status={order.status} />

            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="space-y-4">
                <h2 className="font-serif text-xl font-normal">Items</h2>
                <ul className="divide-y divide-[#e6e2d9] border-y border-[#e6e2d9]">
                  {order.items.map((item, idx) => (
                    <li key={`${item.productId}-${idx}`} className="flex items-center gap-4 py-4">
                      <div
                        className="h-20 w-16 shrink-0 bg-[#e5e0d6] bg-cover bg-center"
                        style={{ backgroundImage: `url('${item.image}')` }}
                      />
                      <div className="flex-1">
                        <p className="font-serif text-base">{item.name}</p>
                        <p className="mt-0.5 text-[11px] text-[#77736b]">
                          {item.color} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs">{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6 bg-[#eeece4] p-6">
                <div>
                  <h2 className="mb-2 font-serif text-xl font-normal">Shipping address</h2>
                  <p className="text-xs leading-relaxed text-[#77736b]">
                    {order.shippingAddress.fullName}
                    <br />
                    {order.shippingAddress.line1}
                    <br />
                    {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                    <br />
                    {order.shippingAddress.country}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[#d9d4c9] pt-4 text-xs">
                  <div className="flex justify-between text-[#77736b]">
                    <span>Subtotal</span>
                    <span>{formatPrice(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#77736b]">
                    <span>Shipping</span>
                    <span>
                      {order.shippingFee === 0 ? "Complimentary" : formatPrice(order.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#d9d4c9] pt-3 text-sm font-medium">
                    <span>Total</span>
                    <span>{formatPrice(order.total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
