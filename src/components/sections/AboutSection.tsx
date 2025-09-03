import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Container } from '../ui';

export const AboutSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-nexus-gradient text-white">
      <Container className="text-center">
        <div className="border-l-4 border-white pl-8 text-left max-w-4xl mx-auto mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {t('about.companySection.title')}
          </h2>
          <p className="text-xl text-nexus-100">
            {t('about.companySection.subtitle')}
          </p>
        </div>

        <Button variant="outline">
          <span className="font-medium">{t('about.companySection.button')}</span>
        </Button>
      </Container>
    </section>
  );
};
