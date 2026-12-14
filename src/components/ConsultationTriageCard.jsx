'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { pushCroEvent } from '@/lib/consentManager';

const PATHWAYS = [
  {
    id: 'consultant-dermatology',
    label: 'Consultant Dermatology / Mole Check',
    doctor: 'Dr Alistair Finch [DEMO]',
    duration: '35 mins',
    feeDemo: '£220 (VAT-Exempt Medical Care) [DEMO]',
    note: 'GMC-numbered receipt suitable for Bupa, AXA Health, Vitality & Aviva claims',
  },
  {
    id: 'aesthetic-medicine',
    label: 'Doctor-Led Aesthetic Consultation',
    doctor: 'Dr Charlotte Pemberton [DEMO]',
    duration: '45 mins',
    feeDemo: '£125 (Incl. 20% UK VAT) [DEMO]',
    note: 'Face-to-face doctor assessment required; cooling-off period included',
  },
  {
    id: 'private-gp-screening',
    label: 'Private GP / Preventive Health Screen',
    doctor: 'Dr Amara Osei [DEMO]',
    duration: '45 mins',
    feeDemo: '£180 (VAT-Exempt Medical Care) [DEMO]',
    note: 'UKAS London blood lab coordination & written doctor summary',
  },
  {
    id: 'medical-laser-skin',
    label: 'Vascular Laser & Clinical Skin Scan',
    doctor: 'Dr Edward Ashworth [DEMO]',
    duration: '30 mins',
    feeDemo: '£95 scan & patch test (Incl. 20% VAT) [DEMO]',
    note: 'Includes multi-spectral imaging and mandatory clinical safety patch test',
  },
];

export default function ConsultationTriageCard() {
  const router = useRouter();
  const [pathwayId, setPathwayId] = useState(PATHWAYS[0].id);
  const [patientStatus, setPatientStatus] = useState('new-patient');
  const [preferredWindow, setPreferredWindow] = useState('morning');

  const selected = useMemo(
    () => PATHWAYS.find((item) => item.id === pathwayId) || PATHWAYS[0],
    [pathwayId]
  );

  const handleProceed = (event) => {
    event.preventDefault();
    pushCroEvent('funnel_step_complete', {
      step_name: 'uk_clinic_hero_triage_selected',
      consultation_type: selected.id,
      patient_status: patientStatus,
      preferred_window: preferredWindow,
    });
    const params = new URLSearchParams({
      service: selected.id,
      status: patientStatus,
      window: preferredWindow,
    });
    router.push(`/contact?${params.toString()}#booking-form`);
  };

  return (
    <div className="rounded-2xl border border-sky-950/15 bg-white p-6 shadow-sm sm:p-8">
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-bold tracking-wide text-[#0F766E] uppercase">
          Pre-Visit Consultation Triage · Marylebone W1G [DEMO]
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-[#0C4A6E]">
          Check Doctor Availability &amp; Fee Structure
        </h2>
      </div>

      <form onSubmit={handleProceed} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="uk-triage-pathway"
            className="block text-sm font-bold text-[#0C4A6E]"
          >
            1. Consultation Focus
          </label>
          <select
            id="uk-triage-pathway"
            value={pathwayId}
            onChange={(e) => setPathwayId(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-[#0F172A]"
          >
            {PATHWAYS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="uk-triage-status"
              className="block text-sm font-bold text-[#0C4A6E]"
            >
              2. Patient Type
            </label>
            <select
              id="uk-triage-status"
              value={patientStatus}
              onChange={(e) => setPatientStatus(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="new-patient">New Patient</option>
              <option value="returning-patient">Returning Patient</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="uk-triage-window"
              className="block text-sm font-bold text-[#0C4A6E]"
            >
              3. Preferred Window
            </label>
            <select
              id="uk-triage-window"
              value={preferredWindow}
              onChange={(e) => setPreferredWindow(e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-[#0F172A]"
            >
              <option value="morning">Weekday Morning (08:30 to 12:30)</option>
              <option value="afternoon">Weekday Afternoon (13:00 to 18:30)</option>
              <option value="saturday">Saturday Morning (09:00 to 14:00)</option>
            </select>
          </div>
        </div>

        {/* Strictly valid <dl> summary */}
        <dl className="rounded-xl bg-[#CCFBF1]/45 p-4 text-sm tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-sky-950/10 pb-2">
            <dt className="text-xs font-bold text-[#0C4A6E] uppercase">Named Lead Clinician</dt>
            <dd className="font-bold text-[#0C4A6E]">{selected.doctor}</dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-sky-950/10 py-2">
            <dt className="text-xs font-bold text-[#0C4A6E] uppercase">Indicative Fee &amp; VAT</dt>
            <dd className="font-bold text-[#0F766E]">{selected.feeDemo}</dd>
          </div>
          <div className="pt-2">
            <dt className="text-xs font-bold text-[#0C4A6E] uppercase">Duration &amp; Guidance</dt>
            <dd className="mt-0.5 text-xs leading-relaxed text-[#334155]">
              {selected.duration} appointment · {selected.note}
            </dd>
          </div>
        </dl>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#BE123C] px-5 text-base font-bold text-white transition-colors hover:bg-[#9F1239]"
        >
          Continue to Consultation Request
        </button>

        <p className="text-xs text-[#334155]">
          No clinical details entered here · Welbeck Street reception confirms your slot within 2 working hours [DEMO SLA].
        </p>
      </form>
    </div>
  );
}
