import React from 'react';
import { Fish, Dna, Shield, Clock, Zap, FlaskConical, Microscope, Award } from 'lucide-react';
import { Container, Button } from '../components/ui';
import { ZebrafishEducationSection, AlternativeModelsSection } from '../components/sections';
import { useTranslation } from 'react-i18next';

export const Model: React.FC = () => {
  const { t } = useTranslation();
  const advantages = [
    {
      icon: Clock,
      title: t('model.advantages.speed.title'),
      description: t('model.advantages.speed.description')
    },
    {
      icon: Shield,
      title: t('model.advantages.ethics.title'),
      description: t('model.advantages.ethics.description')
    },
    {
      icon: Zap,
      title: t('model.advantages.cost.title'),
      description: t('model.advantages.cost.description')
    },
    {
      icon: Dna,
      title: t('model.advantages.biological.title'),
      description: t('model.advantages.biological.description')
    }
  ];

  const applications = [
    {
      title: t('model.applications.acute.title'),
      description: t('model.applications.acute.description'),
      duration: t('model.applications.acute.duration'),
      icon: FlaskConical
    },
    {
      title: t('model.applications.neuro.title'),
      description: t('model.applications.neuro.description'),
      duration: t('model.applications.neuro.duration'),
      icon: Microscope
    },
    {
      title: t('model.applications.cardio.title'),
      description: t('model.applications.cardio.description'),
      duration: t('model.applications.cardio.duration'),
      icon: Award
    },
    {
      title: t('model.applications.hepato.title'),
      description: t('model.applications.hepato.description'),
      duration: t('model.applications.hepato.duration'),
      icon: Shield
    },
    {
      title: t('model.applications.oxidative.title'),
      description: t('model.applications.oxidative.description'),
      duration: t('model.applications.oxidative.duration'),
      icon: Zap
    },
    {
      title: t('model.applications.eco.title'),
      description: t('model.applications.eco.description'),
      duration: t('model.applications.eco.duration'),
      icon: Fish
    }
  ];

  const lifecycle = [
    { 
      stage: t('model.lifecycle.phases.fertilization.stage'), 
      title: t('model.lifecycle.phases.fertilization.title'), 
      description: t('model.lifecycle.phases.fertilization.description') 
    },
    { 
      stage: t('model.lifecycle.phases.gastrulation.stage'), 
      title: t('model.lifecycle.phases.gastrulation.title'), 
      description: t('model.lifecycle.phases.gastrulation.description') 
    },
    { 
      stage: t('model.lifecycle.phases.organogenesis.stage'), 
      title: t('model.lifecycle.phases.organogenesis.title'), 
      description: t('model.lifecycle.phases.organogenesis.description') 
    },
    { 
      stage: t('model.lifecycle.phases.differentiation.stage'), 
      title: t('model.lifecycle.phases.differentiation.title'), 
      description: t('model.lifecycle.phases.differentiation.description') 
    },
    { 
      stage: t('model.lifecycle.phases.hatching.stage'), 
      title: t('model.lifecycle.phases.hatching.title'), 
      description: t('model.lifecycle.phases.hatching.description') 
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {t('model.title')}
              </h1>
              <p className="text-xl text-nexus-100 leading-relaxed mb-8">
                {t('model.subtitle')}
              </p>
              <Button variant="outline" size="lg">
                {t('model.cta')}
              </Button>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-32 h-32 bg-nexus-700/30 rounded-full flex items-center justify-center backdrop-blur-sm border border-nexus-500/30">
                    <Fish className="w-16 h-16 text-nexus-200" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Seção Educativa sobre Zebrafish */}
      <ZebrafishEducationSection />

      {/* Vantagens do Modelo */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('model.advantages.title')}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">
              {t('model.advantages.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-nexus-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-nexus-200 transition-colors">
                  <advantage.icon className="w-10 h-10 text-nexus-600" />
                </div>
                <h3 className="text-xl font-bold text-nexus-900 mb-2">{advantage.title}</h3>
                <p className="text-nexus-600">{advantage.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-nexus-50 to-biotox-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-nexus-900 mb-6 text-center">{t('model.characteristics.title')}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.transparency.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.transparency.description')}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.development.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.development.description')}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.reproduction.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.reproduction.description')}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.maintenance.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.maintenance.description')}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.genome.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.genome.description')}</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-semibold text-nexus-900 mb-2">{t('model.characteristics.international.title')}</h4>
                <p className="text-sm text-nexus-600">{t('model.characteristics.international.description')}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Alternative Models Section */}
      <AlternativeModelsSection />

      {/* Ciclo de Desenvolvimento */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('model.lifecycle.title')}</h2>
            <p className="text-nexus-600 max-w-2xl mx-auto">
              {t('model.lifecycle.subtitle')}
            </p>
          </div>

          <div className="relative">
            <div className="grid md:grid-cols-5 gap-6">
              {lifecycle.map((phase, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white p-6 rounded-lg shadow-lg mb-4">
                    <div className="w-16 h-16 bg-nexus-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Fish className="w-8 h-8 text-nexus-600" />
                    </div>
                    <div className="text-nexus-600 font-bold text-sm mb-2">{phase.stage}</div>
                    <h4 className="font-semibold text-nexus-900 mb-2">{phase.title}</h4>
                    <p className="text-xs text-nexus-600">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Aplicações */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('model.applications.title')}</h2>
            <p className="text-nexus-600 max-w-2xl mx-auto">
              {t('model.applications.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-nexus-50 p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <app.icon className="w-8 h-8 text-nexus-600" />
                  <span className="text-sm font-medium text-nexus-600 bg-nexus-100 px-3 py-1 rounded-full">
                    {app.duration}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-nexus-900 mb-2">{app.title}</h3>
                <p className="text-nexus-600">{app.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Princípios dos 3Rs */}
      <section className="py-20 bg-nexus-gradient text-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t('model.3rs.title')}</h2>
            <p className="text-nexus-100 max-w-2xl mx-auto">
              {t('model.3rs.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-nexus-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">R</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('model.3rs.reduce.title')}</h3>
              <p className="text-nexus-100">
                {t('model.3rs.reduce.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-nexus-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">R</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('model.3rs.refine.title')}</h3>
              <p className="text-nexus-100">
                {t('model.3rs.refine.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-nexus-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">R</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('model.3rs.replace.title')}</h3>
              <p className="text-nexus-100">
                {t('model.3rs.replace.description')}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-nexus-50">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-nexus-900 mb-4">
            {t('model.cta2.title')}
          </h2>
          <p className="text-nexus-600 mb-8 max-w-2xl mx-auto">
            {t('model.cta2.subtitle')}
          </p>
          <div className="space-x-4">
            <Button variant="primary" size="lg">
              {t('model.cta2.specialist')}
            </Button>
            <Button variant="outline" size="lg">
              {t('model.cta2.services')}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Model;
