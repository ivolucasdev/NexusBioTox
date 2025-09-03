/**
 * Exemplo de como usar o sistema de imagens nos componentes
 */

import React from 'react';
import { LOGOS, LABORATORY, PARTNERS } from '../assets/images';
import { Image } from '../components/ui';

export const ImageUsageExamples: React.FC = () => {
  return (
    <div className="space-y-8 p-6">
      {/* Exemplo 1: Logo da empresa */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Logo da Empresa</h3>
        <Image
          src={LOGOS.primary}
          alt="NexusBioTox"
          className="w-48 h-auto"
          loading="eager" // Logo deve carregar imediatamente
        />
      </section>

      {/* Exemplo 2: Galeria do laboratório */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Galeria do Laboratório</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Image
            src={LABORATORY.overview}
            alt="Visão geral do laboratório NexusBioTox"
            className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow"
          />
          <Image
            src={LABORATORY.microscope}
            alt="Microscópio para pesquisa com zebrafish"
            className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow"
          />
          <Image
            src={LABORATORY.zebrafish}
            alt="Embriões de zebrafish em pesquisa"
            className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow"
          />
        </div>
      </section>

      {/* Exemplo 3: Logos de parceiros */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Parceiros</h3>
        <div className="flex flex-wrap gap-6 items-center justify-center">
          {Object.values(PARTNERS).map((partnerLogo, index) => (
            <Image
              key={index}
              src={partnerLogo}
              alt={`Parceiro ${index + 1}`}
              className="w-24 h-24 object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>
      </section>

      {/* Exemplo 4: Imagem com fallback personalizado */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Com Fallback</h3>
        <Image
          src="/caminho/inexistente.jpg" // Esta imagem não existe
          alt="Demonstração de fallback"
          className="w-64 h-48 object-cover rounded-lg border-2 border-dashed border-nexus-300"
        />
        <p className="text-sm text-nexus-600 mt-2">
          Esta imagem usará o fallback automático se não for encontrada.
        </p>
      </section>
    </div>
  );
};

// Exemplo de uso em componente funcional
export const LogoComponent: React.FC = () => (
  <div className="flex items-center space-x-3">
    <Image
      src={LOGOS.symbol}
      alt="NexusBioTox Symbol"
      className="w-10 h-10"
      loading="eager"
    />
    <span className="font-bold text-nexus-600">NEXUSBIOTOX</span>
  </div>
);

// Exemplo de imagem hero com múltiplos tamanhos
export const HeroImage: React.FC = () => (
  <div className="relative w-full h-96 overflow-hidden rounded-lg">
    <Image
      src={LABORATORY.overview}
      alt="Laboratório NexusBioTox - Pesquisa com Zebrafish"
      className="w-full h-full object-cover"
      loading="eager"
    />
    <div className="absolute inset-0 bg-nexus-gradient opacity-30 flex items-center justify-center">
      <h2 className="text-white text-3xl font-bold text-center">
        Inovação em Biotecnologia
      </h2>
    </div>
  </div>
);
