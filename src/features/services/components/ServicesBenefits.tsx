import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Award, Shield, CheckCircle } from 'lucide-react';
import { Container } from '../../../components/ui';

/**
 * Seção de Benefícios dos Serviços
 */
export const ServicesBenefits = memo(() => {
  const { t } = useTranslation();

  const benefits = t('services.page.benefits.list', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  const benefitsWithIcons = [
    { ...benefits[0], icon: Clock },
    { ...benefits[1], icon: Award },
    { ...benefits[2], icon: Shield },
    { ...benefits[3], icon: CheckCircle }
  ];

  return (
    <section className="py-20 bg-nexus-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-nexus-900 mb-4">
            {t('services.page.benefits.title')}
          </h2>
          <p className="text-nexus-600 max-w-2xl mx-auto">
            {t('services.page.benefits.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefitsWithIcons.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-nexus-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-nexus-200 transition-colors">
                <benefit.icon className="w-8 h-8 text-nexus-600" />
              </div>
              <h3 className="text-lg font-bold text-nexus-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-nexus-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
});

ServicesBenefits.displayName = 'ServicesBenefits';
