/* ==========================================================================
   MATTEXX LLC — CENTRAL CONFIGURATION, 7-PILLAR SERVICE CATALOG & 4-LANG I18N
   Edit SITE_CONFIG below in 1 place to update contact details sitewide.
   ========================================================================== */

window.SITE_CONFIG = {
  brandName: 'Mattexx LLC',
  domain: 'www.mattexx.net',
  phonePrimary: '(201) 877-9868',
  phonePrimaryHref: 'tel:+12018779868',
  phoneEmergency: '(201) 877-9868',
  phoneEmergencyHref: 'tel:+12018779868',
  faxPrimary: '(904) 659-6086',
  emailPrimary: 'coronadoe@mattexx.net',
  emailHref: 'mailto:coronadoe@mattexx.net',
  cityState: 'Jacksonville, FL',
  addressPrimary: '5218 Jammes Rd Suite B 13, Jacksonville, Florida 32218',
  addressNote: 'In-Office by Appointment & 24/7 Mobile On-Site Service across Greater Jacksonville',
  hoursSummary: 'In-Office By Appointment · 24/7 Emergency & After-Hours Mobile Dispatch',
  cancellationRule: '24-hour advance notice required. Cancellations, rescheduling under 24h, or no-shows incur a 50% service fee.',
  mileageRate: '$0.55 / mile'
};

window.SERVICE_CATEGORIES = [
  {
    id: 'all',
    icon: '✦',
    label: {
      en: 'All Services',
      es: 'Todos los Servicios',
      fr: 'Tous les Services',
      ht: 'Tout Sèvis yo'
    }
  },
  {
    id: 'drug-alcohol',
    icon: '🧪',
    label: {
      en: 'Drug & Alcohol (DOT / Non-DOT)',
      es: 'Drogas y Alcohol (DOT / No-DOT)',
      fr: 'Drogues et Alcool (DOT / Non-DOT)',
      ht: 'Tès Dwòg ak Alkòl (DOT / Non-DOT)'
    }
  },
  {
    id: 'dna',
    icon: '🧬',
    label: {
      en: 'DNA & Relationship Testing',
      es: 'ADN y Parentesco',
      fr: 'Tests ADN et Filiation',
      ht: 'Tès ADN ak Fanmi'
    }
  },
  {
    id: 'phlebotomy',
    icon: '🩸',
    label: {
      en: 'Clinical Phlebotomy & Labs',
      es: 'Flebotomía Clínica y Laboratorio',
      fr: 'Phlébotomie Clinique et Labo',
      ht: 'Prèv San Klinik ak Laboratwa'
    }
  },
  {
    id: 'fingerprinting',
    icon: '🫆',
    label: {
      en: 'LiveScan, Background & I-9',
      es: 'Huellas LiveScan, Antecedentes e I-9',
      fr: 'Empreintes LiveScan et I-9',
      ht: 'Anprent LiveScan ak Verifikasyon I-9'
    }
  },
  {
    id: 'occupational',
    icon: '🛡️',
    label: {
      en: 'Occupational Health & Respirator Fit',
      es: 'Salud Ocupacional y Respiradores',
      fr: 'Santé au Travail et Masques',
      ht: 'Sante nan Travay ak Tès Respiratè'
    }
  },
  {
    id: 'mobile',
    icon: '🚐',
    label: {
      en: 'Mobile & 24/7 Emergency',
      es: 'Servicio Móvil y Emergencias 24/7',
      fr: 'Collecte Mobile et Urgence 24/7',
      ht: 'Sèvis Mobil ak Ijans 24/7'
    }
  },
  {
    id: 'notary-lang',
    icon: '🌐',
    label: {
      en: 'Florida Notary & Multilingual',
      es: 'Notaría de Florida y Traducción',
      fr: 'Notaire de Floride et Traduction',
      ht: 'Notè Florid ak Tradiksyon'
    }
  }
];

