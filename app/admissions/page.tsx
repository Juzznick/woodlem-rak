import type { Metadata } from 'next';
import Image from 'next/image';
import poster from '../../public/images/poster-admissions-open.jpg';
import Photo from '../../components/Photo';
import Reveal from '../../components/Reveal';
import SectionHeading from '../../components/SectionHeading';
import EnquiryForm from '../../components/EnquiryForm';
import FeesSection from '../../components/FeesSection';
import FaqSection from '../../components/FaqSection';
import MobileCtaBar from '../../components/MobileCtaBar';
import { site } from '../../lib/site';
import { img } from '../../lib/images';
import { aed, tuition } from '../../lib/fees';
import { ArrowRight, Calendar, Check, Mail, Phone, WhatsApp } from '../../components/Icons';

const title = `Admissions ${site.academicYear} | ${site.curriculum} School in Ras Al Khaimah`;
const description = `Apply now to ${site.fullName} for ${site.academicYear}. ${site.curriculum} curriculum, KG 1 to Grade 8, fees from ${aed(tuition[0].annual)} a year, sibling discount up to 20%. Enquire online in 2 minutes.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/admissions' },
  openGraph: { url: '/admissions', title, description },
  twitter: { title, description },
};

const perks = [
  `${site.curriculum} curriculum`,
  'Sibling discount up to 20%',
  'Free school-to-school transfer',
  `Fees from ${aed(tuition[0].annual)} / year`,
];

const reasons = [
  { title: 'Early years that spark curiosity', text: 'Play-based KG classrooms where children learn with confidence and joy.', image: img.kg, alt: 'Kindergarten children with their teacher' },
  { title: 'Hands-on STEM, AI & robotics', text: 'Where intelligence meets imagination — real projects, real discovery.', image: img.lab, alt: 'Students in the science lab' },
  { title: `Part of ${site.group.name}`, text: `${site.group.students} students, ${site.group.nationalities} nationalities and experience since ${site.group.established}.`, image: img.corridor, alt: 'Students walking in the school corridor' },
];

const steps = [
  { Icon: Mail, title: 'Send an enquiry', text: 'Fill in the form — it takes about 2 minutes.' },
  { Icon: Calendar, title: 'Visit & assessment', text: 'Meet our team and complete a friendly interaction or assessment.' },
  { Icon: Check, title: 'Confirm the seat', text: 'Submit documents and secure your child’s place.' },
];

export default function AdmissionsPage() {
  return (
    <main>
      {/* Hero + form */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Photo src={img.heroSlides[1]} alt="" priority className="object-[70%_40%] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:to-ink/40" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-40">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" /> Admissions open · {site.academicYear.replace('–', ' – ')}
            </p>
            <h1 className="mt-5 text-[clamp(2.4rem,9vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              Admissions open <span className="text-gold">{site.academicYear}</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-white/75 sm:text-lg">
              {site.fullName} — a new {site.curriculum} school by {site.group.name}. Now enrolling <strong className="font-semibold text-white">KG 1 to Grade 8</strong>.
            </p>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px] font-medium">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-ink"><Check className="h-3.5 w-3.5" /></span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsApp className="h-4 w-4 text-[#25D366]" /> WhatsApp us</a>
              <a href={site.phoneHref} className="btn btn-ghost"><Phone className="h-4 w-4" /> {site.phone}</a>
            </div>
          </div>

          <div id="enquire" className="scroll-mt-24 text-ink">
            <div className="mb-4 lg:hidden">
              <h2 className="text-2xl font-medium text-white">Book your child’s seat</h2>
              <p className="mt-1 text-[14.5px] text-white/65">Our admissions team will call you back shortly.</p>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Why parents choose */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading eyebrow="Why parents choose us" title={<>A new chapter in <span className="whitespace-nowrap">{site.location}</span></>} />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[16/10] bg-cream">
                  <Photo src={r.image} alt={r.alt} sizes="(min-width: 768px) 33vw, 100vw" className="object-[70%_50%]" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeesSection />

      {/* How to apply + poster */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionHeading eyebrow="How to apply" title="Three simple steps" />
            <ol className="mt-8 space-y-3">
              {steps.map(({ Icon, title: t, text }, i) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-white p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-gold"><Icon className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">Step {i + 1}</p>
                    <h3 className="text-lg font-medium">{t}</h3>
                    <p className="mt-1 text-[15px] text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href="#enquire" className="btn btn-ink mt-8 w-full sm:w-auto">Start your enquiry <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
          <Reveal delay={100} className="mx-auto w-full max-w-sm">
            <Image
              src={poster}
              alt={`${site.fullName} — admissions open ${site.academicYear}`}
              sizes="(min-width: 1024px) 384px, 90vw"
              placeholder="blur"
              className="h-auto w-full rounded-2xl shadow-[0_30px_60px_-30px_rgba(22,20,60,0.5)]"
            />
          </Reveal>
        </div>
      </section>

      <FaqSection />

      {/* Final CTA */}
      <section className="bg-ink py-16 text-white md:py-20">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
          <h2 className="text-[clamp(1.9rem,5vw,2.8rem)] font-medium leading-tight tracking-[-0.02em]">Seats for the founding year are limited</h2>
          <p className="mt-3 text-white/70">Talk to our admissions team today.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#enquire" className="btn btn-gold">Enquire now <ArrowRight className="h-4 w-4" /></a>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsApp className="h-4 w-4 text-[#25D366]" /> WhatsApp</a>
            <a href={site.phoneHref} className="btn btn-ghost"><Phone className="h-4 w-4" /> {site.phone}</a>
          </div>
        </div>
      </section>

      <MobileCtaBar />
    </main>
  );
}
