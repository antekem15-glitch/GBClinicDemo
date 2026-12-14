import Link from 'next/link';
import { PATIENT_JOURNEY_STEPS } from '@/data/clinicData';
import PhotoSlot from '@/components/PhotoSlot';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata = {
  title: 'Patient Journey & Pre-Visit Preparation [DEMO]',
  description:
    'What to expect at Cavendish & Harley Medical Clinic in Marylebone, London W1G: booking timeline, what to bring, and direct post-visit clinical support [DEMO].',
};

export default function PatientJourneyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-sky-950/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Calm, Discreet Private Care · Marylebone W1G [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0C4A6E] sm:text-5xl">
          Patient Journey &amp; Pre-Visit Preparation
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          From minimal-data online scheduling to direct post-procedure doctor access, every step is built around privacy, clinical governance, and unhurried appointment times.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PATIENT_JOURNEY_STEPS.map((item) => (
          <article
            key={item.step}
            className="rounded-2xl border border-sky-950/15 bg-white p-8 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#0C4A6E] px-3 py-1 text-xs font-bold text-white tabular-nums">
                STAGE {item.step}
              </span>
              <span className="text-xs font-bold text-[#0F766E]">{item.timing}</span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-[#0C4A6E]">{item.title}</h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#334155]">{item.detail}</p>
          </article>
        ))}
      </div>

      <section className="mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="rounded-2xl bg-[#CCFBF1]/40 p-8 lg:col-span-6">
          <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
            What to Bring to Your Appointment
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[#0C4A6E]">
            <li>Photo ID for new-patient medical record verification.</li>
            <li>A list of regular NHS or private prescriptions, supplements, and topical skincare creams.</li>
            <li>Recent blood test reports or GP letters where relevant.</li>
            <li>Clean skin without heavy foundation if attending for dermoscopy or skin imaging.</li>
            <li>Allow 45 to 60 minutes including unhurried arrival on Welbeck Street.</li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: Quiet private waiting lounge & discreet departure suite, 28 Welbeck Street, London W1G]"
            alt="Quiet private waiting lounge photo placeholder on Welbeck Street London W1G"
          />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-serif text-3xl font-bold text-[#0C4A6E]">
          Frequently Asked Patient Questions
        </h2>
        <div className="mt-6">
          <FaqAccordion />
        </div>
      </section>

      <div className="mt-12 text-center">
        <Link
          href="/contact#booking-form"
          className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-8 text-base font-bold text-white hover:bg-[#9F1239]"
        >
          Book Your Consultation Online
        </Link>
      </div>
    </div>
  );
}
