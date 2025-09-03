import React from 'react';
import {
  HeroSection,
  AlternativeModelsSection,
} from '../components/sections';
import { Container } from '../components/ui';

export const Home: React.FC = () => {
  return (
    <main>
      <HeroSection />

      <section aria-labelledby="differentials" className="py-16 bg-white">
        <Container>
          <h2 id="differentials" className="text-3xl font-semibold mb-6">
            Nossos Diferenciais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-nexus-600 mr-3">🧠</span>
                <div>
                  <strong>Multimodelos validados</strong> – entregamos resultados
                  com diferentes organismos para apoiar decisões seguras e
                  eficazes.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-nexus-600 mr-3">📈</span>
                <div>
                  <strong>Foco regulatório e estratégico</strong> – ensaios baseados
                  em diretrizes da OECD, ANVISA, IBAMA e REACH.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-nexus-600 mr-3">⚡</span>
                <div>
                  <strong>Agilidade com precisão</strong> – resultados em 3 a 7 dias
                  úteis, sem filas acadêmicas.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-nexus-600 mr-3">🤝</span>
                <div>
                  <strong>Atendimento personalizado</strong> – pacotes sob medida
                  para empresas em fase de registro, P&D ou MVP.
                </div>
              </li>
            </ul>

            <div className="bg-nexus-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4">
                Comparativo com Z-Safe
              </h3>
              <p className="mb-4">
                Z-Safe foca exclusivamente em Zebrafish; NexusBioTox atua com um
                portfólio maior de modelos e direcionamento regulatório
                multidisciplinar.
              </p>
              <a
                href="/servicos"
                className="inline-block bg-nexus-600 text-white px-4 py-2 rounded hover:bg-nexus-700"
              >
                Conheça nossos serviços
              </a>
            </div>
          </div>
        </Container>
      </section>

      <AlternativeModelsSection />

      <section aria-labelledby="services-offered" className="py-16 bg-gray-50">
        <Container>
          <h2 id="services-offered" className="text-3xl font-semibold mb-6">
            Serviços oferecidos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Teste de toxicidade aguda (FET)</h4>
              <p className="text-sm text-nexus-500">
                Cosméticos, fármacos — Zebrafish
              </p>
            </div>
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Ensaio de estresse oxidativo</h4>
              <p className="text-sm text-nexus-500">
                Fitoterápicos, nanomateriais — Drosophila
              </p>
            </div>
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Triagem ambiental de bioinsumos</h4>
              <p className="text-sm text-nexus-500">
                Agroquímicos e nanofertilizantes — Artemia
              </p>
            </div>
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Ensaio de neurotoxicidade funcional</h4>
              <p className="text-sm text-nexus-500">
                Compostos neuroativos e inseticidas — Planária
              </p>
            </div>
          </div>
          <p className="mt-6 text-sm">
            Possibilidade de laudos exploratórios ou regulatórios (RDC 409, OECD,
            IBAMA)
          </p>
        </Container>
      </section>

      <section aria-labelledby="who-we-serve" className="py-16 bg-white">
        <Container>
          <h2 id="who-we-serve" className="text-3xl font-semibold mb-6">
            Quem atendemos
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-nexus-50 rounded">
              🧴
              <p className="mt-2">Startups de cosméticos</p>
            </div>
            <div className="text-center p-4 bg-nexus-50 rounded">
              🌿
              <p className="mt-2">Fitoterápicos e nutracêuticos</p>
            </div>
            <div className="text-center p-4 bg-nexus-50 rounded">
              🌾
              <p className="mt-2">Insumos agrícolas naturais</p>
            </div>
            <div className="text-center p-4 bg-nexus-50 rounded">
              💊
              <p className="mt-2">Startups de fármacos</p>
            </div>
            <div className="text-center p-4 bg-nexus-50 rounded">
              🧫
              <p className="mt-2">Universidades sem infraestrutura animal</p>
            </div>
          </div>

          <div className="mt-6 bg-nexus-100 p-6 rounded">
            <p className="font-semibold">
              Se sua empresa não tem acesso a centros como Butantan ou Z-Safe, nós
              levamos a ciência até você.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="knowledge" className="py-16 bg-gray-50">
        <Container>
          <h2 id="knowledge" className="text-3xl font-semibold mb-6">
            Conhecimento aplicado
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">
                Como usar Zebrafish para validar cosméticos sem testes em coelhos
              </h4>
            </article>
            <article className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">
                5 motivos para adotar Drosophila em testes de fitoterápicos
              </h4>
            </article>
            <article className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">
                Nanotoxicologia e regulamentação: o que a ANVISA exige
              </h4>
            </article>
          </div>
          <div className="mt-6">
            <a
              href="/blog"
              className="inline-block bg-nexus-600 text-white px-4 py-2 rounded hover:bg-nexus-700"
            >
              Acesse nosso centro de conhecimento
            </a>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-nexus-900 text-white">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">
                Pronto para avançar com testes confiáveis e regulatórios?
              </h3>
              <p className="mt-2">
                Solicite um orçamento ou agende uma consultoria gratuita com
                nossos especialistas.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <a
                href="/contato"
                className="inline-block bg-white text-nexus-900 px-5 py-3 rounded font-semibold"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

export default Home;
