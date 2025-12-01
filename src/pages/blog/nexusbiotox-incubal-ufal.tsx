import React from 'react';
import { Link } from 'react-router-dom';
import SEOMeta from '../../components/common/SEOMeta';
import { Container } from '../../components/ui';

export const NexusIncubalPost: React.FC = () => {
  const title = 'NexusBioTox inicia nova jornada como startup incubada pela INCUBAL/UFAL';
  const description = 'NexusBioTox agora faz parte do Programa de Incubação da INCUBAL/UFAL. Evento de acolhida reuniu 13 startups e contou com apoio institucional para treinamentos e mentorias.';
  const image = '/src/assets/images/posts/incubal-nexusbiotox.jpg';
  const url = `${window.location.origin}/blog/nexusbiotox-incubal-ufal`;

  return (
    <div className="pt-20">
      <SEOMeta title={title} description={description} ogTitle={title} ogDescription={description} ogImage={image} ogUrl={url} canonical={url} />

      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
            <p className="text-lg text-nexus-100">{description}</p>
          </div>
        </Container>
      </section>

      <section className="py-12 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <img src={image} alt={title} className="w-full h-auto object-cover rounded-lg mb-6" />

            <article className="prose prose-lg">
              <p><strong>NexusBioTox inicia nova jornada como startup incubada pela INCUBAL/UFAL 🚀✨</strong></p>
              <p>No dia 06 de outubro, a NexusBioTox participou do encontro promovido pela Incubadora da Universidade Federal de Alagoas — INCUBAL/UFAL — que marcou a acolhida oficial das 13 novas startups que passam a integrar o Programa de Incubação. Temos orgulho de anunciar que a NexusBioTox agora faz parte desse grupo selecionado de novos incubados!</p>
              <p>O evento, realizado na Casa da Indústria e coordenado pelo IEL/AL, foi o ponto de partida para uma ampla programação de atividades que incluem diagnósticos, treinamentos, consultorias e mentorias. Todas essas ações têm como objetivo elevar o nível de maturidade das empresas incubadas e fortalecer o processo de transferência de tecnologias para a sociedade, contribuindo para um ecossistema de inovação ainda mais sólido em Alagoas.</p>
              <p>A iniciativa conta com o apoio de importantes parceiros institucionais — SEBRAE/AL, IEL/AL e SECTI/AL — reforçando a construção conjunta de um ambiente favorável ao desenvolvimento científico, tecnológico e empreendedor no estado.</p>
              <p>Para a NexusBioTox, essa nova fase representa expansão, aprendizado e a oportunidade de ampliar o impacto da nossa atuação em toxicologia, modelos alternativos e inovação em biotecnologia.</p>
              <p>Que essa jornada seja marcada por conexões valiosas, crescimento contínuo e muitas conquistas! 🚀</p>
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

export default NexusIncubalPost;
