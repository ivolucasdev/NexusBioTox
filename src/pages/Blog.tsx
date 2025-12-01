import React from 'react';
import { Search, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, Card, CardContent, CardHeader } from '../components/ui';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 2,
      title: 'NexusBioTox inicia nova jornada como startup incubada pela INCUBAL/UFAL',
      excerpt: 'No dia 06 de outubro, a NexusBioTox participou do encontro promovido pela Incubadora da Universidade Federal de Alagoas — INCUBAL/UFAL — que marcou a acolhida oficial das 13 novas startups que passam a integrar o Programa de Incubação.',
      fullContent: `NexusBioTox inicia nova jornada como startup incubada pela INCUBAL/UFAL\n\nNo dia 06 de outubro, a NexusBioTox participou do encontro promovido pela Incubadora da Universidade Federal de Alagoas — INCUBAL/UFAL — que marcou a acolhida oficial das 13 novas startups que passam a integrar o Programa de Incubação. Temos orgulho de anunciar que a NexusBioTox agora faz parte desse grupo selecionado de novos incubados!\n\nO evento, realizado na Casa da Indústria e coordenado pelo IEL/AL, foi o ponto de partida para uma ampla programação de atividades que incluem diagnósticos, treinamentos, consultorias e mentorias. Todas essas ações têm como objetivo elevar o nível de maturidade das empresas incubadas e fortalecer o processo de transferência de tecnologias para a sociedade, contribuindo para um ecossistema de inovação ainda mais sólido em Alagoas.\n\nA iniciativa conta com o apoio de importantes parceiros institucionais — SEBRAE/AL, IEL/AL e SECTI/AL — reforçando a construção conjunta de um ambiente favorável ao desenvolvimento científico, tecnológico e empreendedor no estado.\n\nPara a NexusBioTox, essa nova fase representa expansão, aprendizado e a oportunidade de ampliar o impacto da nossa atuação em toxicologia, modelos alternativos e inovação em biotecnologia.\n\nQue essa jornada seja marcada por conexões valiosas, crescimento contínuo e muitas conquistas! 🚀`,
      author: 'Assessoria NexusBioTox',
      date: '06 Out 2025',
      category: 'Notícias',
      image: 'incubal-nexusbiotox.jpg',
      imageUrl: '/src/assets/images/posts/incubal-nexusbiotox.jpg',
      url: '/blog/nexusbiotox-incubal-ufal'
    },
    {
      id: 1,
      title: 'Startup alagoana revoluciona testes toxicológicos com métodos alternativos',
      excerpt:
        'A NexusBioTox, incubada na UFAL, utiliza modelos alternativos como zebrafish e mosca-da-fruta para oferecer testes até 90% mais rápidos e com custos até 60% menores. Fundada pela Dra. Jerusa Maria de Oliveira Amorim e alinhada às diretrizes OECD, REACH, ANVISA e IBAMA. (Texto: Assessoria NexusBioTox)',
      author: 'Ronaldo Filho',
      date: '28 Ago 2025',
      category: 'Startups',
      image: 'nexus-startup.jpg',
      imageUrl: 'https://i0.wp.com/sururuvalley.com.br/wp-content/uploads/2025/11/nexus-startup.jpg?resize=800%2C450&ssl=1',
      url: 'https://sururuvalley.com.br/startup-alagoana-revoluciona-testes-toxicologicos-com-metodos-alternativos/'
    },
    {
      id: 3,
      title: 'NexusBioTox marca presença no Deu Match! e reforça conexão entre ciência e mercado em Alagoas 🚀🔬',
      excerpt: 'A NexusBioTox esteve presente no Deu Match!, evento que aproximou empresas e pesquisadores para transformar desafios do mercado em soluções estratégicas.',
      fullContent: `NexusBioTox marca presença no Deu Match! e reforça conexão entre ciência e mercado em Alagoas 🚀🔬
      
      A NexusBioTox esteve presente no Deu Match!, evento promovido pela FAPEAL em parceria com a Secretaria de Estado da Ciência, da Tecnologia e da Inovação (SECTI/AL). A iniciativa reuniu empresas e pesquisadores com um objetivo claro: transformar desafios reais do mercado em soluções estratégicas, unindo inovação aplicada, pesquisa científica e impacto direto no desenvolvimento de Alagoas.
      
      E claro… nós estávamos lá!
      
      Durante o encontro, apresentamos os desafios tecnológicos da NexusBioTox e mostramos como nossos estudos em toxicologia moderna, modelos alternativos e biotecnologia podem acelerar processos, reduzir custos e impulsionar a inovação sustentável no estado. Foi um momento de conexão poderosa entre ciência e setor produtivo — exatamente o tipo de ponte que move a nossa startup.
      
      O evento reforça a importância de aproximar pesquisas estratégicas das demandas reais da indústria, criando oportunidades para projetos colaborativos e soluções inovadoras que beneficiem toda a sociedade alagoana.
      
      ✨ Quando ciência encontra inovação, o futuro acontece mais rápido — e a NexusBioTox está pronta para liderar essa transformação.
      
      🚀 Seguimos impulsionando tecnologia, conectando ideias e construindo impacto real.
      `,
      author: 'Assessoria NexusBioTox',
      date: '30 Nov 2025',
      category: 'Notícias',
      image: 'deumatch-nexusbiotox.jpg',
      imageUrl: '/src/assets/images/posts/deumatch-nexusbiotox.jpg',
      url: '/blog/nexusbiotox-deu-match'
    },
  ];

  return (
    <div className="flex flex-col pt-20">
      {/* Header */}
      <section className="bg-gray-100 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-nexus-text mb-4">Blog</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Artigos, novidades e insights sobre toxicologia, regulação e
            ciência.
          </p>

          <div className="max-w-md mx-auto relative">
            <input
              aria-label="Buscar artigos"
              placeholder="Buscar artigos..."
              className="w-full pl-10 pr-4 py-3 rounded-lg text-nexus-900 focus:outline-none focus:ring-2 focus:ring-nexus-300 bg-white shadow-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Posts List */}
            <div className="lg:w-2/3 space-y-12">
              {posts.map((post) => {
                const isInternal = !!post.url && post.url.startsWith('/');
                return (
                  <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="md:flex">
                      <div className="md:w-1/3 h-48 md:h-auto">
                        {isInternal ? (
                          <Link to={post.url!} className="block w-full h-full" aria-label={`Abrir: ${post.title}`}>
                            <img
                              src={post.imageUrl ?? `https://img.usecurling.com/p/400/300?q=${encodeURIComponent(post.image)}&color=blue`}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                        ) : (
                          <a href={post.url} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                            <img
                              src={post.imageUrl ?? `https://img.usecurling.com/p/400/300?q=${encodeURIComponent(post.image)}&color=blue`}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </a>
                        )}
                      </div>

                      <div className="md:w-2/3 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="px-3 py-1 bg-blue-100 text-nexus-blue text-xs font-bold rounded-full uppercase">{post.category}</span>
                          </div>

                          <h2 className="text-2xl font-bold text-nexus-text mb-3 hover:text-nexus-blue cursor-pointer">
                            {isInternal ? (
                              <Link to={post.url!} className="inline-block" aria-label={`Abrir: ${post.title}`}>{post.title}</Link>
                            ) : (
                              <a href={post.url} target="_blank" rel="noopener noreferrer" className="inline-block">{post.title}</a>
                            )}
                          </h2>

                          <p className="text-gray-600 mb-4">{post.excerpt}</p>
                        </div>

                        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.author}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                          </div>

                          {isInternal ? (
                            <Link to={post.url!} className="p-0" aria-label={`Ler mais sobre ${post.title}`}>
                              <Button variant="ghost" className="text-nexus-blue p-0">Ler Mais</Button>
                            </Link>
                          ) : (
                            <a href={post.url} target="_blank" rel="noopener noreferrer" className="p-0">
                              <Button variant="ghost" className="text-nexus-blue p-0">Ler Mais</Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-8">
              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold text-nexus-text">Categorias</h3>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {['Inovação', 'Regulatório', 'Ciência', 'Notícias'].map((cat) => (
                      <li
                        key={cat}
                        className="flex justify-between items-center p-2 hover:bg-gray-50 rounded cursor-pointer group"
                      >
                        <span className="text-gray-600 group-hover:text-nexus-blue">{cat}</span>
                        <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">{Math.floor(Math.random() * 10) + 1}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-nexus-blue text-white">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold mb-4">Assine nossa News</h3>
                  <p className="mb-6 text-blue-100">Receba as últimas novidades científicas no seu e-mail.</p>
                  <input placeholder="Seu e-mail" className="w-full px-4 py-2 rounded-md text-nexus-blue" />
                  <Button className="w-full bg-white text-nexus-blue hover:bg-blue-50 mt-4">Inscrever-se</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h3 className="text-xl font-bold text-nexus-text">Artigos Científicos</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">Acesse nossa coleção de artigos e materiais científicos diretamente no Drive.</p>
                  <a
                    href="https://drive.google.com/drive/folders/1BICVXLmZWlR-0RLvvoF7FSrcwTUuOqxO"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir pasta de artigos científicos no Google Drive (nova aba)"
                    className="inline-flex items-center gap-3 w-full justify-center bg-nexus-600 text-white px-4 py-2 rounded hover:opacity-95"
                  >
                    📚 Ver artigos científicos
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
