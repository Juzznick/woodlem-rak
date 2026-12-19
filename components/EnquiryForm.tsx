'use client';

import { useState, type FormEvent } from 'react';
import { site } from '../lib/site';
import { grades } from '../lib/fees';
import { submitLead, toLeadGrade } from '../lib/leads';
import { ArrowRight, Check, Phone } from './Icons';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-md border border-line bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/35 outline-none transition focus:border-ink focus:ring-4 focus:ring-gold/25';
const label = 'mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted';

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/50">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [parentName, setParentName] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setParentName(data.parentName ?? '');
    setStatus('sending');
    setError('');

    try {
      await submitLead({
        full_name: data.parentName.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
        student_name: data.childName.trim(),
        grade_applying: toLeadGrade(data.grade),
        last_school_location: data.lastSchoolLocation,
      });
      form.reset();
      setStatus('sent');
      (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.('track', 'Lead');
    } catch (err) {
      console.error('Enquiry submission failed:', err);
      setError(err instanceof Error ? err.message : '');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center md:p-14" role="status">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-leaf-green/15 text-leaf-green">
          <Check className="h-8 w-8" />
        </div>
        <h3 className="mt-6 text-3xl font-medium tracking-tight">Thank you{parentName ? `, ${parentName}` : ''}!</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Your enquiry has been sent to {site.fullName}. Our admissions team will contact you soon.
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
        <div className="md:col-span-2">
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
            <Chevron />
          </div>
        </div>
        <div>
          <label htmlFor="lastSchoolLocation" className={label}>Last school attended</label>
          <div className="relative">
            <select id="lastSchoolLocation" name="lastSchoolLocation" required defaultValue="" className={`${field} appearance-none pr-11`}>
              <option value="" disabled>Select location</option>
              <option value="Inside UAE">Inside UAE</option>
              <option value="Outside UAE">Outside UAE</option>
            </select>
            <Chevron />
          </div>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-5 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          Sorry, we couldn’t send your enquiry{error ? ` (${error})` : ''}. Please try again or call us on{' '}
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
