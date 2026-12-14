'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getStoredConsent,
  initConsentModeDefault,
  saveConsentPreferences,
  subscribeToOpenPreferences,
} from '@/lib/consentManager';

/**
 * Interaction-gated Cookie Consent UI for England & Wales (PECR 2003 & UK GDPR).
 * - Immediately sets Consent Mode v2 default to 'denied'.
 * - Renders Layer 1 only after first user interaction so LCP and Speed Index stay unaffected.
 * - Equally prominent "Reject All" and "Accept All" buttons on Layer 1.
 */
export default function CookieConsent() {
  const [hasInteracted, setHasInteracted] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  useEffect(() => {
    initConsentModeDefault();

    const stored = getStoredConsent();
    if (stored) {
      setAnalyticsEnabled(stored.analytics);
      setMarketingEnabled(stored.marketing);
    }

    const unsubscribe = subscribeToOpenPreferences(() => {
      const latest = getStoredConsent();
      setAnalyticsEnabled(Boolean(latest?.analytics));
      setMarketingEnabled(Boolean(latest?.marketing));
      setPrefsOpen(true);
      setBannerVisible(false);
    });

    if (stored) {
      return unsubscribe;
    }

    const triggerInteraction = () => {
      setHasInteracted(true);
      if (!getStoredConsent()) {
        setBannerVisible(true);
      }
      cleanupListeners();
    };

    const events = ['pointerdown', 'mousemove', 'keydown', 'scroll', 'touchstart'];
    const cleanupListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, triggerInteraction));
    };

    events.forEach((evt) =>
      window.addEventListener(evt, triggerInteraction, { passive: true, once: true })
    );

    return () => {
      cleanupListeners();
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!prefsOpen) {
      return;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPrefsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prefsOpen]);

  const handleRejectAll = () => {
    saveConsentPreferences({ analytics: false, marketing: false });
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true });
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  const handleSaveCustom = () => {
    saveConsentPreferences({
      analytics: analyticsEnabled,
      marketing: marketingEnabled,
    });
    setBannerVisible(false);
    setPrefsOpen(false);
  };

  if (!prefsOpen && (!hasInteracted || !bannerVisible)) {
    return null;
  }

  return (
    <>
      {bannerVisible && !prefsOpen ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="uk-clinic-cookie-banner-heading"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-4xl rounded-2xl border border-sky-950/20 bg-white p-5 shadow-xl"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="uk-clinic-cookie-banner-heading"
                className="font-sans text-base font-bold text-[#0C4A6E]"
              >
                Cookie &amp; Privacy Settings (UK PECR &amp; UK GDPR)
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Strictly necessary cookies support navigation, form security, and consent storage. Optional analytics and marketing scripts stay blocked until you opt in. Change or withdraw consent anytime via Cookie Settings.{' '}
                <Link
                  href="/privacy"
                  className="font-semibold text-[#0F766E] underline underline-offset-4 hover:text-[#0C4A6E]"
                >
                  Privacy &amp; Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] rounded-xl bg-[#0C4A6E] px-5 text-sm font-bold text-white hover:bg-[#082F49]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] rounded-xl bg-[#0F766E] px-5 text-sm font-bold text-white hover:bg-[#0C4A6E]"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => {
                  setPrefsOpen(true);
                  setBannerVisible(false);
                }}
                className="min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-[#0C4A6E] hover:bg-slate-50"
              >
                Preferences
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {prefsOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setPrefsOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="uk-clinic-cookie-prefs-heading"
            className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2
                  id="uk-clinic-cookie-prefs-heading"
                  className="font-serif text-xl font-bold text-[#0C4A6E]"
                >
                  Manage Cookie Preferences
                </h2>
                <p className="mt-1 text-xs text-[#334155]">
                  UK PECR (2003), UK GDPR &amp; Google Consent Mode v2
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                aria-label="Close cookie preferences"
                className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-bold text-[#0C4A6E] hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-[#0C4A6E]">
                    Strictly Necessary Cookies
                  </span>
                  <span className="rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-xs font-bold text-[#0C4A6E]">
                    Always Active
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#334155]">
                  Essential for same-origin security, booking submission, and recording your consent choice.
                </p>
              </div>

              <label
                htmlFor="uk-clinic-consent-analytics"
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#0F766E]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#0C4A6E]">
                    Analytics &amp; Usability Measurement
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#334155]">
                    Consent-gated measurement of consultation triage completions and form errors. Off by default.
                  </span>
                </div>
                <input
                  id="uk-clinic-consent-analytics"
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
                />
              </label>

              <label
                htmlFor="uk-clinic-consent-marketing"
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-4 hover:border-[#0F766E]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#0C4A6E]">
                    Marketing &amp; Campaign Attribution
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#334155]">
                    Controls ad storage signals under Google Consent Mode v2. Off by default.
                  </span>
                </div>
                <input
                  id="uk-clinic-consent-marketing"
                  type="checkbox"
                  checked={marketingEnabled}
                  onChange={(e) => setMarketingEnabled(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={handleRejectAll}
                className="min-h-[48px] rounded-xl bg-[#0C4A6E] px-4 text-sm font-bold text-white hover:bg-[#082F49]"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-[#0C4A6E] hover:bg-slate-50"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[48px] rounded-xl bg-[#0F766E] px-4 text-sm font-bold text-white hover:bg-[#0C4A6E]"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
