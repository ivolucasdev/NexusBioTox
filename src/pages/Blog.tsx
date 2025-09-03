import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight, Search, Filter, Fish, FlaskConical, Leaf } from 'lucide-react';
import { Container, Button } from '../components/ui';
import { useTranslation } from 'react-i18next';

export const Blog: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: t('blog.categories.all'), count: 12 },
    { id: 'research', name: t('blog.categories.research'), count: 5 },
    { id: 'zebrafish', name: t('blog.categories.zebrafish'), count: 4 },
    { id: 'toxicology', name: t('blog.categories.toxicology'), count: 3 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: t('blog.posts.post1.title'),
      excerpt: t('blog.posts.post1.excerpt'),
      content: t('blog.posts.post1.content'),
      author: 'Dr. Maria Silva',
      date: '2025-01-15',
      category: 'zebrafish',
      readTime: 8,
      image: '/placeholder-blog-1.jpg',
      featured: true
    },
    {
      id: 2,
      title: t('blog.posts.post2.title'),
      excerpt: t('blog.posts.post2.excerpt'),
      content: t('blog.posts.post2.content'),
      author: 'Dr. João Santos',
      date: '2025-01-10',
      category: 'research',
      readTime: 6,
      image: '/placeholder-blog-2.jpg',
      featured: false
    },
    {
      id: 3,
      title: t('blog.posts.post3.title'),
      excerpt: t('blog.posts.post3.excerpt'),
      content: t('blog.posts.post3.content'),
      author: 'Dra. Ana Costa',
      date: '2025-01-05',
      category: 'toxicology',
      readTime: 10,
      image: '/placeholder-blog-3.jpg',
      featured: false
    },
    {
      id: 4,
      title: t('blog.posts.post4.title'),
      excerpt: t('blog.posts.post4.excerpt'),
      content: t('blog.posts.post4.content'),
      author: 'Dr. Carlos Lima',
      date: '2024-12-28',
      category: 'research',
      readTime: 7,
      image: '/placeholder-blog-4.jpg',
      featured: false
    },
    {
      id: 5,
      title: t('blog.posts.post5.title'),
      excerpt: t('blog.posts.post5.excerpt'),
      content: t('blog.posts.post5.content'),
      author: 'Dr. Maria Silva',
      date: '2024-12-20',
      category: 'zebrafish',
      readTime: 9,
      image: '/placeholder-blog-5.jpg',
      featured: false
    },
    {
      id: 6,
      title: t('blog.posts.post6.title'),
      excerpt: t('blog.posts.post6.excerpt'),
      content: t('blog.posts.post6.content'),
      author: 'Dra. Ana Costa',
      date: '2024-12-15',
      category: 'toxicology',
      readTime: 11,
      image: '/placeholder-blog-6.jpg',
      featured: false
    }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'zebrafish': return Fish;
      case 'toxicology': return FlaskConical;
      case 'research': return Leaf;
      default: return FlaskConical;
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Blog <span className="text-nexus-200">NexusBioTox</span>
            </h1>
            <p className="text-xl text-nexus-100 leading-relaxed mb-8">
              Insights, pesquisas e novidades do mundo da biotoxicologia e 
              modelos alternativos de teste. Acompanhe nossos especialistas.
            </p>
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-nexus-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder={t('blog.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-3 rounded-lg text-nexus-900 focus:outline-none focus:ring-2 focus:ring-nexus-300"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="py-20 bg-white">
          <Container>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('blog.featured')}</h2>
              <p className="text-nexus-600">{t('blog.subtitle')}</p>
            </div>

            <div className="bg-gradient-to-r from-nexus-50 to-biotox-50 rounded-lg overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="p-8 lg:p-12">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-nexus-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {t('blog.featured')}
                    </span>
                    <span className="text-nexus-600 text-sm font-medium capitalize">
                      {featuredPost.category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-nexus-900 mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-nexus-600 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-nexus-500">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {featuredPost.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(featuredPost.date).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {featuredPost.readTime} min
                      </div>
                    </div>
                  </div>
                  <Button variant="primary">
                    {t('blog.readMore')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <div className="lg:p-8">
                  <div className="bg-gradient-to-br from-nexus-200 to-biotox-300 rounded-lg h-64 lg:h-full flex items-center justify-center">
                    <Fish className="w-24 h-24 text-nexus-600" />
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Categories and Posts */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-lg font-bold text-nexus-900 mb-4">{t('blog.categories.all')}</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-nexus-100 text-nexus-600 font-medium'
                          : 'text-nexus-600 hover:bg-nexus-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{category.name}</span>
                        <span className="text-sm bg-nexus-200 px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-bold text-nexus-900 mb-4">{t('blog.tags.popular')}</h3>
                  <div className="flex flex-wrap gap-2">
                    {[t('blog.tags.zebrafish'), t('blog.tags.toxicology'), t('blog.tags.3rs'), t('blog.tags.glp'), t('blog.tags.neurotoxic'), t('blog.tags.ethical')].map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-nexus-200 text-nexus-700 text-sm rounded-full hover:bg-nexus-100 hover:text-nexus-600 cursor-pointer transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="lg:w-3/4">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-nexus-900">
                  {t('blog.recentArticles')}
                  {selectedCategory !== 'all' && (
                    <span className="text-nexus-600 ml-2 capitalize">
                      - {categories.find(c => c.id === selectedCategory)?.name}
                    </span>
                  )}
                </h2>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  {t('blog.filters')}
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {filteredPosts.slice(1).map((post) => {
                  const CategoryIcon = getCategoryIcon(post.category);
                  return (
                    <article
                      key={post.id}
                      className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow group"
                    >
                      <div className="bg-gradient-to-br from-nexus-100 to-biotox-200 h-48 flex items-center justify-center">
                        <CategoryIcon className="w-16 h-16 text-nexus-600" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-nexus-600 text-sm font-medium capitalize">
                            {post.category}
                          </span>
                          <div className="flex items-center text-xs text-nexus-500">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.readTime} min
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-nexus-900 mb-3 group-hover:text-nexus-600 transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-nexus-600 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-nexus-500">
                            <User className="w-4 h-4 mr-1" />
                            {post.author}
                          </div>
                          <div className="text-sm text-nexus-500">
                            {new Date(post.date).toLocaleDateString('pt-BR')}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="mt-4 w-full">
                          {t('blog.readMore')}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg">
                  {t('blog.loadMore')}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-nexus-gradient text-white">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
              {t('blog.newsletter.title')}
            </h2>
            <p className="text-nexus-100 mb-8">
              {t('blog.newsletter.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t('blog.newsletter.placeholder')}
                className="flex-1 px-4 py-3 rounded-lg text-nexus-900 focus:outline-none focus:ring-2 focus:ring-nexus-300"
              />
              <Button variant="outline">
                {t('blog.newsletter.subscribe')}
              </Button>
            </div>
            <p className="text-nexus-200 text-sm mt-4">
              {t('blog.newsletter.disclaimer')}
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Blog;
