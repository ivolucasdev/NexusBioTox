import React from 'react';
import { Container } from '../ui';

export const ManifestoSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-nexus-900 mb-4">Nosso Manifesto</h3>
          <p className="text-nexus-600">
            A NexusBioTox acredita na ciência responsável, no avanço de alternativas que reduzam o sofrimento animal e na entrega de resultados que unem qualidade e aplicabilidade regulatória.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default ManifestoSection;
