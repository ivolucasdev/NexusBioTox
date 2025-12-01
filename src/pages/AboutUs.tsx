import React from 'react';
import { Users2, Microscope, FlaskConical, Bot, Beaker, Settings, Heart } from 'lucide-react';
import { Container, Button } from '../components/ui';
import { useTranslation } from 'react-i18next';

const AboutUs: React.FC = () => {
  const { t } = useTranslation();

  const INSTITUTIONAL = {
    cnpj: t('aboutUs.institutional.cnpj') || 'CNPJ: 12.345.678/0001-99',
    address: t('aboutUs.institutional.address') || 'Av. Exemplo, 1234 - Maceió, AL - Brasil',
    phone: t('aboutUs.institutional.phone') || '+55 (82) 99985-3884',
    email: t('aboutUs.institutional.email') || 'contato@nexusbiotox.com',
    mission: t('aboutUs.institutional.mission') || 'Conduzir pesquisas e ensaios toxicológicos com rigor científico, ética e foco em alternativas que reduzam o uso de modelos tradicionais.',
    vision: t('aboutUs.institutional.vision') || 'Ser referência nacional em modelos alternativos in vivo e metodologias inovadoras de segurança química.',
  };

  const MemberPhoto: React.FC<{ member: { name: string; photo?: string; photoUrl?: string; fallbackIcon: any } }> = ({ member }) => {
    const [imageSrc, setImageSrc] = React.useState<string | null>(
      member.photo ?? (member.photoUrl ? member.photoUrl.replace(/^http:\/\//i, 'https://') : null)
    );
    const [triedRemote, setTriedRemote] = React.useState(false);
    const [loaded, setLoaded] = React.useState(false);
    const FallbackIcon = member.fallbackIcon;

    React.useEffect(() => {
      // reset quando os dados do membro mudam
      setImageSrc(member.photo ?? (member.photoUrl ? member.photoUrl.replace(/^http:\/\//i, 'https://') : null));
      setTriedRemote(false);
      setLoaded(false);
    }, [member.photo, member.photoUrl, member.name]);

    const handleImageError = () => {
      // Se a tentativa atual foi a imagem local e há uma URL remota, tente converter para HTTPS e usar
      if (imageSrc && member.photo && imageSrc === member.photo && member.photoUrl && !triedRemote) {
        const secure = member.photoUrl.replace(/^http:\/\//i, 'https://');
        setTriedRemote(true);
        setImageSrc(secure);
        if (import.meta.env?.MODE !== 'production') console.debug(`MemberPhoto: local failed for ${member.name}, trying remote https: ${secure}`);
        return;
      }

      // Não há mais alternativas: remover src para exibir fallback
      setImageSrc(null);
      if (import.meta.env?.MODE !== 'production') console.debug(`MemberPhoto: using fallback for ${member.name}`);
    };

    return (
      <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden bg-nexus-100 flex items-center justify-center">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${t('aboutUs.altText.memberPhoto')} ${member.name}`}
            className={`w-full h-full object-cover ${loaded ? '' : 'opacity-0 transition-opacity duration-300'}`}
            onError={handleImageError}
            onLoad={() => setLoaded(true)}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <FallbackIcon className="w-10 h-10 text-nexus-600" aria-hidden="true" />
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col pt-20">
      {/* Header */}
      <section className="bg-nexus-text py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://img.usecurling.com/p/1920/600?q=laboratory&color=black')] bg-cover bg-center opacity-20" />
        <Container>
          <div className="text-center relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('aboutUs.hero.title') || 'Sobre Nós'}</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t('aboutUs.hero.description') || 'Conheça a história, os valores e a tecnologia por trás da NexusBioTox.'}
            </p>
          </div>
        </Container>
      </section>

      {/* Story & Mission */}
      <section className="py-20 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-nexus-text mb-6">{t('aboutUs.origin.title') || 'Nossa História'}</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {t('aboutUs.origin.description1') || 'Fundada com a visão de modernizar o cenário toxicológico brasileiro, a NexusBioTox nasceu da união de pesquisadores renomados e especialistas em regulação.'}
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {t('aboutUs.origin.description2') || 'Desde o início, nosso foco tem sido oferecer alternativas éticas e precisas aos testes em animais tradicionais, utilizando modelos como o Zebrafish e ensaios in vitro.'}
            </p>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-nexus-700"><strong>{INSTITUTIONAL.cnpj}</strong></p>
              <p className="text-sm text-nexus-600">{INSTITUTIONAL.address}</p>
              <p className="text-sm text-nexus-600">{INSTITUTIONAL.phone} • {INSTITUTIONAL.email}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Team Section (restored detailed team with MemberPhoto and Lattes links) */}
      <section className="py-20 bg-gray-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.scientificTeam.title') || 'Nossa Equipe'}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">{t('aboutUs.scientificTeam.description')}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Dra. Jerusa Oliveira */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.jerusa.name'),
                  photo: "/images/team/jerusa-oliveira.jpg",
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4295956P3",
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

            {/* Dra. Anielle C.A. Silva */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.anielle.name'),
                  photo: "/images/team/anielle-silva.jpg",
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4214376P7",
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

            {/* Dr. Lucas Anhezini */}
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <MemberPhoto 
                member={{
                  name: t('aboutUs.scientificTeam.members.lucas.name'),
                  photo: "/images/team/lucas-anhezini.jpg",
                  photoUrl: "http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K4271261D1",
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

      {/* Technical Support / Apoio Técnico */}
      <section className="py-20 bg-nexus-50">
        <Container>
          <div className="text-center mb-16">
            <div className="text-4xl mb-4">🔧</div>
            <h2 className="text-3xl font-bold text-nexus-900 mb-4">{t('aboutUs.technicalSupport.title') || 'Apoio Técnico'}</h2>
            <p className="text-nexus-600 max-w-3xl mx-auto">{t('aboutUs.technicalSupport.description') || 'Nossa equipe de apoio técnico garante a excelência operacional dos laboratórios.'}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Emilly V. Souza */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <MemberPhoto member={{ name: t('aboutUs.technicalSupport.members.emilly.name'), photo: '/images/team/emilly-souza.jpg', photoUrl: 'http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K8821724J6', fallbackIcon: Bot }} />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.emilly.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.emilly.role')}</p>
              <a href="http://lattes.cnpq.br/1524716620034517" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium">📄 {t('aboutUs.technicalSupport.members.emilly.lattes')}</a>
            </div>

            {/* Luciana Floresta */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <MemberPhoto member={{ name: t('aboutUs.technicalSupport.members.luciana.name'), photo: '/images/team/luciana-floresta.jpg', photoUrl: 'http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K8617175Z4', fallbackIcon: Beaker }} />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.luciana.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.luciana.role')}</p>
              <a href="http://lattes.cnpq.br/9049253416367843" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium">📄 {t('aboutUs.technicalSupport.members.luciana.lattes')}</a>
            </div>

            {/* Francisco Rubens */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <MemberPhoto member={{ name: t('aboutUs.technicalSupport.members.francisco.name'), photo: '/images/team/francisco-rubens.jpg', photoUrl: 'http://servicosweb.cnpq.br/wspessoa/servletrecuperafoto?tipo=1&id=K2892911J6', fallbackIcon: Settings }} />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.francisco.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.francisco.role')}</p>
              <a href="http://lattes.cnpq.br/8225327975088271" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium">📄 {t('aboutUs.technicalSupport.members.francisco.lattes')}</a>
            </div>

            {/* Larissa Almeida */}
            <div className="bg-nexus-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
              <MemberPhoto member={{ name: t('aboutUs.technicalSupport.members.larissa.name'), photo: '/images/team/larissa-almeida.jpg', photoUrl: '', fallbackIcon: Heart }} />
              <h3 className="text-base font-bold text-nexus-900 mb-2">{t('aboutUs.technicalSupport.members.larissa.name')}</h3>
              <p className="text-biotox-600 font-medium mb-3 text-sm">{t('aboutUs.technicalSupport.members.larissa.role')}</p>
              <a href="#" className="inline-flex items-center text-nexus-600 hover:text-nexus-700 text-xs font-medium">📄 {t('aboutUs.technicalSupport.members.larissa.lattes')}</a>
            </div>
          </div>
        </Container>
      </section>

      {/* Infrastructure */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-nexus-text mb-6">{t('aboutUs.infrastructure.title') || 'Infraestrutura e Tecnologia'}</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                {t('aboutUs.infrastructure.description') || 'Contamos com laboratórios de última geração, equipados com sistemas automatizados de bioimagem e monitoramento em tempo real.'}
              </p>
              <div className="flex gap-4 flex-wrap">
                <span className="px-4 py-2 bg-blue-50 text-nexus-blue rounded-full font-medium text-sm">Laboratório GLP</span>
                <span className="px-4 py-2 bg-blue-50 text-nexus-blue rounded-full font-medium text-sm">Zebrafish Facility</span>
                <span className="px-4 py-2 bg-blue-50 text-nexus-blue rounded-full font-medium text-sm">Microscopia Avançada</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img src="https://img.usecurling.com/p/400/300?q=microscope&color=blue" alt="Tech 1" className="rounded-lg shadow-md w-full h-full object-cover" />
              <img src="https://img.usecurling.com/p/400/300?q=science%20lab&color=blue" alt="Tech 2" className="rounded-lg shadow-md w-full h-full object-cover translate-y-8" />
            </div>
          </div>
        </Container>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-nexus-50">
        <Container className="text-center">
          <h2 className="text-2xl font-bold text-nexus-900 mb-4">{t('aboutUs.cta.title') || 'Precisa de apoio?'}</h2>
          <p className="text-nexus-600 mb-8 max-w-2xl mx-auto">{t('aboutUs.cta.description') || 'Nossa equipe está pronta para ajudar com protocolos e projetos personalizados.'}</p>
          <div className="space-x-4">
            <Button variant="primary">{t('aboutUs.cta.contactButton') || 'Fale Conosco'}</Button>
            <Button variant="outline">{t('aboutUs.cta.servicesButton') || 'Ver Serviços'}</Button>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
