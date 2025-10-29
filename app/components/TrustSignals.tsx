export default function TrustSignals() {
  const stats = [
    { label: 'Typical PAAR turnaround', value: '2–5 days' },
    { label: 'Coverage', value: 'All major ports in Nigeria' },
    { label: 'Security', value: 'Encrypted uploads, access‑controlled' },
  ];

  const badges = [
    { label: 'Licensed agents', color: 'bg-emerald-50 text-emerald-700 ring-emerald-200' },
    { label: 'Secure uploads', color: 'bg-sky-50 text-sky-700 ring-sky-200' },
    { label: 'Status tracking', color: 'bg-amber-50 text-amber-700 ring-amber-200' },
  ];

  return (
    <section aria-label="Trust & compliance" className="py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {badges.map((b) => (
            <span key={b.label} className={`inline-flex items-center rounded-full px-3 py-1 text-sm ring-1 ${b.color}`}>
              {b.label}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="card p-0 text-center">
              <div className="card-accent" />
              <div className="p-4">
                <div className="text-sm text-slate-600">{s.label}</div>
                <div className="mt-1 text-xl font-semibold text-slate-900">{s.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


