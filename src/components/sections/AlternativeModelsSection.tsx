import React from 'react';
import { Container } from '../ui';
import { Fish, FlaskConical, Beaker, Microscope } from 'lucide-react';

export const AlternativeModelsSection: React.FC = () => {
  const items = [
    { Icon: Fish, label: 'Zebrafish' },
    { Icon: FlaskConical, label: 'Drosophila' },
    { Icon: Beaker, label: 'Artemia' },
    { Icon: Microscope, label: 'Análises Bioquímicas' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <Container>
        <h2 className="text-3xl font-semibold mb-6">Modelos Alternativos</h2>
        <p className="text-nexus-600 mb-6">Zebrafish, Drosophila, Artemia e modelos celulares para triagem rápida e interpretação regulatória.</p>
        <div className="grid md:grid-cols-4 gap-6">
          {items.map(({ Icon, label }) => (
            <div key={label} className="bg-white p-6 rounded shadow-sm text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#007bff1a] flex items-center justify-center mb-3">
                <Icon className="w-8 h-8 text-[#007bff]" />
              </div>
              <p className="mt-2 font-medium text-gray-700">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AlternativeModelsSection;
