import Link from 'next/link';
import { CLINIC } from '@/data/clinicData';

export const metadata = {
  title: 'Page Not Found (404)',
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-sky-950/15 bg-white p-8 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#BE123C] uppercase tabular-nums">
          HTTP 404 · Page Not Found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0C4A6E] sm:text-4xl">
          We could not locate that clinic page.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#334155]">
          The address may have moved or been entered incorrectly. Use the links below to view our treatments, meet our GMC-registered doctors, or telephone our Marylebone reception desk directly.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#BE123C] px-6 text-sm font-bold text-white hover:bg-[#9F1239]"
          >
            Return to Clinic Home
          </Link>
          <Link
            href="/team"
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-sky-950/20 bg-white px-5 text-sm font-bold text-[#0C4A6E] hover:bg-[#CCFBF1]/40"
          >
            Meet Our GMC Doctors
          </Link>
          <a
            href={CLINIC.phoneReceptionHref}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#0C4A6E] px-5 text-sm font-bold text-white tabular-nums hover:bg-[#082F49]"
          >
            Call Reception: {CLINIC.phoneReception}
          </a>
        </div>
      </div>
    </section>
  );
}
