type Service = {
  title: string;
  description: string;
};

const services: Service[] = [
  {
    title: 'PAAR Processing in Nigeria',
    description:
      'Pre-Arrival Assessment Report handling with clear requirements and proactive follow‑ups to help avoid terminal delays.',
  },
  {
    title: 'Form M & SONCAP Support',
    description:
      'Guidance and submission for Form M and SONCAP with practical checklists and review before submission.',
  },
  {
    title: 'Container Clearing Agents',
    description:
      'Work with licensed professionals for customs interactions, terminal handling, and last‑mile clearance.',
  },
  {
    title: 'Trade Data Insights (Coming Soon)',
    description:
      'Analytics to help importers make smarter decisions with trends across HS codes, duties, and timelines.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Our Import Clearance Services</h2>
          <p className="mt-3 text-slate-600">
            Comprehensive services for Nigerian importers — from PAAR to Form M and on-ground container clearing through licensed agents.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => (
            <div key={svc.title} className="card p-0">
              <div className="card-accent" />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">{svc.title}</h3>
                <p className="mt-3 text-slate-600">{svc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


