import { LucideIcon } from 'lucide-react';

export interface NavigationItem {
  href: string;
  label: string;
  isActive?: boolean;
}

export interface TestType {
  name: string;
  icon: LucideIcon;
  color: string;
  description: string;
  image?: string;
  detailsLink?: string;
}

export interface Partner {
  name: string;
  color: string;
  logo?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface SocialLinks {
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  facebook?: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  contact: ContactInfo;
  social?: SocialLinks;
}
