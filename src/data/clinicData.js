export const CLINIC = {
  name: 'Cavendish & Harley Medical Clinic Ltd [DEMO]',
  shortName: 'Cavendish & Harley Clinic [DEMO]',
  tagline: 'Doctor-Led Aesthetic Medicine, Consultant Dermatology & Private GPs in Marylebone, London W1G',
  jurisdiction: 'England & Wales',
  companyNumber: '00000000 (Registered in England and Wales) [DEMO]',
  vatNumber: 'GB 000 0000 00 (Cosmetic Aesthetics 20% UK VAT · Medical Care VAT-Exempt) [DEMO]',
  cqcNote: 'Regulated medical activities structured for CQC inspection standards & GMC governance [DEMO]',
  registeredOffice: '28 Welbeck Street, Marylebone, London, W1G 8EW, England [DEMO]',
  phoneReception: '020 7946 0182',
  phoneReceptionHref: 'tel:+442079460182',
  phonePostOp: '020 7946 0189',
  phonePostOpHref: 'tel:+442079460189',
  emailGeneral: 'reception@cavendishharley-demo.co.uk',
  emailPrivacy: 'privacy@cavendishharley-demo.co.uk',
  emailAccessibility: 'accessibility@cavendishharley-demo.co.uk',
  hours: 'Mon to Fri 08:30 to 18:30 · Sat 09:00 to 14:00 (By Appointment)',
  callbackSla: 'Direct Marylebone reception confirmation within 2 working hours [DEMO SLA]',
  indemnityDemo: 'MDU / MPS Clinical Indemnity Cover £10,000,000 [DEMO]',
};

export const ACCREDITATIONS = [
  {
    code: 'GMC REGISTERED [DEMO]',
    title: 'General Medical Council',
    detail: 'Every medical assessment and prescription-only aesthetic consultation is conducted by a GMC-registered doctor [DEMO].',
  },
  {
    code: 'CQC GOVERNANCE [DEMO]',
    title: 'Care Quality Commission Framework',
    detail: 'Clinical infection control, medicines management, and safeguarding aligned with CQC standards in England [DEMO].',
  },
  {
    code: 'MHRA & CAP CODE [DEMO]',
    title: 'Ethical POM Standards',
    detail: 'Zero public promotion of prescription-only medicines; face-to-face doctor assessment and cooling-off period required [DEMO].',
  },
  {
    code: 'UK GDPR ART. 9 [DEMO]',
    title: 'Health Data & DSPT Governance',
    detail: 'Special-category medical records protected under UK GDPR, Data Protection Act 2018, and ICO guidance [DEMO].',
  },
];

