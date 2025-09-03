import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { FlaskConical, Heart, Leaf, Beaker } from 'lucide-react';
import { Container } from '../../../components/ui';

/**
 * Seção dos Setores Atendidos
 */
export const ServicesSectors = memo(() => {
  const { t } = useTranslation();

  const sectors = t('services.page.sectors.list', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;

  const sectorsWithIcons = [
    { ...sectors[0], icon: FlaskConical },
    { ...sectors[1], icon: Heart },
    { ...sectors[2], icon: Leaf },
    { ...sectors[3], icon: Beaker }
  ];

  return (
    <section className="py-20 bg-nexus-50">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-nexus-900 mb-4">
            {t('services.page.sectors.title')}
          </h2>
          <p className="text-nexus-600 max-w-2xl mx-auto">
            {t('services.page.sectors.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {sectorsWithIcons.map((sector, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="w-16 h-16 bg-nexus-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <sector.icon className="w-8 h-8 text-nexus-600" />
              </div>
              <h3 className="text-lg font-bold text-nexus-900 mb-2">
                {sector.title}
              </h3>
              <p className="text-nexus-600 text-sm">
                {sector.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
});

ServicesSectors.displayName = 'ServicesSectors';
