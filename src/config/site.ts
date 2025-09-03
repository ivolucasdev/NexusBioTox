export const siteConfig = {
  name: 'NexusBioTox',
  title: 'NexusBioTox - Líder em Testes Toxicológicos com Zebrafish',
  description: 'A NexusBioTox é líder no uso de modelo alternativo in vivo para testes toxicológicos no Brasil. Expertise em zebrafish para avaliação de toxicidade com resultados rápidos e confiáveis.',
  url: 'https://nexusbiotox.com.br',
  ogImage: '/og-image.jpg',
  
  // Contact information
  contact: {
    email: 'contato@nexusbiotox.com.br',
    phone: '+55 (11) 9999-9999',
    address: 'São Paulo, SP - Brasil'
  },
  
  // Social media links
  social: {
    linkedin: 'https://linkedin.com/company/nexusbiotox',
    instagram: 'https://instagram.com/nexusbiotox',
    facebook: 'https://facebook.com/nexusbiotox'
  },
  
  // Navigation items
  navigation: [
    { name: 'Início', href: '/', description: 'Página inicial' },
    { name: 'Sobre nós', href: '/sobre', description: 'Conheça nossa empresa' },
    { name: 'O Modelo', href: '/modelo', description: 'Saiba mais sobre o zebrafish' },
    { name: 'Serviços', href: '/servicos', description: 'Nossos serviços de toxicologia' },
    { name: 'Blog', href: '/blog', description: 'Artigos e novidades' },
    { name: 'Contato', href: '/contatos', description: 'Entre em contato conosco' },
  ],
  
  // Services
  services: [
    {
      id: 'z-tox',
      name: 'Z-TOX',
      title: 'Toxicidade Geral',
      description: 'Avaliação completa da toxicidade de substâncias químicas e produtos farmacêuticos.',
      icon: 'beaker'
    },
    {
      id: 'z-neurotox',
      name: 'Z-NeuroTox',
      title: 'Neurotoxicidade',
      description: 'Análise especializada de efeitos neurotóxicos usando modelos avançados.',
      icon: 'microscope'
    },
    {
      id: 'z-ecotox',
      name: 'Z-EcoTox',
      title: 'Ecotoxicidade',
      description: 'Estudos de impacto ambiental e avaliação de riscos ecológicos.',
      icon: 'leaf'
    }
  ],
  
  // Company values
  values: [
    {
      title: 'Excelência',
      description: 'Comprometimento com a qualidade e precisão em todas as análises realizadas.'
    },
    {
      title: 'Inovação',
      description: 'Utilização de tecnologias avançadas e metodologias inovadoras.'
    },
    {
      title: 'Sustentabilidade',
      description: 'Práticas responsáveis que contribuem para um futuro mais sustentável.'
    },
    {
      title: 'Ética',
      description: 'Seguimos os mais altos padrões éticos em pesquisa e desenvolvimento.'
    }
  ],
  
  // Technical information
  zebrafish: {
    scientificName: 'Danio rerio',
    commonName: 'Zebrafish',
    advantages: [
      'Transparência dos embriões permite visualização direta',
      'Alto grau de homologia genética com humanos (70%)',
      'Desenvolvimento rápido (96-120 horas)',
      'Custos reduzidos comparado a modelos mamíferos',
      'Modelo ético seguindo princípios dos 3Rs'
    ]
  }
};

export type SiteConfig = typeof siteConfig;