export const TREATMENTS = [
  {
    id: 'consultant-dermatology',
    category: 'Medical Care · VAT-Exempt',
    title: 'Consultant Medical Dermatology & Mole Mapping',
    duration: '30 to 40 mins',
    feeSummaryDemo: 'From £220 (Medical Care, VAT-Exempt) [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 35-minute consultant skin examination with digital dermoscopy of up to 3 lesions, written diagnosis, and GP summary letter.',
    summary:
      'Direct access to a GMC Specialist Register consultant dermatologist for mole surveillance, rosacea, adult acne, melasma, and eczema without NHS waiting-list delays.',
    clinicalScope: [
      'Digital dermoscopy mole checks with baseline photographic surveillance',
      'Evidence-based prescription dermatology protocols tailored to skin barrier health',
      'Written clinical letter and GMC-numbered receipt for Bupa, AXA Health, Vitality, or Aviva outpatient claims',
    ],
    vatTreatment: 'VAT-exempt medical healthcare under HMRC rules for GMC-registered medical care',
    offerId: 'uk_clinic_consultant_derm',
  },
  {
    id: 'aesthetic-medicine',
    category: 'Doctor-Led Aesthetics · 20% VAT',
    title: 'Doctor-Led Aesthetic Medicine & Facial Anatomy Review',
    duration: '45 mins',
    feeSummaryDemo: 'Consultation £125 incl. 20% VAT [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 45-minute medical facial anatomy assessment, clinical history screening, multi-spectral skin scan, and written cooling-off proposal. Prescription-only medicines are assessed strictly in person and never offered as promotional packages.',
    summary:
      'Conservative, anatomy-led aesthetic medicine focused on skin longevity, tissue quality, and subtle proportion, delivered exclusively by doctors on the GMC register.',
    clinicalScope: [
      'Mandatory face-to-face clinical suitability and medical contraindication screening',
      'Regenerative polynucleotides, medical-grade chemical resurfacing, and skin-quality protocols',
      'Written cooling-off period with zero same-day sales pressure and direct doctor aftercare line',
    ],
    vatTreatment: '20% standard UK VAT applies to purely cosmetic non-therapeutic procedures',
    offerId: 'uk_clinic_aesthetic_review',
  },
  {
    id: 'private-gp-screening',
    category: 'Private Medicine · VAT-Exempt',
    title: 'Private GP & Executive Preventive Health Screen',
    duration: '45 to 60 mins',
    feeSummaryDemo: 'From £180 (Medical Care, VAT-Exempt) [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: 45-minute Marylebone private GP appointment including full history review, venous blood panel coordination, and written results follow-up.',
    summary:
      'Unhurried private physician appointments covering cardiometabolic blood screening, thyroid and iron panels, perimenopause care, and direct Harley Street specialist referrals.',
    clinicalScope: [
      'Comprehensive venous blood biomarker panels processed by UKAS-accredited London laboratories',
      'Dedicated 45 to 60 minute review with continuity under your named physician',
      'Direct referral letters to central London hospital consultants and imaging centres',
    ],
    vatTreatment: 'VAT-exempt medical healthcare under HMRC qualifying health services rules',
    offerId: 'uk_clinic_private_gp',
  },
  {
    id: 'medical-laser-skin',
    category: 'Clinical Devices · Mixed VAT',
    title: 'Vascular Laser, Pigmentation & Clinical Skin Diagnostics',
    duration: '30 to 45 mins',
    feeSummaryDemo: 'Skin scan & patch test £95 incl. 20% VAT [DEMO]',
    feeExampleDemo:
      'Indicative [DEMO] example: Multi-spectral dermal imaging, Fitzpatrick phototype check, and mandatory safety test patch prior to vascular or pigment laser therapy.',
    summary:
      'Doctor-supervised medical-grade laser and light protocols for facial telangiectasia, rosacea redness, sun damage, and acne scar remodelling.',
    clinicalScope: [
      'Mandatory clinician evaluation and patch test before any full-area laser appointment',
      'UKCA/CE-marked medical laser platforms operated under written Laser Protection rules',
      'Written photoprotection and post-laser barrier recovery plan provided at handover',
    ],
    vatTreatment: '20% UK VAT on cosmetic sessions; VAT-exempt only where clinically indicated as medical treatment',
    offerId: 'uk_clinic_laser_skin',
  },
];

