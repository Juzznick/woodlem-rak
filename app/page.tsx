import Image from 'next/image';
import Link from 'next/link';
import poster from '../public/images/admissions-poster.jpg';
import HeroSlider from '../components/HeroSlider';
import Marquee from '../components/Marquee';
import Reveal from '../components/Reveal';
import Photo from '../components/Photo';
import SectionHeading from '../components/SectionHeading';
import EnquiryForm from '../components/EnquiryForm';
import FeesSection from '../components/FeesSection';
import FaqSection from '../components/FaqSection';
import PosterPopup from '../components/PosterPopup';
import { site } from '../lib/site';
import { img } from '../lib/images';
import { ArrowRight, Mail, Phone, Pin, WhatsApp } from '../components/Icons';

const stats = [
  { value: site.group.venture, label: 'Woodlem education venture' },
  { value: site.group.students, label: 'Students in the Woodlem family' },
  { value: site.group.nationalities, label: 'Nationalities across our schools' },
  { value: '2027', label: `Opening in ${site.location}` },
];

const pillars = [
  { alt: 'Kindergarten children in a circle with their teacher', title: 'An Inclusive Community of Diverse Learners', text: `Part of a family of ${site.group.students} students from ${site.group.nationalities} nationalities — a place where every child is valued and respected.`, image: img.kg },
  { alt: 'Students doing a science experiment in the lab', title: 'Innovative Learning with AI, STEM and Robotics', text: 'Where intelligence meets imagination: technology, robotics and hands-on discovery woven into everyday learning.', image: img.lab },
  { alt: 'Students walking together in the school corridor', title: 'A Holistic Approach to Growth', text: 'Academic success is only one part of the journey. We nurture confident, resilient and compassionate young people.', image: img.corridor },
];

const contacts = [
  { Icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
  { Icon: WhatsApp, label: 'WhatsApp', value: 'Message admissions', href: site.whatsappHref, ext: true },
  { Icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { Icon: Pin, label: 'Location', value: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`, ext: true },
];

export default function Home() {
  return (
    <main>
      <PosterPopup />
      <HeroSlider />

      <Marquee items={[`Admissions ${site.academicYear}`, 'KG 1 – Grade 8', `${site.curriculum} Curriculum`, `${site.group.venture} Woodlem Venture`, 'AI & Robotics', 'STEM & Innovation', `${site.location}, UAE`, site.tagline]} />

      {/* About */}
      <section id="welcome" className="scroll-mt-20 bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">A new {site.curriculum} school in {site.location}</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.025em]">
              Where intelligence meets imagination — shaping the leaders of tomorrow
            </h2>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted">
              {site.name}, {site.location} is {site.group.name}’s {site.group.venture} education venture — introducing a new
              generation of learning driven by innovation, excellence and opportunity. Admissions are now open for {site.academicYear}.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#enquire" className="btn btn-ink">Enquire now <ArrowRight className="h-4 w-4" /></Link>
              <Link href="#contact" className="btn btn-outline">Contact us</Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative grid h-[24rem] grid-cols-[1.3fr_1fr] gap-3 sm:h-[30rem] sm:gap-4 md:h-[34rem]">
            <div className="relative row-span-2 overflow-hidden rounded-2xl bg-cream">
              <Photo src={img.campus} alt={`${site.fullName} campus building`} sizes="(min-width: 1024px) 30vw, 55vw" className="object-[50%_70%]" />
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-cream">
              <Photo src={img.robotics} alt="Students building a robot" sizes="(min-width: 1024px) 22vw, 40vw" className="object-[70%_50%]" />
            </div>
            <div className="flex flex-col justify-end rounded-2xl bg-gold p-4 text-ink sm:p-6">
              <p className="text-4xl font-medium tracking-tight sm:text-5xl">{site.group.venture}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em]">Woodlem venture</p>
            </div>
            <div className="absolute -bottom-5 left-4 rounded-xl border border-line bg-white px-4 py-3 sm:left-6 sm:px-5 sm:py-4 shadow-[0_20px_40px_-20px_rgba(22,20,60,0.35)]">
              <p className="font-medium">Opening {site.academicYear}</p>
              <p className="text-[13px] text-muted">{site.location}, UAE</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className={`py-12 text-center md:py-14 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${i === 2 ? 'md:border-l md:border-white/10' : ''}`}>
              <p className="text-[clamp(2.4rem,4vw,3.4rem)] font-medium tracking-tight">{s.value}</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading align="center" eyebrow="The Woodlem difference" title="Three pillars of a Woodlem education" />
          </Reveal>
          <div className="mt-16 space-y-16 md:space-y-24">
            {pillars.map((p, i) => (
              <div key={p.title} className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                  <Photo src={p.image} alt={p.alt} sizes="(min-width: 768px) 50vw, 100vw" className="object-[70%_50%]" />
                  <div className="absolute inset-0 bg-gradient-to-br from-ink/40 to-transparent" />
                  <span className="absolute left-5 top-2 text-[5.5rem] font-semibold leading-none text-white/85">0{i + 1}</span>
                </Reveal>
                <Reveal delay={120}>
                  <h3 className="text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-tight tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted">{p.text}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeesSection />

      {/* Admissions enquiry */}
      <section id="enquire" className="scroll-mt-20 bg-cream py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading eyebrow={`Admissions open · ${site.academicYear.replace('–', ' – ')}`} title={`Apply for admission ${site.academicYear}`}>
              Join {site.name}, {site.location} in its founding year. Share a few details and our admissions team will get back to you.
            </SectionHeading>
            <Image
              src={poster}
              alt={`${site.fullName} — admissions open for ${site.academicYear}`}
              sizes="384px"
              placeholder="blur"
              className="mt-10 hidden h-auto w-full max-w-sm rounded-2xl shadow-[0_30px_60px_-30px_rgba(22,20,60,0.5)] lg:block"
            />
          </Reveal>
          <Reveal delay={100}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <FaqSection />

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em]">Visit us in <span className="whitespace-nowrap">{site.location}</span></h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              {contacts.map(({ Icon, label, value, href, ext }) => (
                <div key={label} className="flex gap-4 py-5">
                  <Icon className="mt-1 h-5 w-5 text-gold-dark" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</dt>
                    <dd className="mt-1 text-[17px]">
                      <a href={href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="hover:text-gold-dark">{value}</a>
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
            <Photo src={img.campusWide} alt={`${site.fullName} campus entrance`} sizes="(min-width: 1024px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-ink/45" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gold text-ink"><Pin className="h-6 w-6" /></span>
              <p className="mt-4 text-xl font-medium">{site.fullName}</p>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
                Open in Google Maps <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
