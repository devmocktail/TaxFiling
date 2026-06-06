/** Shared domain models used across TaxEase pages. */

export interface ServiceItem {
  /** Material Symbols icon name. */
  icon: string;
  title: string;
  description: string;
  /** Optional accent colour token for the icon badge. */
  accent?: 'primary' | 'secondary' | 'accent';
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  quote: string;
  /** Initials shown in the avatar bubble. */
  initials: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export interface ContactSubmission {
  fullName: string;
  email: string;
  mobile: string;
  service: string;
  message: string;
}
