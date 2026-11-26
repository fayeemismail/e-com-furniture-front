"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/store-context";
import { formatPrice } from "@/data/catalog";

const MAX_ITEM_QUANTITY = 5;

export function BagDrawer() {
  const { user, cart, isBagOpen, setIsBagOpen, updateCartQuantity, removeCartItem } = useStore();
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  if (!isBagOpen) return null;

  const remainingForFreeShipping = Math.max(0, 150 - cart.subtotal);
  const hasStockIssue = cart.items.some(
    (item) => item.stock <= 0 || item.quantity > item.stock
  );

  async function handleQuantityChange(itemId: string, nextQty: number) {
    setError(null);
    setUpdatingId(itemId);
    try {
      if (nextQty >= 1) {
        await updateCartQuantity(itemId, nextQty);
      } else {
        await removeCartItem(itemId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update bag");
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleRemove(itemId: string) {
    setError(null);
    setUpdatingId(itemId);
    try {
      await removeCartItem(itemId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not remove item");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#29281f]/35" onClick={() => setIsBagOpen(false)}>
      <aside
        className="flex h-full w-full max-w-[420px] flex-col justify-between bg-[#f7f5ef] p-6 text-[#29281f] shadow-xl"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping bag"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#e6e2d9] pb-4">
            <h2 className="m-0 font-serif text-2xl font-normal">Your bag ({cart.itemCount})</h2>
            <button
              type="button"
              onClick={() => setIsBagOpen(false)}
              className="border-0 bg-transparent text-xs tracking-[1px] text-[#77736b] hover:text-[#29281f]"
            >
              CLOSE
            </button>
          </div>

          {error && (
            <p className="mt-3 border border-[#9b3b2e]/30 bg-[#9b3b2e]/10 px-3 py-2 text-[11px] text-[#9b3b2e]">
              {error}
            </p>
          )}

          {!user ? (
            <div className="py-12 text-center">
              <p className="mb-5 text-xs text-[#77736b]">Sign in to save items to your bag and place orders.</p>
              <Link
                href="/login"
                onClick={() => setIsBagOpen(false)}
                className="inline-block bg-[#29281f] px-6 py-3 text-[11px] text-white hover:bg-[#53664e]"
              >
                Sign in or create account
              </Link>
            </div>
          ) : cart.items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="mb-5 text-xs text-[#77736b]">Your shopping bag is currently empty.</p>
              <Link
                href="/shop"
                onClick={() => setIsBagOpen(false)}
                className="inline-block border border-[#29281f] px-5 py-2.5 text-[10px] hover:bg-[#29281f] hover:text-white"
              >
                Explore the collection
              </Link>
            </div>
          ) : (
            <ul className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto pr-1">
              {cart.items.map((item) => {
                const isUpdating = updatingId === item.id;
                const maxAllowed = Math.min(MAX_ITEM_QUANTITY, item.stock);
                const atMax = item.quantity >= maxAllowed;
                return (
                  <li key={item.id} className="flex gap-3 border-b border-[#e6e2d9] pb-4">
                    <div
                      className="h-20 w-16 shrink-0 bg-[#e5e0d6] bg-cover bg-center"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setIsBagOpen(false)}
                            className="font-serif text-sm hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-[10px] text-[#77736b]">{item.color}</p>
                          {item.stock <= 0 ? (
                            <p className="mt-0.5 text-[10px] text-[#9b3b2e]">Out of stock — remove to checkout</p>
                          ) : item.quantity > item.stock ? (
                            <p className="mt-0.5 text-[10px] text-[#9b3b2e]">Only {item.stock} left in stock</p>
                          ) : null}
                        </div>
                        <span className="text-xs">{formatPrice(item.lineTotal)}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center border border-[#d4cfc5]">
                          <button
                            type="button"
                            disabled={isUpdating}
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="px-2.5 py-1 text-xs hover:bg-[#eeece4] disabled:opacity-40"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="px-2.5 text-[11px]">{item.quantity}</span>
                          <button
                            type="button"
                            disabled={isUpdating || atMax}
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            title={atMax ? `Maximum ${MAX_ITEM_QUANTITY} per item` : undefined}
                            className="px-2.5 py-1 text-xs hover:bg-[#eeece4] disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => handleRemove(item.id)}
                          className="border-0 bg-transparent text-[10px] text-[#77736b] underline hover:text-[#29281f] disabled:opacity-40"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {user && cart.items.length > 0 && (
          <div className="border-t border-[#e6e2d9] pt-4">
            <p className="mb-3 text-[10px] text-[#77736b]">
              {remainingForFreeShipping === 0
                ? "You qualify for complimentary shipping."
                : `Add ${formatPrice(remainingForFreeShipping)} more for complimentary shipping.`}
            </p>
            <div className="mb-4 flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatPrice(cart.subtotal)}</span>
            </div>
            {hasStockIssue ? (
              <p className="w-full bg-[#9b968d] py-3.5 text-center text-[11px] text-white">
                Adjust out-of-stock items to checkout
              </p>
            ) : (
              <Link
                href="/checkout"
                onClick={() => setIsBagOpen(false)}
                className="block w-full bg-[#29281f] py-3.5 text-center text-[11px] text-white hover:bg-[#53664e]"
              >
                Proceed to checkout
              </Link>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
