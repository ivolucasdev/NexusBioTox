import { memo } from 'react';
import { ErrorBoundary } from '../../../shared';
import { AlternativeModelsSection } from '../../../components/sections';
import { 
  ServicesHero,
  ServicesPortfolio,
  ServicesBenefits,
  ServicesProcess,
  ServicesSectors,
  ServicesCallToAction
} from '../components';

/**
 * Página de Serviços refatorada em componentes modulares
 * Cada seção é um componente independente e testável
 */
export const ServicesPage = memo(() => {
  return (
    <div className="pt-20">
      <ErrorBoundary>
        <ServicesHero />
      </ErrorBoundary>

      <ErrorBoundary>
        <ServicesPortfolio />
      </ErrorBoundary>

      <ErrorBoundary>
        <ServicesBenefits />
      </ErrorBoundary>

      <ErrorBoundary>
        <ServicesProcess />
      </ErrorBoundary>

      <ErrorBoundary>
        <ServicesSectors />
      </ErrorBoundary>

      <ErrorBoundary>
        <AlternativeModelsSection />
      </ErrorBoundary>

      <ErrorBoundary>
        <ServicesCallToAction />
      </ErrorBoundary>
    </div>
  );
});

ServicesPage.displayName = 'ServicesPage';

export default ServicesPage;
