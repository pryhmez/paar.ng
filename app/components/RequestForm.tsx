"use client";

import { useState, useRef } from 'react';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export default function RequestForm() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const containerNumber = String(data.get('containerNumber') || '').trim();

    if (!name || !email || !phone || !containerNumber) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[+0-9\s-]{7,20}$/.test(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    try {
      setSubmitState('submitting');
      const res = await fetch('/api/request-paar', {
        method: 'POST',
        body: data,
      });
      if (!res.ok) throw new Error('Request failed');
      setSubmitState('success');
      formRef.current?.reset();
    } catch (err) {
      setSubmitState('error');
      setError('Something went wrong. Please try again.');
    }
  }

  return (
    <section id="request" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Request Your PAAR Online</h2>
          <p className="mt-3 text-slate-600">
            Submit your shipment details and upload documents. Our team will process your PAAR and keep you updated.
          </p>
        </div>

        <form ref={formRef} onSubmit={onSubmit} className="mx-auto mt-10 grid max-w-2xl gap-5 card-glass p-6">
          <div className="grid gap-1">
            <label htmlFor="name" className="text-sm font-medium text-slate-700">Name</label>
            <input id="name" name="name" type="text" required className="w-full rounded-md border border-slate-300 px-3 py-2 focus-ring" placeholder="Your full name" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="grid gap-1">
              <label htmlFor="email" className="text-sm font-medium text-slate-700">Email</label>
              <input id="email" name="email" type="email" required className="w-full rounded-md border border-slate-300 px-3 py-2 focus-ring" placeholder="you@company.com" />
            </div>
            <div className="grid gap-1">
              <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone</label>
              <input id="phone" name="phone" type="tel" required className="w-full rounded-md border border-slate-300 px-3 py-2 focus-ring" placeholder="+234 801 234 5678" />
            </div>
          </div>
          <div className="grid gap-1">
            <label htmlFor="containerNumber" className="text-sm font-medium text-slate-700">Container Number</label>
            <input id="containerNumber" name="containerNumber" type="text" required className="w-full rounded-md border border-slate-300 px-3 py-2 focus-ring" placeholder="e.g., MSCU1234567" />
          </div>
          <div className="grid gap-2">
            <label htmlFor="files" className="text-sm font-medium text-slate-700">Upload Documents</label>
            <div className="rounded-md border border-dashed border-slate-300 bg-white/70 px-3 py-6 text-center">
              <input id="files" name="files" type="file" multiple className="block w-full text-sm text-slate-600 file:mr-4 file:rounded file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:text-emerald-700 hover:file:bg-emerald-100 focus-ring" aria-describedby="files-help" />
              <p className="mt-2 text-xs text-slate-500" id="files-help">Accepted: PDF, JPG, PNG, DOCX</p>
            </div>
          </div>

          {error && (
            <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              className="inline-flex items-center rounded-md bg-emerald-600 px-5 py-2.5 text-white shadow-sm hover:bg-emerald-700 transition-colors focus-ring disabled:opacity-60"
              disabled={submitState === 'submitting'}
              aria-live="polite"
            >
              {submitState === 'submitting' ? 'Submitting…' : 'Submit Request'}
            </button>
            <span className="text-xs text-slate-500">Typically responds within 1–2 business days.</span>
          </div>
          <div aria-live="polite" className="sr-only">
            {submitState === 'success' && 'Your PAAR request was submitted successfully.'}
            {submitState === 'error' && 'Submission failed. Please try again.'}
          </div>
        </form>
      </div>
    </section>
  );
}


