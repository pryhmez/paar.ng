import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#services', label: 'Services' },
    { href: '#request', label: 'Request PAAR' },
    { href: '#about', label: 'About' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-6 sm:flex sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="paar.ng logo" width={32} height={32} />
            <span className="text-lg font-bold tracking-tight">paar.ng</span>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Footer">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-slate-600 hover:text-emerald-700 focus-ring">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} PAAR Nigeria. All rights reserved. Built with <span aria-label="love" role="img">❤️</span> in Nigeria.
          </p>
          <div className="text-xs text-slate-400">Privacy • Terms • Cookies</div>
        </div>
      </div>
    </footer>
  );
}


