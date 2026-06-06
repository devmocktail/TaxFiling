import {
  BenefitItem,
  Faq,
  FeatureItem,
  ServiceItem,
  TeamMember,
  Testimonial,
} from '../models/site.models';

/** Centralised, type-safe site content reused across pages. */

export const COMPANY = {
  name: 'TaxEase',
  tagline: 'Fast, Secure and Affordable Tax Filing Services',
  phone: '+91 98434 52217',
  phoneHref: 'tel:+919843452217',
  email: 'mercymatilda268@gmail.com',
  emailHref: 'mailto:mercymatilda268@gmail.com',
  whatsappNumber: '919843452217',
  whatsappMessage:
    'Hello, I would like to file my Income Tax Returns with TaxEase. Please help me get started.',
  /** Flat price (in ₹) charged for every service. */
  price: '₹1,199',
} as const;

/** Pre-built WhatsApp chat deep link with the enquiry message. */
export const WHATSAPP_LINK = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
  COMPANY.whatsappMessage,
)}`;

/** Home page "Features" grid — the services we currently provide. */
export const FEATURES: FeatureItem[] = [
  {
    icon: 'receipt_long',
    title: 'ITR Filing',
    description:
      'Accurate, on-time income tax return filing for salaried, self-employed and NRI taxpayers with maximum eligible refunds.',
  },
  {
    icon: 'how_to_reg',
    title: 'IT Registration',
    description:
      'Quick income tax registration, PAN linking and e-filing portal setup so you are fully ready with the tax department.',
  },
  {
    icon: 'support_agent',
    title: 'Tax Consultation',
    description:
      'One-on-one advisory sessions to optimise your tax position and stay fully compliant year round.',
  },
  {
    icon: 'savings',
    title: 'Financial Planning',
    description:
      'Personalised financial roadmaps covering investments, insurance and long-term wealth goals.',
  },
  {
    icon: 'lightbulb',
    title: 'Tax Saving Advice',
    description:
      'Discover every deduction and exemption you qualify for so you legally pay the lowest tax.',
  },
];

/** Home page "Why Choose Us" benefits. */
export const BENEFITS: BenefitItem[] = [
  {
    icon: 'verified_user',
    title: 'Expert Tax Consultants',
    description:
      'A dedicated team of qualified tax experts with years of hands-on income tax filing experience.',
  },
  {
    icon: 'bolt',
    title: 'Fast Filing Process',
    description:
      'Get your returns filed in as little as 24 hours with our streamlined digital workflow.',
  },
  {
    icon: 'lock',
    title: 'Secure Data Handling',
    description:
      'Bank-grade 256-bit encryption keeps your financial documents private and protected.',
  },
  {
    icon: 'payments',
    title: 'Affordable Pricing',
    description:
      'One simple flat fee of ₹1,199 for every service — no hidden charges, ever.',
  },
  {
    icon: 'schedule',
    title: '24/7 Support',
    description:
      'Round-the-clock assistance over chat, call and email whenever you need a hand.',
  },
  {
    icon: 'workspace_premium',
    title: '100% Compliance',
    description:
      'Stay penalty-free with filings that are fully aligned to the latest tax regulations.',
  },
];

/** Full services catalogue used on the Services page. */
export const SERVICES: ServiceItem[] = [
  {
    icon: 'receipt_long',
    title: 'ITR Filing',
    description:
      'Hassle-free income tax return filing for individuals and professionals with complete refund maximisation.',
    accent: 'primary',
  },
  {
    icon: 'how_to_reg',
    title: 'IT Registration',
    description:
      'Quick income tax registration, PAN linking and e-filing portal setup so you are fully ready with the tax department.',
    accent: 'secondary',
  },
  {
    icon: 'support_agent',
    title: 'Tax Consultation',
    description:
      'Strategic, personalised tax advice to reduce your liability, plan ahead and stay fully compliant.',
    accent: 'accent',
  },
  {
    icon: 'savings',
    title: 'Financial Planning',
    description:
      'Tailored financial roadmaps covering investments, insurance and long-term wealth goals.',
    accent: 'primary',
  },
  {
    icon: 'lightbulb',
    title: 'Tax Saving Advice',
    description:
      'Discover every deduction and exemption you qualify for so you legally pay the lowest possible tax.',
    accent: 'secondary',
  },
];

/** Customer testimonials. */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer, Bengaluru',
    rating: 5,
    initials: 'PS',
    quote:
      'TaxEase filed my ITR in under a day and got me a refund I did not even know I was eligible for. Brilliant service!',
  },
  {
    name: 'Rahul Verma',
    role: 'Self-Employed Professional',
    rating: 5,
    initials: 'RV',
    quote:
      'They handle my income tax filing flawlessly every year. I finally stopped worrying about deadlines and penalties.',
  },
  {
    name: 'Anjali Mehta',
    role: 'Freelance Designer',
    rating: 5,
    initials: 'AM',
    quote:
      'Affordable, transparent and genuinely helpful. The consultant explained every deduction in plain language.',
  },
  {
    name: 'Vikram Nair',
    role: 'Salaried Professional',
    rating: 5,
    initials: 'VN',
    quote:
      'From tax-saving advice to financial planning, TaxEase has been my one-stop partner. Highly recommended.',
  },
];

/** Frequently asked questions. */
export const FAQS: Faq[] = [
  {
    question: 'What documents do I need to file my income tax return?',
    answer:
      'Typically your PAN, Aadhaar, Form 16, bank statements, investment proofs and details of any other income. Our team shares a personalised checklist once you get started.',
  },
  {
    question: 'How long does the filing process take?',
    answer:
      'Most individual returns are completed within 24 hours of receiving your documents. More complex business filings may take 2–3 business days.',
  },
  {
    question: 'Is my financial data safe with TaxEase?',
    answer:
      'Absolutely. We use bank-grade 256-bit encryption, secure document storage and strict access controls. Your data is never shared with third parties.',
  },
  {
    question: 'How much does it cost to file with TaxEase?',
    answer:
      'We charge one simple flat fee of ₹1,199 for every service — ITR filing, IT registration, tax consultation, financial planning or tax-saving advice. No hidden charges, and you always know the cost upfront.',
  },
  {
    question: 'Can you help me save more tax?',
    answer:
      'Yes. Our consultants review your finances to identify every deduction and exemption you qualify for, ensuring you legally pay the lowest possible tax.',
  },
  {
    question: 'Do you offer support after filing?',
    answer:
      'Of course. We provide year-round 24/7 support and assist you with any notices, revisions or queries from the Income Tax Department.',
  },
];

/** About page team overview. */
export const TEAM: TeamMember[] = [
  {
    name: 'Arjun Kapoor',
    role: 'Founder & Tax Consultant',
    initials: 'AK',
    bio: 'Years of experience guiding individuals and professionals through income tax filing.',
  },
  {
    name: 'Sneha Reddy',
    role: 'Head of Tax Compliance',
    initials: 'SR',
    bio: 'Income tax specialist ensuring every client stays 100% compliant and penalty-free.',
  },
  {
    name: 'Mohit Agarwal',
    role: 'Senior Tax Consultant',
    initials: 'MA',
    bio: 'Expert in tax-saving strategies and personalised financial planning.',
  },
  {
    name: 'Divya Iyer',
    role: 'Client Success Lead',
    initials: 'DI',
    bio: 'Dedicated to delivering a smooth, friendly experience for every customer.',
  },
];

/** Headline stats shown on Home + About. */
export const STATS = [
  { value: '50+', label: 'Happy Clients' },
  { value: '4+', label: 'Years Experience' },
  { value: '₹1L+', label: 'Refunds Secured' },
  { value: '4.9/5', label: 'Customer Rating' },
] as const;
