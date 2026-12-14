import Link from 'next/link';
import { FEE_ROWS } from '@/data/clinicData';

export const metadata = {
  title: 'Transparent Fees, UK VAT & Private Insurance Guide [DEMO]',
  description:
    'Indicative [DEMO] consultation fees in London W1G clearly separating HMRC VAT-exempt medical care from 20% UK VAT cosmetic procedures, plus Bupa, AXA Health, Vitality & Aviva notes.',
};

export default function FeesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-sky-950/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          HMRC UK VAT Transparency &amp; Private Medical Insurance [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0C4A6E] sm:text-5xl">
          Transparent Consultation Fees &amp; UK VAT Guide
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Under HMRC guidelines in Great Britain, qualifying medical care provided by GMC-registered doctors to protect, maintain, or restore health is VAT-exempt, whereas purely cosmetic aesthetic treatments carry 20% standard UK VAT. Every indicative [DEMO] fee below states its VAT treatment upfront.
        </p>
      </div>

      {/* Responsive Fee Table */}
      <div className="mt-10 overflow-x-auto rounded-2xl border border-sky-950/15 bg-white shadow-sm">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#0C4A6E] text-white">
              <th scope="col" className="px-6 py-4 font-bold">Consultation / Clinical Service</th>
              <th scope="col" className="px-6 py-4 font-bold">Fee [DEMO]</th>
              <th scope="col" className="px-6 py-4 font-bold">UK VAT Treatment</th>
              <th scope="col" className="px-6 py-4 font-bold">UK Insurer / Self-Pay Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {FEE_ROWS.map((row) => (
              <tr key={row.service} className="hover:bg-[#FAFAFA]">
                <td className="px-6 py-4">
                  <span className="block font-bold text-[#0C4A6E]">{row.service}</span>
                  <span className="text-xs font-medium text-[#0F766E]">{row.category}</span>
                </td>
                <td className="px-6 py-4 font-bold text-[#0C4A6E] tabular-nums whitespace-nowrap">
                  {row.feeDemo}
                </td>
                <td className="px-6 py-4 text-[#334155]">{row.vatNote}</td>
                <td className="px-6 py-4 text-[#334155]">{row.insurerNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Private Insurance & Self-Pay Guidance */}
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section className="rounded-2xl border border-sky-950/15 bg-white p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
            Bupa, AXA Health, Vitality &amp; Aviva Private Medical Insurance
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            For qualifying consultant medical dermatology appointments, please obtain a pre-authorisation code from your UK insurer prior to arrival where your policy requires one. We issue itemised, GMC-numbered medical receipts on the day of your consultation for outpatient reimbursement claims.
          </p>
        </section>

        <section className="rounded-2xl bg-[#CCFBF1]/45 p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
            Self-Pay Clarity &amp; Zero Hidden Clinic Fees
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0C4A6E]">
            Purely cosmetic aesthetic consultations and procedures are self-pay and include 20% UK VAT. Any optional blood panel or histopathology laboratory fee is quoted clearly in writing before a sample is taken, so there are never unexpected invoices.
          </p>
        </section>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/contact#booking-form"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-8 text-base font-bold text-white hover:bg-[#9F1239]"
        >
          Request Written Fee Confirmation &amp; Slot
        </Link>
      </div>
    </div>
  );
}
