import React from 'react';
import { Beaker, Brain, Leaf, Zap, Target, Globe, ArrowRight, CheckCircle } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Beaker,
      title: 'Z-TOX',
      subtitle: 'Toxicidade Geral',
      description: 'Avaliação completa da toxicidade de substâncias químicas e produtos farmacêuticos utilizando modelos alternativos avançados.',
      features: [
        'Avaliação de mortalidade e malformações',
        'Análise de comportamento',
        'Estudos dose-resposta',
        'Relatório técnico completo'
      ],
      duration: '5-7 dias',
      applications: ['Fármacos', 'Cosméticos', 'Agrotóxicos', 'Químicos industriais']
    },
    {
      icon: Brain,
      title: 'Z-NeuroTox',
      subtitle: 'Neurotoxicidade',
      description: 'Análise especializada de efeitos neurotóxicos utilizando biomarcadores específicos e análises comportamentais.',
      features: [
        'Análise de neurotransmissores',
        'Testes de comportamento locomotor',
        'Avaliação de desenvolvimento neural',
        'Biomarcadores de neurotoxicidade'
      ],
      duration: '7-10 dias',
      applications: ['Pesticidas', 'Produtos farmacêuticos', 'Aditivos alimentares', 'Nanomateriais']
    },
    {
      icon: Leaf,
      title: 'Z-EcoTox',
      subtitle: 'Ecotoxicidade',
      description: 'Estudos de impacto ambiental e avaliação de riscos ecológicos para organismos aquáticos.',
      features: [
        'Testes de toxicidade aquática',
        'Avaliação de bioacumulação',
        'Estudos de persistência',
        'Análise de risco ambiental'
      ],
      duration: '10-14 dias',
      applications: ['Efluentes industriais', 'Produtos químicos', 'Pesticidas', 'Nanomateriais']
    },
    {
      icon: Zap,
      title: 'Z-OxiStress',
      subtitle: 'Estresse Oxidativo',
      description: 'Análise de biomarcadores de estresse oxidativo e avaliação de danos celulares causados por radicais livres.',
      features: [
        'Medição de ROS (espécies reativas)',
        'Atividade de enzimas antioxidantes',
        'Peroxidação lipídica',
        'Danos ao DNA'
      ],
      duration: '5-8 dias',
      applications: ['Antioxidantes', 'Suplementos', 'Alimentos funcionais', 'Cosméticos']
    },
    {
      icon: Target,
      title: 'Z-BioMol',
      subtitle: 'Biomarcadores',
      description: 'Identificação e quantificação de biomarcadores específicos para avaliação de toxicidade direcionada.',
      features: [
        'Análise de expressão gênica',
        'Quantificação proteica',
        'Biomarcadores inflamatórios',
        'Análise metabolômica'
      ],
      duration: '7-12 dias',
      applications: ['Desenvolvimento de fármacos', 'Medicina personalizada', 'Pesquisa biomédica']
    },
    {
      icon: Globe,
      title: 'Z-TOX 2.0',
      subtitle: 'Toxicidade Avançada',
      description: 'Versão aprimorada dos testes de toxicidade com metodologias avançadas e maior precisão nos resultados.',
      features: [
        'Protocolos otimizados',
        'Análises mais sensíveis',
        'Detecção precoce de efeitos',
        'Metodologias inovadoras'
      ],
      duration: '3-5 dias',
      applications: ['Desenvolvimento farmacêutico', 'Screening avançado', 'Pesquisa de ponta', 'Validação de compostos']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-50 via-white to-primary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
            Nossos Serviços
          </h1>
          <p className="text-xl text-secondary-600 max-w-3xl mx-auto mb-8">
            Portfólio completo de ensaios toxicológicos que avaliam a biossegurança 
            no desenvolvimento de novos fármacos, cosméticos, alimentos, agrotóxicos 
            e outras substâncias químicas.
          </p>
          <div className="inline-flex items-center px-6 py-3 bg-primary-100 text-primary-700 rounded-full font-medium">
            <Beaker className="h-5 w-5 mr-2" />
            Modelos alternativos - Reduzir, Refinar, Substituir
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-secondary-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
                {/* Header */}
                <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-8 text-white">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mr-4">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <p className="text-primary-100">{service.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-primary-50 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-secondary-900 mb-4">
                      Características do ensaio:
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-secondary-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h5 className="font-semibold text-secondary-900 mb-2">Duração:</h5>
                      <p className="text-primary-600 font-medium">{service.duration}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-secondary-900 mb-2">Aplicações:</h5>
                      <div className="flex flex-wrap gap-2">
                        {service.applications.slice(0, 2).map((app, appIndex) => (
                          <span key={appIndex} className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                            {app}
                          </span>
                        ))}
                        {service.applications.length > 2 && (
                          <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm">
                            +{service.applications.length - 2} mais
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-lg font-medium transition-all duration-200 flex items-center justify-center group-hover:translate-y-[-2px]">
                    Solicitar Orçamento
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nosso Processo
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Seguimos rigorosamente o princípio de Boas Práticas de Laboratório (BPL) 
              para assegurar resultados rastreáveis com qualidade e confiabilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consulta Inicial', desc: 'Análise das necessidades e definição do protocolo adequado.' },
              { step: '02', title: 'Execução', desc: 'Realização dos ensaios seguindo protocolos validados e BPL.' },
              { step: '03', title: 'Análise', desc: 'Processamento dos dados e análise estatística especializada.' },
              { step: '04', title: 'Relatório', desc: 'Entrega de relatório técnico completo e interpretação dos resultados.' }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  {process.title}
                </h3>
                <p className="text-secondary-600">
                  {process.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para testar seus produtos?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
            Nossa equipe de pesquisadores está pronta para proporcionar um acompanhamento 
            dedicado e personalizado para o seu projeto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-lg font-medium transition-all duration-200 inline-flex items-center justify-center shadow-lg hover:shadow-xl">
              Solicitar Orçamento Personalizado
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-lg font-medium transition-all duration-200 inline-flex items-center justify-center">
              Falar com Especialista
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
