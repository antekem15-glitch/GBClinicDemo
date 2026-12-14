'use client';

import React from 'react';
import { openCookiePreferences } from '@/lib/consentManager';

export default function CookieSettingsTrigger() {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0C4A6E] px-5 text-sm font-bold text-white hover:bg-[#082F49]"
    >
      Open Cookie &amp; Consent Settings
    </button>
  );
}
