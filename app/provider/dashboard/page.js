
"use client";

import { useEffect, useState } from "react";

const nextStatus = {
  Accepted: "On the way",
  "On the way": "In Progress",
  "In Progress": "Completed",
};

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState("");

  async function loadBookings() {
    try {
      setError("");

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

  useEffect(() => {
    loadBookings();
  }, []);

  async function updateStatus(id, status) {
    try {
      setUpdating(id);
      setError("");

      const response = await fetch(`/api/bookings/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      await loadBookings();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating("");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-blue-600">SAHULAT PROVIDER</p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
              Provider Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your service requests and jobs.
            </p>
          </div>

          <button
            onClick={loadBookings}
            className="rounded-xl border border-blue-200 bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
          >
            Refresh Jobs
          </button>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Total Jobs</p>
            <h2 className="mt-2 text-3xl font-bold">{bookings.length}</h2>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Pending Requests</p>
            <h2 className="mt-2 text-3xl font-bold">
              {bookings.filter((b) => b.status === "Requested").length}
            </h2>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-slate-500">Completed Jobs</p>
            <h2 className="mt-2 text-3xl font-bold">
              {bookings.filter((b) => b.status === "Completed").length}
            </h2>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="py-10 text-center text-slate-500">Loading jobs...</p>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border bg-white p-12 text-center">
            <h2 className="text-xl font-bold text-slate-800">
              No jobs available yet
            </h2>
            <p className="mt-2 text-slate-500">
              New customer requests will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {bookings.map((booking) => {
              const next = nextStatus[booking.status];

              return (
                <div
                  key={booking._id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-bold text-blue-700">
                      {booking.trackingNumber}
                    </span>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-slate-600">
                    <p>
                      <strong className="text-slate-900">Service ID:</strong>{" "}
                      {booking.serviceId}
                    </p>
                    <p>
                      <strong className="text-slate-900">Area:</strong>{" "}
                      {booking.area}
                    </p>
                    <p>
                      <strong className="text-slate-900">Scheduled:</strong>{" "}
                      {new Date(booking.scheduledFor).toLocaleString()}
                    </p>
                    <p>
                      <strong className="text-slate-900">Price:</strong> Rs.{" "}
                      {booking.quotedPrice}
                    </p>
                  </div>

                  <div className="mt-6">
                    {booking.status === "Requested" && !booking.providerId ? (
                      <button
                        disabled={updating === booking._id}
                        onClick={() =>
                          updateStatus(booking._id, "Accepted")
                        }
                        className="w-full rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                      >
                        {updating === booking._id
                          ? "Accepting..."
                          : "Accept Job"}
                      </button>
                    ) : next ? (
                      <button
                        disabled={updating === booking._id}
                        onClick={() => updateStatus(booking._id, next)}
                        className="w-full rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                      >
                        {updating === booking._id
                          ? "Updating..."
                          : `Mark as ${next}`}
                      </button>
                    ) : (
                      <p className="rounded-xl bg-green-50 p-3 text-center font-semibold text-green-700">
                        Job {booking.status}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
