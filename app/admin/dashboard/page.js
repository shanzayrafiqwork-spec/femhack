
"use client";

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const response = await fetch("/api/bookings");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load bookings");
      }

      setBookings(data.bookings || []);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalRevenue = bookings
    .filter((b) => b.status === "Completed")
    .reduce((sum, b) => sum + Number(b.quotedPrice || 0), 0);

  const statuses = [
    "Requested",
    "Accepted",
    "On the way",
    "In Progress",
    "Completed",
    "Cancelled",
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-blue-600">SAHULAT ADMIN PANEL</p>
            <h1 className="mt-2 text-3xl font-extrabold">Admin Dashboard</h1>
            <p className="mt-2 text-slate-500">
              Monitor bookings and platform activity.
            </p>
          </div>

          <button
            onClick={loadData}
            className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white"
          >
            Refresh Data
          </button>
        </div>

        {error && (
          <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Total Bookings", bookings.length],
            ["Requested", bookings.filter(b => b.status === "Requested").length],
            ["Completed", bookings.filter(b => b.status === "Completed").length],
            ["Simulated Revenue", `Rs. ${totalRevenue.toLocaleString()}`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <h2 className="mt-3 text-2xl font-extrabold">{value}</h2>
            </div>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold">Bookings by Status</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {statuses.map(status => (
              <div key={status} className="rounded-xl border bg-white p-5">
                <p className="text-slate-500">{status}</p>
                <h3 className="mt-2 text-2xl font-bold">
                  {bookings.filter(b => b.status === status).length}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold">Recent Bookings</h2>

          {loading ? (
            <p>Loading...</p>
          ) : bookings.length === 0 ? (
            <p className="rounded-xl bg-white p-8 text-slate-500">
              No bookings available.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-4">Tracking ID</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Area</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b._id} className="border-t">
                      <td className="p-4 font-semibold">{b.trackingNumber}</td>
                      <td className="p-4">{b.serviceId}</td>
                      <td className="p-4">{b.area}</td>
                      <td className="p-4">Rs. {b.quotedPrice}</td>
                      <td className="p-4">{b.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
