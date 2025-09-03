import React from 'react';
import { Award, Users, Target, Eye, Heart, Microscope, FlaskConical, Leaf, Users2, Beaker, Bot, Settings } from 'lucide-react';
import { Container, Button } from '../components/ui';
import { ManifestoSection } from '../components/sections';
import { useTranslation } from 'react-i18next';

export const AboutUs: React.FC = () => {
  const { t } = useTranslation();
  
  // Componente para logo do parceiro com fallback
  const PartnerLogo: React.FC<{ partnership: any }> = ({ partnership }) => {
    const [imageError, setImageError] = React.useState(false);
    
    return (
      <div className="w-16 h-16 mx-auto mb-4 rounded-lg overflow-hidden bg-white shadow-md flex items-center justify-center">
        {!imageError ? (
          <img 
            src={partnership.logo} 
            alt={`${t('aboutUs.altText.partnerLogo')} ${partnership.name}`}
            className="w-14 h-14 object-contain group-hover:scale-110 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="text-3xl">🏢</div>
        )}
      </div>
    );
  };

  // Componente para foto do membro da equipe com fallback
  const MemberPhoto: React.FC<{ member: { name: string; photo?: string; photoUrl?: string; fallbackIcon: any } }> = ({ member }) => {
    const [imageError, setImageError] = React.useState(false);
    const [localImageError, setLocalImageError] = React.useState(false);
    const FallbackIcon = member.fallbackIcon;
    
    // Prioriza imagem local, depois URL externa, depois ícone
    const getImageSource = () => {
      if (member.photo && !localImageError) {
        return member.photo; // Imagem local
      }
      if (member.photoUrl && !imageError) {
        return member.photoUrl; // URL externa (CNPq)
      }
      return null; // Usar ícone
    };

    const handleImageError = () => {
      if (member.photo && !localImageError) {
        setLocalImageError(true); // Tenta URL externa
      } else {
        setImageError(true); // Usa ícone
      }
    };
    
    return (
      <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden bg-nexus-100 flex items-center justify-center">
        {getImageSource() ? (
          <img 
            src={getImageSource()!} 
            alt={`${t('aboutUs.altText.memberPhoto')} ${member.name}`}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          <FallbackIcon className="w-10 h-10 text-nexus-600" />
        )}
      </div>
    );
  };

  // Componente para foto do apoio técnico (menor)
  const SupportMemberPhoto: React.FC<{ member: { name: string; photo?: string; photoUrl?: string; fallbackIcon: any } }> = ({ member }) => {
    const [imageError, setImageError] = React.useState(false);
    const [localImageError, setLocalImageError] = React.useState(false);
    const FallbackIcon = member.fallbackIcon;
    
    // Prioriza imagem local, depois URL externa, depois ícone
    const getImageSource = () => {
      if (member.photo && !localImageError) {
        return member.photo; // Imagem local
      }
      if (member.photoUrl && !imageError) {
        return member.photoUrl; // URL externa (CNPq)
      }
      return null; // Usar ícone
    };

    const handleImageError = () => {
      if (member.photo && !localImageError) {
        setLocalImageError(true); // Tenta URL externa
      } else {
        setImageError(true); // Usa ícone
      }
    };
    
    return (
      <div className="w-16 h-16 mx-auto mb-4 rounded-full overflow-hidden bg-nexus-100 flex items-center justify-center">
        {getImageSource() ? (
          <img 
            src={getImageSource()!} 
            alt={`${t('aboutUs.altText.memberPhoto')} ${member.name}`}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          <FallbackIcon className="w-8 h-8 text-nexus-600" />
        )}
      </div>
    );
  };
  
  const values = [
    {
      icon: Heart,
      title: t('aboutUs.values.ethicsTitle'),
      description: t('aboutUs.values.ethicsDesc')
    },
    {
      icon: Target,
      title: t('aboutUs.values.innovationTitle'),
      description: t('aboutUs.values.innovationDesc')
    },
    {
      icon: Leaf,
      title: t('aboutUs.values.sustainabilityTitle'),
      description: t('aboutUs.values.sustainabilityDesc')
    },
    {
      icon: Users,
      title: t('aboutUs.values.accessibilityTitle'),
      description: t('aboutUs.values.accessibilityDesc')
    },
    {
      icon: Award,
      title: t('aboutUs.values.impactTitle'),
      description: t('aboutUs.values.impactDesc')
    }
  ];

  const laboratories = [
    {
      icon: Microscope,
      name: t('aboutUs.infrastructure.labs.microbiology'),
      description: t('aboutUs.infrastructure.labs.microbiologyDesc')
    },
    {
      icon: Bot,
      name: t('aboutUs.infrastructure.labs.nanotechnology'),
      description: t('aboutUs.infrastructure.labs.nanotechnologyDesc')
    },
    {
      icon: Settings,
      name: t('aboutUs.infrastructure.labs.nanobiotech'),
      description: t('aboutUs.infrastructure.labs.nanobiotechDesc')
    },
    {
      icon: Beaker,
      name: t('aboutUs.infrastructure.labs.animalExp'),
      description: t('aboutUs.infrastructure.labs.animalExpDesc')
    },
    {
      icon: Eye,
      name: t('aboutUs.infrastructure.labs.behavioralAnalysis'),
      description: t('aboutUs.infrastructure.labs.behavioralAnalysisDesc')
    },
    {
      icon: FlaskConical,
      name: t('aboutUs.infrastructure.labs.biochemicalAnalysis'),
      description: t('aboutUs.infrastructure.labs.biochemicalAnalysisDesc')
    }
  ];

  const partnerships = t('aboutUs.partnerships.list', { returnObjects: true }) as Array<{
    name: string;
    logo: string;
    description: string;
  }>;

  // Adicionar URLs dos logos às parcerias
  const partnershipsWithLogos = partnerships.map((partnership, index) => {
    const logos = [
      'https://images.seeklogo.com/logo-png/14/1/ufal-universidade-federal-de-alagoas-logo-png_seeklogo-144293.png',
      'https://logodownload.org/wp-content/uploads/2016/10/cnpq-logo-7.png',
      'https://agenciasebrae.com.br/wp-content/uploads/2022/10/startup-ne_p25041_cover_image_resized.jpeg',
      'https://anprotec.org.br/site/wp-content/uploads/2023/02/Catalisa-ICT-2.png',
      'https://images.seeklogo.com/logo-png/22/1/sebrae-mg-logo-png_seeklogo-220492.png'
    ];
    
    return {
      ...partnership,
      logo: logos[index] || ''
    };
  });

  const commitments = t('aboutUs.commitments.list', { returnObjects: true }) as string[];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-nexus-gradient text-white py-20">
        <Container>
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-6xl mb-4">🔬</div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('aboutUs.hero.title')}
            </h1>
            <p className="text-xl text-nexus-100 leading-relaxed">
              {t('aboutUs.hero.description')}
            </p>
          </div>
        </Container>
      </section>

      {/* Nossa Origem */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-4xl mb-4">🧬</div>
              <h2 className="text-3xl font-bold text-nexus-900 mb-6">{t('aboutUs.origin.title')}</h2>
              <div className="space-y-4 text-nexus-600 leading-relaxed">
                <p>
                  {t('aboutUs.origin.description1')}
                </p>
                <p>
                  {t('aboutUs.origin.description2')}
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-nexus-50 to-nexus-100 p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-nexus-600 mb-2">{t('aboutUs.origin.stats.lab')}</div>
                  <div className="text-sm text-biotox-600">{t('aboutUs.origin.stats.labDesc')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-nexus-600 mb-2">{t('aboutUs.origin.stats.founded')}</div>
                  <div className="text-sm text-biotox-600">{t('aboutUs.origin.stats.foundedDesc')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-nexus-600 mb-2">{t('aboutUs.origin.stats.reduction')}</div>
                  <div className="text-sm text-biotox-600">{t('aboutUs.origin.stats.reductionDesc')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-nexus-600 mb-2">{t('aboutUs.origin.stats.models')}</div>
                  <div className="text-sm text-biotox-600">{t('aboutUs.origin.stats.modelsDesc')}</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.purpose.title')}</h2>
            <p className="text-nexus-600 max-w-2xl mx-auto">
              {t('aboutUs.purpose.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">🎯</div>
              <Target className="w-12 h-12 text-nexus-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-nexus-900 mb-4">{t('aboutUs.purpose.mission.title')}</h3>
              <p className="text-nexus-600">
                {t('aboutUs.purpose.mission.description')}
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">👁</div>
              <Eye className="w-12 h-12 text-biotox-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-nexus-900 mb-4">{t('aboutUs.purpose.vision.title')}</h3>
              <p className="text-nexus-600">
                {t('aboutUs.purpose.vision.description')}
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="text-4xl mb-4">💡</div>
              <Heart className="w-12 h-12 text-accent-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-nexus-900 mb-4">{t('aboutUs.purpose.principles.title')}</h3>
              <p className="text-nexus-600">
                {t('aboutUs.purpose.principles.description')}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow text-center">
                <value.icon className="w-8 h-8 text-nexus-600 mx-auto mb-3" />
                <h4 className="font-semibold text-nexus-900 mb-2">{value.title}</h4>
                <p className="text-sm text-nexus-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Estrutura e Laboratórios */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">🧪</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.infrastructure.title')}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">
              {t('aboutUs.infrastructure.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {laboratories.map((lab, index) => (
              <div key={index} className="bg-nexus-50 p-6 rounded-lg text-center group hover:shadow-lg transition-shadow">
                <lab.icon className="w-12 h-12 text-nexus-600 mx-auto mb-4 group-hover:text-nexus-700 transition-colors" />
                <h4 className="font-bold text-nexus-900 mb-2">{lab.name}</h4>
                <p className="text-sm text-nexus-600">{lab.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Equipe Científica */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.scientificTeam.title')}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">
              {t('aboutUs.scientificTeam.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Dra. Jerusa Oliveira */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.jerusa.name'),
                  photo: "/images/team/jerusa-oliveira.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4295956P3", // Fallback CNPq
                  fallbackIcon: Users2
                }}
              />
              <h3 className="text-lg font-bold text-nexus-900 mb-2">{t('aboutUs.scientificTeam.members.jerusa.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3">{t('aboutUs.scientificTeam.members.jerusa.role')}</p>
              
              <a 
                href="http://lattes.cnpq.br/4598394373764781"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-sm font-medium"
                title={t('aboutUs.scientificTeam.members.jerusa.lattes')}
              >
                📄 {t('aboutUs.scientificTeam.members.jerusa.lattes')}
              </a>
            </div>

            {/* Dra. Anielle C.A. Silva*/}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.anielle.name'),
                  photo: "/images/team/anielle-silva.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4214376P7", // Fallback CNPq
                  fallbackIcon: Microscope
                }}
              />
              <h3 className="text-lg font-bold text-nexus-900 mb-2">{t('aboutUs.scientificTeam.members.anielle.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3">{t('aboutUs.scientificTeam.members.anielle.role')}</p>
              
              <a 
                href="http://lattes.cnpq.br/2159381208332346"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-sm font-medium"
                title={t('aboutUs.scientificTeam.members.anielle.lattes')}
              >
                📄 {t('aboutUs.scientificTeam.members.anielle.lattes')}
              </a>
            </div>

            {/*  Dr. Lucas Anhezini */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.lucas.name'),
                  photo: "/images/team/lucas-anhezini.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4271261D1", // Fallback CNPq
                  fallbackIcon: FlaskConical
                }}
              />
              <h3 className="text-lg font-bold text-nexus-900 mb-2">{t('aboutUs.scientificTeam.members.lucas.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3">{t('aboutUs.scientificTeam.members.lucas.role')}</p>
             
              <a 
                href="http://lattes.cnpq.br/7187546927822723"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-sm font-medium"
                title={t('aboutUs.scientificTeam.members.lucas.lattes')}
              >
                📄 {t('aboutUs.scientificTeam.members.lucas.lattes')}
              </a>
            </div>
          </div>

          <div className="text-center mb-16">
            <div className="bg-white p-6 rounded-lg shadow max-w-4xl mx-auto">
              <h4 className="text-lg font-bold text-nexus-900 mb-3">{t('aboutUs.scientificTeam.academicStructure.title')}</h4>
              <p className="text-nexus-600">
                {t('aboutUs.scientificTeam.academicStructure.description')}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Apoio Técnico */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">🔧</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.technicalSupport.title')}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">
              {t('aboutUs.technicalSupport.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* EMILLY V. SOUZA */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <SupportMemberPhoto 
                member={{
                  name: t('aboutUs.technicalSupport.members.emilly.name'),
                  photo: "/images/team/emilly-souza.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K8821724J6", // Fallback CNPq
                  fallbackIcon: Bot
                }}
              />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.emilly.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.emilly.role')}</p>
              <a 
                href="http://lattes.cnpq.br/1524716620034517"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium"
                title={t('aboutUs.technicalSupport.members.emilly.lattes')}
              >
                📄 {t('aboutUs.technicalSupport.members.emilly.lattes')}
              </a>
            </div>

            {/* LUCIANA FLORESTA */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <SupportMemberPhoto 
                member={{
                  name: t('aboutUs.technicalSupport.members.luciana.name'),
                  photo: "/images/team/luciana-floresta.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K8617175Z4", // Fallback CNPq
                  fallbackIcon: Beaker
                }}
              />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.luciana.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.luciana.role')}</p>
              <a 
                href=" http://lattes.cnpq.br/9049253416367843"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium"
                title={t('aboutUs.technicalSupport.members.luciana.lattes')}
              >
                📄 {t('aboutUs.technicalSupport.members.luciana.lattes')}
              </a>
            </div>

            {/* FRANCISCO RUBENS */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <SupportMemberPhoto 
                member={{
                  name: t('aboutUs.technicalSupport.members.francisco.name'),
                  photo: "/images/team/francisco-rubens.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K2892911J6", // Fallback CNPq
                  fallbackIcon: Settings
                }}
              />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.francisco.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.francisco.role')}</p>
              <a 
                href="http://lattes.cnpq.br/8225327975088271"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium"
                title={t('aboutUs.technicalSupport.members.francisco.lattes')}
              >
                📄 {t('aboutUs.technicalSupport.members.francisco.lattes')}
              </a>
            </div>

            {/* LARISSA ALMEIDA */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <SupportMemberPhoto 
                member={{
                  name: t('aboutUs.technicalSupport.members.larissa.name'),
                  photo: "/images/team/larissa-almeida.jpg", // Imagem local preferida
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K2463978Y6", // Fallback CNPq
                  fallbackIcon: Heart
                }}
              />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.larissa.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.larissa.role')}</p>
              <a 
                href="http://lattes.cnpq.br/1982381158979380"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium"
                title={t('aboutUs.technicalSupport.members.larissa.lattes')}
              >
                📄 {t('aboutUs.technicalSupport.members.larissa.lattes')}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Compromisso com o Futuro */}
      <section className="py-20 bg-nexus-gradient text-white">
        <Container>
          <div className="text-center mb-12">
            <div className="text-4xl mb-4">🌎</div>
            <h2 className="text-3xl font-bold mb-4">{t('aboutUs.commitments.title')}</h2>
            <p className="text-nexus-100 max-w-3xl mx-auto">
              {t('aboutUs.commitments.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {commitments.map((commitment, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <p className="text-nexus-100">{commitment}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Nossas Parcerias */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">🤝</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.partnerships.title')}</h2>
            <p className="text-nexus-600 max-w-2xl mx-auto">
              {t('aboutUs.partnerships.description')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnershipsWithLogos.map((partnership, index) => (
              <div key={index} className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow group">
                <PartnerLogo partnership={partnership} />
                <h4 className="font-bold text-nexus-900 mb-2 text-sm">{partnership.name}</h4>
                <p className="text-xs text-nexus-600">{partnership.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Manifesto Section */}
      <ManifestoSection />

      {/* Call to Action */}
      <section className="py-16 bg-nexus-50">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-nexus-900 mb-4">
            {t('aboutUs.cta.title')}
          </h2>
          <p className="text-nexus-600 mb-8 max-w-2xl mx-auto">
            {t('aboutUs.cta.description')}
          </p>
          <div className="space-x-4">
            <Button variant="primary" size="lg">
              {t('aboutUs.cta.contactButton')}
            </Button>
            <Button variant="secondary" size="lg">
              {t('aboutUs.cta.servicesButton')}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
