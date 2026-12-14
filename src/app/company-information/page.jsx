import Link from 'next/link';
import { CLINIC } from '@/data/clinicData';

export const metadata = {
  title: 'Company Information & Statutory Terms (England & Wales)',
  description:
    'Companies Act 2006 disclosures, GMC/CQC/MHRA governance, Consumer Rights Act 2015, and Consumer Contracts Regulations 2013 for England and Wales [DEMO].',
};

export default function CompanyInformationPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          England &amp; Wales · Companies Act 2006 Statutory Disclosures
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0C4A6E] sm:text-4xl">
          Company Information &amp; Clinical Terms Summary
        </h1>

        <div className="mt-6 rounded-xl border border-[#BE123C]/30 bg-rose-50 p-4 text-sm font-semibold text-[#9F1239]">
          DEMO DISCLOSURE: {CLINIC.name} is a fictional demonstration clinic. Replace all [DEMO] Companies House numbers, GMC/CQC identifiers, VAT details, and clinician records with verified corporate and regulatory entries before live launch.
        </div>

        <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200 text-sm tabular-nums">
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">Registered Company Name</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.name}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">Company Number (Companies House)</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.companyNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">Registered Office Address</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.registeredOffice}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">UK VAT Registration</dt>
            <dd className="text-[#334155] sm:col-span-2">{CLINIC.vatNumber}</dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">Medical Regulatory Governance</dt>
            <dd className="text-[#334155] sm:col-span-2">
              General Medical Council (GMC) Good Medical Practice · Care Quality Commission (CQC) regulated activity framework in England · MHRA &amp; UK CAP Code prescription-only medicine rules [DEMO]
            </dd>
          </div>
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3">
            <dt className="font-bold text-[#0C4A6E]">Direct Telephone &amp; Email</dt>
            <dd className="space-y-1 text-[#334155] sm:col-span-2">
              <p>
                Reception:{' '}
                <a href={CLINIC.phoneReceptionHref} className="font-bold text-[#0F766E] underline">
                  {CLINIC.phoneReception}
                </a>
              </p>
              <p>
                Post-Procedure Clinical Line:{' '}
                <a href={CLINIC.phonePostOpHref} className="font-bold text-[#BE123C] underline">
                  {CLINIC.phonePostOp}
                </a>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${CLINIC.emailGeneral}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailGeneral}
                </a>
              </p>
            </dd>
          </div>
        </dl>

        <section className="mt-8 space-y-4 text-base leading-relaxed text-[#334155]">
          <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
            Consumer Rights, Cancellation &amp; Governing Law (England &amp; Wales)
          </h2>
          <p>
            Patient service contracts in England and Wales are governed by the <strong>Consumer Rights Act 2015</strong> and the <strong>Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013</strong>, including statutory 14-day cancellation rights where applicable for distance contracts alongside our 24-hour clinical appointment rescheduling policy.
          </p>
          <p>
            Under HMRC guidance, qualifying medical healthcare delivered by GMC-registered doctors is VAT-exempt whereas purely cosmetic procedures carry 20% UK VAT. Consistent with MHRA and CAP Code rules, this website never promotes prescription-only medicines or publishes testimonials claiming clinical treatment outcomes.
          </p>
          <p>
            Any dispute or claim arising out of or in connection with corporate or clinic agreements is governed by the <strong>law of England and Wales</strong>, with the courts of England and Wales holding exclusive jurisdiction.
          </p>

          <div className="flex flex-wrap gap-4 pt-3 text-sm">
            <Link href="/privacy" className="font-bold text-[#0F766E] underline underline-offset-4">
              Privacy &amp; Health Data Policy (UK GDPR &amp; PECR)
            </Link>
            <Link href="/accessibility" className="font-bold text-[#0F766E] underline underline-offset-4">
              Accessibility Statement (WCAG 2.2 AA)
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
