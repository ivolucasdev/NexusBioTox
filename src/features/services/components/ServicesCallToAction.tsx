import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Phone, Mail } from 'lucide-react';
import { Container, Button } from '../../../components/ui';

/**
 * Call to Action final da página de serviços
 */
export const ServicesCallToAction = memo(() => {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-nexus-gradient text-white">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            {t('services.page.ctaSection.title')}
          </h2>
          <p className="text-xl text-nexus-100 leading-relaxed mb-8">
            {t('services.page.ctaSection.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="flex items-center gap-2 text-nexus-100">
              <Phone className="w-5 h-5" />
              <span>{t('services.page.ctaSection.phone')}</span>
            </div>
            <div className="flex items-center gap-2 text-nexus-100">
              <Mail className="w-5 h-5" />
              <span>{t('services.page.ctaSection.email')}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg">
              {t('services.page.ctaSection.primaryButton')}
            </Button>
            <Button variant="secondary" size="lg">
              {t('services.page.ctaSection.secondaryButton')}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
});

ServicesCallToAction.displayName = 'ServicesCallToAction';
