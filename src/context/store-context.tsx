"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { authApi, cartApi } from "@/lib/api";
import type { AuthUser, CartState } from "@/types/catalog";

const EMPTY_CART: CartState = { items: [], itemCount: 0, subtotal: 0 };

type StoreContextValue = {
  user: AuthUser | null;
  cart: CartState;
  authLoading: boolean;
  isBagOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (name: string, email: string, password: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, color: string, quantity?: number) => Promise<void>;
  updateCartQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeCartItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [cart, setCart] = useState<CartState>(EMPTY_CART);
  const [authLoading, setAuthLoading] = useState(true);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const nextCart = await cartApi.get();
      setCart(nextCart);
    } catch {
      setCart(EMPTY_CART);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const currentUser = await authApi.me();
        if (!active) return;
        if (currentUser.role === "admin") {
          setUser(null);
          setCart(EMPTY_CART);
          return;
        }
        setUser(currentUser);
        const currentCart = await cartApi.get();
        if (active) setCart(currentCart);
      } catch {
        if (active) {
          setUser(null);
          setCart(EMPTY_CART);
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    })();

    function handleUnauthorized() {
      setUser(null);
      setCart(EMPTY_CART);
    }

    window.addEventListener("store:unauthorized", handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener("store:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const loggedInUser = await authApi.login(email, password);
      if (loggedInUser.role === "admin") {
        await authApi.logout();
        throw new Error("Admin accounts must sign in through the Admin Portal.");
      }
      setUser(loggedInUser);
      await refreshCart();
      return loggedInUser;
    },
    [refreshCart]
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const newUser = await authApi.register(name, email, password);
      setUser(newUser);
      setCart(EMPTY_CART);
      return newUser;
    },
    []
  );

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
    setCart(EMPTY_CART);
    setIsBagOpen(false);
  }, []);

  const addToCart = useCallback(async (productId: string, color: string, quantity = 1) => {
    const nextCart = await cartApi.addItem(productId, color, quantity);
    setCart(nextCart);
    setIsBagOpen(true);
  }, []);

  const updateCartQuantity = useCallback(async (itemId: string, quantity: number) => {
    const nextCart = await cartApi.updateItem(itemId, quantity);
    setCart(nextCart);
  }, []);

  const removeCartItem = useCallback(async (itemId: string) => {
    const nextCart = await cartApi.removeItem(itemId);
    setCart(nextCart);
  }, []);

  const clearCart = useCallback(async () => {
    const nextCart = await cartApi.clear();
    setCart(nextCart);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        user,
        cart,
        authLoading,
        isBagOpen,
        setIsBagOpen,
        login,
        register,
        logout,
        refreshCart,
        addToCart,
        updateCartQuantity,
        removeCartItem,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
