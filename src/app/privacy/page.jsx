import { CLINIC } from '@/data/clinicData';
import CookieSettingsTrigger from '@/components/CookieSettingsTrigger';

export const metadata = {
  title: 'Privacy & Health Data Policy (UK GDPR, DPA 2018 & PECR)',
  description:
    'Special-category health data notice under UK GDPR Art. 6 & Art. 9, Data Protection Act 2018, and PECR 2003 with ICO details and quarterly /team audit governance [DEMO].',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          UK GDPR (Art. 6 &amp; Art. 9) · Data Protection Act 2018 · PECR (2003)
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0C4A6E] sm:text-4xl">
          Privacy &amp; Health Data Policy
        </h1>
        <p className="mt-2 text-xs font-semibold text-[#334155]">
          Last reviewed: December 2026 · England &amp; Wales Private Clinic Demo Notice
        </p>

        <div className="mt-8 space-y-7 text-base leading-relaxed text-[#334155]">
          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              1. Data Controller &amp; Privacy Contact
            </h2>
            <p className="mt-2">
              The data controller responsible for personal and health-related scheduling data processed via this website is <strong>{CLINIC.name}</strong> ({CLINIC.companyNumber}), {CLINIC.registeredOffice}. Privacy enquiries and rights requests can be emailed to{' '}
              <a href={`mailto:${CLINIC.emailPrivacy}`} className="font-bold text-[#0F766E] underline">
                {CLINIC.emailPrivacy}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              2. Purposes &amp; Lawful Bases (Art. 6 &amp; Art. 9 UK GDPR)
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong>Consultation Requests &amp; Clinical Scheduling:</strong> Processed under Art. 6(1)(b) UK GDPR (steps prior to entering into a healthcare contract) and, where clinical care proceeds, Art. 9(2)(h) UK GDPR and Schedule 1, Part 1, Paragraph 2 of the Data Protection Act 2018 (provision of health care by regulated health professionals bound by confidentiality).
              </li>
              <li>
                <strong>Appointment Reminders &amp; Pre-Visit Checklists:</strong> Sent only when you tick the separate optional reminder checkbox (Art. 6(1)(a) UK GDPR). Opt out anytime.
              </li>
              <li>
                <strong>Optional Clinic Updates (UK PECR Reg. 22):</strong> Sent strictly after separate, unchecked prior opt-in (or under PECR soft opt-in solely for existing patients regarding similar services with an immediate one-click opt-out).
              </li>
              <li>
                <strong>Website Security &amp; Cookies:</strong> Same-origin validation, honeypot filtering, and rate limiting run under Art. 6(1)(f). Non-essential analytics and marketing cookies remain blocked by default under Google Consent Mode v2 until you actively opt in.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              3. Processors (Art. 28), Transfers &amp; Clinical Cyber Governance
            </h2>
            <p className="mt-2">
              In production, booking submissions are stored in a UK/EEA-hosted encrypted database or durable queue (such as Supabase Postgres with Row Level Security or Upstash Redis) and transmitted via a transactional mail provider under Art. 28 UK GDPR Data Processing Agreements. Any restricted international transfer relies strictly on UK Adequacy Regulations (including the UK Extension to the EU-US Data Privacy Framework) or the UK International Data Transfer Agreement (IDTA) / UK Addendum to SCCs.
            </p>
            <p className="mt-2">
              <strong>Healthcare Cyber &amp; Incident Governance:</strong> Connected booking, EHR, CRM, and messaging processors must align with the clinic’s clinical security controls (including NHS DSPT / UK cyber-resilience standards where applicable) and statutory breach-notification processes.
            </p>
            <p className="mt-2">
              The Contact page map uses a 2-click privacy shield and sends zero requests to Google LLC until you click &ldquo;Load Interactive Google Map&rdquo;.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              4. Retention Periods &amp; Erasure Workflow (Art. 17 UK GDPR)
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>Unbooked scheduling enquiries: deleted or anonymised after 12 months.</li>
              <li>Confirmed adult medical records: retained in line with the UK Records Management Code of Practice for Health and Social Care (typically 8 years following the conclusion of treatment, or longer where required by medico-legal rules).</li>
              <li>
                <strong>Erasure &amp; Subject Access Requests:</strong> Email{' '}
                <a href={`mailto:${CLINIC.emailPrivacy}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailPrivacy}
                </a>{' '}
                citing your reference ID or email address. Verified Art. 15/17 requests are completed within one calendar month unless statutory clinical retention applies.
              </li>
            </ul>
          </section>

          <section className="rounded-xl border border-sky-950/15 bg-[#CCFBF1]/35 p-6">
            <h2 className="font-serif text-xl font-bold text-[#0C4A6E]">
              5. Clinician Portraits &amp; Quarterly Team-Page Audit Governance
            </h2>
            <p className="mt-2 text-sm text-[#0C4A6E]">
              Identifiable doctor and staff portraits are personal data under UK GDPR. Documented written consent must be obtained from each identifiable person before replacing any PhotoSlot placeholder on this site.
            </p>
            <p className="mt-2 text-sm text-[#0C4A6E]">
              <strong>Quarterly /team Audit Commitment:</strong> Clinic management audits the <code>/team</code> directory every calendar quarter against the active payroll and GMC/NMC clinician register. When a clinician or staff member departs or withdraws portrait consent, their photograph, biography, and alt-text attributes are removed atomically in a single step.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              6. Your Rights &amp; UK Supervisory Authority (ICO)
            </h2>
            <p className="mt-2">
              Under UK GDPR and the Data Protection Act 2018, you have the right to access, rectify, erase, restrict, or port your data, object to processing, and withdraw consent at any time without affecting prior lawful processing.
            </p>
            <p className="mt-2">
              You have the right to lodge a complaint with the UK supervisory authority: <strong>Information Commissioner&apos;s Office (ICO)</strong>, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF (www.ico.org.uk · Tel: 0303 123 1113).
            </p>
          </section>

          <section className="border-t border-slate-200 pt-6">
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              7. Manage or Withdraw Cookie Consent
            </h2>
            <p className="mt-2 mb-4">
              Review or update your PECR analytics and marketing cookie choices anytime:
            </p>
            <CookieSettingsTrigger />
          </section>
        </div>
      </div>
    </div>
  );
}
