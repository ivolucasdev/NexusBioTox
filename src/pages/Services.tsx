import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  FlaskConical, Beaker, Heart, Leaf, 
  Clock, Award, Shield, CheckCircle, ArrowRight, Phone, Mail
} from 'lucide-react';
import { Container, Button, TestCard } from '../components/ui';
import { AlternativeModelsSection } from '../components/sections';
import { TEST_TYPES } from '../data/constants';

const Services: React.FC = () => {
  const { t } = useTranslation();
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const serviceDetailsRaw = t('services.page.serviceDetails', { returnObjects: true }) as unknown;
  const serviceDetails = Array.isArray(serviceDetailsRaw) ? serviceDetailsRaw as Array<any> : [];

  const processDataRaw = t('services.process', { returnObjects: true }) as unknown;
  const processData = typeof processDataRaw === 'object' && processDataRaw ? processDataRaw as any : {
    consultation: { title: 'Consulta', description: '' },
    proposal: { title: 'Proposta', description: '' },
    execution: { title: 'Execução', description: '' },
    analysis: { title: 'Análise', description: '' },
    report: { title: 'Laudo', description: '' }
  };

  const process = [
    { step: 1, title: processData.consultation.title, description: processData.consultation.description },
    { step: 2, title: processData.proposal.title, description: processData.proposal.description },
    { step: 3, title: processData.execution.title, description: processData.execution.description },
    { step: 4, title: processData.analysis.title, description: processData.analysis.description },
    { step: 5, title: processData.report.title, description: processData.report.description }
  ];

  const benefitsRaw = t('services.page.benefits.list', { returnObjects: true });
  const benefits = Array.isArray(benefitsRaw) ? benefitsRaw as Array<any> : [];

  const benefitsWithIcons = [
    { ...(benefits[0] || { title: 'Entrega rápida', description: 'Resultados em dias' }), icon: Clock },
    { ...(benefits[1] || { title: 'Reconhecimento', description: 'Qualidade e ciência' }), icon: Award },
    { ...(benefits[2] || { title: 'Conformidade', description: 'Regulação e segurança' }), icon: Shield },
    { ...(benefits[3] || { title: 'Confiança', description: 'Relatórios claros' }), icon: CheckCircle }
  ];

  const sectorsRaw = t('services.page.sectors.list', { returnObjects: true });
  const sectors = Array.isArray(sectorsRaw) ? sectorsRaw as Array<any> : [];

  const sectorsWithIcons = [
    { ...(sectors[0] || { title: 'Cosméticos', description: '' }), icon: FlaskConical },
    { ...(sectors[1] || { title: 'Fármacos', description: '' }), icon: Heart },
    { ...(sectors[2] || { title: 'Agro', description: '' }), icon: Leaf },
    { ...(sectors[3] || { title: 'Pesquisa', description: '' }), icon: Beaker }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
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

      {/* Services — alternating showcase (updated layout) */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="space-y-16">
            {TEST_TYPES.map((service, index) => {
              const Icon = service.icon as any;
              const isReversed = index % 2 === 1;

              return (
                <div
                  key={service.name}
                  id={service.detailsLink?.replace(/^\//, '') || `service-${index}`}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${isReversed ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="lg:w-1/2 w-full">
                    <div className="rounded-lg overflow-hidden shadow-lg group">
                      <div className="relative h-64 bg-gray-100">
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute left-6 bottom-6 flex items-center gap-3">
                          <div className="w-14 h-14 rounded-full bg-nexus-blue/80 flex items-center justify-center text-white">
                            <Icon className="w-6 h-6" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-1/2 w-full space-y-4">
                    <h2 className="text-3xl font-bold text-nexus-900">{service.name}</h2>
                    <p className="text-lg text-nexus-600">{service.description}</p>

                    <p className="text-gray-600 leading-relaxed">{ /* preserve existing rich text from translations if available */ }
                      {service.detailsLink ? '' : ''}
                    </p>

                    <div className="flex items-center gap-4 mt-4">
                      <a href="/orcamento" className="inline-block">
                        <Button className="bg-nexus-green hover:bg-nexus-darkGreen text-white flex items-center gap-2">
                          Solicitar Orçamento
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </a>

                      <button
                        onClick={() => setSelectedService(selectedService === index ? null : index)}
                        className="text-sm text-nexus-blue underline"
                        aria-expanded={selectedService === index}
                        aria-controls={service.detailsLink?.replace(/^\//, '') || `service-${index}`}
                      >
                        {selectedService === index ? 'Ocultar detalhes' : 'Ver detalhes'}
                      </button>
                    </div>

                    {selectedService === index && serviceDetails[index] && (
                      <div className="mt-6 bg-white p-4 rounded-md shadow-sm border">
                        <h3 className="font-semibold text-nexus-900 mb-2">{serviceDetails[index].fullName}</h3>
                        <p className="text-gray-600 mb-2">{serviceDetails[index].description}</p>
                        <div className="text-sm text-gray-600">
                          {Array.isArray(serviceDetails[index].parameters) && (
                            <ul className="list-disc list-inside space-y-1">
                              {serviceDetails[index].parameters.map((p: string, i: number) => (
                                <li key={i}>{p}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefícios */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('services.page.benefits.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('services.page.benefits.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefitsWithIcons.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-nexus-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-nexus-200 transition-colors">
                  <benefit.icon className="w-8 h-8 text-nexus-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Processo */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('services.page.processSection.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('services.page.processSection.description')}
            </p>
          </div>

          <div className="relative">
            <div className="grid md:grid-cols-5 gap-6">
              {process.map((step, index) => (
                <div key={index} className="text-center relative">
                  <div className="bg-nexus-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                    <span className="text-xl font-bold text-nexus-600">{step.step}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600">{step.description}</p>
                  
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-nexus-200 transform translate-x-8"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Setores Atendidos */}
      <section className="py-20 bg-nexus-gradient text-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">{t('services.page.sectors.title')}</h2>
            <p className="text-nexus-100 max-w-2xl mx-auto">
              {t('services.page.sectors.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectorsWithIcons.map((sector, index) => (
              <div key={index} className="text-center">
                <sector.icon className="w-12 h-12 text-nexus-200 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">{sector.title}</h3>
                <p className="text-nexus-100 text-sm">{sector.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Alternative Models Section */}
      <AlternativeModelsSection />

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('services.page.ctaSection.title')}
                </h2>
                <p className="text-gray-600 mb-6">
                  {t('services.page.ctaSection.description')}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{t('services.page.ctaSection.phone')}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{t('services.page.ctaSection.email')}</span>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <Button variant="primary" size="lg" className="mb-4">
                  {t('services.page.ctaSection.primaryButton')}
                </Button>
                <Button variant="outline" size="lg">
                  {t('services.page.ctaSection.secondaryButton')}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Services;
