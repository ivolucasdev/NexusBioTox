import { 
  Fish, 
  FlaskConical,
  Microscope,
  Beaker,
  Heart
} from 'lucide-react';
import type { NavigationItem, TestType, Partner, CompanyInfo } from '../types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { href: '/', label: 'Início', isActive: true },
  { href: '/servicos', label: 'Serviços' },
  { href: '/sobre', label: 'Sobre Nós' },
  { href: '/blog', label: 'Blog' },
  { href: '/contatos', label: 'Contatos' },
];

export const TEST_TYPES: TestType[] = [
  { 
    name: 'Zebrafish (Danio rerio)', 
    icon: Fish, 
    color: 'bg-nexus-100 text-nexus-600',
    description: 'Vertebrado modelo para estudos em toxicologia do desenvolvimento, neurocomportamento e segurança de fármacos. 70% de genes homólogos aos humanos.',
    image: 'https://imgs.search.brave.com/6laWs5VsmCB0XiaEmtWh2NIjkaKTLEOgpCfUzD6c7_g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTEz/MTEwMDgzNC9waG90/by96ZWJyYWZpc2gt/d2l0aC1hLWJsYWNr/LWJhY2tncm91bmQu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PVhHV3dKNWIteDM5/NFlrdEV5OHhnWUlV/U3padHhVOWR3QmpL/M09GY3BNU2c9',
    detailsLink: '/servicos/zebrafish'
  },
  { 
    name: 'Mosca-da-fruta (Drosophila Melanogaster)', 
    icon: FlaskConical, 
    color: 'bg-accent-cyan bg-opacity-10 text-accent-cyan',
    description: 'Invertebrado com forte base genética, excelente para estudos de toxicidade funcional, neurodegeneração e genotoxicidade.',
    image: 'https://imgs.search.brave.com/BuOkJVwBbGxDAe2hNKWXLgHyQ8PtuVpZ2TLdB1TOV_Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZmF1bmFhZXJlYWRl/c2FudGlhZ28uY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDI0/LzA3L2luc2VjdG8t/ZHJvc29waGlsYS1t/ZWxhbm9nYXN0ZXIu/anBn',
    detailsLink: '/servicos/drosophila'
  },
  { 
    name: 'Artemia salina', 
    icon: Beaker, 
    color: 'bg-gradient-via bg-opacity-10 text-gradient-via',
    description: 'Crustáceo amplamente utilizado como triagem inicial de toxicidade aguda ambiental e farmacológica com resposta rápida (24-48h).',
    image: 'https://acquariopro.it/wp-content/uploads/2021/07/Artemia-Salina.jpeg',
    detailsLink: '/servicos/artemia'
  },
  { 
    name: 'Planárias (Dugesia japonica)', 
    icon: Heart, 
    color: 'bg-accent-rose bg-opacity-10 text-accent-rose',
    description: 'Organismo modelo emergente para estudos de neurotoxicidade e regeneração com capacidade única de regeneração neural e corporal.',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    detailsLink: '/servicos/planarias'
  },
  { 
    name: 'Análises Bioquímicas (Biologia Redox)', 
    icon: Microscope, 
    color: 'bg-gradient-to bg-opacity-10 text-gradient-to',
    description: 'Investigação dos efeitos tóxicos em nível celular e molecular, com foco nos processos oxidativos e resposta antioxidante.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    detailsLink: '/servicos/analises-bioquimicas'
  }
];

export const PARTNERS: Partner[] = [
  { name: 'Partner 1', color: 'bg-accent-emerald bg-opacity-10 text-accent-emerald' },
  { name: 'Partner 2', color: 'bg-nexus-100 text-nexus-600' },
  { name: 'Partner 3', color: 'bg-accent-amber bg-opacity-10 text-accent-amber' },
  { name: 'Partner 4', color: 'bg-accent-rose bg-opacity-10 text-accent-rose' },
  { name: 'Partner 5', color: 'bg-gradient-to bg-opacity-10 text-gradient-to' },
  { name: 'Partner 6', color: 'bg-gradient-via bg-opacity-10 text-gradient-via' }
];

export const COMPANY_INFO: CompanyInfo = {
  name: 'Nexus BioTox',
  tagline: 'BIOTECNOLOGIA',
  description: 'Líder em modelos alternativos para testes toxicológicos no Brasil.',
  contact: {
    email: 'contato@nexusbiotox.com',
    phone: '+55 (82) 99985-3884',
    location: 'Maceió, Brasil'
  }
};
