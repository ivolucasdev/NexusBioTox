import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { TEST_TYPES } from '../../../data/constants';
import type { ServiceDetail } from '../types/service.types';

interface ServiceCardProps {
  service: ServiceDetail;
  index: number;
  onLearnMore: (index: number) => void;
}

/**
 * Card de serviço otimizado com memoização
 */
export const ServiceCard = memo<ServiceCardProps>(({ service, index, onLearnMore }) => {
  const { t } = useTranslation();

  const handleClick = () => {
    onLearnMore(index);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group overflow-hidden"
    >
      {/* Imagem do serviço */}
      <div className="h-48 overflow-hidden">
        <img
          src={TEST_TYPES[index]?.image || '/src/assets/images/laboratory/default-test.jpg'}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Conteúdo do card */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-nexus-900 mb-2 group-hover:text-nexus-600 transition-colors">
          {service.name}
        </h3>
        
        <p className="text-nexus-600 mb-4 line-clamp-3">
          {service.description}
        </p>

        {/* Informações rápidas */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-nexus-500">{t('services.page.serviceInfo.duration')}:</span>
            <span className="font-medium text-nexus-900">{service.duration}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-nexus-500">{t('services.page.serviceInfo.deliveryTime')}:</span>
            <span className="font-medium text-nexus-900">{service.deliveryTime}</span>
          </div>
        </div>

        {/* Botão de ação */}
        <button className="w-full bg-nexus-600 hover:bg-nexus-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 group">
          {t('services.page.serviceInfo.learnMoreButton')}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
});

ServiceCard.displayName = 'ServiceCard';
