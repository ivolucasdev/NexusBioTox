import React from 'react';
import { ArrowRight, Fish } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container, Button } from '../ui';

export const HeroSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-nexus-gradient text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute top-40 right-40 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-40 left-40 w-28 h-28 border border-white/20 rounded-full"></div>
      </div>

      <Container className="relative py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {t('hero.title')}{' '}
              <span className="italic text-[rgba(255,255,255,0.9)]">{t('hero.subtitle')}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg" className="group">
                <span className="font-medium">{t('hero.primaryCta')}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="md" className="group">
                <span className="font-medium">{t('hero.secondaryCta')}</span>
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(255,255,255,0.06)] to-transparent rounded-full"></div>
            <div className="grid grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Fish className="w-12 h-12 text-white/60" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
