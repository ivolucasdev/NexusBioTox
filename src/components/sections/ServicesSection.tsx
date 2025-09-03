import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui';
import { TestCard } from '../ui/TestCard';
import { ServiceModal } from '../ui/ServiceModal';
import { TEST_TYPES } from '../../data/constants';
import type { TestType } from '../../types';

export const ServicesSection: React.FC = () => {
  const { t } = useTranslation();
  const [selectedService, setSelectedService] = useState<TestType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLearnMore = (service: TestType) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-900 mb-6">
            {t('services.portfolio.title')}
          </h2>
          <p className="text-lg text-nexus-600 max-w-4xl mx-auto">
            {t('services.portfolio.subtitle')}{' '}
            <strong className="text-nexus-600">{t('services.portfolio.industries')}</strong>
          </p>
        </div>

        {/* Grid responsivo para os cards de teste */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10 lg:gap-12 mb-16 auto-rows-fr max-w-7xl mx-auto">
          {TEST_TYPES.map((test, index) => (
            <TestCard key={index} test={test} onLearnMore={handleLearnMore} />
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-nexus-900 mb-4">
            {t('services.cta.title')}
          </h3>
          <p className="text-lg text-nexus-600 mb-8 max-w-3xl mx-auto">
            {t('services.cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-nexus-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-nexus-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              {t('services.cta.quoteButton')}
            </button>
            <button className="border-2 border-nexus-600 text-nexus-600 px-8 py-3 rounded-lg font-semibold hover:bg-nexus-600 hover:text-white transition-all duration-300">
              {t('services.cta.specialistButton')}
            </button>
          </div>
        </div>
      </Container>

      {/* Modal */}
      <ServiceModal 
        service={selectedService}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};