window.SERVICES_CATALOG = [
  // 1. Drug & Alcohol
  {
    id: 'dot-urine',
    category: 'drug-alcohol',
    badge: '49 CFR Part 40',
    name: 'DOT Urine Drug Collection',
    duration: '30 min',
    price: '$55',
    priceNote: 'Collection Fee',
    desc: 'Certified federal DOT 49 CFR Part 40 split-specimen urine collection with strict chain-of-custody documentation for pre-employment, random, return-to-duty, or post-accident compliance.'
  },
  {
    id: 'non-dot-urine',
    category: 'drug-alcohol',
    badge: 'Workplace & Personal',
    name: 'Non-DOT Urine Drug Collection',
    duration: '30 min',
    price: '$45',
    priceNote: 'Collection Fee',
    desc: 'Standard 5-panel, 10-panel, or custom lab requisition urine specimen collection for employers, staffing agencies, schools, court requirements, or personal testing.'
  },
  {
    id: 'breath-alcohol',
    category: 'drug-alcohol',
    badge: 'DOT / Non-DOT BAT',
    name: 'Breath Alcohol Testing (Screening & Confirmation)',
    duration: '30 min',
    price: '$45',
    priceNote: 'Per Session',
    desc: 'Evidential breath alcohol screening and confirmation testing performed by a qualified Breath Alcohol Technician (BAT) with immediate printed results.'
  },
  {
    id: 'combo-drug-alcohol',
    category: 'drug-alcohol',
    badge: 'Most Popular B2B',
    name: 'Combined Urine Drug + Breath Alcohol Collection',
    duration: '45 min',
    price: '$95',
    priceNote: 'Combo Collection',
    desc: 'Streamlined single-visit DOT or Non-DOT urine specimen collection paired with evidential breath alcohol testing for rapid employee clearance.'
  },
  {
    id: 'hair-nail-drug',
    category: 'drug-alcohol',
    badge: '90-Day Window',
    name: 'Hair Follicle or Nail Drug Specimen Collection',
    duration: '30 min',
    price: '$50',
    priceNote: 'Collection Fee',
    desc: 'Extended-detection hair or fingernail specimen collection following laboratory chain-of-custody standards for corporate, legal, or family court requests.'
  },
  {
    id: 'oral-fluid-drug',
    category: 'drug-alcohol',
    badge: 'Observed Friendly',
    name: 'Oral Fluid / Saliva Drug Specimen Collection',
    duration: '25 min',
    price: '$45',
    priceNote: 'Collection Fee',
    desc: 'Tamper-resistant oral fluid drug specimen collection ideal for recent-use detection, shy-bladder situations, and workplace reasonable-suspicion protocols.'
  },
  {
    id: 'blood-alcohol-drug',
    category: 'drug-alcohol',
    badge: 'Venipuncture',
    name: 'Blood Drug & Alcohol Specimen Collection',
    duration: '30 min',
    price: '$35',
    priceNote: 'Collection Fee',
    desc: 'Certified phlebotomy venipuncture blood collection for toxicology, PEth alcohol biomarker, or forensic chain-of-custody drug panels.'
  },
  {
    id: 'observed-shy-bladder',
    category: 'drug-alcohol',
    badge: '49 CFR Part 40',
    name: 'Direct Observed / Shy-Bladder Extended Session',
    duration: '60 min',
    price: '$65',
    priceNote: 'Extended Protocol',
    desc: 'Compliant direct-observation collection or shy-bladder hydration wait-period management per federal DOT Part 40 regulations.'
  },

  // 2. DNA & Relationship
  {
    id: 'legal-paternity-dna',
    category: 'dna',
    badge: 'Court & Legal',
    name: 'Legal Paternity / Maternity DNA Collection',
    duration: '40 min',
    price: '$75',
    priceNote: 'Chain-of-Custody Collection',
    desc: 'Court-admissible buccal cheek-swab DNA collection with government ID verification, donor photography, fingerprinting, and strict AABB chain of custody.'
  },
  {
    id: 'immigration-dna',
    category: 'dna',
    badge: 'USCIS / Embassy',
    name: 'Immigration Relationship DNA Collection',
    duration: '45 min',
    price: '$85',
    priceNote: 'AABB Kit Collection',
    desc: 'Certified specimen collection for USCIS, U.S. Embassy, Passport, and consular immigration cases using accredited laboratory kits (multilingual support available).'
  },
  {
    id: 'info-paternity-dna',
    category: 'dna',
    badge: 'Peace of Mind',
    name: 'Informational (Non-Legal) Paternity DNA Test',
    duration: '30 min',
    price: '$60',
    priceNote: 'Collection / Kit Handling',
    desc: 'Confidential, private peace-of-mind paternity or maternity buccal swab collection handled with discretion and accuracy.'
  },
  {
    id: 'extended-family-dna',
    category: 'dna',
    badge: 'Family Genetics',
    name: 'Sibling, Grandparent, Avuncular & Twin Zygosity DNA',
    duration: '45 min',
    price: '$75',
    priceNote: 'Collection Fee',
    desc: 'Specialized relationship DNA specimen collections including siblingship, grandparentage, aunt/uncle (avuncular), twin zygosity, Y-chromosome, and mtDNA.'
  },

  // 3. Clinical Phlebotomy & Labs
  {
    id: 'routine-venipuncture',
    category: 'phlebotomy',
    badge: 'NHA Certified CPT',
    name: 'Routine Clinical Phlebotomy / Specialty Kit Blood Draw',
    duration: '30 min',
    price: '$45',
    priceNote: 'Collection & Processing',
    desc: 'Gentle, accurate venipuncture blood draw for physician orders, specialty wellness kits, centrifuge spinning, aliquoting, and courier/shipping preparation.'
  },
  {
    id: 'stat-timed-draw',
    category: 'phlebotomy',
    badge: 'Time-Sensitive',
    name: 'STAT & Timed Clinical Blood Specimen Collection',
    duration: '30 min',
    price: '$65',
    priceNote: 'Priority Collection',
    desc: 'Urgent STAT or strict time-window venipuncture blood draws with immediate specimen stabilization for critical diagnostic panels.'
  },
  {
    id: 'wellness-panels',
    category: 'phlebotomy',
    badge: 'General Wellness',
    name: 'Wellness Lab Draws (CBC, CMP/BMP, Lipids, HbA1c, Thyroid)',
    duration: '30 min',
    price: '$45',
    priceNote: 'Specimen Collection',
    desc: 'Specimen collection for routine metabolic panels, complete blood count, cholesterol/lipids, diabetes HbA1c, thyroid, hormones, allergy, pregnancy, and STD requisitions.'
  },
  {
    id: 'viral-titers',
    category: 'phlebotomy',
    badge: 'School & Healthcare',
    name: 'Immunity & Viral Titer Blood Collection (MMR, Hep, Varicella)',
    duration: '30 min',
    price: '$45',
    priceNote: 'Specimen Collection',
    desc: 'Antibody titer blood draws required for nursing/medical students, healthcare staff, and First Responders (Hepatitis A/B/C, MMR, Mumps, Rubella, Rubeola, Varicella).'
  },
  {
    id: 'heavy-metals-occ-blood',
    category: 'phlebotomy',
    badge: 'Industrial Toxicology',
    name: 'Occupational Heavy Metals & Cholinesterase Collection',
    duration: '35 min',
    price: '$55',
    priceNote: 'Trace-Element Protocol',
    desc: 'OSHA/industrial exposure blood and urine collections for Lead, Chromium, Cobalt, Nickel, volatile organics, and Cholinesterase monitoring.'
  },

  // 4. LiveScan Fingerprinting & I-9 / E-Verify
  {
    id: 'livescan-fingerprint',
    category: 'fingerprinting',
    badge: 'Electronic Biometric',
    name: 'LiveScan Electronic Fingerprinting & Background Check',
    duration: '25 min',
    price: '$80',
    priceNote: 'In-Office Session',
    desc: 'Digital LiveScan fingerprinting for Florida licensing, AHCA, DOH, DBPR, education, finance, healthcare onboarding, and criminal background screening.'
  },
  {
    id: 'everify-i9',
    category: 'fingerprinting',
    badge: 'Employer Compliance',
    name: 'Form I-9 Verification & E-Verify Employer Agent Service',
    duration: '30 min',
    price: '$45',
    priceNote: 'Per Setup / Employee',
    desc: 'Authorized Form I-9 identity/employment eligibility verification and E-Verify Employer Agent submission for local and remote hires.'
  },

  // 5. Occupational Health & Respirator Fit
  {
    id: 'respirator-fit',
    category: 'occupational',
    badge: 'OSHA Compliant',
    name: 'Qualitative & Full-Face Respirator Fit Testing',
    duration: '35 min',
    price: '$65',
    priceNote: 'Per Employee',
    desc: 'OSHA-compliant respirator fit testing (N95, half-mask, and full-facepiece qualitative fit protocols) for healthcare, construction, and industrial teams.'
  },
  {
    id: 'biometric-bp-glucose',
    category: 'occupational',
    badge: 'Workplace Wellness',
    name: 'Blood Pressure & Glucose Fingerstick Health Screening',
    duration: '20 min',
    price: '$30',
    priceNote: 'Screening Session',
    desc: 'Quick occupational wellness check including calibrated blood pressure measurement and capillary fingerstick blood glucose screening.'
  },

  // 6. Mobile & 24/7 Emergency
  {
    id: 'emergency-247-dispatch',
    category: 'mobile',
    badge: '24/7 Urgent Response',
    name: '24/7 Post-Accident & After-Hours Emergency Dispatch',
    duration: '60 min',
    price: 'Call / Book',
    priceNote: 'Collection + Dispatch Fee',
    desc: 'Immediate day-or-night mobile dispatch across Jacksonville & NE Florida for DOT/Non-DOT post-accident, reasonable-suspicion, or hospital/worksite testing.'
  },
  {
    id: 'mobile-phlebotomy-dna-drug',
    category: 'mobile',
    badge: 'We Come to You',
    name: 'Scheduled Mobile Collection (Drug, DNA, Phlebotomy or LiveScan)',
    duration: '45 min',
    price: 'From $60',
    priceNote: '+ Mileage ($0.55/mi)',
    desc: 'Convenient on-site specimen collection or mobile fingerprinting at your home, corporate office, Assisted Living facility, or jobsite by appointment.'
  },

  // 7. Florida Notary & Multilingual
  {
    id: 'florida-notary',
    category: 'notary-lang',
    badge: 'FL Commissioned',
    name: 'Florida Notary Public Service (In-Office or Mobile)',
    duration: '20 min',
    price: '$10',
    priceNote: 'In-Office (+ Travel if Mobile)',
    desc: 'Official State of Florida notarization for affidavits, parental consent forms, immigration documents, power of attorney, and business records (after-hours available).'
  },
  {
    id: 'doc-translation',
    category: 'notary-lang',
    badge: 'ES · FR · HT → EN',
    name: 'Document Translation (Spanish, French, Haitian Creole → English)',
    duration: '24–72 hrs',
    price: '$0.10 / word',
    priceNote: '$25 Min ($35 Technical)',
    desc: 'Accurate written document translation into English for general, workplace, and medical/technical records (+25% rush same/next-day option available).'
  },
  {
    id: 'language-assistance',
    category: 'notary-lang',
    badge: 'Phone · Video · In-Person',
    name: 'Multilingual Appointment & Workplace Language Assistance',
    duration: '60 min',
    price: 'From $35/hr',
    priceNote: '$35 Phone · $45 Video · $60 In-Person',
    desc: 'Live bilingual communication support (EN/ES/FR/HT) for medical visits, HR onboarding, and everyday appointments (non-court / non-legal representation).'
  }
];

