export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Contact Us</h2>
          <p className="mt-3 text-slate-600">Have questions about PAAR or customs clearance? Reach out and we’ll help.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          <a href="mailto:support@paar.ng" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-300 focus-ring">
            <div className="text-sm text-slate-600">Email</div>
            <div className="mt-1 font-semibold text-slate-900">support@paar.ng</div>
          </a>
          <a href="tel:+2348012345678" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-300 focus-ring">
            <div className="text-sm text-slate-600">Phone</div>
            <div className="mt-1 font-semibold text-slate-900">+234 801 234 5678</div>
          </a>
          <a href="https://wa.me/2348012345678" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-emerald-300 focus-ring">
            <div className="text-sm text-slate-600">WhatsApp</div>
            <div className="mt-1 font-semibold text-slate-900">Chat on WhatsApp</div>
          </a>
          <div className="grid grid-cols-2 gap-4">
            <a href="https://www.linkedin.com" className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm hover:border-emerald-300 focus-ring">LinkedIn</a>
            <a href="https://twitter.com" className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm hover:border-emerald-300 focus-ring">Twitter</a>
          </div>
        </div>
      </div>
    </section>
  );
}


