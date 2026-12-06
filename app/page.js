
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="min-h-[85vh] bg-gradient-to-br from-blue-50 via-white to-sky-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:min-h-[85vh] md:grid-cols-2">

          <div>
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              WELCOME TO SAHULAT
            </span>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Everyday Services,
              <span className="block text-blue-600">
                Made Simple.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Your trusted platform for everyday home services.
              Find skilled professionals, book services easily
              and manage everything in one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="rounded-xl bg-blue-600 px-8 py-4 font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                Explore Services →
              </Link>

              <Link
                href="/register"
                className="rounded-xl border border-slate-300 bg-white px-8 py-4 font-bold text-slate-700 hover:border-blue-500"
              >
                Join Sahulat
              </Link>
            </div>

            <div className="mt-12 flex gap-10">
              <div>
                <h3 className="text-3xl font-extrabold text-slate-900">17+</h3>
                <p className="text-sm text-slate-500">Services</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-900">180+</h3>
                <p className="text-sm text-slate-500">Professionals</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-900">1200+</h3>
                <p className="text-sm text-slate-500">Customers</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-blue-600 p-3 shadow-2xl shadow-blue-200">
            <div className="flex min-h-[400px] flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-blue-500 to-indigo-800 p-9 text-white">
              <div className="text-8xl">🏡</div>

              <div>
                <p className="font-semibold tracking-widest text-blue-100">
                  YOUR EVERYDAY PARTNER
                </p>

                <h2 className="mt-4 text-4xl font-extrabold">
                  One Platform.
                  <br />
                  Every Solution.
                </h2>

                <p className="mt-5 leading-7 text-blue-100">
                  Making your everyday life easier with reliable
                  home service professionals.
                </p>
              </div>

              <div className="mt-8 rounded-xl bg-white/15 p-4">
                ✓ Trusted Service Professionals
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SAHULAT */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-bold tracking-widest text-blue-600">
            ABOUT SAHULAT
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-slate-900">
            Making Everyday Life Easier
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-500">
            Sahulat connects customers with service professionals
            through one convenient platform. From booking to tracking,
            we make managing everyday services simple and accessible.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-block font-bold text-blue-600 hover:text-blue-800"
          >
            Discover Our Services →
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-bold tracking-widest text-blue-600">
              SIMPLE & EASY
            </p>

            <h2 className="mt-4 text-4xl font-extrabold text-slate-900">
              How Sahulat Works
            </h2>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {[
              ["01", "Choose a Service", "Explore the services you need."],
              ["02", "Book Online", "Select your area and preferred time."],
              ["03", "Track Your Booking", "Follow your service progress."],
            ].map(([number, title, description]) => (
              <div key={number} className="rounded-2xl border bg-white p-8">
                <p className="text-4xl font-extrabold text-blue-200">
                  {number}
                </p>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-700 px-8 py-16 text-center text-white">
          <h2 className="text-4xl font-extrabold">
            Need a Service Today?
          </h2>

          <p className="mt-5 text-blue-100">
            Find the right professional with Sahulat.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-700 hover:bg-blue-50"
          >
            Browse Services →
          </Link>
        </div>
      </section>
    </main>
  );
}