window.I18N_DICTIONARY = {
  en: {
    urgent_pill: '24/7 DISPATCH',
    urgent_text: 'After-Hours & Post-Accident Mobile Testing:',
    nav_home: 'Home',
    nav_services: 'Services & Booking',
    nav_employers: 'Employers & DOT',
    nav_mobile: 'Mobile 24/7',
    nav_multilingual: 'Notary & Languages',
    nav_about: 'About & Contact',
    cta_book_nav: 'Book Appointment',

    hero_eyebrow: 'Jacksonville, FL · Clinic & 24/7 Mobile Collection',
    hero_title: 'Certified Drug, DNA & Clinical Testing — Whenever You Need Us.',
    hero_lead: 'DOT & Non-DOT drug and alcohol screening, clinical phlebotomy, LiveScan fingerprinting, DNA testing, and Florida Notary services. Confidential care in English, Spanish, French, and Haitian Creole.',
    hero_cta_primary: 'Book an Appointment →',
    hero_cta_secondary: 'Employer & DOT Accounts',
    hero_check_1: '✓ 49 CFR Part 40 DOT Qualified',
    hero_check_2: '✓ In-Office & 24/7 Mobile Dispatch',
    hero_check_3: '✓ EN · ES · FR · HT Spoken',

    pillars_eyebrow: 'Comprehensive Capabilities',
    pillars_title: 'Seven Core Service Pillars Under One Trusted Roof',
    pillars_sub: 'Led by biochemistry and certified phlebotomy expertise, Mattexx LLC serves individuals, families, and regulated employers across Northeast Florida.',

    modal_title: 'Request / Schedule Appointment',
    modal_sub: 'Complete your details below. All specimen collection times follow strict privacy and chain-of-custody standards.',
    modal_submit: 'Confirm Appointment Request',
    footer_tagline: 'Professional Service. Personal Care. Every Person Matters.'
  },
  es: {
    urgent_pill: 'GUARDIA 24/7',
    urgent_text: 'Pruebas Móviles Fuera de Horario y Post-Accidente:',
    nav_home: 'Inicio',
    nav_services: 'Servicios y Citas',
    nav_employers: 'Empresas y DOT',
    nav_mobile: 'Móvil 24/7',
    nav_multilingual: 'Notaría e Idiomas',
    nav_about: 'Nosotros y Contacto',
    cta_book_nav: 'Agendar Cita',

    hero_eyebrow: 'Jacksonville, FL · En Clínica y Unidad Móvil 24/7',
    hero_title: 'Pruebas Certificadas de Drogas, ADN y Laboratorio — Cuando Nos Necesite.',
    hero_lead: 'Pruebas de drogas y alcohol DOT y No-DOT, flebotomía clínica, huellas LiveScan, pruebas de ADN y Notaría de Florida. Atención confidencial en inglés, español, francés y criollo haitiano.',
    hero_cta_primary: 'Agendar una Cita →',
    hero_cta_secondary: 'Cuentas para Empresas / DOT',
    hero_check_1: '✓ Calificados DOT 49 CFR Parte 40',
    hero_check_2: '✓ En Oficina y Servicio Móvil 24/7',
    hero_check_3: '✓ Atención EN · ES · FR · HT',

    pillars_eyebrow: 'Soluciones Integrales',
    pillars_title: 'Siete Líneas de Servicio Bajo un Mismo Centro Confiable',
    pillars_sub: 'Con respaldo en bioquímica y flebotomía certificada, Mattexx LLC atiende a personas, familias y empleadores en todo Jacksonville y el Noreste de Florida.',

    modal_title: 'Solicitar / Agendar Cita',
    modal_sub: 'Complete sus datos a continuación. Toda recolección cumple estrictos estándares de privacidad y cadena de custodia.',
    modal_submit: 'Confirmar Solicitud de Cita',
    footer_tagline: 'Servicio Profesional. Atención Personal. Cada Persona Importa.'
  },
  fr: {
    urgent_pill: 'URGENCE 24/7',
    urgent_text: 'Dépistage Mobile Hors-Heures et Post-Accident :',
    nav_home: 'Accueil',
    nav_services: 'Services et RDV',
    nav_employers: 'Employeurs et DOT',
    nav_mobile: 'Mobile 24/7',
    nav_multilingual: 'Notaire et Langues',
    nav_about: 'À Propos et Contact',
    cta_book_nav: 'Prendre RDV',

    hero_eyebrow: 'Jacksonville, FL · En Clinique et Unité Mobile 24/7',
    hero_title: 'Dépistage Certifié Drogues, ADN et Prélèvements Cliniques — 24h/24.',
    hero_lead: 'Tests de drogues et d’alcool DOT/Non-DOT, phlébotomie clinique, empreintes LiveScan, tests ADN et Notaire de Floride. Service confidentiel en anglais, espagnol, français et créole haïtien.',
    hero_cta_primary: 'Prendre Rendez-Vous →',
    hero_cta_secondary: 'Solutions Employeurs / DOT',
    hero_check_1: '✓ Qualifié DOT 49 CFR Part 40',
    hero_check_2: '✓ Au Bureau et Mobile 24/7',
    hero_check_3: '✓ EN · ES · FR · HT Parlés',

    pillars_eyebrow: 'Compétences Complètes',
    pillars_title: 'Sept Piliers de Services Sous un Même Toit de Confiance',
    pillars_sub: 'Dirigé par une expertise en biochimie et phlébotomie certifiée, Mattexx LLC accompagne particuliers, familles et entreprises à Jacksonville.',

    modal_title: 'Planifier un Rendez-Vous',
    modal_sub: 'Remplissez vos coordonnées ci-dessous. Tous nos prélèvements respectent la chaîne de traçabilité.',
    modal_submit: 'Confirmer la Demande de RDV',
    footer_tagline: 'Service Professionnel. Attention Personnelle. Chaque Personne Compte.'
  },
  ht: {
    urgent_pill: 'IJANS 24/7',
    urgent_text: 'Tès Mobil Apre Lè ak Apre Aksidan :',
    nav_home: 'Akèy',
    nav_services: 'Sèvis ak Randevou',
    nav_employers: 'Konpayi ak DOT',
    nav_mobile: 'Mobil 24/7',
    nav_multilingual: 'Notè ak Tradiksyon',
    nav_about: 'Sou Nou ak Kontak',
    cta_book_nav: 'Pran Randevou',

    hero_eyebrow: 'Jacksonville, FL · Nan Biwo ak Sèvis Mobil 24/7',
    hero_title: 'Tès Sètifye pou Dwòg, ADN ak Prèv San Klinik — Lè Ou Bezwen Nou.',
    hero_lead: 'Tès dwòg ak alkòl DOT ak Non-DOT, prèv san (flebotomi), anprent LiveScan, tès ADN ak Notè Florid. Sèvis konfidansyèl an Anglè, Panyòl, Franse ak Kreyòl Ayisyen.',
    hero_cta_primary: 'Pran yon Randevou →',
    hero_cta_secondary: 'Kont pou Konpayi / DOT',
    hero_check_1: '✓ Kalifye DOT 49 CFR Part 40',
    hero_check_2: '✓ Nan Biwo ak Mobil 24/7',
    hero_check_3: '✓ Nou Pale EN · ES · FR · HT',

    pillars_eyebrow: 'Sèvis Konplè',
    pillars_title: 'Sèt Gwo Sèvis Pwofesyonèl nan Yon Sèl Sant Konfyans',
    pillars_sub: 'Avèk ekspètiz nan byochimi ak flebotomi sètifye, Mattexx LLC sèvi moun, fanmi ak konpayi nan tout Jacksonville, FL.',

    modal_title: 'Pran yon Randevou',
    modal_sub: 'Ranpli enfòmasyon ou anba a. Tout sèvis nou yo respekte konfidansyalite ak chèn sekirite.',
    modal_submit: 'Konfime Demann Randevou a',
    footer_tagline: 'Sèvis Pwofesyonèl. Swen Pèsonèl. Chak Moun Enpòtan.'
  }
};


