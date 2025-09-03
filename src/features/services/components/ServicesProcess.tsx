import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../../../components/ui';
import { useServices } from '../hooks/useServices';

/**
 * Seção do Processo de Trabalho
 */
export const ServicesProcess = memo(() => {
  const { t } = useTranslation();
  const { processSteps } = useServices();

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-nexus-900 mb-4">
            {t('services.page.processSection.title')}
          </h2>
          <p className="text-nexus-600 max-w-2xl mx-auto">
            {t('services.page.processSection.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {processSteps.map((step, index) => (
            <div 
              key={step.step} 
              className="text-center relative"
            >
              <div className="w-12 h-12 bg-nexus-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                {step.step}
              </div>
              <h3 className="text-lg font-bold text-nexus-900 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-nexus-600">
                {step.description}
              </p>
              
              {/* Seta conectora (exceto no último item) */}
              {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-6 -right-4 w-8 h-0.5 bg-nexus-200" />
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
});

ServicesProcess.displayName = 'ServicesProcess';
