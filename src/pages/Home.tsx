import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import {
  AlternativeModelsSection,
} from '../components/sections';
import { Container, Button } from '../components/ui';
import { TEST_TYPES } from '../data/constants';

export const Home: React.FC = () => {
  const SLOGAN = 'Avaliações toxicológicas eficientes e éticas para acelerar o desenvolvimento do seu produto.';
  const SUBSLOGAN = 'Conectando ciência, segurança e futuro para transformar inovação em resultados.';
  const modelsRef = useRef<HTMLElement | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      setIsDark(document.documentElement.classList.contains('dark'));
    } catch (e) {
      setIsDark(false);
    }
  }, []);

  // mapear ícones dos serviços para uso nos diferenciais (com fallback)
  const Icon0 = (TEST_TYPES[0]?.icon as any) || null;
  const Icon1 = (TEST_TYPES[1]?.icon as any) || null;
  const Icon2 = (TEST_TYPES[2]?.icon as any) || null;
  const Icon3 = (TEST_TYPES[3]?.icon as any) || null;

  const scrollToModels = () => {
    const el = document.getElementById('differentials') as HTMLElement | null;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Usar imagem local apenas em desenvolvimento para testar visual do About (Vite)
  const isDev = Boolean((import.meta as any).env?.DEV);
  const devHeroImage = '/src/assets/images/about-nexusbiotox.jpg';

  return (
    <main>
      {/* Hero Section - inspirado no exemplo funcional */}
      <section className="relative min-h-[72vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Gradient Background (hex fallback to ensure colors if theme tokens missing) */}
        <div
          className={`absolute inset-0 -z-20 ${isDark ? 'bg-nexus-gradient-dark' : 'bg-nexus-gradient'}`}
          aria-hidden="true"
        />

        {/* Center radial overlay to increase contrast behind the headline (subtle) */}
        <div className="absolute inset-0 -z-10" aria-hidden="true" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.12), transparent 45%)' }} />

        {/* Abstract Pattern Overlay (dev: usar imagem about-nexusbiotox, prod: fallback de moléculas) */}
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay -z-10"
          style={{ backgroundImage: isDev ? `url('${devHeroImage}')` : "url('https://img.usecurling.com/p/1920/1080?q=molecular%20structure&color=white')", opacity: isDev ? 0.28 : 0.16 }}
          aria-hidden="true"
        />

        {/* Floating Abstract Elements (slightly higher opacity) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-5" aria-hidden="true">
           <img
             src="https://img.usecurling.com/i?q=molecule&color=white&shape=outline"
            className="absolute top-1/4 left-1/4 w-24 h-24 opacity-28 animate-float delay-0"
             alt=""
           />
           <img
             src="https://img.usecurling.com/i?q=dna&color=white&shape=outline"
            className="absolute bottom-1/3 right-1/4 w-32 h-32 opacity-28 animate-float delay-1000"
             alt=""
           />
           <img
             src="https://img.usecurling.com/i?q=cell&color=white&shape=outline"
            className="absolute top-1/3 right-10 w-16 h-16 opacity-22 animate-float delay-2000"
             alt=""
           />
           <img
             src="https://img.usecurling.com/i?q=science&color=white&shape=outline"
            className="absolute bottom-20 left-20 w-28 h-28 opacity-22 animate-float delay-3000"
             alt=""
           />
         </div>

        <div className="container mx-auto px-4 text-center relative z-10 max-w-6xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 text-nexus-500">
            {SLOGAN}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 font-light">
            {SUBSLOGAN}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contatos">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-nexus-green hover:bg-nexus-darkGreen text-white text-lg py-4 px-6 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center gap-2 justify-center"
              >
                QUERO TESTAR MEUS PRODUTOS
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <button
              onClick={scrollToModels}
              className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-white text-white hover:bg-white/10 bg-transparent text-lg py-4 px-6 rounded-full"
              aria-label="Conhecer o Modelo"
            >
              Conhecer o Modelo
            </button>
          </div>
        </div>
      </section>

      {/* Diferenciais + comparativo */}
      <section aria-labelledby="differentials" id="differentials" className="py-16 bg-white" ref={modelsRef}>
        <Container>
          <h2 id="differentials-title" className="text-3xl font-semibold text-center mb-10">Nossos Diferenciais</h2>

          <div className="w-full">
            <div className="max-w-5xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                {/* Item 1 */}
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 flex-shrink-0 bg-nexus-50 rounded-lg flex items-center justify-center shadow-sm">
                    {Icon0 ? <Icon0 className="w-6 h-6 text-nexus-600" /> : <span className="text-2xl" aria-hidden="true">🧪</span>}
                  </div>
                  <div>
                    <h3 className="font-semibold">Multimodelos validados</h3>
                    <p className="text-sm text-nexus-600">Entregamos resultados com diferentes organismos para apoiar decisões seguras e eficazes.</p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 flex-shrink-0 bg-nexus-50 rounded-lg flex items-center justify-center shadow-sm">
                    {Icon1 ? <Icon1 className="w-6 h-6 text-nexus-600" /> : <span className="text-2xl" aria-hidden="true">⚖️</span>}
                  </div>
                  <div>
                    <h3 className="font-semibold">Foco regulatório e estratégico</h3>
                    <p className="text-sm text-nexus-600">Ensaios alinhados a guidelines da OECD, ANVISA, IBAMA e REACH para submissões confiáveis.</p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 flex-shrink-0 bg-nexus-50 rounded-lg flex items-center justify-center shadow-sm">
                    {Icon2 ? <Icon2 className="w-6 h-6 text-nexus-600" /> : <span className="text-2xl" aria-hidden="true">⚡</span>}
                  </div>
                  <div>
                    <h3 className="font-semibold">Agilidade com precisão</h3>
                    <p className="text-sm text-nexus-600">Fluxos otimizados com entrega de laudos entre 15 dias úteis a 7 meses dependendo do modelo animal escolhido.</p>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="flex gap-4 items-start">
                  <div className="w-14 h-14 flex-shrink-0 bg-nexus-50 rounded-lg flex items-center justify-center shadow-sm">
                    {Icon3 ? <Icon3 className="w-6 h-6 text-nexus-600" /> : <span className="text-2xl" aria-hidden="true">👥</span>}
                  </div>
                  <div>
                    <h3 className="font-semibold">Atendimento personalizado</h3>
                    <p className="text-sm text-nexus-600">Pacotes sob medida para P&D, registro e desenvolvimento de produtos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Serviços em cards (pré-visualização baseada em TEST_TYPES) */}
      <section aria-labelledby="services-offered" className="py-16 bg-gray-50">
        <Container>
          <h2 id="services-offered" className="text-3xl font-semibold text-center mb-6">Nossos Serviços</h2>
          <p className="text-center text-nexus-600 mb-8">Soluções avançadas em toxicologia para garantir a segurança e eficácia do seu produto.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEST_TYPES.slice(0, 3).map((service) => {
              const Icon = (service.icon as any) || null;
              return (
                <article key={service.name} className="bg-white rounded-lg overflow-hidden shadow-sm flex flex-col">
                  <Link to="/servicos" aria-label={`Saiba mais sobre ${service.name}`} className="block relative h-40 md:h-36">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="p-6 text-center flex-1 flex flex-col">
                    <div className="w-20 h-20 mx-auto bg-nexus-50 rounded-full flex items-center justify-center mb-4">
                      {Icon ? <Icon className="w-6 h-6 text-nexus-600" /> : <span className="text-2xl">🧪</span>}
                    </div>
                    <h4 className="font-semibold">{service.name}</h4>
                    <p className="text-sm text-nexus-500 mt-2 flex-1">{service.description}</p>
                    <div className="mt-4">
                      <Link to="/servicos" className="inline-block text-nexus-600 underline" aria-label={`Ver serviços`}>
                        Saiba Mais →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Link to="/servicos" className="inline-block border border-nexus-200 rounded-md px-5 py-3">Ver todos os serviços</Link>
          </div>
        </Container>
      </section>

      {/* About section */}
      <section aria-labelledby="about" className="py-16 bg-white">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-gradient-to-br from-nexus-50 to-white p-6 rounded-lg shadow-inner">
              <div className="w-full h-64 bg-[linear-gradient(135deg,#e6f7ff,transparent)] rounded-lg flex items-center justify-center">
                {/* placeholder image / hero visual */}
                <div className="w-40 h-40 rounded-lg bg-white/20" aria-hidden="true"></div>
              </div>
            </div>

            <div>
              <h2 id="about" className="text-3xl font-semibold mb-4">Sobre a NexusBioTox</h2>
              <p className="text-nexus-600 mb-4">Nossa missão é transformar a toxicologia através de métodos alternativos, éticos e precisos. Unimos ciência de ponta e compromisso regulatório para oferecer análises que protegem a vida e o meio ambiente.</p>

              <ul className="space-y-3 mb-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-nexus-green mt-1" />
                  <span>Compromisso com o bem-estar e 3Rs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-nexus-green mt-1" />
                  <span>Tecnologia de ponta em análises</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-nexus-green mt-1" />
                  <span>Equipe multidisciplinar especializada</span>
                </li>
              </ul>

              <div>
                <Link to="/sobre" className="inline-block bg-nexus-600 text-white px-4 py-2 rounded">Conheça Nossa História</Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Large CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg,#1b1d2a,#272a3a)' }}>
        <Container>
          <div className="text-center text-white max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Pronto para Transformar a Segurança dos Seus Produtos?</h2>
            <p className="mb-8 text-nexus-200">Entre em contato hoje mesmo e descubra como nossas soluções podem acelerar seus processos com segurança e compliance.</p>
            <Link to="/contatos" className="inline-block bg-nexus-green text-white px-6 py-3 rounded-full text-lg font-semibold">Solicitar Orçamento Agora</Link>
          </div>
        </Container>
      </section>

      {/* Alternative models section (existing) */}
      <AlternativeModelsSection />
    </main>
  );
};

export default Home;
