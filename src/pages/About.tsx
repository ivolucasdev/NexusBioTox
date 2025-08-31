import React from 'react';
import { Award, Users, Target, Globe } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Award,
      title: 'Excelência',
      description: 'Comprometimento com a qualidade e precisão em todas as análises realizadas.'
    },
    {
      icon: Users,
      title: 'Colaboração',
      description: 'Trabalho em equipe e parcerias estratégicas para resultados superiores.'
    },
    {
      icon: Target,
      title: 'Precisão',
      description: 'Metodologias rigorosas e tecnologia avançada para resultados confiáveis.'
    },
    {
      icon: Globe,
      title: 'Sustentabilidade',
      description: 'Práticas responsáveis que contribuem para um futuro mais sustentável.'
    }
  ];

  const team = [
    {
      name: 'Dr. Maria Silva',
      role: 'Diretora Científica',
      description: 'PhD em Biotoxicologia com 15 anos de experiência em pesquisa.',
      image: '/api/placeholder/300/300'
    },
    {
      name: 'Dr. João Santos',
      role: 'Coordenador de Laboratório',
      description: 'Especialista em análises toxicológicas e gestão laboratorial.',
      image: '/api/placeholder/300/300'
    },
    {
      name: 'Dra. Ana Costa',
      role: 'Pesquisadora Sênior',
      description: 'Mestrado em Química Analítica, focada em desenvolvimento de métodos.',
      image: '/api/placeholder/300/300'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-6">
              Sobre a
              <span className="text-primary-600 block">NexusBioTox</span>
            </h1>
            <p className="text-xl text-secondary-700 mb-8 max-w-3xl mx-auto">
              Pioneiros em biotoxicologia, combinamos ciência de ponta com experiência 
              prática para oferecer soluções analíticas de excelência.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
                Nossa Missão
              </h2>
              <p className="text-lg text-secondary-600 mb-6">
                Fornecer análises toxicológicas de alta qualidade que contribuam para 
                o avanço da ciência e a proteção da saúde humana e ambiental.
              </p>
              <p className="text-lg text-secondary-600 mb-8">
                Através de metodologias inovadoras e rigorosos padrões de qualidade, 
                buscamos ser referência nacional e internacional em biotoxicologia.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-2xl font-bold text-primary-600 mb-2">15+</h4>
                  <p className="text-secondary-600">Anos de experiência</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-primary-600 mb-2">500+</h4>
                  <p className="text-secondary-600">Projetos realizados</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-primary-600 mb-2">50+</h4>
                  <p className="text-secondary-600">Colaboradores</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-primary-600 mb-2">100%</h4>
                  <p className="text-secondary-600">Certificada</p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="/api/placeholder/600/400" 
                alt="Laboratório NexusBioTox"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Princípios que guiam nossa atuação e definem nossa identidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3 text-center">
                  {value.title}
                </h3>
                <p className="text-secondary-600 text-center">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Profissionais altamente qualificados e dedicados à excelência científica.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-6 object-cover shadow-lg"
                />
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-secondary-600">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Nossa História
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Fundada em 2008, a NexusBioTox nasceu da visão de criar um laboratório 
              de referência em biotoxicologia no Brasil. Desde então, temos crescido 
              constantemente, expandindo nossos serviços e capacidades.
            </p>
            <p className="text-lg text-primary-100 max-w-3xl mx-auto">
              Hoje, somos reconhecidos como um dos principais centros de pesquisa 
              e análise em biotoxicologia da América Latina, com parcerias estratégicas 
              internacionais e contribuições significativas para o avanço científico.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
