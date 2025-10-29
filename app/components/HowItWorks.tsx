export default function HowItWorks() {
  const steps = [
    {
      title: 'Upload Documents',
      description:
        'Securely upload your invoice, packing list, Form M, and other import documents. Your files are handled confidentially and kept safe.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-emerald-700"><path d="M12 16.5a.75.75 0 01-.75-.75V9.56l-2.22 2.22a.75.75 0 11-1.06-1.06l3.5-3.5a.75.75 0 011.06 0l3.5 3.5a.75.75 0 11-1.06 1.06L12.75 9.56v6.19a.75.75 0 01-.75.75z" /><path d="M3 12a9 9 0 1118 0 9 9 0 01-18 0zm9-7.5a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" /></svg>
      ),
    },
    {
      title: 'We Prepare & Submit',
      description:
        'Licensed Nigerian clearing agents prepare your request, submit where required, and coordinate follow‑ups to reduce delays.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-emerald-700"><path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM7.5 12.75A.75.75 0 018.25 12h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75z" /></svg>
      ),
    },
    {
      title: 'Track Your Status',
      description:
        'Get updates as your PAAR is processed. Stay informed from submission to issuance, with clear timelines and next steps.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-emerald-700"><path fillRule="evenodd" d="M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5zM12.75 7.5a.75.75 0 00-1.5 0v5.25c0 .199.079.39.22.53l3 3a.75.75 0 101.06-1.06l-2.78-2.78V7.5z" clipRule="evenodd" /></svg>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">How paar.ng Works</h2>
          <p className="mt-3 text-slate-600">
            Our platform combines AI-powered document extraction with licensed Nigerian clearing agents to simplify customs clearance.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.title} className="card p-0">
              <div className="card-accent" />
              <div className="p-6">
                <div className="flex items-center gap-3">
                  {step.icon}
                  <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                </div>
                <p className="mt-3 text-slate-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


