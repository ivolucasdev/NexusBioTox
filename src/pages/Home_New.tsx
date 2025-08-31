import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Beaker, Microscope, Leaf } from 'lucide-react';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState('alto-rendimento');

  const tabs = [
    {
      id: 'alto-rendimento',
      title: 'Alto rendimento',
      content: 'Testes em larga escala com resultados rápidos e confiáveis para acelerar o desenvolvimento de novos produtos.'
    },
    {
      id: 'leitura-traduzivel',
      title: 'Leitura traduzível',
      content: 'Resultados que podem ser extrapolados para outros modelos, oferecendo insights valiosos para pesquisa translacional.'
    },
    {
      id: 'sustentabilidade',
      title: 'Sustentabilidade',
      content: 'Modelo alternativo que reduz significativamente o uso de animais experimentais, seguindo princípios éticos dos 3Rs.'
    },
    {
      id: 'rapidez',
      title: 'Rapidez',
      content: 'Ciclo de vida rápido do zebrafish permite resultados em dias, não meses, acelerando o pipeline de desenvolvimento.'
    }
  ];

  const partners = [
    { name: 'FishLab', logo: '/api/placeholder/120/60' },
    { name: 'LBMG', logo: '/api/placeholder/120/60' },
    { name: 'UNIFESP', logo: '/api/placeholder/120/60' },
    { name: 'USP', logo: '/api/placeholder/120/60' },
    { name: 'UNICAMP', logo: '/api/placeholder/120/60' },
    { name: 'FAPESP', logo: '/api/placeholder/120/60' }
  ];

  return (
    <div className="pt-16">
      {/* Hero Banner - Exact design match */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/api/placeholder/1920/1080" 
            alt="Zebrafish em laboratório - Modelo alternativo para testes toxicológicos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Líder no uso de modelo<br />
            alternativo <em className="italic">in vivo</em> para<br />
            testes toxicológicos no Brasil
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
            A expertise da NexusBioTox na manipulação do <strong>Zebrafish</strong> possibilita 
            a avaliação da toxicidade de novas moléculas utilizando embriões desse organismo. 
            Essa capacidade permite investigar e compreender os efeitos potenciais de 
            compostos químicos e candidatos a fármacos em um sistema vivo 
            relevante para a pesquisa biomédica.
          </p>
          
          <button className="border-2 border-white text-white hover:bg-white hover:text-secondary-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 inline-flex items-center group">
            QUERO TESTAR MEUS PRODUTOS
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Partners Section - Logo strip */}
      <section className="py-12 bg-white border-b border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity duration-300">
            {partners.map((partner, index) => (
              <div key={index} className="h-12 flex items-center">
                <img 
                  src={partner.logo} 
                  alt={`Logo ${partner.name}`}
                  className="h-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre o Zebrafish Section - With Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-8">
                Sobre o Zebrafish
              </h2>
              
              {/* Tabs Navigation */}
              <div className="mb-8">
                <div className="flex flex-wrap gap-2 mb-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary-800 text-white'
                          : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                      }`}
                    >
                      {tab.title}
                    </button>
                  ))}
                </div>
                
                {/* Tab Content */}
                <div className="min-h-[100px]">
                  {tabs.map((tab) => (
                    <div
                      key={tab.id}
                      className={`${activeTab === tab.id ? 'block' : 'hidden'} animate-fade-in`}
                    >
                      <p className="text-lg text-secondary-700 leading-relaxed">
                        {tab.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <p className="text-secondary-700 leading-relaxed">
                  O zebrafish apresenta <strong>ciclo de vida rápido</strong>, permitindo 
                  observações completas em questão de dias. Sua <strong>fácil manipulação</strong> e 
                  transparência dos embriões facilitam a visualização direta dos efeitos 
                  dos compostos testados.
                </p>
                <p className="text-secondary-700 leading-relaxed">
                  Este modelo oferece uma <strong>alternativa ética e eficiente</strong> aos 
                  testes tradicionais, seguindo os princípios dos 3Rs: Reduzir, Refinar e Substituir.
                </p>
              </div>
              
              <Link
                to="/modelo"
                className="inline-flex items-center text-primary-800 hover:text-primary-600 font-semibold group"
              >
                SAIBA MAIS SOBRE O MODELO
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
            
            {/* Right Column - Image */}
            <div className="relative">
              <img
                src="/api/placeholder/600/500"
                alt="Embriões de zebrafish em desenvolvimento - Modelo alternativo para testes toxicológicos"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-100 rounded-full opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-100 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Oferecemos soluções completas em toxicologia usando modelo alternativo de zebrafish
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <Beaker className="h-8 w-8 text-primary-800" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-4 text-center">N-TOX</h3>
              <p className="text-secondary-600 text-center mb-6">
                Avaliação completa da toxicidade geral de substâncias químicas e produtos farmacêuticos.
              </p>
              <div className="text-center">
                <Link
                  to="/servicos"
                  className="text-primary-800 hover:text-primary-600 font-semibold inline-flex items-center group"
                >
                  Saiba mais
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <Microscope className="h-8 w-8 text-primary-800" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-4 text-center">N-NeuroTox</h3>
              <p className="text-secondary-600 text-center mb-6">
                Análise especializada de efeitos neurotóxicos usando modelos avançados de zebrafish.
              </p>
              <div className="text-center">
                <Link
                  to="/servicos"
                  className="text-primary-800 hover:text-primary-600 font-semibold inline-flex items-center group"
                >
                  Saiba mais
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <Leaf className="h-8 w-8 text-primary-800" />
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-4 text-center">N-EcoTox</h3>
              <p className="text-secondary-600 text-center mb-6">
                Estudos de impacto ambiental e avaliação de riscos ecológicos completos.
              </p>
              <div className="text-center">
                <Link
                  to="/servicos"
                  className="text-primary-800 hover:text-primary-600 font-semibold inline-flex items-center group"
                >
                  Saiba mais
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <Link
              to="/servicos"
              className="bg-primary-800 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center group"
            >
              VER TODOS OS SERVIÇOS
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-800 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto para revolucionar seus estudos toxicológicos?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Entre em contato conosco e descubra como o modelo zebrafish pode acelerar sua pesquisa.
          </p>
          <button className="border-2 border-white text-white hover:bg-white hover:text-primary-800 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 inline-flex items-center group">
            INICIAR CONVERSA
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