export const FEE_ROWS = [
  {
    service: 'Private GP Consultation (30 mins) [DEMO]',
    category: 'Private Medicine',
    feeDemo: '£180',
    vatNote: 'VAT-Exempt (Medical Care)',
    insurerNote: 'Self-pay or insurer receipt showing GMC number',
  },
  {
    service: 'Consultant Dermatology & Dermoscopy (35 mins) [DEMO]',
    category: 'Medical Dermatology',
    feeDemo: '£220',
    vatNote: 'VAT-Exempt (Medical Care)',
    insurerNote: 'Eligible for Bupa, AXA Health, Vitality & Aviva pre-authorisation',
  },
  {
    service: 'Executive Preventive Health & Blood Review (60 mins) [DEMO]',
    category: 'Preventive Medicine',
    feeDemo: '£360',
    vatNote: 'VAT-Exempt (Medical Care)',
    insurerNote: 'Includes UKAS lab coordination & written doctor report',
  },
  {
    service: 'Doctor Aesthetic Anatomy Consultation (45 mins) [DEMO]',
    category: 'Aesthetic Medicine',
    feeDemo: '£125',
    vatNote: 'Incl. 20% UK VAT',
    insurerNote: 'Purely cosmetic care is self-pay and not insurer-covered',
  },
  {
    service: 'Clinical Skin Scan & Laser Safety Patch Test (30 mins) [DEMO]',
    category: 'Clinical Devices',
    feeDemo: '£95',
    vatNote: 'Incl. 20% UK VAT',
    insurerNote: 'Required safety protocol before vascular/pigment laser sessions',
  },
  {
    service: 'Follow-Up Clinical Review (20 mins) [DEMO]',
    category: 'Continuity of Care',
    feeDemo: '£115',
    vatNote: 'VAT-Exempt (Medical) / 20% (Cosmetic)',
    insurerNote: 'Booked with your original named Welbeck Street clinician',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'dr-charlotte-pemberton',
    name: 'Dr Charlotte Pemberton [DEMO]',
    role: 'Medical Director & Consultant Aesthetic Physician',
    qualification: 'MBBS (Imperial) · MRCGP · MSc Aesthetic Medicine · GMC 0000001 [DEMO]',
    experience: '16 years NHS hospital medicine & Marylebone private practice [DEMO]',
    bio: 'Leads clinical governance, conservative facial anatomy consultations, and evidence-based skin health protocols at our Welbeck Street clinic [DEMO].',
    slotLabel: '[PHOTO: Dr Charlotte Pemberton, Medical Director: verified clinician portrait pending written UK GDPR consent]',
    altText: 'Medical Director and Consultant Aesthetic Physician, MBBS Imperial and MRCGP qualified',
  },
  {
    id: 'dr-alistair-finch',
    name: 'Dr Alistair Finch [DEMO]',
    role: 'Consultant Medical Dermatologist',
    qualification: 'BM BCh (Oxford) · FRCP · GMC Specialist Register Dermatology 0000002 [DEMO]',
    experience: '15 years consultant dermatology & dermoscopy in London [DEMO]',
    bio: 'Focuses on mole surveillance, digital dermoscopy, rosacea, inflammatory skin disease, and medical prescription protocols for adult patients [DEMO].',
    slotLabel: '[PHOTO: Dr Alistair Finch, Consultant Dermatologist: verified clinician portrait pending written UK GDPR consent]',
    altText: 'Consultant Medical Dermatologist, BM BCh Oxford and FRCP qualified',
  },
  {
    id: 'dr-amara-osei',
    name: 'Dr Amara Osei [DEMO]',
    role: 'Private GP & Women’s Preventive Health Lead',
    qualification: 'MBChB (Bristol) · MRCGP · BMS Menopause Specialist · GMC 0000003 [DEMO]',
    experience: '12 years private general practice & preventive diagnostics [DEMO]',
    bio: 'Delivers extended 45-minute private consultations covering executive blood biomarkers, thyroid and iron care, and British Menopause Society aligned hormone reviews [DEMO].',
    slotLabel: '[PHOTO: Dr Amara Osei, Private GP Lead: verified clinician portrait pending written UK GDPR consent]',
    altText: 'Private GP and Womens Preventive Health Lead, MRCGP and BMS specialist',
  },
  {
    id: 'dr-edward-ashworth',
    name: 'Dr Edward Ashworth [DEMO]',
    role: 'Medical Laser & Vascular Dermatology Physician',
    qualification: 'MBBS (UCL) · MRCS · UK Laser Protection Supervisor · GMC 0000004 [DEMO]',
    experience: '11 years surgical anatomy & medical laser governance [DEMO]',
    bio: 'Supervises vascular and pigmentation laser treatments, scar remodelling consultations, and clinical device safety audits across the practice [DEMO].',
    slotLabel: '[PHOTO: Dr Edward Ashworth, Medical Laser Physician: verified clinician portrait pending written UK GDPR consent]',
    altText: 'Medical Laser and Vascular Dermatology Physician, MBBS UCL and MRCS',
  },
  {
    id: 'sophie-carmichael',
    name: 'Sophie Carmichael [DEMO]',
    role: 'Senior Dermatology & Aesthetic Clinical Nurse',
    qualification: 'BSc Adult Nursing (KCL) · NMC Registered · Independent Prescriber [DEMO]',
    experience: '10 years dermatology nursing & post-procedure aftercare [DEMO]',
    bio: 'Oversees digital pre-visit medical intake, clinical skin imaging, aseptic treatment suites, and structured post-visit patient check-ins [DEMO].',
    slotLabel: '[PHOTO: Sophie Carmichael, Senior Clinical Nurse: verified staff portrait pending written UK GDPR consent]',
    altText: 'Senior Dermatology and Aesthetic Clinical Nurse, NMC Registered',
  },
  {
    id: 'hannah-patel',
    name: 'Hannah Patel [DEMO]',
    role: 'Clinic Director & Data Protection Lead',
    qualification: 'MSc Healthcare Leadership · CQC & UK GDPR Clinical Governance [DEMO]',
    experience: '13 years Harley Street medical district clinic operations [DEMO]',
    bio: 'Manages discreet scheduling, insurer billing compliance, CQC audit readiness, and strict Art. 9 UK GDPR patient data protection [DEMO].',
    slotLabel: '[PHOTO: Hannah Patel, Clinic Director: verified staff portrait pending written UK GDPR consent]',
    altText: 'Clinic Director and Data Protection Lead, MSc Healthcare Leadership',
  },
];

/**
 * STRICT MEDICAL & CAP CODE RULE:
 * Zero patient testimonials claiming clinical results or treatment outcomes.
 * Only consented non-clinical clinic experience statements (punctuality, discretion, fee clarity)
 * marked [DEMO] with initials avatars and UK DMCC Act 2024 transparency disclosure.
 */
