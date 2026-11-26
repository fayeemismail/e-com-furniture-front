"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { useStore } from "@/context/store-context";
import { orderApi } from "@/lib/api";
import { formatPrice } from "@/data/catalog";
import type { Order } from "@/types/catalog";

export default function ProfilePage() {
  const router = useRouter();
  const { user, authLoading, logout } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.replace("/login?redirect=/profile");
      return;
    }

    orderApi
      .list()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  }, [authLoading, user, router]);

  async function handleSignOut() {
    await logout();
    router.push("/shop");
  }

  return (
    <main>
      {/* <ShopAnnouncement /> */}
      <SiteHeader />
      <section className="mx-auto w-[calc(100%-38px)] py-12 md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
        {authLoading || !user ? (
          <p className="text-xs text-[#77736b]">Loading profile...</p>
        ) : (
          <div className="space-y-12">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e6e2d9] pb-8">
              <div>
                <p className="mb-2 text-[9px] font-semibold tracking-[1.65px] text-[#89857c]">
                  YOUR ACCOUNT
                </p>
                <h1 className="m-0 font-serif text-4xl font-normal tracking-[-1px]">
                  {user.name}
                </h1>
                <p className="mt-2 text-xs text-[#77736b]">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="border border-[#29281f] bg-transparent px-5 py-2.5 text-[10px] text-[#29281f] hover:bg-[#29281f] hover:text-white"
              >
                Sign out
              </button>
            </div>

            <div>
              <h2 className="mb-6 font-serif text-2xl font-normal">Order history</h2>

              {ordersLoading ? (
                <p className="text-xs text-[#77736b]">Loading orders...</p>
              ) : orders.length === 0 ? (
                <div className="border border-[#e6e2d9] py-12 text-center">
                  <p className="mb-4 text-xs text-[#77736b]">You have not placed any orders yet.</p>
                  <Link
                    href="/shop"
                    className="inline-block border border-[#29281f] px-5 py-2.5 text-[10px] hover:bg-[#29281f] hover:text-white"
                  >
                    Explore the collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order._id} className="border border-[#d9d4c9] p-6">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#e6e2d9] pb-3 text-xs">
                        <span className="font-medium">
                          Order #{order._id.slice(-6).toUpperCase()}
                        </span>
                        <span className="text-[#77736b]">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        <OrderStatusBadge status={order.status} />
                        <span>{formatPrice(order.total)}</span>
                      </div>

                      <ul className="mb-4 space-y-2 text-xs text-[#77736b]">
                        {order.items.map((item, idx) => (
                          <li key={`${item.productId}-${idx}`} className="flex justify-between">
                            <span>
                              {item.name} · {item.color} × {item.quantity}
                            </span>
                            <span>{formatPrice(item.price * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e6e2d9] pt-3 text-[11px] text-[#77736b]">
                        <span>
                          Ship to: {order.shippingAddress.fullName}, {order.shippingAddress.line1},{" "}
                          {order.shippingAddress.city}
                        </span>
                        <div className="flex items-center gap-4">
                          <span>
                            Shipping:{" "}
                            {order.shippingFee === 0
                              ? "Complimentary"
                              : formatPrice(order.shippingFee)}
                          </span>
                          <Link
                            href={`/orders/${order._id}`}
                            className="text-[#29281f] underline hover:text-[#53664e]"
                          >
                            View details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
