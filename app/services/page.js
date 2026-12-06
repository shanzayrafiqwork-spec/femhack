
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await fetch("/api/services");
        const data = await response.json();

        if (data.success) {
          setServices(data.services || []);
        }
      } catch (error) {
        console.error("Services load error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-semibold text-blue-600">SAHULAT SERVICES</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            Find the Right Service
          </h1>
          <p className="mt-3 text-slate-600">
            Trusted professionals for your everyday needs.
          </p>
        </div>

        {loading ? (
          <p className="py-16 text-center text-slate-500">
            Loading services...
          </p>
        ) : services.length === 0 ? (
          <p className="py-16 text-center text-slate-500">
            No services available right now.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.service_id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl">
                  🛠️
                </div>

                <p className="text-sm font-semibold text-blue-600">
                  {service.category}
                </p>

                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {service.service_name}
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Starting from Rs.{" "}
                  {Number(service.min_price_pkr).toLocaleString()}
                </p>

                <Link
                  href={`/book?serviceId=${service.service_id}`}
                  className="mt-6 block rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white hover:bg-blue-700"
                >
                  Book This Service
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

