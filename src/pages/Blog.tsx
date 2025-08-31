import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User, Tag, ArrowRight, Beaker, Microscope, Leaf } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
}

const Blog: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');

  const categories = [
    { id: 'todas', name: 'Todas as Categorias' },
    { id: 'pesquisa', name: 'Pesquisa & Desenvolvimento' },
    { id: 'toxicologia', name: 'Toxicologia' },
    { id: 'zebrafish', name: 'Zebrafish' },
    { id: 'biotecnologia', name: 'Biotecnologia' },
    { id: 'regulatorio', name: 'Regulatório' }
  ];

  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Zebrafish como Modelo Alternativo: Revolucionando os Estudos Toxicológicos',
      excerpt: 'Descubra como o zebrafish está transformando a avaliação de toxicidade, oferecendo resultados mais rápidos e éticos para a indústria farmacêutica.',
      author: 'Dr. Ana Silva',
      date: '2024-01-15',
      category: 'zebrafish',
      tags: ['modelo alternativo', 'toxicologia', 'ética'],
      image: '/api/placeholder/600/400',
      readTime: '8 min'
    },
    {
      id: '2',
      title: 'Avanços em Neurotoxicidade: Novas Metodologias de Avaliação',
      excerpt: 'Explore as mais recentes técnicas para avaliar efeitos neurotóxicos usando modelos inovadores e tecnologia de ponta.',
      author: 'Dr. Carlos Mendes',
      date: '2024-01-10',
      category: 'toxicologia',
      tags: ['neurotoxicidade', 'metodologia', 'inovação'],
      image: '/api/placeholder/600/400',
      readTime: '6 min'
    },
    {
      id: '3',
      title: 'Sustentabilidade na Pesquisa: Reduzindo o Uso de Animais Experimentais',
      excerpt: 'Como os modelos alternativos estão contribuindo para uma pesquisa mais sustentável e ética, seguindo os princípios dos 3Rs.',
      author: 'Dra. Marina Costa',
      date: '2024-01-05',
      category: 'pesquisa',
      tags: ['sustentabilidade', '3Rs', 'ética'],
      image: '/api/placeholder/600/400',
      readTime: '5 min'
    },
    {
      id: '4',
      title: 'Regulamentações Internacionais: O Futuro dos Testes Toxicológicos',
      excerpt: 'Análise das principais mudanças regulatórias que estão moldando o futuro dos testes de toxicidade no Brasil e no mundo.',
      author: 'Dr. Roberto Lima',
      date: '2023-12-28',
      category: 'regulatorio',
      tags: ['regulamentação', 'futuro', 'internacional'],
      image: '/api/placeholder/600/400',
      readTime: '10 min'
    },
    {
      id: '5',
      title: 'Ecotoxicidade: Protegendo o Meio Ambiente com Ciência',
      excerpt: 'Entenda como os estudos de ecotoxicidade ajudam a proteger nossos ecossistemas e garantir um futuro sustentável.',
      author: 'Dra. Paula Santos',
      date: '2023-12-20',
      category: 'biotecnologia',
      tags: ['ecotoxicidade', 'meio ambiente', 'sustentabilidade'],
      image: '/api/placeholder/600/400',
      readTime: '7 min'
    },
    {
      id: '6',
      title: 'Inovações em Biotecnologia: O Papel da IA nos Estudos Toxicológicos',
      excerpt: 'Como a inteligência artificial está revolucionando a análise de dados toxicológicos e acelerando descobertas científicas.',
      author: 'Dr. Fernando Oliveira',
      date: '2023-12-15',
      category: 'biotecnologia',
      tags: ['IA', 'inovação', 'análise de dados'],
      image: '/api/placeholder/600/400',
      readTime: '9 min'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'todas' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'zebrafish':
      case 'pesquisa':
        return <Beaker className="h-5 w-5" />;
      case 'toxicologia':
        return <Microscope className="h-5 w-5" />;
      case 'biotecnologia':
        return <Leaf className="h-5 w-5" />;
      default:
        return <Tag className="h-5 w-5" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Blog NexusBioTox
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Fique por dentro das últimas novidades em toxicologia, biotecnologia e pesquisa científica. 
              Conteúdo especializado para profissionais e pesquisadores.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-secondary-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-secondary-300 rounded-lg leading-5 bg-white placeholder-secondary-500 focus:outline-none focus:placeholder-secondary-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Pesquisar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white shadow-md'
                      : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Post Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${
                    post.category === 'zebrafish' ? 'bg-blue-500' :
                    post.category === 'toxicologia' ? 'bg-red-500' :
                    post.category === 'pesquisa' ? 'bg-green-500' :
                    post.category === 'biotecnologia' ? 'bg-purple-500' :
                    'bg-gray-500'
                  }`}>
                    {getCategoryIcon(post.category)}
                    <span className="ml-1">{categories.find(c => c.id === post.category)?.name}</span>
                  </span>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-secondary-500 mb-3">
                  <div className="flex items-center mr-4">
                    <Calendar className="h-4 w-4 mr-1" />
                    {formatDate(post.date)}
                  </div>
                  <div className="flex items-center mr-4">
                    <User className="h-4 w-4 mr-1" />
                    {post.author}
                  </div>
                  <span className="text-primary-600 font-medium">{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
                  {post.title}
                </h3>

                <p className="text-secondary-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="inline-block px-2 py-1 bg-secondary-100 text-secondary-600 text-xs rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Read More Link */}
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
                >
                  Ler mais
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 text-secondary-400 mb-4">
              <Search className="h-full w-full" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 mb-2">Nenhum artigo encontrado</h3>
            <p className="text-secondary-600">Tente ajustar os filtros ou termos de pesquisa.</p>
          </div>
        )}

        {/* Newsletter Subscription */}
        <section className="mt-16 bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">
            Mantenha-se Atualizado
          </h2>
          <p className="text-secondary-600 mb-6 max-w-2xl mx-auto">
            Receba as últimas novidades sobre toxicologia e biotecnologia diretamente em seu e-mail. 
            Conteúdo exclusivo para profissionais da área.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Seu e-mail profissional"
              className="flex-1 px-4 py-3 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
              Inscrever-se
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blog;