/* ==========================================================================
   COVERAGE ZONES, MULTILINGUAL CHAT TEMPLATES & SMART TEST FINDER TREE
   ========================================================================== */

window.SITE_CONFIG.whatsappDigits = '12018779868';
window.SITE_CONFIG.smsHref = 'sms:+12018779868';

window.CHAT_GREETINGS = {
  en: {
    fabLabel: 'WhatsApp / Text Us',
    headTitle: 'Quick Multilingual Connect',
    headSub: 'Replies in EN · ES · FR · HT',
    waLabel: '💬 Chat on WhatsApp',
    smsLabel: '📱 Send Direct SMS Text',
    callLabel: '📞 Call 24/7 Dispatch Line',
    prefill: 'Hello Mattexx LLC! I would like information or to schedule an appointment in Jacksonville.'
  },
  es: {
    fabLabel: 'WhatsApp / Mensaje',
    headTitle: 'Atención Rápida en Español',
    headSub: 'Respondemos en EN · ES · FR · HT',
    waLabel: '💬 Escribir por WhatsApp',
    smsLabel: '📱 Enviar Mensaje SMS',
    callLabel: '📞 Llamar Guardia 24/7',
    prefill: '¡Hola Mattexx LLC! Me gustaría recibir información o agendar una cita en Jacksonville.'
  },
  fr: {
    fabLabel: 'WhatsApp / SMS',
    headTitle: 'Assistance Rapide Multilingue',
    headSub: 'Service en EN · ES · FR · HT',
    waLabel: '💬 Discuter sur WhatsApp',
    smsLabel: '📱 Envoyer un SMS Direct',
    callLabel: '📞 Appeler Urgence 24/7',
    prefill: 'Bonjour Mattexx LLC ! Je souhaite obtenir des informations ou prendre rendez-vous à Jacksonville.'
  },
  ht: {
    fabLabel: 'WhatsApp / Tèks',
    headTitle: 'Kontak Rapid an Kreyòl',
    headSub: 'Nou reponn EN · ES · FR · HT',
    waLabel: '💬 Ekri sou WhatsApp',
    smsLabel: '📱 Voye Tèks SMS',
    callLabel: '📞 Rele Liy Ijans 24/7',
    prefill: 'Bonjou Mattexx LLC! Mwen ta renmen enfòmasyon oswa pran yon randevou nan Jacksonville.'
  }
};

