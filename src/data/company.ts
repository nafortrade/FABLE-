/**
 * Central, editable company content for the NAPMICO website.
 *
 * Source of truth: "NAPMICO Corporate Profile 2025".
 * Items marked [PLACEHOLDER] could not be verified against the profile in
 * this environment and MUST be replaced with the official details before
 * launch. Nothing here is fabricated — placeholders are visibly labelled.
 */

export const brand = {
  name: 'NAPMICO',
  fullName: 'North Africa Pharmaceutical & Medical Equipment Import Company',
  tagline: 'Building Medical Supply Synergies for a Healthier Libya',
};

export const nav = {
  links: [
    { label: 'Who We Are', href: '#who-we-are' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Services', href: '#services' },
    { label: 'Partners', href: '#partners' },
    { label: 'National Reach', href: '#reach' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: 'Partner With Us', href: '#contact' },
};

export const hero = {
  eyebrow: 'North Africa Pharmaceutical & Medical Equipment Import Company',
  headlineSerif: 'Advancing healthcare',
  headlineSans: 'across Libya.',
  paragraph:
    'Connecting healthcare institutions with world-class medical technologies, pharmaceutical products and end-to-end support.',
  primaryCta: { label: 'Explore Our Solutions', href: '#solutions' },
  secondaryCta: { label: 'Partner With NAPMICO', href: '#contact' },
  trustLine: 'Building Medical Supply Synergies for a Healthier Libya',
  baseImageAlt: 'The NAPMICO clinical partner team in white coats',
  revealImageAlt: 'The same clinical team in surgical scrubs',
};

export const whoWeAre = {
  headline: 'A trusted healthcare partner for Libya.',
  paragraphs: [
    'NAPMICO is a Libyan healthcare distribution and market-access company headquartered in Tripoli, operating across the country since the mid-1990s. We represent a curated portfolio of international medical suppliers and make advanced therapies, equipment and technologies available to healthcare institutions nationwide.',
    'We work alongside clinicians, hospitals and healthcare leaders in the public and private sectors — and we support multinational manufacturers entering the Libyan market with the regulatory, commercial and technical foundations they need to succeed.',
  ],
  highlights: [
    {
      title: 'Nationwide healthcare distribution',
      text: 'Supplying hospitals, clinics, pharmacies and laboratories across Libya.',
    },
    {
      title: 'International medical partnerships',
      text: 'Representing a curated portfolio of world-class manufacturers.',
    },
    {
      title: 'Regulatory & market-access expertise',
      text: 'Registration, licensing and import know-how for the Libyan market.',
    },
    {
      title: 'Technical & after-sales support',
      text: 'Installation, training and maintenance that continue for the product lifetime.',
    },
  ],
};

export const evolution = {
  headline: 'Our evolution.',
  intro:
    'Three decades of steady growth — from a Tripoli founding to nationwide healthcare infrastructure.',
  milestones: [
    {
      era: 'Mid-1990s',
      title: 'Founded in Tripoli',
      text: 'NAPMICO is established as a pharmaceutical and medical equipment import company serving the Libyan market.',
    },
    {
      era: 'Growth',
      title: 'Tripoli headquarters',
      text: 'Development of the company headquarters in Tripoli as the centre of commercial, regulatory and technical operations.',
    },
    {
      era: 'Expansion',
      title: 'Benghazi regional presence',
      text: 'Establishment of a regional presence in Benghazi, extending coverage across eastern Libya.',
    },
    {
      era: 'Infrastructure',
      title: 'Warehousing & logistics',
      text: 'Investment in warehousing and logistics infrastructure near Tripoli airport to secure the national supply chain.',
    },
    {
      era: 'Today',
      title: 'Advanced technologies & services',
      text: 'Expansion into advanced medical technologies, pharmaceuticals and end-to-end support services for healthcare institutions nationwide.',
    },
  ],
};

export const solutions = {
  headline: 'Healthcare solutions across the full patient journey.',
  intro:
    'A portfolio spanning equipment, medicines and complete projects — built around the needs of Libyan healthcare institutions.',
  items: [
    {
      icon: 'MonitorDot',
      title: 'Medical Equipment & Devices',
      text: 'Imaging, surgical and clinical equipment from international manufacturers, delivered and installed.',
    },
    {
      icon: 'Pill',
      title: 'Pharmaceuticals',
      text: 'Quality medicines registered, imported and distributed to pharmacies and hospitals nationwide.',
    },
    {
      icon: 'Dna',
      title: 'Rare Diseases',
      text: 'Access pathways for specialised therapies that address unmet medical needs in Libya.',
    },
    {
      icon: 'Syringe',
      title: 'Vaccines & Blood Products',
      text: 'Cold-chain handling and reliable supply of temperature-sensitive biological products.',
    },
    {
      icon: 'Microscope',
      title: 'Diagnostics',
      text: 'Laboratory and diagnostic solutions supporting accurate, timely clinical decisions.',
    },
    {
      icon: 'Building2',
      title: 'Turnkey Healthcare Projects',
      text: 'Complete clinic and polyclinic projects — planned, equipped, installed and supported.',
    },
  ],
};

export const services = {
  headline: 'From market entry to lifelong support.',
  intro:
    'NAPMICO carries a product through every stage of its journey — from the international manufacturer to the Libyan healthcare customer, and onward through its working life.',
  startLabel: 'International manufacturer',
  endLabel: 'Healthcare customer',
  steps: [
    { title: 'Market Insight', text: 'Local intelligence on demand, competition and clinical need.' },
    { title: 'Opportunity Identification', text: 'Matching meaningful products to unmet needs in Libya.' },
    { title: 'Regulatory Affairs', text: 'Navigating national requirements on the manufacturer’s behalf.' },
    { title: 'Product Registration & Licensing', text: 'Securing the approvals required to enter the market.' },
    { title: 'Import & Supply-Chain Management', text: 'Compliant importation and dependable inbound logistics.' },
    { title: 'Marketing & Sales', text: 'Commercial launch and promotion to clinicians and institutions.' },
    { title: 'Professional Training', text: 'Preparing clinical and technical teams to use products safely.' },
    { title: 'Distribution & Logistics', text: 'Warehousing and nationwide delivery to the point of care.' },
    { title: 'Installation & Technical Support', text: 'On-site installation and commissioning by trained engineers.' },
    { title: 'After-Sales & Maintenance', text: 'Scheduled maintenance and responsive technical service.' },
    { title: 'Quality Assurance', text: 'Continuous quality oversight across the whole chain.' },
  ],
};

export const reach = {
  headline: 'Local expertise. Nationwide reach.',
  intro:
    'From our Tripoli headquarters and Benghazi regional base, NAPMICO serves healthcare institutions across the whole of Libya.',
  cities: [
    { name: 'Tripoli', role: 'Headquarters, import & regulatory operations' },
    { name: 'Benghazi', role: 'Regional presence for eastern Libya' },
  ],
  coverageNote: 'Nationwide healthcare coverage',
  chain: [
    'International manufacturers',
    'NAPMICO import & regulatory operations',
    'Warehousing & logistics',
    'Hospitals, clinics, pharmacies & laboratories',
  ],
};

export const partners = {
  headline: 'Trusted by international healthcare innovators.',
  intro:
    'NAPMICO represents international manufacturers across the healthcare spectrum, building long-term partnerships grounded in regulatory rigour and clinical support.',
  categories: [
    {
      title: 'Pharmaceutical partners',
      text: 'Medicines, rare-disease therapies, vaccines and blood products.',
    },
    {
      title: 'Medical equipment partners',
      text: 'Imaging, surgical and clinical technology manufacturers.',
    },
    {
      title: 'Diagnostics partners',
      text: 'Laboratory and diagnostic solution providers.',
    },
  ],
  /**
   * [PLACEHOLDER] Partner logos.
   * Add entries as { src: '/partners/<file>.svg', alt: '<Official partner name>' }
   * ONLY for partnerships confirmed in the NAPMICO corporate profile, using
   * officially supplied logo files at correct proportions. The logo marquee in
   * StrategicPartners.tsx renders automatically once this array is populated.
   */
  logos: [] as { src: string; alt: string }[],
};

export const delivery = {
  headline: 'Proven delivery.',
  intro:
    'Advanced medical technology, installed and supported in Libyan healthcare institutions.',
  sourceLabel: 'Selected project highlights from the NAPMICO corporate profile',
  stats: [
    { value: 20, suffix: '+', label: 'CT scanner installations' },
    { value: 100, suffix: '+', label: 'Ultrasound machine installations' },
    { value: 3, suffix: '', label: 'Cath Lab installations' },
    { value: 4, suffix: '', label: 'Navigation machine installations' },
  ],
  achievements: [
    'Turnkey clinic and polyclinic projects delivered',
    'Professional training, seminars and symposiums for clinical teams',
    'Ongoing support for public and private healthcare institutions',
  ],
};

export const training = {
  headline: 'Support that continues after installation.',
  intro:
    'Every product NAPMICO delivers is backed by a service organisation that stays engaged for its whole working life — in operating theatres, laboratories and clinical environments across Libya.',
  capabilities: [
    { title: 'Post-purchase training & certification', text: 'Structured training programmes that certify clinical and technical staff on new equipment.' },
    { title: 'Installation & upgrades', text: 'Professional product installation, commissioning and equipment upgrades.' },
    { title: 'Technical support & maintenance', text: 'Responsive technical support and planned maintenance, including for operating theatres and critical clinical environments.' },
    { title: 'Quality surveys & post-warranty care', text: 'Periodic quality surveys and post-warranty service agreements that protect the value of every investment.' },
  ],
};

export const purpose = {
  headline: 'Purpose and values.',
  vision: {
    label: 'Vision',
    text: 'Improve patients’ lives by identifying, evaluating and commercialising meaningful products that address unmet medical needs.',
  },
  mission: {
    label: 'Mission',
    text: 'Build medical supply synergies for a healthier Libya through segment-leading products and support services from world-class brands.',
  },
  values: ['Accountability', 'Responsiveness', 'Integrity', 'Service Excellence'],
};

export const contact = {
  headline: 'Let’s build a healthier Libya together.',
  intro:
    'Whether you run a healthcare institution in Libya or represent an international manufacturer exploring the market, our team is ready to help.',
  paths: [
    {
      title: 'For healthcare institutions',
      text: 'Equipment, pharmaceuticals, diagnostics and turnkey projects — with training and lifetime support.',
    },
    {
      title: 'For international manufacturers & partners',
      text: 'Market insight, regulatory affairs, registration, distribution and after-sales representation in Libya.',
    },
  ],
  /**
   * [PLACEHOLDER] Official contact details.
   * The corporate profile PDF was not available in this environment, so the
   * values below are visibly-labelled placeholders — replace them with the
   * official address, telephone and email from the profile before launch.
   */
  address: 'Tripoli, Libya — [official address from the corporate profile]',
  phone: '[official telephone from the corporate profile]',
  email: '[official email from the corporate profile]',
  enquiryTypes: [
    'Healthcare institution enquiry',
    'Manufacturer / partnership enquiry',
    'Service & technical support',
    'General enquiry',
  ],
};

export const footer = {
  tagline: brand.tagline,
  links: [
    { label: 'Who We Are', href: '#who-we-are' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'Services', href: '#services' },
    { label: 'Partners', href: '#partners' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy Policy', href: '#' }, // [PLACEHOLDER] link a real policy page before launch
  ],
  copyright: '© 2026 NAPMICO. All rights reserved.',
};
