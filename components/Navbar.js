
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [dashboardLink, setDashboardLink] = useState("/login");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    async function checkUser() {
      try {
        const response = await fetch("/api/auth/me");
        const data = await response.json();

        if (response.ok && data.success && data.user) {
          setLoggedIn(true);

          if (data.user.role === "admin") {
            setDashboardLink("/admin/dashboard");
          } else if (data.user.role === "provider") {
            setDashboardLink("/provider/dashboard");
          } else {
            setDashboardLink("/dashboard");
          }
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
      }
    }

    checkUser();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">

        <Link href="/" className="text-2xl font-extrabold text-blue-700">
          Sahulat<span className="text-slate-900">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/services" className="hover:text-blue-600">Services</Link>
          <Link href="/book" className="hover:text-blue-600">Book Now</Link>
          <Link href={dashboardLink} className="hover:text-blue-600">
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {loggedIn ? (
            <Link
              href={dashboardLink}
              className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              My Account
            </Link>
          ) : (
            <>
              <Link href="/login" className="font-semibold text-slate-700 hover:text-blue-600">
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

      </nav>
    </header>
  );
}
