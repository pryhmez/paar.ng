type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: 'What is PAAR and why do I need it?',
    a: 'PAAR (Pre-Arrival Assessment Report) is issued by the Nigeria Customs Service as a risk assessment and duty guidance document. It is required for customs clearance before your goods arrive or are released.',
  },
  {
    q: 'How long does PAAR processing take?',
    a: 'Timelines vary, but most requests are processed within a few business days after complete documentation is received. We keep you updated at every step.',
  },
  {
    q: 'Which documents should I upload?',
    a: 'Common documents include invoice, packing list, bill of lading/airway bill, Form M details, and any product-specific certificates (e.g., SONCAP).',
  },
  {
    q: 'Are you working with licensed clearing agents?',
    a: 'Yes. We partner with licensed Nigerian clearing agents who handle submissions and liaise with the relevant authorities on your behalf.',
  },
  {
    q: 'Is my data secure?',
    a: 'We use secure transport (HTTPS) and follow strict access controls. Uploaded documents are only accessible to assigned team members handling your request.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Frequently Asked Questions</h2>
          <p className="mt-3 text-slate-600">Answers to common questions about PAAR and customs clearance in Nigeria.</p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {faqs.map((item) => (
            <details key={item.q} className="group p-5 open:bg-emerald-50/40">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                <span className="text-base font-semibold text-slate-900">{item.q}</span>
                <span className="text-emerald-700">+</span>
              </summary>
              <p className="mt-2 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


