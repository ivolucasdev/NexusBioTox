import React from 'react';
import { LOGOS } from '../assets/images';

export const LogoTest: React.FC = () => {
  const logoVariants = [
    { name: 'Gradiente', src: LOGOS.horizontal.gradient },
    { name: 'Colorida', src: LOGOS.horizontal.colorful },
    { name: 'Branca', src: LOGOS.horizontal.white },
    { name: 'Preta', src: LOGOS.horizontal.black },
  ];

  const sizes = [
    { name: 'h-6', class: 'h-6' },
    { name: 'h-8', class: 'h-8' },
    { name: 'h-10', class: 'h-10' },
    { name: 'h-12', class: 'h-12' },
    { name: 'h-14', class: 'h-14' },
    { name: 'h-16', class: 'h-16' },
  ];

  return (
    <div className="p-8 space-y-8 bg-nexus-100">
      <h1 className="text-2xl font-bold text-center">Teste de Logos NexusBioTox</h1>
      
      {/* Teste de diferentes versões */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Versões Disponíveis (h-10)</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {logoVariants.map((variant) => (
            <div key={variant.name} className="bg-white p-4 rounded-lg shadow text-center">
              <h3 className="text-sm font-medium mb-4">{variant.name}</h3>
              <img
                src={variant.src}
                alt={`NexusBioTox ${variant.name}`}
                className="h-10 w-auto mx-auto"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Teste de diferentes tamanhos com versão gradiente */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Tamanhos Disponíveis (Versão Gradiente)</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {sizes.map((size) => (
            <div key={size.name} className="bg-white p-4 rounded-lg shadow text-center">
              <h3 className="text-sm font-medium mb-4">{size.name}</h3>
              <img
                src={LOGOS.horizontal.gradient}
                alt={`NexusBioTox ${size.name}`}
                className={`${size.class} w-auto mx-auto`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Teste no header simulado */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Simulação no Header</h2>
        <div className="bg-white shadow-sm p-4 rounded-lg">
          <div className="flex justify-between items-center h-16">
            <img
              src={LOGOS.horizontal.gradient}
              alt="NexusBioTox"
              className="h-10 w-auto hover:opacity-80 transition-opacity cursor-pointer"
            />
            <div className="text-nexus-600">Menu Items Here</div>
          </div>
        </div>
      </div>

      {/* Teste com fundos diferentes */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Teste em Fundos Diferentes</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium mb-4">Fundo Branco - Gradiente</h3>
            <img
              src={LOGOS.horizontal.gradient}
              alt="NexusBioTox"
              className="h-12 w-auto mx-auto"
            />
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow text-center">
            <h3 className="text-sm font-medium mb-4 text-white">Fundo Escuro - Branca</h3>
            <img
              src={LOGOS.horizontal.white}
              alt="NexusBioTox"
              className="h-12 w-auto mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