export const PATIENT_EXPERIENCE_DEMO = [
  {
    id: 'uk-exp-1',
    initials: 'VH',
    author: 'Victoria H. [DEMO]',
    context: 'Appointment Punctuality & Discretion · Marylebone, W1',
    quote:
      'Reception confirmed my consultation slot within ninety minutes, the Welbeck Street waiting room was quiet and private, and my appointment began promptly without feeling hurried. [DEMO SAMPLE FEEDBACK]',
  },
  {
    id: 'uk-exp-2',
    initials: 'JC',
    author: 'Jonathan C. [DEMO]',
    context: 'Fee Clarity & Written Summary · Kensington, W8',
    quote:
      'The difference between VAT-exempt medical dermatology and cosmetic fees was sent clearly in writing beforehand, and my receipt included the GMC number my insurer requested. [DEMO SAMPLE FEEDBACK]',
  },
  {
    id: 'uk-exp-3',
    initials: 'AR',
    author: 'Ananya R. [DEMO]',
    context: 'Pre-Visit Preparation & Reception · Hampstead, NW3',
    quote:
      'Receiving the pre-visit checklist ahead of time meant zero clipboard paperwork on arrival, and reception handled my follow-up scheduling calmly and discreetly. [DEMO SAMPLE FEEDBACK]',
  },
];

export const PATIENT_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Online Consultation Triage & Minimal-Data Request',
    timing: '2 minutes online',
    detail:
      'Choose your specialty and preferred appointment window. Our website form captures contact and scheduling details only, keeping sensitive medical records off public web forms.',
  },
  {
    step: '02',
    title: 'Marylebone Reception Confirmation & Fee Breakdown',
    timing: 'Within 2 working hours [DEMO SLA]',
    detail:
      'Our Welbeck Street desk confirms your named GMC-registered physician, exact HMRC VAT treatment in writing, and sends optional consent-based reminders.',
  },
  {
    step: '03',
    title: 'Unhurried Doctor-Led Consultation (30 to 60 mins)',
    timing: 'In-clinic at London W1G',
    detail:
      'Meet your doctor in a quiet Marylebone consulting room for thorough examination, digital dermoscopy or anatomy review, and an honest written care plan with zero sales pressure.',
  },
  {
    step: '04',
    title: 'Written Clinical Summary, Receipts & Aftercare Line',
    timing: 'Same-day summary & direct access',
    detail:
      'Receive your written clinical plan, GMC-numbered receipt for UK private medical insurers (where clinically applicable), and direct access to our post-procedure clinical telephone line.',
  },
];

export const FAQS = [
  {
    question: 'What should I bring to my first appointment on Welbeck Street?',
    answer:
      'Please bring photo ID, a list of your current medications, supplements, and topical skincare prescriptions, plus any GP letters or recent blood test results. If attending for a mole check or facial assessment, arriving without heavy makeup allows clear clinical examination.',
  },
  {
    question: 'How long does an initial consultation last?',
    answer:
      'Consultant dermatology and private GP appointments run 30 to 45 minutes; executive preventive health screens run 60 minutes. Longer appointment slots ensure full clinical history review, diagnostics, and unhurried questions.',
  },
  {
    question: 'Can I book a prescription aesthetic treatment directly without seeing a doctor first?',
    answer:
      'No. Under GMC Good Medical Practice and MHRA/CAP Code standards in England, prescription-only aesthetic medicines require a mandatory face-to-face clinical assessment with a GMC-registered prescriber first, alongside a cooling-off period where clinically appropriate.',
  },
  {
    question: 'Do you accept Bupa, AXA Health, Vitality, or Aviva private medical insurance?',
    answer:
      'Qualifying medical dermatology and private physician consultations are VAT-exempt medical care and we provide itemised GMC-numbered receipts (and consultant pre-authorisation details where recognised by your insurer). Purely cosmetic aesthetic treatments carry 20% UK VAT and are self-pay only.',
  },
  {
    question: 'How is my medical privacy protected under UK GDPR?',
    answer:
      'Health records are treated as special-category data under Art. 9 UK GDPR and the Data Protection Act 2018. Our online request form collects minimal scheduling information only, and encrypted clinical intake is completed after booking confirmation.',
  },
  {
    question: 'What is your cancellation and rescheduling policy?',
    answer:
      'Appointments may be rescheduled or cancelled free of charge with at least 24 hours’ notice by telephone or email. Consumer distance-booking rights under the Consumer Contracts Regulations 2013 and Consumer Rights Act 2015 are detailed on our Company Information page.',
  },
];
