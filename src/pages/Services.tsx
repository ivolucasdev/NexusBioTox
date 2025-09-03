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

  const serviceDetails = t('services.page.serviceDetails', { returnObjects: true }) as Array<{
    name: string;
    fullName: string;
    description: string;
    duration: string;
    parameters: string[];
    applications: string[];
    price: string;
    deliveryTime: string;
  }>;

  const processData = t('services.process', { returnObjects: true }) as {
    consultation: { title: string; description: string };
    proposal: { title: string; description: string };
    execution: { title: string; description: string };
    analysis: { title: string; description: string };
    report: { title: string; description: string };
  };

  const process = [
    { step: 1, title: processData.consultation.title, description: processData.consultation.description },
    { step: 2, title: processData.proposal.title, description: processData.proposal.description },
    { step: 3, title: processData.execution.title, description: processData.execution.description },
    { step: 4, title: processData.analysis.title, description: processData.analysis.description },
    { step: 5, title: processData.report.title, description: processData.report.description }
  ];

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

      {/* Nossos Testes */}
      <section className="py-20 bg-white">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('services.page.portfolioSection.title')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('services.page.portfolioSection.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {TEST_TYPES.map((test, index) => (
              <div
                key={index}
                className="cursor-pointer"
                onClick={() => setSelectedService(selectedService === index ? null : index)}
              >
                <TestCard test={test} onLearnMore={() => setSelectedService(selectedService === index ? null : index)} />
              </div>
            ))}
          </div>

          {/* Detalhes do Serviço Selecionado */}
          {selectedService !== null && (
            <div className="bg-gradient-to-r from-nexus-50 to-biotox-50 p-8 rounded-lg">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {serviceDetails[selectedService].fullName}
                  </h3>
                  <p className="text-gray-600 mb-6">{serviceDetails[selectedService].description}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('services.page.serviceInfo.parametersTitle')}</h4>
                      <ul className="space-y-1">
                        {serviceDetails[selectedService].parameters.map((param, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            {param}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{t('services.page.serviceInfo.applicationsTitle')}</h4>
                      <ul className="space-y-1">
                        {serviceDetails[selectedService].applications.map((app, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-600">
                            <ArrowRight className="w-4 h-4 text-nexus-500 mr-2" />
                            {app}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-4">{t('services.page.serviceInfo.title')}</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t('services.page.serviceInfo.duration')}</span>
                      <span className="font-medium">{serviceDetails[selectedService].duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t('services.page.serviceInfo.deliveryTime')}</span>
                      <span className="font-medium">{serviceDetails[selectedService].deliveryTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t('services.page.serviceInfo.price')}</span>
                      <span className="font-medium text-nexus-600">{serviceDetails[selectedService].price}</span>
                    </div>
                  </div>
                  <Button variant="primary" className="w-full mt-6">
                    {t('services.page.serviceInfo.requestButton')}
                  </Button>
                </div>
              </div>
            </div>
          )}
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
