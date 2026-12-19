import Image from 'next/image';
import Link from 'next/link';
import Logo from './Logo';
import woodlemEducation from '../public/logo/woodlem-education-white.png';
import { nav, site } from '../lib/site';
import { ArrowRight, Facebook, Instagram, Mail, Phone, Pin, Youtube } from './Icons';

export default function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { label: 'Instagram', href: site.socials.instagram, Icon: Instagram },
    { label: 'Facebook', href: site.socials.facebook, Icon: Facebook },
    { label: 'YouTube', href: site.socials.youtube, Icon: Youtube },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="tri-line h-1 w-full" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-20 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <Logo tone="light" className="h-14" />
          <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-white/60">{site.tagline}. {site.intro}</p>
          <div className="mt-8 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold hover:bg-gold hover:text-ink">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">Explore</h3>
          <ul className="mt-5 space-y-3 text-[14.5px] text-white/75">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            {nav.map((n) => (
              <li key={n.label}><Link href={n.href} className="hover:text-gold">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">Admissions office</h3>
          <ul className="mt-5 space-y-3 text-[14.5px] text-white/75">
            <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 text-gold" /> {site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="h-4 w-4 text-gold" /> {site.email}</a></li>
            <li className="flex items-center gap-3"><Pin className="h-4 w-4 text-gold" /> {site.address}</li>
          </ul>
          <Link href="/admissions#enquire" className="btn btn-gold mt-8">Apply now <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
        <div className="border-t border-white/10 pt-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">An institution of</p>
          <a href="https://woodlemeducation.com" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
            <Image src={woodlemEducation} alt="Woodlem Education" sizes="180px" className="h-14 w-auto" />
          </a>
        </div>
      </div>

      <div className="mt-12 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-[12.5px] text-white/45 sm:px-8 md:flex-row">
          <p>© {year} {site.fullName}. All rights reserved.</p>
          <p>A <a href="https://woodlemeducation.com" target="_blank" rel="noopener noreferrer" className="text-white/70 underline-offset-4 hover:underline">{site.group.name}</a> school · {site.location}</p>
        </div>
      </div>
    </footer>
  );
}
