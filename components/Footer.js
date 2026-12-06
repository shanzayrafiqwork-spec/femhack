
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

        <div>
          <h2 className="text-3xl font-extrabold text-blue-400">
            Sahulat.
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
            Your everyday services, made simple. Connect with trusted
            professionals and make life easier.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/book">Book Now</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Your Account</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/login">Login</Link>
            <Link href="/register">Create Account</Link>
            <Link href="/dashboard">Customer Dashboard</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Our Platform</h3>
          <p className="mt-5 text-sm leading-7 text-slate-400">
            Trusted home services.
            <br />
            Easy online booking.
            <br />
            Real-time booking management.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-slate-800 pt-7 text-center text-sm text-slate-500">
        © 2026 Sahulat. All rights reserved.
      </div>
    </footer>
  );
}
