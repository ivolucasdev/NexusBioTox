import React from 'react';
import { Link } from 'react-router-dom';
import SEOMeta from '../../components/common/SEOMeta';
import { Container } from '../../components/ui';

const DeuMatchPost: React.FC = () => {
  const title = 'NexusBioTox marca presença no Deu Match! e reforça conexão entre ciência e mercado em Alagoas';
  const description = 'A NexusBioTox esteve presente no Deu Match!, evento promovido pela FAPEAL em parceria com SECTI/AL, aproximando empresas e pesquisadores.';
  const image = '/src/assets/images/posts/deumatch-nexusbiotox.jpg';
  const url = `${window.location.origin}/blog/nexusbiotox-deu-match`;

  return (
    <div className="pt-20">
      <SEOMeta title={title} description={description} ogTitle={title} ogDescription={description} ogImage={image} ogUrl={url} canonical={url} />

      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{title} 🚀🔬</h1>
            <p className="text-lg text-nexus-100">{description}</p>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <img src={image} alt={title} className="w-full h-auto object-cover rounded-lg mb-6" />

            <article className="prose prose-lg">
              <p><strong>NexusBioTox marca presença no Deu Match! e reforça conexão entre ciência e mercado em Alagoas 🚀🔬</strong></p>
              <p>A NexusBioTox esteve presente no Deu Match!, evento promovido pela FAPEAL em parceria com a Secretaria de Estado da Ciência, da Tecnologia e da Inovação (SECTI/AL). A iniciativa reuniu empresas e pesquisadores com um objetivo claro: transformar desafios reais do mercado em soluções estratégicas, unindo inovação aplicada, pesquisa científica e impacto direto no desenvolvimento de Alagoas.</p>
              <p>E claro… nós estávamos lá!</p>
              <p>Durante o encontro, apresentamos os desafios tecnológicos da NexusBioTox e mostramos como nossos estudos em toxicologia moderna, modelos alternativos e biotecnologia podem acelerar processos, reduzir custos e impulsionar a inovação sustentável no estado. Foi um momento de conexão poderosa entre ciência e setor produtivo — exatamente o tipo de ponte que move a nossa startup.</p>
              <p>O evento reforça a importância de aproximar pesquisas estratégicas das demandas reais da indústria, criando oportunidades para projetos colaborativos e soluções inovadoras que beneficiem toda a sociedade alagoana.</p>
              <p>✨ Quando ciência encontra inovação, o futuro acontece mais rápido — e a NexusBioTox está pronta para liderar essa transformação.</p>
              <p>🚀 Seguimos impulsionando tecnologia, conectando ideias e construindo impacto real.</p>
            </article>

            <div className="mt-8">
              <Link to="/blog" className="inline-block bg-nexus-600 text-white px-4 py-2 rounded">Voltar ao Blog</Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default DeuMatchPost;
