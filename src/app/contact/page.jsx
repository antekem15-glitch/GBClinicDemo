import { Suspense } from 'react';
import { CLINIC } from '@/data/clinicData';
import ContactFormWithParams from '@/components/ContactFormWithParams';
import BookingForm from '@/components/BookingForm';
import TwoClickMapEmbed from '@/components/TwoClickMapEmbed';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'Book Consultation & Marylebone W1G Reception [DEMO]',
  description:
    'Request a GMC-registered doctor consultation, consultant dermatology visit, or contact our Welbeck Street, Marylebone reception desk in London W1G [DEMO].',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-3xl border-b border-sky-950/15 pb-8">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Welbeck Street Reception &amp; Direct Booking Desk · London W1G [DEMO]
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#0C4A6E] sm:text-5xl">
          Book a Consultation or Contact Reception
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[#334155]">
          Submit a confidential scheduling request online or telephone our Marylebone reception desk directly. Existing post-procedure patients with clinical questions can call our dedicated post-procedure line below.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<BookingForm />}>
            <ContactFormWithParams />
          </Suspense>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#0C4A6E]">
              Marylebone Clinic Details [DEMO]
            </h2>
            <dl className="mt-4 space-y-3.5 text-sm text-[#334155] tabular-nums">
              <div>
                <dt className="font-bold text-[#0C4A6E]">Clinic Address</dt>
                <dd>{CLINIC.registeredOffice}</dd>
              </div>
              <div>
                <dt className="font-bold text-[#0C4A6E]">Reception &amp; Bookings</dt>
                <dd>
                  <a
                    href={CLINIC.phoneReceptionHref}
                    className="font-bold text-[#0F766E] underline underline-offset-4"
                  >
                    {CLINIC.phoneReception}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#0C4A6E]">Post-Procedure Clinical Line</dt>
                <dd>
                  <a
                    href={CLINIC.phonePostOpHref}
                    className="font-bold text-[#BE123C] underline underline-offset-4"
                  >
                    {CLINIC.phonePostOp}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#0C4A6E]">Email</dt>
                <dd>
                  <a
                    href={`mailto:${CLINIC.emailGeneral}`}
                    className="font-bold text-[#0F766E] underline underline-offset-4"
                  >
                    {CLINIC.emailGeneral}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[#0C4A6E]">Consulting Hours</dt>
                <dd>{CLINIC.hours}</dd>
              </div>
            </dl>
          </div>

          <TwoClickMapEmbed />

          <PhotoSlot
            tag="CLINIC"
            aspect="16:10"
            label="[CLINIC PHOTO: Townhouse doorway & discreet reception entrance, 28 Welbeck Street, Marylebone W1G]"
            alt="Welbeck Street Marylebone clinic entrance photo placeholder in London W1G"
          />
        </div>
      </div>
    </div>
  );
}