window.COVERAGE_ZONES = [
  {
    id: 'duval',
    name: 'Duval County — Greater Jacksonville Metro',
    eta: '30–60 Min Urgent Dispatch ETA',
    badge: 'Primary Clinic & Rapid Zone',
    corridors: 'Downtown, Westside Industrial, Cecil Commerce Center, JAXPORT / Blount Island, Northside Logistics, Southside, Mandarin, Arlington & Jacksonville Beach.',
    travelNote: 'In-office appointments available + lowest local mobile dispatch mileage ($0.55/mi).'
  },
  {
    id: 'clay',
    name: 'Clay County — Orange Park, Fleming Island & Middleburg',
    eta: '45–75 Min Mobile ETA',
    badge: 'Scheduled & 24/7 Mobile',
    corridors: 'Orange Park Medical Corridor, Blanding Blvd commercial district, Fleming Island, Green Cove Springs & Oakleaf.',
    travelNote: 'Full mobile phlebotomy, DOT post-accident, DNA, LiveScan & mobile Florida Notary coverage.'
  },
  {
    id: 'stjohns',
    name: 'St. Johns County — Ponte Vedra, Nocatee & St. Augustine',
    eta: '50–85 Min Mobile ETA',
    badge: 'Concierge & Corporate On-Site',
    corridors: 'CR-210 / I-95 Logistics, Nocatee, Ponte Vedra, World Golf Village & Historic St. Augustine.',
    travelNote: 'Popular for concierge at-home blood draws, corporate group onboarding & mobile notarizations.'
  },
  {
    id: 'nassau',
    name: 'Nassau County — Yulee, Callahan & Fernandina Beach',
    eta: '50–85 Min Mobile ETA',
    badge: 'Port, Fleet & Industrial Zone',
    corridors: 'I-95 North corridor, Port of Fernandina, Yulee commercial hubs, Callahan & Hilliard.',
    travelNote: '24/7 DOT post-accident, reasonable-suspicion & scheduled mobile workplace testing.'
  },
  {
    id: 'baker',
    name: 'Baker County — Macclenny & I-10 West Logistics Corridor',
    eta: '55–90 Min Mobile ETA',
    badge: 'I-10 Distribution & Trucking',
    corridors: 'Macclenny distribution centers, Sanderson, Glen St. Mary & I-10 trucking terminals.',
    travelNote: 'On-site fleet DOT urine/breath testing, Respirator Fit events & post-accident emergency response.'
  }
];

