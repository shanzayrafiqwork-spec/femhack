
"use client";

import { useEffect, useState } from "react";

export default function WalletPage() {
  const [balance, setBalance] = useState(0);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadWallet() {
    try {
      const walletRes = await fetch("/api/wallet");
      const walletData = await walletRes.json();

      if (!walletRes.ok) throw new Error(walletData.message);

      setBalance(walletData.balance || 0);

      const paymentRes = await fetch("/api/payments");
      const paymentData = await paymentRes.json();

      if (paymentRes.ok) {
        setPayments(paymentData.payments || []);
      }
    } catch (err) {
      setError(err.message || "Unable to load wallet");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWallet();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-5xl">
        <p className="font-bold text-blue-600">SAHULAT ACCOUNT</p>
        <h1 className="mt-2 text-3xl font-extrabold">My Wallet</h1>
        <p className="mt-2 text-slate-500">
          Manage your simulated wallet and payment receipts.
        </p>

        {error && (
          <p className="mt-5 rounded-xl bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        <div className="mt-8 rounded-3xl bg-blue-700 p-8 text-white shadow-xl">
          <p className="text-blue-100">Available Balance</p>
          <h2 className="mt-3 text-4xl font-extrabold">
            Rs. {Number(balance).toLocaleString()}
          </h2>
          <p className="mt-5 text-sm text-blue-100">
            Sahulat Simulated Wallet
          </p>
          <button
            onClick={loadWallet}
            className="mt-6 rounded-xl bg-white px-5 py-3 font-bold text-blue-700"
          >
            Refresh Balance
          </button>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Payment History</h2>

          {loading ? (
            <p className="mt-5">Loading payments...</p>
          ) : payments.length === 0 ? (
            <div className="mt-5 rounded-2xl border bg-white p-8 text-slate-500">
              No payments found yet.
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {payments.map((payment) => (
                <div
                  key={payment._id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-white p-5"
                >
                  <div>
                    <h3 className="font-bold">
                      {payment.transactionId}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Booking: {payment.bookingId}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      {new Date(payment.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold">
                      Rs. {Number(payment.amount).toLocaleString()}
                    </p>
                    <span className="text-sm font-semibold text-green-600">
                      {payment.status}
                    </span>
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
