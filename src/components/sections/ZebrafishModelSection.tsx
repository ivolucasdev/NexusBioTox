import React from 'react';
import { Button, Container } from '../ui';

export const ZebrafishModelSection: React.FC = () => {
  return (
    <section className="relative bg-nexus-gradient text-white py-16 md:py-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/20 rounded-full"></div>
      </div>
      
      <Container className="relative">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-lg md:text-xl mb-8 leading-relaxed">
            Utilizamos o modelo alternativo de pesquisa, <strong className="text-nexus-200">Zebrafish</strong>, que cumpre o propósito de{' '}
            <strong className="text-nexus-200">reduzir, refinar e substituir</strong> o uso de modelos animais experimentais.
          </p>
          
          <Button variant="outline">
            <span className="font-medium">SAIBA MAIS SOBRE O ZEBRAFISH</span>
          </Button>
        </div>
      </Container>
    </section>
  );
};
