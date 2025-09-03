import React from 'react';
import { Container } from '../components/ui';

export const ColorPalette: React.FC = () => {
  const nexusColors = [
    { name: 'Nexus 50', class: 'bg-nexus-50', hex: '#e6f4ff' },
    { name: 'Nexus 100', class: 'bg-nexus-100', hex: '#cce8ff' },
    { name: 'Nexus 200', class: 'bg-nexus-200', hex: '#99d1ff' },
    { name: 'Nexus 300', class: 'bg-nexus-300', hex: '#66baff' },
    { name: 'Nexus 400', class: 'bg-nexus-400', hex: '#339eff' },
    { name: 'Nexus 500', class: 'bg-nexus-500', hex: '#0066A1' },
    { name: 'Nexus 600', class: 'bg-nexus-600', hex: '#005a91' },
    { name: 'Nexus 700', class: 'bg-nexus-700', hex: '#004d81' },
    { name: 'Nexus 800', class: 'bg-nexus-800', hex: '#004071' },
    { name: 'Nexus 900', class: 'bg-nexus-900', hex: '#003361' },
  ];

  const biotoxColors = [
    { name: 'BioTox 50', class: 'bg-biotox-50', hex: '#f0f9ff' },
    { name: 'BioTox 100', class: 'bg-biotox-100', hex: '#e0f3ff' },
    { name: 'BioTox 200', class: 'bg-biotox-200', hex: '#bae6ff' },
    { name: 'BioTox 300', class: 'bg-biotox-300', hex: '#7dd3ff' },
    { name: 'BioTox 400', class: 'bg-biotox-400', hex: '#38bdf8' },
    { name: 'BioTox 500', class: 'bg-biotox-500', hex: '#49A3C2' },
    { name: 'BioTox 600', class: 'bg-biotox-600', hex: '#0284c7' },
    { name: 'BioTox 700', class: 'bg-biotox-700', hex: '#0369a1' },
    { name: 'BioTox 800', class: 'bg-biotox-800', hex: '#075985' },
    { name: 'BioTox 900', class: 'bg-biotox-900', hex: '#0c4a6e' },
  ];

  const accentColors = [
    { name: 'Accent 50', class: 'bg-accent-50', hex: '#f7fee7' },
    { name: 'Accent 100', class: 'bg-accent-100', hex: '#ecfccb' },
    { name: 'Accent 200', class: 'bg-accent-200', hex: '#d9f99d' },
    { name: 'Accent 300', class: 'bg-accent-300', hex: '#bef264' },
    { name: 'Accent 400', class: 'bg-accent-400', hex: '#a3e635' },
    { name: 'Accent 500', class: 'bg-accent-500', hex: '#A3C43C' },
    { name: 'Accent 600', class: 'bg-accent-600', hex: '#65a30d' },
    { name: 'Accent 700', class: 'bg-accent-700', hex: '#4d7c0f' },
    { name: 'Accent 800', class: 'bg-accent-800', hex: '#365314' },
    { name: 'Accent 900', class: 'bg-accent-900', hex: '#1a2e05' },
  ];

  const supportColors = [
    { name: 'Support Cyan', class: 'bg-support-cyan', hex: '#06b6d4' },
    { name: 'Support Emerald', class: 'bg-support-emerald', hex: '#10b981' },
    { name: 'Support Amber', class: 'bg-support-amber', hex: '#f59e0b' },
    { name: 'Support Rose', class: 'bg-support-rose', hex: '#f43f5e' },
  ];

  return (
    <div className="pt-20 py-16 bg-gray-50">
      <Container>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-nexus-900 mb-4">
            Paleta de Cores <span className="text-nexus-500">NexusBioTox</span>
          </h1>
          <p className="text-nexus-700 max-w-2xl mx-auto">
            Nova identidade visual baseada nas cores institucionais oficiais da empresa, 
            criando uma experiência consistente e profissional.
          </p>
        </div>

        {/* Cores Institucionais */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Cores Institucionais</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-nexus-500 h-24 w-full rounded-lg mb-4"></div>
              <h3 className="font-bold text-nexus-900 mb-2">Azul Escuro</h3>
              <p className="text-nexus-700 text-sm mb-2">#0066A1</p>
              <p className="text-nexus-600 text-xs">Cor institucional primária</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-biotox-500 h-24 w-full rounded-lg mb-4"></div>
              <h3 className="font-bold text-nexus-900 mb-2">Azul Claro</h3>
              <p className="text-nexus-700 text-sm mb-2">#49A3C2</p>
              <p className="text-nexus-600 text-xs">Complementar / leveza</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <div className="bg-accent-500 h-24 w-full rounded-lg mb-4"></div>
              <h3 className="font-bold text-nexus-900 mb-2">Verde Vibrante</h3>
              <p className="text-nexus-700 text-sm mb-2">#A3C43C</p>
              <p className="text-nexus-600 text-xs">Cor de destaque / ação</p>
            </div>
          </div>
        </div>

        {/* Gradientes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Gradientes Principais</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-nexus-gradient h-32 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Nexus Gradient</span>
            </div>
            <div className="bg-nexus-gradient-dark h-32 rounded-lg flex items-center justify-center">
              <span className="text-white font-semibold">Nexus Gradient Dark</span>
            </div>
          </div>
        </div>

        {/* Cores Primárias Nexus */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Escala Azul Escuro - Nexus</h2>
          <div className="grid grid-cols-5 lg:grid-cols-10 gap-4">
            {nexusColors.map((color) => (
              <div key={color.name} className="text-center">
                <div className={`${color.class} h-16 w-full rounded-lg shadow-sm`}></div>
                <div className="mt-2">
                  <div className="text-xs font-medium text-nexus-900">{color.name}</div>
                  <div className="text-xs text-nexus-700">{color.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cores Secundárias BioTox */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Escala Azul Claro - BioTox</h2>
          <div className="grid grid-cols-5 lg:grid-cols-10 gap-4">
            {biotoxColors.map((color) => (
              <div key={color.name} className="text-center">
                <div className={`${color.class} h-16 w-full rounded-lg shadow-sm`}></div>
                <div className="mt-2">
                  <div className="text-xs font-medium text-nexus-900">{color.name}</div>
                  <div className="text-xs text-nexus-700">{color.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cores de Destaque */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Escala Verde Destaque - Accent</h2>
          <div className="grid grid-cols-5 lg:grid-cols-10 gap-4">
            {accentColors.map((color) => (
              <div key={color.name} className="text-center">
                <div className={`${color.class} h-16 w-full rounded-lg shadow-sm`}></div>
                <div className="mt-2">
                  <div className="text-xs font-medium text-nexus-900">{color.name}</div>
                  <div className="text-xs text-nexus-700">{color.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cores de Apoio */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Cores de Apoio</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {supportColors.map((color) => (
              <div key={color.name} className="text-center">
                <div className={`${color.class} h-24 w-full rounded-lg shadow-sm`}></div>
                <div className="mt-3">
                  <div className="text-sm font-medium text-nexus-900">{color.name}</div>
                  <div className="text-xs text-nexus-700">{color.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exemplos de Uso */}
        <div>
          <h2 className="text-2xl font-bold text-nexus-900 mb-6">Exemplos de Uso</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-nexus-500 mb-2">Títulos Principais</h3>
              <p className="text-nexus-700 text-sm">Usar nexus-500 (azul escuro) para criar hierarquia visual</p>
            </div>
            <div className="bg-nexus-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-nexus-700 mb-2">Seções Destacadas</h3>
              <p className="text-nexus-800 text-sm">Fundo nexus-50 com texto nexus-700</p>
            </div>
            <div className="bg-nexus-gradient p-6 rounded-lg text-white">
              <h3 className="text-lg font-semibold mb-2">Call-to-Actions</h3>
              <p className="text-nexus-100 text-sm">Gradiente para elementos de ação</p>
            </div>
            <div className="bg-biotox-100 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-biotox-700 mb-2">Elementos Complementares</h3>
              <p className="text-biotox-600 text-sm">Biotox-500 (azul claro) para leveza</p>
            </div>
            <div className="bg-accent-100 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-accent-700 mb-2">Botões de Ação</h3>
              <p className="text-accent-600 text-sm">Accent-500 (verde vibrante) para destaque</p>
            </div>
            <div className="bg-nexus-100 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Textos Secundários</h3>
              <p className="text-nexus-600 text-sm">Cinzas para conteúdo de apoio</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
