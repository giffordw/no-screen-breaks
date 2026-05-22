"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getFavorites } from "@/lib/localStorage";

export function NavBar() {
  const pathname = usePathname();
  const [favCount, setFavCount] = useState(0);

  useEffect(() => {
    setFavCount(getFavorites().length);
    const handler = () => setFavCount(getFavorites().length);
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [pathname]);

  return (
    <nav className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <Link href="/" className="text-lg font-bold text-indigo-600 tracking-tight">
        No Screen Breaks
      </Link>
      <Link
        href="/favorites"
        className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill={pathname === "/favorites" ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
        Favorites
        {favCount > 0 && (
          <span className="bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {favCount}
          </span>
        )}
      </Link>
    </nav>
  );
}
