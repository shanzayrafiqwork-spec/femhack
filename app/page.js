
import Link from "next/link";

const features = [
  {
    icon: "🛡️",
    title: "Trusted Professionals",
    description:
      "Connect with service providers through a platform designed for reliable service booking.",
  },
  {
    icon: "⚡",
    title: "Easy Booking",
    description:
      "Browse services and submit your booking request in just a few simple steps.",
  },
  {
    icon: "📍",
    title: "Booking Tracking",
    description:
      "Keep track of your booking status from request to service completion.",
  },
  {
    icon: "💳",
    title: "Convenient Payments",
    description:
      "Manage your simulated wallet and keep your payment records organized.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a Service",
    description: "Browse available services and select what you need.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Book a Professional",
    description: "Choose your schedule and submit your booking request.",
    icon: "📅",
  },
  {
    number: "03",
    title: "Track Your Booking",
    description: "Follow your booking status until the service is completed.",
    icon: "✓",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-blue-50 px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold tracking-wider text-blue-700 sm:text-sm">
              YOUR EVERYDAY SERVICES, SIMPLIFIED
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Everyday Services.
              <span className="mt-2 block text-blue-600">
                Made Simple.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Find trusted professionals, book services easily, and manage
              your everyday needs with Sahulat — all in one place.
            </p>

            <div className="mt-9">
              <Link
                href="/register"
                className="inline-block w-full rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-bold text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 sm:w-auto"
              >
                Get Started →
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <span>✓ Easy Booking</span>
              <span>✓ Trusted Providers</span>
              <span>✓ Booking Tracking</span>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-white p-7 shadow-xl sm:p-10">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-4xl">
                🏠
              </div>

              <h2 className="mt-5 text-2xl font-extrabold">
                Welcome to Sahulat
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Your everyday services, all in one convenient platform.
              </p>
            </div>

            <div className="mt-8 rounded-2xl bg-blue-50 p-5">
              <p className="text-sm font-semibold text-blue-700">
                Need a service?
              </p>

              <p className="mt-2 text-xl font-bold text-slate-900">
                We make booking easier.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Sign up with Sahulat and manage your service bookings in one
                convenient place.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <Link
                href="/services"
                className="rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="text-2xl">📅</span>
                <p className="mt-2 text-sm font-bold">Easy Booking</p>
                <span className="mt-1 block text-xs text-blue-600">
                  Get Started →
                </span>
              </Link>

              <Link
                href="/login"
                className="rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50"
              >
                <span className="text-2xl">📍</span>
                <p className="mt-2 text-sm font-bold">Live Updates</p>
                <span className="mt-1 block text-xs text-blue-600">
                  Login →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
            About Sahulat
          </span>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            One Platform for Your Everyday Needs
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            Sahulat connects customers with service professionals through a
            convenient digital platform. From booking a home service to
            managing appointments and payments, we make everyday tasks easier.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE SAHULAT */}
      <section className="bg-slate-50 px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Advantages
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Why Choose Sahulat?
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Everything you need for a simpler service booking experience.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Simple Process
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              How Sahulat Works
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Getting the service you need takes just three simple steps.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{step.icon}</span>

                  <span className="text-3xl font-extrabold text-blue-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold">{step.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-blue-700 px-6 py-14 text-center text-white shadow-xl sm:px-12">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to Make Life Easier?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Join Sahulat and discover a simpler way to manage your everyday
            services.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
          >
            Create Your Account →
          </Link>
        </div>
      </section>
    </div>
  );
}
