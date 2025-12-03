import React from 'react';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui';
import { LogoWithText } from '../ui/LogoWithText';
import { COMPANY_INFO, NAVIGATION_ITEMS } from '../../data/constants';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const quickLinks = NAVIGATION_ITEMS.filter(item => !item.isActive);

  const getNavigationKey = (label: string): string => {
    const normalized = label
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/\s+/g, '');

    const labelMap: Record<string, string> = {
      'inicio': 'navigation.home',
      'sobrenos': 'navigation.about',
      'omodelo': 'navigation.model',
      'servicos': 'navigation.services',
      'blog': 'navigation.blog',
      'contatos': 'navigation.contact'
    };
    return labelMap[normalized] || label;
  };

  return (
    <footer className="bg-nexus-900 text-white py-12" role="contentinfo" aria-label="Footer">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          <div>
            <LogoWithText 
              theme="dark" 
              size="md" 
              className="mb-4" 
              aria-label="NexusBioTox Logo"
            />
            <p className="text-nexus-400 text-sm">
              {COMPANY_INFO.description}
            </p>
            <div className="mt-4 text-nexus-400 text-sm">
              <div><strong>CNPJ:</strong> 12.345.678/0001-99</div>
              <div>{COMPANY_INFO.contact.location} • {COMPANY_INFO.contact.phone}</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" aria-label="Quick Links">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link 
                    to={item.href}
                    className="text-nexus-400 hover:text-white transition-colors"
                    aria-label={`Navigate to ${item.label}`}
                  >
                    {t(getNavigationKey(item.label))}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" aria-label="Contact Information">{t('footer.contact')}</h4>
            <div className="space-y-2 text-sm text-nexus-400">
              <p aria-label="Email">{COMPANY_INFO.contact.email}</p>
              <p aria-label="Phone">{COMPANY_INFO.contact.phone}</p>
              <p aria-label="Location">{COMPANY_INFO.contact.location}</p>
            </div>
          </div>

          <div className="mt-6 md:mt-0">
            <h4 className="font-semibold mb-4">Nossas Redes Sociais</h4>
            <div className="text-sm">
              <a
                href="https://linktr.ee/nexusbiotox"
                target="_blank"
                rel="noopener noreferrer"
                className="text-nexus-400 hover:text-white transition-colors inline-flex items-center gap-2"
                aria-label="Abrir Linktree NexusBioTox em nova aba"
              >
                📱 Visite nosso Linktree
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-nexus-400">
          <p>&copy; 2025 NexusBioTox. {t('footer.allRightsReserved')}</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
