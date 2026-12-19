'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { nav, site } from '../lib/site';
import { ArrowRight, Close, Menu, Phone } from './Icons';

const Chevron = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => { setOpen(false); setExpanded(null); };
  // Inner pages (e.g. /admissions) have a light top, so the header starts solid there.
  const solid = (scrolled || pathname !== '/') && !open;
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.split('#')[0]) && href.split('#')[0] !== '/');

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-white py-3 shadow-[0_8px_30px_-12px_rgba(22,20,60,0.25)]' : 'bg-gradient-to-b from-black/40 to-transparent py-5'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" aria-label={`${site.name} home`} className="relative z-10" onClick={close}>
            <Logo tone={solid ? 'dark' : 'light'} priority className="h-9 sm:h-11 md:h-12" />
          </Link>

          <nav className="hidden items-center lg:flex">
            {nav.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    solid ? 'text-ink/75 hover:text-ink' : 'text-white/85 hover:text-white'
                  } ${isActive(item.href) ? (solid ? '!text-ink' : '!text-white') : ''}`}
                >
                  {item.label}
                  {item.children && <Chevron className="h-3 w-3 opacity-60 transition-transform duration-300 group-hover:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full w-72 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(22,20,60,0.35)]">
                      {item.children.map((c) => (
                        <Link key={c.label} href={c.href} className="block rounded-lg px-4 py-3 transition-colors hover:bg-cream">
                          <span className="block text-[14px] font-medium text-ink">{c.label}</span>
                          {c.desc && <span className="block text-[12.5px] text-muted">{c.desc}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phoneHref} className={`hidden items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] xl:flex ${solid ? 'text-ink/75' : 'text-white/85'}`}>
              <Phone className="h-3.5 w-3.5" /> Call us
            </a>
            <Link href="/admissions#enquire" className={`btn hidden !px-5 !py-3 sm:inline-flex ${solid ? 'btn-gold' : 'btn-ghost'}`}>
              Apply now
            </Link>
            <button
              onClick={() => (open ? close() : setOpen(true))}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={`relative z-10 grid h-11 w-11 place-items-center rounded-md transition-colors lg:hidden ${solid ? 'text-ink' : 'text-white'}`}
            >
              {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 text-white transition-all duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <Link href="/" onClick={close} className="border-b border-white/10 py-4 text-2xl font-medium">Home</Link>
        {nav.map((item) => {
          const isOpen = expanded === item.label;
          return (
            <div key={item.label} className="border-b border-white/10">
              {item.children ? (
                <button onClick={() => setExpanded(isOpen ? null : item.label)} aria-expanded={isOpen} className="flex w-full items-center justify-between py-4 text-left text-2xl font-medium">
                  {item.label}
                  <Chevron className={`h-5 w-5 opacity-60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <Link href={item.href} onClick={close} className="flex items-center justify-between py-4 text-2xl font-medium">
                  {item.label} <ArrowRight className="h-5 w-5 opacity-50" />
                </Link>
              )}
              {item.children && (
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-3' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    {item.children.map((c) => (
                      <Link key={c.label} href={c.href} onClick={close} className="block py-2 text-[17px] text-white/65 hover:text-gold">{c.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <div className="mt-10 grid gap-3">
          <Link href="/admissions#enquire" onClick={close} className="btn btn-gold">Apply now <ArrowRight className="h-4 w-4" /></Link>
          <a href={site.phoneHref} className="btn btn-ghost"><Phone className="h-4 w-4" /> {site.phone}</a>
        </div>
      </div>
    </>
  );
}
