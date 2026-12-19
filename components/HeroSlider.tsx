'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Photo from './Photo';
import { site } from '../lib/site';
import { img } from '../lib/images';
import { ArrowRight } from './Icons';

const slides = img.heroSlides;

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [active]);

  return (
    <section className="relative flex h-[100svh] min-h-[560px] sm:min-h-[620px] items-end overflow-hidden bg-ink text-white">
      {slides.map((src, i) => (
        <div key={src} aria-hidden={i !== active} className={`absolute inset-0 transition-opacity duration-[1500ms] ${i === active ? 'opacity-100' : 'opacity-0'}`}>
          <Photo src={src} alt={i === 0 ? `Students at ${site.fullName}` : ''} priority={i === 0} className={`object-[68%_50%] md:object-center ${i === active ? 'kenburns' : ''}`} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 sm:px-8 md:pb-32">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          <span className="h-px w-10 bg-gold" /> Admissions open · {site.academicYear.replace('–', ' – ')}
        </p>
        <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7.5vw,6rem)] font-medium leading-[0.98] tracking-[-0.035em]">
          Woodlem Park
          <br />
          School<span className="sr-only">, {site.location}</span>
        </h1>
        <p className="mt-6 text-lg text-white/90 md:text-xl">{site.curriculum} school in {site.location}</p>
        <p className="mt-2 text-[15px] text-white/65">
          {site.group.name}’s {site.group.venture} education venture · Opening {site.academicYear}
        </p>
        <Link href="/admissions#enquire" className="btn btn-gold mt-9">
          <ArrowRight className="h-4 w-4" /> Apply now
        </Link>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 right-5 flex gap-2 sm:right-8 md:bottom-12">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}`} className="group py-2">
            <span className={`block h-[2px] transition-all duration-500 ${i === active ? 'w-12 bg-white' : 'w-6 bg-white/40 group-hover:bg-white/70'}`} />
          </button>
        ))}
      </div>

      {/* Scroll cue */}
      <a href="#welcome" aria-label="Scroll to content" className="absolute bottom-8 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border border-white/50 pt-2 md:flex">
        <span className="h-2 w-[3px] animate-scroll-dot rounded-full bg-white" />
      </a>
    </section>
  );
}
