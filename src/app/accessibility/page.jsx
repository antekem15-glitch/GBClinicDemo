import { CLINIC } from '@/data/clinicData';

export const metadata = {
  title: 'Accessibility Statement (WCAG 2.2 AA & Equality Act 2010)',
  description:
    'Accessibility conformance statement aligned with WCAG 2.2 Level AA, EN 301 549 v3.2.1, and the UK Equality Act 2010.',
};

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          WCAG 2.2 Level AA · EN 301 549 v3.2.1 · UK Equality Act 2010
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-[#0C4A6E] sm:text-4xl">
          Accessibility Statement
        </h1>

        <div className="mt-6 space-y-6 text-base leading-relaxed text-[#334155]">
          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              1. Conformance Status
            </h2>
            <p className="mt-2">
              {CLINIC.name} is designed to conform to <strong>WCAG 2.2 Level AA</strong> and <strong>EN 301 549 v3.2.1</strong>, supporting our reasonable adjustments duties under the <strong>Equality Act 2010</strong> in England and Wales.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              2. Key WCAG 2.2 AA Controls Implemented
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-5">
              <li>
                <strong>Colour Contrast (&gt;= 4.5:1):</strong> All text, tables, form inputs, and interactive controls meet or exceed 4.5:1 contrast.
              </li>
              <li>
                <strong>Focus Not Obscured (SC 2.4.11):</strong> High-contrast 3px focus indicators paired with <code>scroll-margin-top</code> offsets keep focused links and inputs clear of the sticky navigation bar.
              </li>
              <li>
                <strong>No Dragging-Only Interactions (SC 2.5.7):</strong> Every consultation triage selector, specialty tab, FAQ accordion, and booking control works via single clicks and keyboard input.
              </li>
              <li>
                <strong>Consistent Help (SC 3.2.6) &amp; Keyboard Modals:</strong> Direct telephone and email support links sit in consistent header, footer, and contact positions; mobile navigation and cookie modals use <code>role=&quot;dialog&quot;</code> and close via Escape or backdrop click.
              </li>
              <li>
                <strong>Reduced Motion &amp; Screen Reader Alt Hygiene:</strong> Transitions respect <code>prefers-reduced-motion: reduce</code>, decorative SVGs carry <code>aria-hidden=&quot;true&quot;</code>, and clinician PhotoSlots avoid duplicating visible names.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              3. Accessibility Feedback &amp; Alternative Formats
            </h2>
            <p className="mt-2">
              If you experience any accessibility barrier or would like our fee schedule or preparation checklist in large print or plain-text email format, contact our Marylebone desk:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 tabular-nums">
              <li>
                Email:{' '}
                <a href={`mailto:${CLINIC.emailAccessibility}`} className="font-bold text-[#0F766E] underline">
                  {CLINIC.emailAccessibility}
                </a>
              </li>
              <li>
                Telephone:{' '}
                <a href={CLINIC.phoneReceptionHref} className="font-bold text-[#0F766E] underline">
                  {CLINIC.phoneReception}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-[#0C4A6E]">
              4. UK Enforcement &amp; Independent Advice
            </h2>
            <p className="mt-2">
              If you are unhappy with how we respond to an accessibility request in England or Wales, you can seek independent advice from the <strong>Equality Advisory and Support Service (EASS)</strong> (www.equalityadvisoryservice.com). Enforcement of the Equality Act 2010 in Great Britain is overseen by the <strong>Equality and Human Rights Commission (EHRC)</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
