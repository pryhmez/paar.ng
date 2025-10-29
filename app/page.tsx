import Header from './components/Header';
import Hero from './components/Hero';
import TrustSignals from './components/TrustSignals';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import RequestForm from './components/RequestForm';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function JsonLd() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'PAAR Nigeria',
    url: 'https://paar.ng',
    logo: 'https://paar.ng/favicon.ico',
    areaServed: 'NG',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@paar.ng',
      telephone: '+2348012345678',
      areaServed: 'NG',
      availableLanguage: ['en'],
    },
    sameAs: ['https://www.linkedin.com', 'https://twitter.com'],
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is PAAR and why do I need it?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'PAAR (Pre-Arrival Assessment Report) is issued by the Nigeria Customs Service as a risk assessment and duty guidance document. It is required for customs clearance before your goods arrive or are released.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does PAAR processing take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Timelines vary, but most requests are processed within a few business days after complete documentation is received. We keep you updated at every step.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which documents should I upload?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Common documents include invoice, packing list, bill of lading/airway bill, Form M details, and any product-specific certificates (e.g., SONCAP).',
        },
      },
      {
        '@type': 'Question',
        name: 'Are you working with licensed clearing agents?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'Yes. We partner with licensed Nigerian clearing agents who handle submissions and liaise with the relevant authorities on your behalf.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is my data secure?',
        acceptedAnswer: {
          '@type': 'Answer',
          text:
            'We use secure transport (HTTPS) and follow strict access controls. Uploaded documents are only accessible to assigned team members handling your request.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}

function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white/90 backdrop-blur border-t border-slate-200 px-4 py-3 md:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <span className="text-sm text-slate-700">Ready to process your PAAR?</span>
        <a href="#request" className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-white shadow-sm hover:bg-emerald-700 focus-ring">
          Request PAAR
        </a>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustSignals />
        <HowItWorks />
        <Services />
        <RequestForm />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileStickyCta />
      <JsonLd />
    </>
  );
}
