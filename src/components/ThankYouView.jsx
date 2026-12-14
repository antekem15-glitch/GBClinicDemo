import React from 'react';
import Link from 'next/link';
import { CLINIC } from '@/data/clinicData';

export default function ThankYouView({ submission, onReset }) {
  return (
    <section
      aria-labelledby="uk-clinic-thank-you-heading"
      className="rounded-2xl border border-[#0F766E]/35 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-slate-200 pb-5">
        <span className="inline-block rounded-full bg-[#CCFBF1] px-3.5 py-1 text-xs font-bold tracking-wide text-[#0C4A6E] uppercase tabular-nums">
          Request Logged · Ref {submission.referenceId}
        </span>
        <h2
          id="uk-clinic-thank-you-heading"
          className="mt-3 font-serif text-2xl font-bold text-[#0C4A6E] sm:text-3xl"
        >
          Thank You, {submission.fullName}. Your Request Is Assigned.
        </h2>
        <p className="mt-2 text-base text-[#334155]">
          {submission.mode === 'demo-fallback'
            ? 'Demo Pipeline Notice: Your consultation request passed server-side validation, origin verification, and clinical desk triage in graceful demo mode (no external EHR connected yet).'
            : 'Your consultation request has been securely recorded and routed to our Marylebone reception desk.'}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#FAFAFA] p-5 sm:grid-cols-3 tabular-nums">
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Reference ID</dt>
          <dd className="mt-1 text-base font-bold text-[#0C4A6E]">{submission.referenceId}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Assigned Desk</dt>
          <dd className="mt-1 text-base font-bold text-[#0F766E]">{submission.routingQueue}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold text-[#334155] uppercase">Confirmation Target</dt>
          <dd className="mt-1 text-base font-bold text-[#0C4A6E]">{submission.responseSla}</dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl bg-[#CCFBF1]/30 p-5">
          <h3 className="font-serif text-lg font-bold text-[#0C4A6E]">Next Clinical Steps</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Our Welbeck Street reception desk confirms your preferred window and named GMC-registered physician.</li>
            <li>You receive a written fee and UK VAT breakdown plus our secure pre-visit intake checklist.</li>
            <li>If you opted in to reminders, you receive a discreet SMS or email reminder 24 hours before arrival.</li>
          </ol>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-serif text-lg font-bold text-[#0C4A6E]">
            What to Bring to Welbeck Street
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#334155]">
            <li>Photo ID and an up-to-date list of regular medications or prescription creams.</li>
            <li>Any recent NHS/private GP letters or blood test reports relevant to your visit.</li>
            <li>Clean skin free of heavy foundation if attending for mole mapping or skin imaging.</li>
            <li>Your Bupa, AXA Health, Vitality, or Aviva membership details if claiming medical dermatology.</li>
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
        <a
          href={CLINIC.phoneReceptionHref}
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#0C4A6E] px-5 text-sm font-bold text-white tabular-nums hover:bg-[#082F49]"
        >
          Reception Desk: {CLINIC.phoneReception}
        </a>
        <Link
          href="/team"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-sky-950/20 bg-white px-5 text-sm font-bold text-[#0C4A6E] hover:bg-[#CCFBF1]/40"
        >
          Meet Our Doctors
        </Link>
        {onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[52px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#334155] hover:bg-slate-50"
          >
            Submit Another Request
          </button>
        ) : null}
      </div>
    </section>
  );
}
