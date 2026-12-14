import Link from 'next/link';
import { ACCREDITATIONS, CLINIC, TEAM_MEMBERS } from '@/data/clinicData';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'GMC-Registered Doctors & Clinical Team [DEMO]',
  description:
    'Meet our fictional [DEMO] GMC-registered consultant dermatologist, aesthetic physicians, private GP, and NMC clinical nurse in Marylebone, London W1G. Zero stock portraits.',
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-sky-950/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          GMC-Registered Physicians &amp; CQC Governance · Zero Stock Portraits [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0C4A6E] sm:text-5xl">
          Our Doctors &amp; Clinical Team
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Patients should always know the exact medical qualifications and GMC registration of the clinician caring for them. All six profiles below are clearly labelled fictional [DEMO] entries rendered with uniform 3:4 PhotoSlots, ready for verified staff portraits once written UK GDPR consent is signed.
        </p>
      </div>

      {/* Spatial Proximity Accreditations Strip */}
      <section aria-labelledby="uk-clinic-acc-heading" className="mt-10">
        <h2 id="uk-clinic-acc-heading" className="font-serif text-2xl font-bold text-[#0C4A6E]">
          UK Medical Registrations &amp; Clinical Indemnity [DEMO]
        </h2>
        <dl className="mt-5 grid grid-cols-1 gap-4 rounded-2xl bg-[#CCFBF1]/45 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACCREDITATIONS.map((item) => (
            <div key={item.code} className="rounded-xl bg-white p-4">
              <dt className="text-xs font-bold text-[#0F766E] uppercase">{item.code}</dt>
              <dd className="mt-1 font-serif text-base font-bold text-[#0C4A6E]">{item.title}</dd>
              <dd className="mt-1 text-xs leading-relaxed text-[#334155]">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm font-medium text-[#334155] tabular-nums">
          Clinical Indemnity: {CLINIC.indemnityDemo} · Clinic Address: {CLINIC.registeredOffice}
        </p>
      </section>

      {/* 3-Column Uniform 3:4 Team Grid */}
      <section aria-labelledby="uk-clinic-team-grid-heading" className="mt-16">
        <h2 id="uk-clinic-team-grid-heading" className="font-serif text-3xl font-bold text-[#0C4A6E]">
          Consultants, Private GP, Nursing &amp; Governance Lead [DEMO]
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex flex-col rounded-2xl border border-sky-950/10 bg-white p-6 shadow-sm"
            >
              <PhotoSlot
                tag="DOCTOR"
                aspect="3:4"
                label={member.slotLabel}
                alt={member.altText}
              />
              <h3 className="mt-5 font-serif text-xl font-bold text-[#0C4A6E]">{member.name}</h3>
              <p className="mt-1 text-sm font-bold text-[#0F766E]">{member.role}</p>
              <p className="mt-1.5 text-xs font-semibold text-[#334155]">{member.qualification}</p>
              <p className="mt-1 text-xs font-bold text-[#0C4A6E] tabular-nums">
                {member.experience}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334155]">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Clinic Environment Slots */}
      <section className="mt-16 border-t border-sky-950/15 pt-12">
        <h2 className="font-serif text-3xl font-bold text-[#0C4A6E]">
          Welbeck Street Consulting Suites &amp; Diagnostics Room [DEMO]
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="SUITE"
            aspect="16:10"
            label="[CLINIC PHOTO: Private Marylebone consulting room & digital dermoscopy desk, Welbeck Street W1G]"
            alt="Private medical consulting suite photo placeholder on Welbeck Street London W1G"
          />
          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: CQC-aligned sterile procedure suite & UKCA medical laser room, London W1G]"
            alt="Sterile medical procedure and laser diagnostics suite photo placeholder in London W1G"
          />
        </div>
      </section>

      <section className="mt-16 rounded-2xl bg-[#0C4A6E] p-8 text-white sm:p-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">
              Book Directly With a Named GMC-Registered Doctor
            </h2>
            <p className="mt-2 text-base text-sky-100">
              Marylebone reception confirms availability and written fees within 2 working hours [DEMO SLA].
            </p>
          </div>
          <Link
            href="/contact#booking-form"
            className="inline-flex min-h-[52px] shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#BE123C] px-6 text-sm font-bold text-white hover:bg-[#9F1239]"
          >
            Book Doctor Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
