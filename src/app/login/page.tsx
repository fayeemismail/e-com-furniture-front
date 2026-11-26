"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import { PageLoader } from "@/components/ui/page-loader";
import { useStore } from "@/context/store-context";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/shop";
  const { user, authLoading, login, register, logout } = useStore();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace(redirectTo);
    }
  }, [authLoading, user, redirectTo, router]);

  if (authLoading || user) {
    return <PageLoader label="Redirecting..." />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const signedInUser =
        mode === "login"
          ? await login(email, password)
          : await register(name, email, password);

      if (signedInUser.role === "admin") {
        await logout();
        setError("Admin accounts must sign in through the Admin Portal.");
        return;
      }

      router.replace(redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-[min(100%-38px,440px)] py-16 md:py-24">
      <p className="mb-3 text-[9px] font-semibold tracking-[1.65px] text-[#89857c]">HEARTH & HAVEN ACCOUNT</p>
      <h1 className="mb-6 font-serif text-4xl font-normal tracking-[-1px]">
        {mode === "login" ? "Welcome back." : "Create an account."}
      </h1>

      <div className="mb-6 flex border-b border-[#d9d4c9] text-xs">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
          }}
          className={`border-b-2 pb-2.5 pr-6 ${mode === "login" ? "border-[#29281f] text-[#29281f]" : "border-transparent text-[#77736b]"}`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setError(null);
          }}
          className={`border-b-2 pb-2.5 px-6 ${mode === "register" ? "border-[#29281f] text-[#29281f]" : "border-transparent text-[#77736b]"}`}
        >
          Create account
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <div>
            <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">FULL NAME</label>
            <input
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
            />
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">EMAIL</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 text-xs outline-none focus:border-[#29281f]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] tracking-[1px] text-[#77736b]">PASSWORD</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#d4cfc5] bg-transparent px-3 py-3 pr-10 text-xs outline-none focus:border-[#29281f]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 border-0 bg-transparent p-0 text-[#77736b] hover:text-[#29281f]"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>

        {error && <p className="text-xs text-[#9b3b2e]">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#29281f] py-3.5 text-[11px] text-white hover:bg-[#53664e] disabled:opacity-60"
        >
          {submitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
    </section>
  );
}

export default function LoginPage() {
  return (
    <main>
      <ShopAnnouncement />
      <SiteHeader />
      <Suspense fallback={<div className="py-20 text-center text-xs text-[#77736b]">Loading...</div>}>
        <LoginForm />
      </Suspense>
      <SiteFooter />
    </main>
  );
}
