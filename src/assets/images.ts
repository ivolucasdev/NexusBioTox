/**
 * Caminhos centralizados para todas as imagens do projeto
 * Facilita a manutenção e mudanças de local dos assets
 */

// Base paths
const ASSETS_BASE = '/src/assets/images';

// Logos da empresa (Nexus BioTox)
export const LOGOS = {
  horizontal: {
    gradient: '/src/assets/icons/Logo Horizontal - Versão Digital - gradiente.png',
    colorful: '/src/assets/icons/Logo Horizontal - Versão Digital - Colorida.png',
    white: '/src/assets/icons/Logo Horizontal - Versão digitail - Branco.png',
    black: '/src/assets/icons/Logo Horizontal - Versão digitail - Preto.png',
  },
  vertical: {
    gradient: '/src/assets/icons/Logo Vertical - Versão digitail - gradiente.png',
    colorful: '/src/assets/icons/Logo Vertical - Versão digitail - Colorida.png',
  },
  // Para compatibilidade com código existente
  primary: '/src/assets/icons/Logo Horizontal - Versão Digital - gradiente.png',
  white: '/src/assets/icons/Logo Horizontal - Versão digitail - Branco.png',
  black: '/src/assets/icons/Logo Horizontal - Versão digitail - Preto.png',
} as const;

// Imagens de parceiros
export const PARTNERS = {
  university1: `${ASSETS_BASE}/partners/partner-university-1.png`,
  university2: `${ASSETS_BASE}/partners/partner-university-2.png`,
  research1: `${ASSETS_BASE}/partners/partner-research-1.png`,
  industry1: `${ASSETS_BASE}/partners/partner-industry-1.png`,
} as const;

// Fotos do laboratório
export const LABORATORY = {
  overview: `${ASSETS_BASE}/laboratory/lab-overview.jpg`,
  workstation: `${ASSETS_BASE}/laboratory/lab-workstation.jpg`,
  microscope: `${ASSETS_BASE}/laboratory/equipment-microscope.jpg`,
  zebrafish: `${ASSETS_BASE}/laboratory/research-zebrafish-embryo.jpg`,
  testing: `${ASSETS_BASE}/laboratory/research-testing.jpg`,
  analysis: `${ASSETS_BASE}/laboratory/research-analysis.jpg`,
} as const;

// Imagens para hero sections
export const HERO = {
  main: `${ASSETS_BASE}/hero/hero-main-zebrafish.jpg`,
  background: `${ASSETS_BASE}/hero/hero-background-pattern.jpg`,
  scientist: `${ASSETS_BASE}/hero/hero-scientist-research.jpg`,
} as const;

// Ícones customizados
export const ICONS = {
  zebrafish: `${ASSETS_BASE}/icons/icon-zebrafish.svg`,
  molecule: `${ASSETS_BASE}/icons/icon-molecule.svg`,
  laboratory: `${ASSETS_BASE}/icons/icon-laboratory.svg`,
} as const;

// Função helper para verificar se a imagem existe
export const getImagePath = (path: string, fallback?: string): string => {
  // Em um ambiente real, você poderia verificar se o arquivo existe
  // Por enquanto, retorna o path direto ou fallback
  return path || fallback || '';
};

// Função para otimizar imagens responsivas
export const getResponsiveImage = (basePath: string) => ({
  mobile: `${basePath}?w=768&format=webp`,
  tablet: `${basePath}?w=1024&format=webp`, 
  desktop: `${basePath}?w=1920&format=webp`,
  original: basePath,
});

// Preload de imagens críticas
export const PRELOAD_IMAGES = [
  LOGOS.primary,
  HERO.main,
] as const;
