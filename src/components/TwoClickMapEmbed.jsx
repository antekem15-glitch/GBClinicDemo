'use client';

import React, { useState } from 'react';
import { CLINIC } from '@/data/clinicData';

/**
 * 2-Click Privacy-Blocked Map Shield (UK PECR & UK GDPR).
 * Zero requests are issued to Google LLC until the visitor clicks "Load Interactive Google Map".
 */
export default function TwoClickMapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-2xl border border-sky-950/15 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#FAFAFA] px-4 py-2.5 text-xs font-bold text-[#0C4A6E]">
          <span>Google Maps Embed Active (External Third-Party Service)</span>
          <button
            type="button"
            onClick={() => setLoaded(false)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-[#0C4A6E] hover:bg-slate-100"
          >
            Unload Map
          </button>
        </div>
        <div className="aspect-[16/10] w-full">
          <iframe
            title="Welbeck Street Marylebone London W1G Clinic Demo Map"
            src="https://www.google.com/maps?q=Welbeck+Street+Marylebone+London+W1G&output=embed"
            width="800"
            height="500"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0C4A6E]/35 bg-[#CCFBF1]/30 p-6 text-center">
      <span className="rounded-full bg-[#0C4A6E] px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
        2-Click Privacy Map Shield
      </span>
      <h3 className="mt-3 font-serif text-xl font-bold text-[#0C4A6E]">
        Welbeck Street Clinic, Marylebone W1G [DEMO]
      </h3>
      <p className="mt-2 max-w-md text-sm text-[#334155]">
        {CLINIC.registeredOffice}. External map tiles from Google LLC stay blocked until clicked to comply with UK PECR and UK GDPR.
      </p>
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0C4A6E] px-5 text-sm font-bold text-white hover:bg-[#082F49]"
      >
        Load Interactive Google Map
      </button>
    </div>
  );
}
