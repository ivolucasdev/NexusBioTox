import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Container, Button } from '../../../components/ui';

/**
 * Hero Section para a página de serviços
 */
export const ServicesHero = memo(() => {
  const { t } = useTranslation();

  return (
    <section className="bg-nexus-gradient text-white py-20">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            {t('services.page.hero.title')} <span className="text-nexus-200">{t('services.page.hero.titleHighlight')}</span>
          </h1>
          <p className="text-xl text-nexus-100 leading-relaxed mb-8">
            {t('services.page.hero.description')}
          </p>
          <Button variant="outline" size="lg">
            {t('services.page.hero.quoteButton')}
          </Button>
        </div>
      </Container>
    </section>
  );
});

ServicesHero.displayName = 'ServicesHero';
