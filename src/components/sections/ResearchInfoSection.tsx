import React from 'react';
import { Leaf, FlaskConical, Microscope } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui';

export const ResearchInfoSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="lg:w-1/2">
            <div className="border-l-4 border-nexus-600 pl-6">
              <h2 className="text-2xl md:text-3xl font-bold text-biotox-900 mb-4">
                {t('research.title')}
              </h2>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center lg:justify-end space-x-8">
            <div className="w-16 h-16 bg-accent-emerald bg-opacity-10 rounded-full flex items-center justify-center">
              <Leaf className="w-8 h-8 text-accent-emerald" />
            </div>
            <div className="w-16 h-16 bg-nexus-100 rounded-full flex items-center justify-center">
              <FlaskConical className="w-8 h-8 text-nexus-600" />
            </div>
            <div className="w-16 h-16 bg-gradient-from bg-opacity-10 rounded-full flex items-center justify-center">
              <Microscope className="w-8 h-8 text-gradient-via" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
