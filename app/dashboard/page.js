
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomerDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBookings() {
      try {
        const response = await fetch("/api/bookings");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load bookings");
        }

        setBookings(data.bookings || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadBookings();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-blue-600">SAHULAT CUSTOMER</p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              My Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your bookings and service requests.
            </p>
          </div>

          <Link
            href="/services"
            className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
          >
            + Book a Service
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Total Bookings</p>
            <h2 className="mt-2 text-3xl font-bold">{bookings.length}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Active Bookings</p>
            <h2 className="mt-2 text-3xl font-bold">
              {bookings.filter((b) =>
                ["Requested", "Accepted", "On the way", "In Progress"].includes(b.status)
              ).length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Completed</p>
            <h2 className="mt-2 text-3xl font-bold">
              {bookings.filter((b) => b.status === "Completed").length}
            </h2>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-slate-900">
            My Bookings
          </h2>

          {loading ? (
            <p className="text-slate-500">Loading bookings...</p>
          ) : error ? (
            <div className="rounded-xl bg-red-50 p-5 text-red-700">
              {error}
            </div>
          ) : bookings.length === 0 ? (
            <div className="rounded-2xl border bg-white p-12 text-center">
              <h3 className="text-xl font-bold">No bookings yet</h3>
              <p className="mt-2 text-slate-500">
                Your service bookings will appear here.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
              >
                Explore Services
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {bookings.map((booking) => (
                <div
                  key={booking._id}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap justify-between gap-3">
                    <h3 className="font-bold text-blue-700">
                      {booking.trackingNumber}
                    </h3>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2 text-sm text-slate-600">
                    <p>Service: {booking.serviceId}</p>
                    <p>Area: {booking.area}</p>
                    <p>
                      Date: {new Date(booking.scheduledFor).toLocaleString()}
                    </p>
                    <p>Price: Rs. {booking.quotedPrice}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