window.TEST_WIZARD_TREE = {
  personal: {
    label: 'Personal / Family Need',
    sub: 'Paternity DNA, personal drug test, notary, or translation',
    choices: [
      {
        title: 'Legal or Immigration DNA (Court / USCIS)',
        recService: 'Legal / Immigration Relationship DNA Collection ($75–$85)',
        prep: 'Bring valid government photo ID for all adults, birth certificate/guardianship docs for minors, and your AABB lab kit/case number if already issued.'
      },
      {
        title: 'Private Peace-of-Mind Paternity DNA',
        recService: 'Informational (Non-Legal) Paternity DNA Test ($60)',
        prep: 'Discreet buccal cheek-swab collection. No court paperwork required; results are for personal knowledge.'
      },
      {
        title: 'Personal Drug or Alcohol Test',
        recService: 'Non-DOT Urine, Hair, Nail or Breath Test ($45–$50)',
        prep: 'Bring a valid photo ID. Avoid drinking excessive water 2 hours prior to a urine collection so the sample is not diluted.'
      },
      {
        title: 'Florida Notary or Document Translation',
        recService: 'Florida Notary ($10) or Document Translation ($0.10/word)',
        prep: 'For Notary: bring the UNSIGNED document and a valid government photo ID. Sign only in front of the Notary.'
      }
    ]
  },
  employer: {
    label: 'Employer / DOT Driver / HR',
    sub: '49 CFR Part 40 DOT, pre-employment, post-accident, I-9 or Fit Test',
    choices: [
      {
        title: 'DOT 49 CFR Part 40 Urine & Breath Alcohol',
        recService: 'DOT Urine Drug ($55) or DOT Drug + Breath Alcohol ($95)',
        prep: 'Bring valid CDL/Driver Photo ID and your employer/TPA Federal Chain of Custody Form (CCF) or electronic DonorPass/QR code.'
      },
      {
        title: '24/7 Post-Accident or Reasonable Suspicion (Urgent)',
        recService: '24/7 Emergency Mobile Post-Accident Dispatch',
        prep: 'Time-critical (2–8h alcohol / 32h drug window). Call (201) 877-9868 immediately after submitting for live collector ETA.'
      },
      {
        title: 'LiveScan Fingerprinting or Form I-9 / E-Verify',
        recService: 'LiveScan Electronic Fingerprinting ($80) or Form I-9 / E-Verify ($45)',
        prep: 'Bring your agency ORI number + government photo ID for LiveScan, or original unexpired List A (or List B + C) documents for Form I-9.'
      },
      {
        title: 'OSHA Respirator Fit or Heavy Metals Panel',
        recService: 'Qualitative / Full-Face Respirator Fit Test ($65)',
        prep: 'Employee must be clean-shaven where the respirator seal contacts the face and refrain from eating/smoking 15 minutes prior.'
      }
    ]
  },
  physician: {
    label: 'Doctor Lab Order / Specialty Blood Kit',
    sub: 'Venipuncture blood draw, centrifuge prep, titers, or home draw',
    choices: [
      {
        title: 'Specialty Mail-In Blood Kit (Draw + Spin + Ship Prep)',
        recService: 'Routine Clinical Phlebotomy / Specialty Kit Draw ($45)',
        prep: 'Bring your complete unopened kit (including return shipping label/ice brick if required) and check if your test requires 8–12 hr water-only fasting.'
      },
      {
        title: 'Routine Wellness or School/Healthcare Viral Titers',
        recService: 'Wellness Lab Draw or Viral Titers — MMR, Hep, Varicella ($45)',
        prep: 'Bring your physician lab requisition. Drink plain water to stay well hydrated for a smooth venipuncture draw.'
      },
      {
        title: 'Homebound / Concierge Mobile Blood Draw',
        recService: 'Scheduled Mobile Clinical Phlebotomy (From $60 + $0.55/mi)',
        prep: 'Ideal for seniors, post-surgical patients, or busy professionals. Have your physician order and photo ID ready at home.'
      }
    ]
  }
};
