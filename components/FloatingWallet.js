
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingWallet() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();

        setLoggedIn(
          res.ok &&
          data.success &&
          data.user?.role === "customer"
        );
      } catch {
        setLoggedIn(false);
      }
    }

    checkAuth();
  }, []);

  if (!loggedIn) return null;

  return (
    <Link
      href="/wallet"
      aria-label="Open My Wallet"
      className="fixed bottom-7 right-7 z-[100] flex items-center gap-3 rounded-full bg-blue-700 px-5 py-4 font-bold text-white shadow-2xl transition hover:scale-105 hover:bg-blue-800"
    >
      <span className="text-2xl">💳</span>
      <span>My Wallet</span>
    </Link>
  );
}
