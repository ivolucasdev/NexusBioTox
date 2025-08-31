import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOMeta from '../components/common/SEOMeta';
import { AnimatedCounter, FadeInWhenVisible } from '../components/common/AnimationComponents';

const Home: React.FC = () => {
  return (
    <div>
      <SEOMeta 
        title="NexusBioTox - Líder em Testes Toxicológicos com Zebrafish"
        description="A NexusBioTox é líder no uso de modelo alternativo in vivo para testes toxicológicos no Brasil. Expertise em zebrafish para avaliação de toxicidade com resultados rápidos e confiáveis."
        keywords="toxicologia, zebrafish, testes toxicológicos, modelo alternativo, biotoxicologia, ensaios in vivo, Z-TOX, Z-NeuroTox, Z-EcoTox"
        canonical={window.location.href}
      />
      
      {/* Hero Banner - Enhanced Professional Design */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video/Image with Enhanced Overlay */}
        <div className="section-background">
          <img 
            src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Laboratório de pesquisa com zebrafish - Modelo alternativo para testes toxicológicos"
            className="w-full h-full object-cover background-image"
          />
          <div className="section-overlay bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-primary-700/60"></div>
        </div>
        
        {/* Floating decoration elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float decoration-layer"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-primary-300/20 rounded-full animate-float decoration-layer" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-20 w-16 h-16 bg-accent-300/15 rounded-full animate-float decoration-layer" style={{animationDelay: '2s'}}></div>
        
        <div className="section-content max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible direction="up" className="text-left mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              Líder no uso de modelo alternativo <span className="italic">in vivo</span><br />
              para testes toxicológicos no Brasil
            </h1>
            
            <div className="max-w-4xl mb-12">
              <FadeInWhenVisible direction="up" delay={200}>
                <p className="text-lg md:text-xl text-white/95 mb-6 leading-relaxed">
                  A expertise da NexusBioTox na manipulação do <strong>Zebrafish</strong> possibilita a avaliação da toxicidade 
                  de novas moléculas utilizando embriões desse organismo. Essa capacidade permite investigar e 
                  compreender os efeitos potenciais de compostos químicos e candidatos a fármacos em um sistema 
                  vivo relevante para a pesquisa biomédica.
                </p>
              </FadeInWhenVisible>
              
              <FadeInWhenVisible direction="up" delay={400}>
                <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                  A utilização de embriões de Zebrafish como modelo experimental oferece uma abordagem eficaz, 
                  econômica e ética para avaliar a segurança e o impacto ambiental de novos produtos, contribuindo 
                  significativamente para o desenvolvimento de estratégias avançadas de biossegurança.
                </p>
              </FadeInWhenVisible>
            </div>
            
            <FadeInWhenVisible direction="up" delay={600}>
              <div className="mb-12">
                <Link
                  to="/servicos"
                  className="inline-flex items-center px-12 py-4 bg-transparent border-2 border-white text-white font-bold text-lg rounded hover:bg-white hover:text-primary-900 transition-all duration-300 group"
                >
                  QUERO TESTAR MEUS PRODUTOS
                  <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </FadeInWhenVisible>
          </FadeInWhenVisible>
        </div>
        
        {/* Scroll Indicator */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce-subtle cursor-pointer"
          onClick={() => document.getElementById('partners')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Partners Section - Z-Safe Style */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-secondary-900 mb-6">
              PARCEIROS
            </h3>
            <p className="text-lg text-secondary-600 max-w-4xl mx-auto">
              Nossos ensaios com Zebrafish estão contribuindo em pesquisas com diversos laboratórios e pesquisadores do país
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.unsplash.com/photo-1559757148000?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&q=80"
                alt="Parceiro 1"
                className="h-12 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              />
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.unsplash.com/photo-1559757148001?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&q=80"
                alt="Parceiro 2"
                className="h-12 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              />
            </div>
            <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
              <img 
                src="https://images.unsplash.com/photo-1559757148002?ixlib=rb-4.0.3&auto=format&fit=crop&w=120&q=80"
                alt="Parceiro 3"
                className="h-12 max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Laboratory Image Section - Z-Safe Style */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="section-background">
              <img
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                alt="Laboratório NexusBioTox - Pesquisa com zebrafish"
                className="w-full h-64 md:h-80 object-cover rounded-lg background-image"
              />
            </div>
            <div className="section-overlay bg-gradient-to-r from-primary-900/60 via-transparent to-primary-900/60 rounded-lg"></div>
          </div>
          
          <div className="mt-12 text-center max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed mb-8">
              Utilizamos o modelo alternativo de pesquisa, <strong className="text-primary-700">Zebrafish</strong>, que cumpre o propósito de 
              <strong className="text-primary-700"> reduzir, refinar e substituir</strong> o uso de modelos animais experimentais.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center mb-12">
              <div className="flex flex-col items-center">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Ícone 1"
                  className="w-20 h-20 object-cover rounded-full mb-4"
                />
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Ícone 2"
                  className="w-20 h-20 object-cover rounded-full mb-4"
                />
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Ícone 3"
                  className="w-20 h-20 object-cover rounded-full mb-4"
                />
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="https://images.unsplash.com/photo-1559757195-13c1dd836b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="Ícone 4"
                  className="w-20 h-20 object-cover rounded-full mb-4"
                />
              </div>
            </div>
            
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed mb-8">
              A NexusBioTox disponibiliza um <strong className="text-primary-700">serviço personalizado</strong> adaptado às suas necessidades. 
              Nossos pesquisadores proporcionam um acompanhamento dedicado, desde a concepção até a execução e entrega do relatório. 
              Seguindo rigorosamente o princípio de <strong className="text-primary-700">Boas Práticas de Laboratório (BPL)</strong> para 
              assegurar resultados rastreáveis com qualidade e confiabilidade.
            </p>
            
            <Link
              to="/modelo"
              className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded transition-all duration-300 group"
            >
              SAIBA MAIS SOBRE O ZEBRAFISH
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Company Section - Z-Safe Style */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed mb-6">
              Gostaria de saber mais sobre nossa empresa, missão, visão e valores?
            </p>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed mb-8">
              Ou sobre o nosso laboratório e equipe de pesquisadores?
            </p>
            
            <Link
              to="/sobre"
              className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded transition-all duration-300 group"
            >
              SAIBA MAIS SOBRE A EMPRESA
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section - Z-Safe Style */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInWhenVisible direction="up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
                NOSSOS SERVIÇOS
              </h2>
              <p className="text-xl text-secondary-600 max-w-4xl mx-auto leading-relaxed">
                Nosso portfólio conta com 6 diferentes ensaios toxicológicos que avaliam a biossegurança 
                no desenvolvimento de novos fármacos, cosméticos, alimentos, agrotóxicos e outras substâncias químicas.
              </p>
            </div>
          </FadeInWhenVisible>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Z-TOX */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-TOX"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-TOX
              </Link>
              <p className="text-secondary-600">Toxicidade Geral</p>
            </div>

            {/* Z-TOX 2.0 */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-TOX 2.0"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-TOX 2.0
              </Link>
              <p className="text-secondary-600">Toxicidade Avançada</p>
            </div>

            {/* Z-NeuroTox */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-NeuroTox"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-NeuroTox
              </Link>
              <p className="text-secondary-600">Neurotoxicidade</p>
            </div>

            {/* Z-OxiStress */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1559757195-13c1dd836b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-OxiStress"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-OxiStress
              </Link>
              <p className="text-secondary-600">Estresse Oxidativo</p>
            </div>

            {/* Z-BioMol */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1576086242579-8f19beb1322e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-BioMol"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-BioMol
              </Link>
              <p className="text-secondary-600">Biomarcadores</p>
            </div>

            {/* Z-EcoTox */}
            <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1576086242579-8f19beb1322e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
                  alt="Z-EcoTox"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </div>
              <Link
                to="/servicos"
                className="text-xl font-bold text-primary-700 hover:text-primary-800 transition-colors duration-200 block mb-2"
              >
                Z-EcoTox
              </Link>
              <p className="text-secondary-600">Ecotoxicidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated gradient background */}
        <div className="section-background bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700"></div>
        <div className="section-overlay bg-gradient-to-tr from-transparent via-primary-600/20 to-accent-500/20"></div>
        
        {/* Animated background patterns */}
        <div className="decoration-layer absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-float"></div>
          <div className="absolute top-20 right-20 w-20 h-20 bg-white rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-white rounded-full animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-32 right-1/3 w-16 h-16 bg-white rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="section-content max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight text-shadow-lg">
              Pronto para <span className="bg-gradient-to-r from-white to-primary-200 bg-clip-text text-transparent">revolucionar</span><br />
              seus estudos toxicológicos?
            </h2>
            <p className="text-xl md:text-2xl text-primary-100 mb-12 leading-relaxed text-shadow">
              Entre em contato conosco e descubra como o modelo zebrafish pode acelerar sua pesquisa com resultados confiáveis e éticos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                className="btn-outline text-lg px-10 py-5 hover:scale-105 transform transition-all duration-300"
                onClick={() => window.location.href = '/contato'}
              >
                INICIAR CONVERSA
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              
              <div className="flex items-center text-primary-200 text-sm">
                <div className="w-2 h-2 bg-accent-400 rounded-full mr-3 animate-pulse"></div>
                Resposta em até 24 horas
              </div>
            </div>
          </div>
          
          {/* Trust indicators */}
          <FadeInWhenVisible direction="up" delay={300}>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  <AnimatedCounter end={500} suffix="+" />
                </div>
                <div className="text-primary-200">Testes Realizados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  <AnimatedCounter end={10} suffix="+" />
                </div>
                <div className="text-primary-200">Anos de Experiência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <div className="text-primary-200">Ético e Sustentável</div>
              </div>
            </div>
          </FadeInWhenVisible>
        </div>
      </section>
    </div>
  );
};

export default Home;
