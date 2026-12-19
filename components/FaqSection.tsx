import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { Plus } from './Icons';
import { site } from '../lib/site';
import { aed, ageRequirements, documents, otherFees, tuition } from '../lib/fees';

const first = tuition[0];
const last = tuition[tuition.length - 1];
const appFee = otherFees.find((f) => f.label === 'Application fee');
const initial = otherFees.find((f) => f.label === 'Initial payment');

/** Real, confirmed answers only — also published as FAQPage structured data for Google. */
export const faqs = [
  {
    q: `Which curriculum does ${site.name}, ${site.location} follow?`,
    a: `${site.fullName} follows the ${site.curriculum} curriculum, alongside the UAE Ministry of Education subjects.`,
  },
  {
    q: 'Which grades are open for admission?',
    a: `Admissions for the ${site.academicYear} academic year are open from ${first.grade} to ${last.grade}.`,
  },
  {
    q: `What are the school fees for ${site.academicYear}?`,
    a: `Annual tuition ranges from ${aed(first.annual)} for ${first.grade} to ${aed(last.annual)} for ${last.grade}, with monthly instalments from ${aed(first.monthly)}. There is a one-time, non-refundable application fee of ${appFee?.value ?? 'AED 500'} and an initial payment of ${initial?.value ?? 'AED 850'}, which is adjusted in the annual tuition fee.`,
  },
  {
    q: 'What is the age requirement for KG 1, KG 2 and Grade 1?',
    a: `${ageRequirements.map((r) => `${r.grade}: ${r.age}`).join('; ')} — as per UAE Ministry of Education Resolution No. 24.`,
  },
  {
    q: 'Which documents are needed for admission?',
    a: `${documents.join('; ')}.`,
  },
  {
    q: 'Is there a sibling discount?',
    a: 'Yes — families with more than one child at the school get a sibling discount of up to 20%.',
  },
  {
    q: 'Is school transport available?',
    a: 'Yes. The transport fee depends on your location — our admissions team will confirm the fee for your area.',
  },
  {
    q: `How do I apply to ${site.name}, ${site.location}?`,
    a: `Fill in the admissions enquiry form on this page, call or WhatsApp ${site.phone}, or email ${site.email}. Our admissions team will guide you through the next steps.`,
  },
  {
    q: `Who runs ${site.name}, ${site.location}?`,
    a: `The school is ${site.group.name}'s ${site.group.venture} education venture. ${site.group.name} was founded in ${site.group.established} and today serves over ${site.group.students} students from ${site.group.nationalities} nationalities.`,
  },
];

export default function FaqSection() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-cream py-24 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading eyebrow="Parents ask" title={<>Admissions FAQ</>}>
            Quick answers about the {site.curriculum} curriculum, fees, age criteria and admissions at {site.fullName}.
          </SectionHeading>
        </Reveal>
        <Reveal delay={100}>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-[17px] font-medium text-ink">
                  <h3>{f.q}</h3>
                  <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-hover:border-ink">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-3 pr-12 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
