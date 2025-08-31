import React from 'react';
import { ArrowRight, CheckCircle, Heart, Brain, Zap, Shield } from 'lucide-react';

const Model: React.FC = () => {
  const advantages = [
    {
      icon: Heart,
      title: 'Modelo Ético',
      description: 'Redução significativa no uso de mamíferos em pesquisa, seguindo os princípios dos 3Rs.'
    },
    {
      icon: Brain,
      title: 'Sistema Nervoso Complexo',
      description: 'Possui sistema nervoso desenvolvido, permitindo estudos comportamentais e neurotoxicológicos.'
    },
    {
      icon: Zap,
      title: 'Desenvolvimento Rápido',
      description: 'Ciclo de vida acelerado permite observar efeitos em diferentes estágios de desenvolvimento.'
    },
    {
      icon: Shield,
      title: 'Validação Científica',
      description: 'Modelo amplamente aceito pela comunidade científica internacional e órgãos reguladores.'
    }
  ];

  const characteristics = [
    'Transparência dos embriões permite visualização direta dos órgãos',
    'Alto grau de homologia genética com humanos (70%)',
    'Desenvolvimento externo facilitando observação',
    'Sensibilidade a diversas classes de compostos químicos',
    'Resultados obtidos em 96-120 horas',
    'Custos reduzidos comparado a modelos mamíferos'
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/api/placeholder/1920/1080" 
            alt="Zebrafish embriões"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-primary-800/60"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            O Modelo <span className="italic">Zebrafish</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-4xl mx-auto leading-relaxed">
            Descubra por que o <strong>Danio rerio</strong> (Zebrafish) é considerado o modelo alternativo 
            mais promissor para estudos toxicológicos e de desenvolvimento.
          </p>
        </div>
      </section>

      {/* About Zebrafish */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Por que Zebrafish?
              </h2>
              <p className="text-lg text-secondary-600 mb-6 leading-relaxed">
                O <em>Danio rerio</em>, popularmente conhecido como <strong>Zebrafish</strong> ou peixe-zebra, 
                emergiu como um dos modelos experimentais mais importantes na pesquisa biomédica moderna.
              </p>
              <p className="text-lg text-secondary-600 mb-8 leading-relaxed">
                Sua utilização permite uma abordagem <strong>eficaz, econômica e ética</strong> para 
                avaliar a segurança e o impacto de novos produtos, contribuindo significativamente 
                para o desenvolvimento de estratégias avançadas de biossegurança.
              </p>
              
              <div className="space-y-4">
                {characteristics.map((characteristic, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-primary-600 mr-4 mt-1 flex-shrink-0" />
                    <span className="text-secondary-700">{characteristic}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="/api/placeholder/600/500" 
                alt="Zebrafish em diferentes estágios"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-100 rounded-2xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary-100 rounded-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Vantagens do Modelo
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              O Zebrafish oferece uma combinação única de características que o tornam 
              ideal para estudos toxicológicos e de desenvolvimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <advantage.icon className="h-10 w-10 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                  {advantage.title}
                </h3>
                <p className="text-secondary-600 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Stages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Estágios de Desenvolvimento
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              O desenvolvimento embrionário do Zebrafish é rápido e bem caracterizado, 
              permitindo estudos detalhados em diferentes janelas temporais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { stage: '0-2 hpf', title: 'Fertilização', desc: 'Inicio do desenvolvimento embrionário' },
              { stage: '24 hpf', title: 'Segmentação', desc: 'Formação dos primeiros órgãos' },
              { stage: '48 hpf', title: 'Organogênese', desc: 'Desenvolvimento dos sistemas' },
              { stage: '72-96 hpf', title: 'Eclosão', desc: 'Larva livre nadante funcional' }
            ].map((stage, index) => (
              <div key={index} className="text-center relative">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {stage.stage}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {stage.title}
                </h3>
                <p className="text-secondary-600">
                  {stage.desc}
                </p>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-10 -right-4 h-6 w-6 text-primary-400" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Aplicações em Toxicologia
            </h2>
            <p className="text-xl text-primary-100 mb-12 max-w-3xl mx-auto">
              O modelo Zebrafish é aplicado em diversos campos da toxicologia, 
              oferecendo resultados confiáveis e relevantes para a pesquisa humana.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                'Toxicidade de fármacos e compostos bioativos',
                'Avaliação de segurança de cosméticos',
                'Estudos de neurotoxicidade e comportamento',
                'Ecotoxicologia e impacto ambiental',
                'Desenvolvimento de novos biomarcadores',
                'Screening de compostos terapêuticos'
              ].map((application, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <p className="text-primary-50 font-medium">{application}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12">
              <button className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-lg font-bold transition-all duration-200 shadow-lg hover:shadow-xl">
                Conheça Nossos Ensaios com Zebrafish
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Model;
