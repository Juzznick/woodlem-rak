import Link from 'next/link';
import { site } from '../lib/site';
import { Phone, WhatsApp } from './Icons';

/** Sticky bottom action bar for phones (ad landing pages). */
export default function MobileCtaBar() {
  return (
    <>
      <style>{`@media (max-width: 1023px){ body{ padding-bottom: calc(4.5rem + env(safe-area-inset-bottom, 0px)); } }`}</style>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-3 pt-2.5 backdrop-blur lg:hidden" style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom, 0px))' }}>
        <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.4fr] gap-2">
          <a href={site.phoneHref} className="flex flex-col items-center justify-center rounded-lg border border-white/15 py-2 text-[11px] font-semibold uppercase tracking-wider text-white">
            <Phone className="mb-0.5 h-4 w-4 text-gold" /> Call
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center rounded-lg border border-white/15 py-2 text-[11px] font-semibold uppercase tracking-wider text-white">
            <WhatsApp className="mb-0.5 h-4 w-4 text-[#25D366]" /> WhatsApp
          </a>
          <Link href="#enquire" className="flex items-center justify-center rounded-lg bg-gold text-[13px] font-bold uppercase tracking-wider text-ink">
            Apply now
          </Link>
        </div>
      </div>
    </>
  );
}
