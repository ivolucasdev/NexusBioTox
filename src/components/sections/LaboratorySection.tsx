import React from 'react';
import { Microscope } from 'lucide-react';
import { Container } from '../ui';

export const LaboratorySection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-nexus-gradient text-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square bg-nexus-700 bg-opacity-50 rounded-lg overflow-hidden group cursor-pointer">
                <div className="w-full h-full bg-gradient-to-br from-nexus-600/30 to-nexus-800/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <Microscope className="w-8 h-8 text-white/60" />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              A <span className="text-nexus-200">NexusBioTox</span> disponibiliza um{' '}
              <span className="text-nexus-200">serviço personalizado</span> adaptado às suas necessidades.
            </h2>
            
            <p className="text-nexus-100 leading-relaxed">
              Nossos pesquisadores proporcionam um acompanhamento dedicado, desde a concepção até a execução e entrega do relatório. Seguindo rigorosamente o{' '}
              <strong className="text-white">princípio de Boas Práticas de Laboratório (BPL)</strong> para assegurar resultados rastreáveis com qualidade e confiabilidade.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
