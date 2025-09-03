import { LucideIcon } from 'lucide-react';

export interface ServiceDetail {
  name: string;
  fullName: string;
  description: string;
  duration: string;
  parameters: string[];
  applications: string[];
  price: string;
  deliveryTime: string;
}

export interface ProcessStep {
  step: number;
  key: string;
  title: string;
  description: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface BenefitWithIcon extends Benefit {
  icon: LucideIcon;
}

export interface Sector {
  title: string;
  description: string;
}

export interface ServiceModalData {
  serviceIndex: number;
  service: ServiceDetail;
}
