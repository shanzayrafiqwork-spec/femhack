

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dashboardLink, setDashboardLink] = useState("/login");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    async function checkUser() {
      try {
        const response = await fetch("/api/auth/me");
        const data = await response.json();

        if (response.ok && data.success && data.user) {
          setLoggedIn(true);
          setDashboardLink(
            data.user.role === "admin"
              ? "/admin/dashboard"
              : data.user.role === "provider"
                ? "/provider/dashboard"
                : "/dashboard"
          );
        } else {
          setLoggedIn(false);
          setDashboardLink("/login");
        }
      } catch {
        setLoggedIn(false);
        setDashboardLink("/login");
      }
    }

    checkUser();
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  async function handleLogout() {
    try {
      setLoggingOut(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setLoggedIn(false);
      setDashboardLink("/login");
      setMenuOpen(false);

      router.push("/login");
      router.refresh();
    } catch (error) {
      alert("Logout nahi ho saka. Dobara try karein.");
    } finally {
      setLoggingOut(false);
    }
  }

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Book Now", href: "/book" },
    { name: "Dashboard", href: dashboardLink },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-2xl text-white shadow-md">
            🏠
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Sahulat<span className="text-blue-600">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                pathname === link.href
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {loggedIn ? (
            <>
              <Link
                href={dashboardLink}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                My Account
              </Link>

              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-4 py-3 text-sm font-semibold">
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-2xl md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700"
              >
                {link.name}
              </Link>
            ))}

            {loggedIn ? (
              <>
                <Link
                  href={dashboardLink}
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center font-bold text-white"
                >
                  My Account
                </Link>

                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="rounded-xl border border-red-200 px-4 py-3 text-center font-bold text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  className="rounded-xl border border-slate-200 px-4 py-3 text-center font-bold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-blue-600 px-4 py-3 text-center font-bold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
