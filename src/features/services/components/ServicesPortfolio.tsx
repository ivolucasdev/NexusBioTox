import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, TestCard } from '../../../components/ui';
import { useServicesStore } from '../../../shared';
import { useServices } from '../hooks/useServices';
import { TEST_TYPES } from '../../../data/constants';

/**
 * Seção de Portfolio de Serviços
 */
export const ServicesPortfolio = memo(() => {
  const { t } = useTranslation();
  const { selectedService, setSelectedService } = useServicesStore();
  const { serviceDetails } = useServices();

  const handleServiceSelect = (index: number) => {
    setSelectedService(selectedService === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-nexus-900 mb-4">
            {t('services.page.portfolioSection.title')}
          </h2>
          <p className="text-nexus-600 max-w-2xl mx-auto">
            {t('services.page.portfolioSection.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {TEST_TYPES.map((test, index) => (
            <div
              key={index}
              className="cursor-pointer"
              onClick={() => handleServiceSelect(index)}
            >
              <TestCard 
                test={test} 
                onLearnMore={() => handleServiceSelect(index)} 
              />
            </div>
          ))}
        </div>

        {/* Service Details (será movido para componente separado) */}
        {selectedService !== null && serviceDetails[selectedService] && (
          <div className="bg-gradient-to-r from-nexus-50 to-biotox-50 p-8 rounded-lg">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-nexus-900 mb-4">
                {serviceDetails[selectedService].fullName}
              </h3>
              <p className="text-nexus-600 mb-6">
                {serviceDetails[selectedService].description}
              </p>
              <p className="text-sm text-nexus-500">
                Clique no card novamente para fechar ou veja mais detalhes em um modal dedicado.
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
});

ServicesPortfolio.displayName = 'ServicesPortfolio';
