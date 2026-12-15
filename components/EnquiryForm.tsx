'use client';

import { useState, type FormEvent } from 'react';
import { site } from '../lib/site';
import { grades } from '../lib/fees';
import { ArrowRight, Check, Phone } from './Icons';


type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error';

const field =
  'w-full rounded-md border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/35 outline-none transition focus:border-ink focus:ring-4 focus:ring-gold/25';
const label = 'mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted';

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [parentName, setParentName] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setParentName(data.parentName ?? '');

    // No endpoint configured yet → hand the enquiry to the parent's email app so it is never lost.
    if (!site.enquiryEndpoint) {
      const body = [
        `Parent / guardian: ${data.parentName}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Child: ${data.childName}`,
        `Grade applying for: ${data.grade} (${site.academicYear})`,
        data.message ? `\nMessage: ${data.message}` : '',
      ].join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Admission enquiry ${site.academicYear} – ${data.childName}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, school: site.fullName, academicYear: site.academicYear, source: 'website' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent' || status === 'mailto') {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center md:p-14">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf-green/15 text-leaf-green">
          <Check className="h-8 w-8" />
        </div>
        <h3 className="mt-6 text-3xl font-medium tracking-tight">
          {status === 'sent' ? `Thank you${parentName ? `, ${parentName}` : ''}!` : 'Almost there'}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {status === 'sent'
            ? 'Your enquiry has reached our admissions team. We will be in touch shortly.'
            : 'Your email app has opened with your details filled in. Just press send and our admissions team will reply shortly.'}
        </p>
        <button onClick={() => setStatus('idle')} className="mt-8 text-sm font-semibold text-gold-dark underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-white p-7 shadow-[0_30px_60px_-40px_rgba(22,20,60,0.35)] md:p-10"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="parentName" className={label}>Parent / guardian name</label>
          <input id="parentName" name="parentName" required autoComplete="name" placeholder="Full name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Mobile number</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+971 5X XXX XXXX" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
        </div>
        <div>
          <label htmlFor="childName" className={label}>Child’s name</label>
          <input id="childName" name="childName" required placeholder="Child’s full name" className={field} />
        </div>
        <div>
          <label htmlFor="grade" className={label}>Grade for {site.academicYear}</label>
          <div className="relative">
            <select id="grade" name="grade" required defaultValue="" className={`${field} appearance-none pr-11`}>
              <option value="" disabled>Select grade</option>
              {grades.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className={label}>Anything we should know? <span className="normal-case tracking-normal text-ink/35">(optional)</span></label>
          <textarea id="message" name="message" rows={3} placeholder="Questions, preferred visit time…" className={`${field} resize-none`} />
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-5 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          Something went wrong sending your enquiry. Please call us on{' '}
          <a href={site.phoneHref} className="font-bold underline">{site.phone}</a>.
        </p>
      )}

      <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-muted hover:text-ink">
          <Phone className="h-4 w-4 text-gold-dark" /> Prefer to talk? {site.phone}
        </a>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn btn-ink group w-full disabled:opacity-60 sm:w-auto"
        >
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
