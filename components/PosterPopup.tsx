'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import poster from '../public/images/poster-admissions-open.jpg';
import { site } from '../lib/site';
import { ArrowRight, Close, Phone } from './Icons';

const KEY = 'wps-poster-seen';

/** Admissions poster shown once per browser session on the home page. */
export default function PosterPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    try { sessionStorage.setItem(KEY, '1'); } catch {}
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Admissions open ${site.academicYear}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div className="relative flex max-h-full w-full max-w-[26rem] flex-col" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute -right-2 -top-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105"
        >
          <Close className="h-5 w-5" />
        </button>
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white shadow-2xl">
          <Link href="/admissions" onClick={() => setOpen(false)} className="block">
            <Image
              src={poster}
              alt={`${site.fullName} — admissions open ${site.academicYear}, CBSE curriculum, sibling discount up to 20%`}
              sizes="(max-width: 480px) 92vw, 416px"
              priority
              className="h-auto max-h-[calc(100svh-9rem)] w-full object-contain"
            />
          </Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link href="/admissions" onClick={() => setOpen(false)} className="btn btn-gold !px-3">
            Apply now <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={site.phoneHref} className="btn !border !border-white/40 !px-3 text-white hover:bg-white/10">
            <Phone className="h-4 w-4" /> Call
          </a>
        </div>
      </div>
    </div>
  );
}
