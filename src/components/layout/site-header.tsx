"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BagIcon, SearchIcon, UserIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/data/site-content";
import { useStore } from "@/context/store-context";

export function SiteHeader() {
  const router = useRouter();
  const { user, cart, setIsBagOpen, logout } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : "/shop");
  }

  async function handleLogout() {
    setProfileOpen(false);
    await logout();
    router.push("/shop");
  }

  return (
    <header className="mx-auto w-[calc(100%-38px)] border-b border-[#e6e2d9] md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
      <div className="grid h-[70px] grid-cols-2 items-center md:h-[84px] md:grid-cols-3">
        <Logo />
        <nav
          className="hidden items-center justify-center gap-[34px] text-[10px] md:flex"
          aria-label={navigation.shop.map((item) => item.label).join(", ")}
        >
          {navigation.shop.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-4 md:gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="flex items-center border-0 bg-transparent p-0"
            aria-label={navigation.searchLabel}
          >
            <SearchIcon />
          </button>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center border-0 bg-transparent p-0"
              aria-label="Account menu"
              aria-expanded={profileOpen}
            >
              <UserIcon />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full z-40 mt-3 w-48 border border-[#e6e2d9] bg-[#f7f5ef] py-2 shadow-md">
                {user ? (
                  <>
                    <div className="border-b border-[#e6e2d9] px-4 py-2">
                      <p className="truncate text-[11px] font-medium text-[#29281f]">{user.name}</p>
                      <p className="truncate text-[10px] text-[#77736b]">{user.email}</p>
                    </div>
                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="block px-4 py-2 text-[11px] text-[#29281f] hover:bg-[#eeece4]"
                    >
                      Profile & orders
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="block w-full border-0 bg-transparent px-4 py-2 text-left text-[11px] text-[#77736b] hover:bg-[#eeece4] hover:text-[#29281f]"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-2 text-[11px] text-[#29281f] hover:bg-[#eeece4]"
                  >
                    Sign in / Register
                  </Link>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="flex items-center gap-1.5 border-0 bg-transparent p-0 text-[10px]"
            aria-label={`Shopping bag, ${cart.itemCount} items`}
          >
            <BagIcon />
            <span>{cart.itemCount}</span>
          </button>
          <button
            type="button"
            className="ml-px flex flex-col gap-[5px] border-0 bg-transparent p-0 md:hidden"
            aria-label={navigation.menuLabel}
          >
            <span className="h-px w-[17px] bg-[#29281f]" />
            <span className="h-px w-[17px] bg-[#29281f]" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <form onSubmit={handleSearch} className="flex items-center gap-2 border-t border-[#e6e2d9] py-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sofas, chairs, travertine..."
            className="flex-1 border border-[#d4cfc5] bg-transparent px-3 py-2 text-xs outline-none focus:border-[#29281f]"
            autoFocus
          />
          <button
            type="submit"
            className="bg-[#29281f] px-4 py-2 text-[10px] text-white hover:bg-[#53664e]"
          >
            Search
          </button>
        </form>
      )}
    </header>
  );
}
