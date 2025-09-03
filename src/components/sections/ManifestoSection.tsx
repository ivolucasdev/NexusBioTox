import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui';
import { Heart, Shield, Users, Lightbulb } from 'lucide-react';

export const ManifestoSection: React.FC = () => {
  const { t } = useTranslation();
  
  const values = [
    {
      icon: Shield,
      title: 'Ciência Ética',
      description: 'Evolução científica alinhada com responsabilidade ética'
    },
    {
      icon: Lightbulb,
      title: 'Inovação Sustentável',
      description: 'Soluções eficientes que aceleram a inovação responsável'
    },
    {
      icon: Heart,
      title: 'Bem-estar Animal',
      description: 'Compromisso com modelos alternativos e redução de sofrimento'
    },
    {
      icon: Users,
      title: 'Ciência Translacional',
      description: 'Conhecimento acadêmico aplicado com agilidade empresarial'
    }
  ];

  return (
    <section className="py-20 bg-science-ice">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-800 mb-6">
            {t('manifesto.title')}
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-biotox-600 leading-relaxed mb-8">
              {t('manifesto.text1')}
            </p>
            <p className="text-lg text-biotox-600 leading-relaxed mb-8">
              {t('manifesto.text2')}
            </p>
            <p className="text-lg text-biotox-600 leading-relaxed mb-8">
              {t('manifesto.text3')}
            </p>
            <p className="text-lg text-biotox-600 leading-relaxed mb-8">
              {t('manifesto.text4')}
            </p>
            <div className="text-2xl font-bold text-nexus-800 mt-12">
              {t('manifesto.closing')}
            </div>
          </div>
        </div>

        {/* Valores Fundamentais */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center group hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-200 transition-colors">
                <value.icon className="w-8 h-8 text-accent-500" />
              </div>
              <h3 className="text-xl font-bold text-nexus-800 mb-3">{value.title}</h3>
              <p className="text-biotox-600 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Background decorativo */}
        <div className="absolute inset-0 bg-science-gradient opacity-50 pointer-events-none"></div>
      </Container>
    </section>
  );
};
