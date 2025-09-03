import React from 'react';
import { Fish, Bug, Droplets, Dna, Shield, Zap, FlaskConical, TrendingUp, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui';

export const AlternativeModelsSection: React.FC = () => {
  const { t } = useTranslation();
  
  const models = [
    {
      id: 'zebrafish',
      name: t('alternativeModels.zebrafish.name'),
      scientificName: 'Danio rerio',
      icon: Fish,
      vertebrate: true,
      cost: t('alternativeModels.costLevels.medium'),
      scalability: t('alternativeModels.scalabilityLevels.high'),
      responseTime: t('alternativeModels.zebrafish.responseTime'),
      description: t('alternativeModels.zebrafish.description'),
      advantages: t('alternativeModels.zebrafish.advantages', { returnObjects: true }) as string[],
      applications: t('alternativeModels.zebrafish.applications'),
      gradient: 'from-nexus-600 to-nexus-400'
    },
    {
      id: 'drosophila',
      name: t('alternativeModels.drosophila.name'),
      scientificName: 'Drosophila melanogaster',
      icon: Bug,
      vertebrate: false,
      cost: t('alternativeModels.costLevels.low'),
      scalability: t('alternativeModels.scalabilityLevels.veryHigh'),
      responseTime: t('alternativeModels.drosophila.responseTime'),
      description: t('alternativeModels.drosophila.description'),
      advantages: t('alternativeModels.drosophila.advantages', { returnObjects: true }) as string[],
      applications: t('alternativeModels.drosophila.applications'),
      gradient: 'from-biotox-600 to-biotox-400'
    },
    {
      id: 'artemia',
      name: t('alternativeModels.artemia.name'),
      scientificName: 'Artemia salina',
      icon: Droplets,
      vertebrate: false,
      cost: t('alternativeModels.costLevels.veryLow'),
      scalability: t('alternativeModels.scalabilityLevels.veryHigh'),
      responseTime: t('alternativeModels.artemia.responseTime'),
      description: t('alternativeModels.artemia.description'),
      advantages: t('alternativeModels.artemia.advantages', { returnObjects: true }) as string[],
      applications: t('alternativeModels.artemia.applications'),
      gradient: 'from-emerald-600 to-emerald-400'
    },
    {
      id: 'planaria',
      name: t('alternativeModels.planaria.name'),
      scientificName: 'Dugesia japonica',
      icon: Dna,
      vertebrate: false,
      cost: t('alternativeModels.costLevels.low'),
      scalability: t('alternativeModels.scalabilityLevels.medium'),
      responseTime: t('alternativeModels.planaria.responseTime'),
      description: t('alternativeModels.planaria.description'),
      advantages: t('alternativeModels.planaria.advantages', { returnObjects: true }) as string[],
      applications: t('alternativeModels.planaria.applications'),
      gradient: 'from-purple-600 to-purple-400'
    }
  ];

  const benefits = [
    {
      icon: Shield,
      title: t('alternativeModels.benefits.ethicalReduction'),
      description: t('alternativeModels.benefits.ethicalReductionDesc')
    },
    {
      icon: Zap,
      title: t('alternativeModels.benefits.fastResults'),
      description: t('alternativeModels.benefits.fastResultsDesc')
    },
    {
      icon: Dna,
      title: t('alternativeModels.benefits.validatedModels'),
      description: t('alternativeModels.benefits.validatedModelsDesc')
    },
    {
      icon: CheckCircle,
      title: t('alternativeModels.benefits.compliance'),
      description: t('alternativeModels.benefits.complianceDesc')
    },
    {
      icon: TrendingUp,
      title: t('alternativeModels.benefits.support'),
      description: t('alternativeModels.benefits.supportDesc')
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-nexus-50 via-white to-biotox-50">
      <Container>
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-nexus-900 mb-6">
            {t('alternativeModels.title')}
          </h2>
          <p className="text-xl text-nexus-600 max-w-4xl mx-auto leading-relaxed">
            {t('alternativeModels.subtitle')}
          </p>
          <p className="text-lg text-nexus-700 font-medium mt-4">
            {t('alternativeModels.description')}
          </p>
        </div>

        {/* Models Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {models.map((model) => (
            <div key={model.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Model Header */}
              <div className={`bg-gradient-to-r ${model.gradient} text-white p-6`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <model.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{model.name}</h3>
                      <p className="text-white/90 italic">{model.scientificName}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      model.vertebrate ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {model.vertebrate ? t('alternativeModels.labels.vertebrate') : t('alternativeModels.labels.invertebrate')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Model Content */}
              <div className="p-6">
                <p className="text-nexus-600 mb-6 leading-relaxed">
                  {model.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-nexus-900 mb-3 flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                    {t('common.advantages')}:
                  </h4>
                  <ul className="space-y-2">
                    {model.advantages.map((advantage, idx) => (
                      <li key={idx} className="flex items-start text-sm text-nexus-600">
                        <span className="w-2 h-2 bg-nexus-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {advantage}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-nexus-500">{t('alternativeModels.labels.responseTime')}</span>
                    <p className="font-medium text-nexus-900">{model.responseTime}</p>
                  </div>
                  <div>
                    <span className="text-xs text-nexus-500">{t('alternativeModels.labels.mainApplications')}</span>
                    <p className="font-medium text-nexus-900 text-sm">{model.applications}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-16">
          <div className="bg-gradient-to-r from-nexus-600 to-biotox-600 text-white p-6">
            <h3 className="text-2xl font-bold flex items-center">
              <FlaskConical className="w-8 h-8 mr-3" />
              {t('alternativeModels.tableTitle')}
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-nexus-900">{t('alternativeModels.model')}</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-nexus-900">{t('alternativeModels.vertebrate')}</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-nexus-900">{t('alternativeModels.cost')}</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-nexus-900">{t('alternativeModels.scalability')}</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-nexus-900">{t('alternativeModels.responseTime')}</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-nexus-900">{t('alternativeModels.mainApplications')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {models.map((model, index) => (
                  <tr key={model.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <model.icon className="w-5 h-5 text-nexus-600 mr-3" />
                        <span className="font-medium text-nexus-900">{model.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        model.vertebrate ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {model.vertebrate ? t('common.yes') : t('common.no')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-nexus-600">{model.cost}</td>
                    <td className="px-6 py-4 text-center text-sm text-nexus-600">{model.scalability}</td>
                    <td className="px-6 py-4 text-center text-sm text-nexus-600">{model.responseTime}</td>
                    <td className="px-6 py-4 text-sm text-nexus-600">{model.applications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-nexus-600 to-biotox-600 rounded-xl text-white p-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">{t('alternativeModels.benefits.title')}</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{benefit.title}</h4>
                <p className="text-white/90 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
