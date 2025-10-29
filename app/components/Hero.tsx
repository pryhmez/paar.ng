import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#dcfce7,transparent_60%),radial-gradient(ellipse_at_bottom,#ffffff,transparent_60%)]" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Customs Clearance • Nigeria</span>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              Import Clearance, Simplified for Nigeria’s Businesses
            </span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600">
            Process PAAR, Form M, and other customs documents quickly and securely.
            Work with experienced, licensed agents and track your request from
            submission to issuance — all in one place.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="#request"
              className="inline-flex items-center rounded-md bg-emerald-600 px-6 py-3 text-white shadow-sm hover:bg-emerald-700 transition-colors focus-ring"
            >
              Request PAAR Now
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center rounded-md px-6 py-3 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-50 transition-colors focus-ring"
            >
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


