import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { ageRequirements, aed, documents, feePdf, feeYear, otherFees, tuition } from '../lib/fees';
import { site } from '../lib/site';
import { ArrowRight, Check, Doc } from './Icons';

export default function FeesSection() {
  return (
    <section id="fees" className="scroll-mt-20 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading eyebrow={`Academic year ${feeYear.replace('–', ' – ')}`} title="Fee structure">
              Annual tuition fees for KG 1 to Grade 10, with the option to pay in monthly instalments.
            </SectionHeading>
          </Reveal>
          <Reveal delay={100}>
            <a href={feePdf} target="_blank" rel="noopener" className="btn btn-outline">
              Download fee structure (PDF) <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_1fr]">
          {/* Tuition table */}
          <Reveal className="overflow-hidden rounded-2xl border border-line">
            <table className="w-full text-left text-[15px]">
              <caption className="sr-only">Tuition fees for {feeYear} at {site.fullName}</caption>
              <thead className="bg-ink text-white">
                <tr>
                  <th scope="col" className="px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] sm:px-6">Grade</th>
                  <th scope="col" className="px-4 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.18em] sm:px-6">Annual tuition</th>
                  <th scope="col" className="px-4 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.18em] sm:px-6">Monthly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {tuition.map((t, i) => (
                  <tr key={t.grade} className={i % 2 ? 'bg-cream/60' : 'bg-white'}>
                    <th scope="row" className="px-4 py-3.5 font-medium sm:px-6">{t.grade}</th>
                    <td className="px-4 py-3.5 text-right tabular-nums sm:px-6">{aed(t.annual)}</td>
                    <td className="px-4 py-3.5 text-right tabular-nums text-muted sm:px-6">{aed(t.monthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <div className="space-y-6">
            {/* Other fees */}
            <Reveal delay={80} className="rounded-2xl bg-ink p-7 text-white">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Other fees</h3>
              <dl className="mt-4 divide-y divide-white/10">
                {otherFees.map((f) => (
                  <div key={f.label} className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-white/70">{f.label}</dt>
                    <dd className="text-right">
                      <span className="font-medium">{f.value}</span>
                      {f.note && <span className="block text-[12.5px] text-white/50">{f.note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Age requirements */}
            <Reveal delay={120} className="rounded-2xl bg-cream p-7">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">Age requirements</h3>
              <ul className="mt-4 divide-y divide-line">
                {ageRequirements.map((a) => (
                  <li key={a.grade} className="flex justify-between gap-4 py-3">
                    <span className="font-medium">{a.grade}</span>
                    <span className="text-muted">{a.age}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
                As per UAE Ministry of Education Resolution No. 24 (from April 2022), for schools starting the academic year in April.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Documents */}
        <Reveal id="documents" className="mt-8 scroll-mt-24 rounded-2xl border border-line p-7 md:p-9">
          <h3 className="flex items-center gap-3 text-xl font-medium">
            <Doc className="h-5 w-5 text-gold-dark" /> Documents to be submitted during admission
          </h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {documents.map((d) => (
              <li key={d} className="flex gap-3 text-[15px]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-gold-dark" /> {d}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
