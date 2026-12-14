'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pushCroEvent } from '@/lib/consentManager';
import ThankYouView from '@/components/ThankYouView';

const CONSULTATION_OPTIONS = [
  { value: 'consultant-dermatology', label: 'Consultant Medical Dermatology & Mole Check (VAT-Exempt)', offerId: 'uk_clinic_consultant_derm' },
  { value: 'aesthetic-medicine', label: 'Doctor-Led Aesthetic Medicine Consultation (20% UK VAT)', offerId: 'uk_clinic_aesthetic_review' },
  { value: 'private-gp-screening', label: 'Private GP & Executive Health Screen (VAT-Exempt)', offerId: 'uk_clinic_private_gp' },
  { value: 'medical-laser-skin', label: 'Vascular Laser & Clinical Skin Scan Patch Test', offerId: 'uk_clinic_laser_skin' },
  { value: 'follow-up-review', label: 'Follow-Up Clinical Review (Existing Patient)', offerId: 'uk_clinic_follow_up' },
];

export default function BookingForm({
  initialService = 'consultant-dermatology',
  initialStatus = 'new-patient',
  initialWindow = 'morning',
}) {
  const idempotencyKeyRef = useRef(
    `ch-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    consultationType: initialService,
    patientStatus: initialStatus,
    preferredWindow: initialWindow,
    generalNotes: '',
    ukGdprConsent: false,
    reminderOptIn: false,
    pecrMarketingOptIn: false,
    website_url: '', // Honeypot trap
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    const validService = CONSULTATION_OPTIONS.some((o) => o.value === initialService)
      ? initialService
      : 'consultant-dermatology';
    setFormData((prev) => ({
      ...prev,
      consultationType: validService,
      patientStatus: initialStatus || prev.patientStatus,
      preferredWindow: initialWindow || prev.preferredWindow,
    }));
  }, [initialService, initialStatus, initialWindow]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateClient = () => {
    const nextErrors = {};
    if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.replace(/[^0-9+]/g, '').length < 9) {
      nextErrors.phone = 'Please enter a valid UK mobile or landline number.';
    }
    if (!formData.ukGdprConsent) {
      nextErrors.ukGdprConsent =
        'Please confirm our Privacy Policy notice so we can arrange your consultation under UK GDPR.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setSubmitError('Please review the highlighted required fields below before submitting.');
      const fieldIdMap = {
        fullName: 'uk-clinic-name',
        phone: 'uk-clinic-phone',
        email: 'uk-clinic-email',
        ukGdprConsent: 'uk-clinic-gdpr',
      };
      const firstKey = Object.keys(clientErrors)[0];
      const firstEl = firstKey ? document.getElementById(fieldIdMap[firstKey]) : null;
      if (firstEl) {
        firstEl.focus();
      }
      pushCroEvent('form_validation_error', {
        form_id: 'uk_clinic_booking_main',
        invalid_fields: Object.keys(clientErrors).join(','),
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/lead-capture', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKeyRef.current,
        },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            'Could not submit your booking request automatically. Please telephone Marylebone reception on 020 7946 0182.'
        );
        pushCroEvent('form_validation_error', {
          form_id: 'uk_clinic_booking_main',
          status: response.status,
        });
        return;
      }

      const selectedOption =
        CONSULTATION_OPTIONS.find((opt) => opt.value === formData.consultationType) ||
        CONSULTATION_OPTIONS[0];

      pushCroEvent('generate_lead', {
        offer_id: selectedOption.offerId,
        routing_queue: payload.routingQueue,
        patient_status: formData.patientStatus,
      });

      setSubmissionResult(payload);
    } catch {
      setSubmitError(
        'Network error while submitting your request. Please retry or call 020 7946 0182.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    idempotencyKeyRef.current = `ch-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSubmissionResult(null);
    setErrors({});
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      generalNotes: '',
      ukGdprConsent: false,
      reminderOptIn: false,
      pecrMarketingOptIn: false,
      website_url: '',
    }));
  };

  if (submissionResult) {
    return <ThankYouView submission={submissionResult} onReset={handleReset} />;
  }

  return (
    <div
      id="booking-form"
      className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Confidential Marylebone Reception Desk · London W1G
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#0C4A6E] sm:text-3xl">
          Request a Doctor-Led Consultation
        </h2>
        <p className="mt-2 text-base text-[#334155]">
          Only essential scheduling fields are collected online. Our reception team confirms your named GMC-registered clinician and exact fee in writing before any visit.
        </p>
      </div>

      {/* Prominent Medical Privacy Notice Directly on Form (Archetype A Requirement) */}
      <div className="mt-5 rounded-xl bg-[#CCFBF1]/45 p-4 text-sm text-[#0C4A6E]">
        <p className="font-bold">Medical Privacy &amp; Data Minimisation Notice (UK GDPR Art. 9 &amp; DPA 2018)</p>
        <p className="mt-1 text-xs leading-relaxed text-[#0C4A6E]">
          Please do not enter NHS numbers, detailed clinical diagnoses, or medical photographs in this initial web form. Encrypted clinical intake is shared securely after appointment confirmation. Read our{' '}
          <Link href="/privacy" className="font-bold underline underline-offset-2">
            Privacy &amp; Health Data Policy
          </Link>
          .
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-[#BE123C]/40 bg-rose-50 p-4 text-sm font-bold text-[#9F1239]"
        >
          {submitError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot anti-bot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="uk-clinic-website-url">Leave this field empty</label>
          <input
            id="uk-clinic-website-url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website_url}
            onChange={(e) => updateField('website_url', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-clinic-name" className="block text-sm font-bold text-[#0C4A6E]">
              Full Name <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="uk-clinic-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={formData.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'uk-clinic-err-name' : undefined}
              placeholder="e.g. Catherine Hargreaves"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
            />
            {errors.fullName ? (
              <p id="uk-clinic-err-name" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="uk-clinic-phone" className="block text-sm font-bold text-[#0C4A6E]">
              UK Telephone Number <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="uk-clinic-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={formData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'uk-clinic-err-phone' : undefined}
              placeholder="e.g. 07700 900182"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A] tabular-nums"
            />
            {errors.phone ? (
              <p id="uk-clinic-err-phone" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-clinic-email" className="block text-sm font-bold text-[#0C4A6E]">
              Email Address <span className="text-[#BE123C]">*</span>
            </label>
            <input
              id="uk-clinic-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={formData.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'uk-clinic-err-email' : undefined}
              placeholder="e.g. patient@example-demo.co.uk"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-base text-[#0F172A]"
            />
            {errors.email ? (
              <p id="uk-clinic-err-email" role="alert" className="mt-1 text-xs font-bold text-[#9F1239]">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="uk-clinic-service" className="block text-sm font-bold text-[#0C4A6E]">
              Consultation Type <span className="text-[#BE123C]">*</span>
            </label>
            <select
              id="uk-clinic-service"
              name="consultationType"
              value={formData.consultationType}
              onChange={(e) => updateField('consultationType', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              {CONSULTATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="uk-clinic-status" className="block text-sm font-bold text-[#0C4A6E]">
              Patient Status
            </label>
            <select
              id="uk-clinic-status"
              name="patientStatus"
              value={formData.patientStatus}
              onChange={(e) => updateField('patientStatus', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="new-patient">New Patient</option>
              <option value="returning-patient">Returning Patient</option>
            </select>
          </div>

          <div>
            <label htmlFor="uk-clinic-window" className="block text-sm font-bold text-[#0C4A6E]">
              Preferred Appointment Window
            </label>
            <select
              id="uk-clinic-window"
              name="preferredWindow"
              value={formData.preferredWindow}
              onChange={(e) => updateField('preferredWindow', e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="morning">Weekday Morning (08:30 to 12:30)</option>
              <option value="afternoon">Weekday Afternoon (13:00 to 18:30)</option>
              <option value="saturday">Saturday Morning (09:00 to 14:00)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="uk-clinic-notes" className="block text-sm font-bold text-[#0C4A6E]">
            Scheduling Preferences (Optional, Non-Clinical)
          </label>
          <textarea
            id="uk-clinic-notes"
            name="generalNotes"
            rows={3}
            value={formData.generalNotes}
            onChange={(e) => updateField('generalNotes', e.target.value)}
            placeholder="Share preferred days, clinician preference, or callback times. Keep sensitive clinical details for your doctor."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-[#0F172A]"
          />
        </div>

        {/* Unchecked UK GDPR & PECR Reg. 22 Consent Checkboxes */}
        <div className="space-y-3.5 border-t border-slate-200 pt-5">
          <label htmlFor="uk-clinic-gdpr" className="flex items-start gap-3">
            <input
              id="uk-clinic-gdpr"
              name="ukGdprConsent"
              type="checkbox"
              checked={formData.ukGdprConsent}
              onChange={(e) => updateField('ukGdprConsent', e.target.checked)}
              aria-invalid={Boolean(errors.ukGdprConsent)}
              aria-describedby={errors.ukGdprConsent ? 'uk-clinic-err-gdpr' : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#0F172A]">
              <strong>Required:</strong> I acknowledge that Cavendish &amp; Harley Medical Clinic Ltd [DEMO] will process my contact and scheduling details to arrange this consultation under the{' '}
              <Link href="/privacy" className="font-bold text-[#0F766E] underline underline-offset-2">
                Privacy &amp; Health Data Policy
              </Link>{' '}
              (UK GDPR &amp; Data Protection Act 2018). I may withdraw consent or request erasure at any time.
            </span>
          </label>
          {errors.ukGdprConsent ? (
            <p id="uk-clinic-err-gdpr" role="alert" className="text-xs font-bold text-[#9F1239]">
              {errors.ukGdprConsent}
            </p>
          ) : null}

          <label htmlFor="uk-clinic-reminders" className="flex items-start gap-3">
            <input
              id="uk-clinic-reminders"
              name="reminderOptIn"
              type="checkbox"
              checked={formData.reminderOptIn}
              onChange={(e) => updateField('reminderOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Send me discreet SMS or email appointment reminders and the digital pre-visit preparation checklist (opt out anytime).
            </span>
          </label>

          <label htmlFor="uk-clinic-marketing" className="flex items-start gap-3">
            <input
              id="uk-clinic-marketing"
              name="pecrMarketingOptIn"
              type="checkbox"
              checked={formData.pecrMarketingOptIn}
              onChange={(e) => updateField('pecrMarketingOptIn', e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0F766E]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              <strong>Optional:</strong> Email me seasonal dermatology guidance and clinic opening notices. Unsubscribe with one click anytime (UK PECR Reg. 22).
            </span>
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#BE123C] px-6 text-base font-bold text-white transition-colors hover:bg-[#9F1239] disabled:bg-slate-400"
          >
            {submitting ? 'Sending to Marylebone Desk...' : 'Submit Consultation Request'}
          </button>
          <p className="mt-2.5 text-xs font-medium text-[#334155]">
            No payment taken online · Reception confirms availability within 2 working hours [DEMO SLA] · Discreet London W1G clinic.
          </p>
        </div>
      </form>
    </div>
  );
}
