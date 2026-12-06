
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [services, setServices] = useState([]);
  const [serviceId, setServiceId] = useState("");
  const [area, setArea] = useState("");
  const [scheduledFor, setScheduledFor] = useState("");
  const [quotedPrice, setQuotedPrice] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setServiceId(searchParams.get("serviceId") || "");
  }, [searchParams]);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await fetch("/api/services");
        const data = await response.json();
        if (data.success) setServices(data.services || []);
      } catch (error) {
        console.error(error);
      }
    }
    loadServices();
  }, []);

  async function handleBooking(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          area,
          scheduledFor,
          quotedPrice: Number(quotedPrice),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Booking failed");
        return;
      }

      setMessage(`Booking successful! Tracking: ${data.booking.trackingNumber}`);
      setTimeout(() => router.push("/dashboard"), 1800);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="font-semibold text-blue-600">SAHULAT BOOKING</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Book a Service</h1>
        <p className="mt-2 text-slate-500">
          Fill in your details to request a trusted professional.
        </p>

        <form onSubmit={handleBooking} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-medium">Select Service</label>
            <select
              required
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3"
            >
              <option value="">Choose a service</option>
              {services.map((service) => (
                <option key={service.service_id} value={service.service_id}>
                  {service.service_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">Your Area</label>
            <input
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Malir, Karachi"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Schedule Date & Time</label>
            <input
              required
              type="datetime-local"
              min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
              value={scheduledFor}
              onChange={(e) => setScheduledFor(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Expected Budget (PKR)</label>
            <input
              required
              type="number"
              min="0"
              value={quotedPrice}
              onChange={(e) => setQuotedPrice(e.target.value)}
              placeholder="e.g. 1500"
              className="w-full rounded-xl border border-slate-300 p-3"
            />
          </div>

          <button
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Confirm Booking"}
          </button>

          {message && (
            <p className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700">
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading booking form...</p>}>
      <BookingForm />
    </Suspense>
  );
}
