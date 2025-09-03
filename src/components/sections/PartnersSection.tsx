import React from 'react';
import { FlaskConical } from 'lucide-react';
import { Container } from '../ui';
import { PARTNERS } from '../../data/constants';

export const PartnersSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <Container>
        <h2 className="text-3xl md:text-4xl font-bold text-center text-nexus-900 mb-12">
          PARCEIROS
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {PARTNERS.map((partner, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className={`w-20 h-20 mx-auto rounded-lg flex items-center justify-center ${partner.color} group-hover:scale-105 transition-transform duration-300`}>
                <FlaskConical className="w-10 h-10" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
