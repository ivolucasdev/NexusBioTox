import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Clock, Package, DollarSign, Calendar } from 'lucide-react';
import { useFocusManagement } from '../../../shared/hooks/useFocusManagement';
import type { ServiceDetail } from '../types/service.types';

interface ServiceModalProps {
  isOpen: boolean;
  service: ServiceDetail | null;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ isOpen, service, onClose }) => {
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);
  const { trapFocus, restoreFocus, handleKeyDown } = useFocusManagement();

  // Gerenciamento de foco e acessibilidade
  useEffect(() => {
    if (isOpen && modalRef.current) {
      trapFocus(modalRef.current);
      
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        } else {
          handleKeyDown(e, modalRef);
        }
      };

      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
        restoreFocus();
      };
    }
  }, [isOpen, trapFocus, restoreFocus, handleKeyDown, onClose]);

  if (!isOpen || !service) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        ref={modalRef}
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        tabIndex={-1}
      >
        {/* Header do Modal */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 id="modal-title" className="text-xl font-semibold text-nexus-900">
            {service.fullName}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-nexus-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-nexus-500"
            aria-label={t('common.close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Conteúdo do Modal */}
        <div className="p-6">
          {/* Descrição */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-nexus-900 mb-3">
              {t('services.modal.description')}
            </h3>
            <p className="text-nexus-600 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Informações Técnicas */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-nexus-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-nexus-900">
                    {t('services.page.serviceInfo.duration')}
                  </h4>
                  <p className="text-nexus-600">{service.duration}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-nexus-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-nexus-900">
                    {t('services.page.serviceInfo.deliveryTime')}
                  </h4>
                  <p className="text-nexus-600">{service.deliveryTime}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-nexus-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-nexus-900">
                    {t('services.page.serviceInfo.price')}
                  </h4>
                  <p className="text-nexus-600">{service.price}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-nexus-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-nexus-900">
                    {t('services.modal.methodology')}
                  </h4>
                  <p className="text-nexus-600">Zebrafish (Danio rerio)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Parâmetros Avaliados */}
          <div className="mb-6">
            <h3 className="text-lg font-medium text-nexus-900 mb-3">
              {t('services.modal.parameters')}
            </h3>
            <ul className="grid md:grid-cols-2 gap-2">
              {service.parameters.map((parameter, index) => (
                <li key={index} className="flex items-center gap-2 text-nexus-600">
                  <span className="w-1.5 h-1.5 bg-nexus-600 rounded-full flex-shrink-0" />
                  {parameter}
                </li>
              ))}
            </ul>
          </div>

          {/* Aplicações */}
          <div className="mb-8">
            <h3 className="text-lg font-medium text-nexus-900 mb-3">
              {t('services.modal.applications')}
            </h3>
            <div className="grid md:grid-cols-2 gap-2">
              {service.applications.map((application, index) => (
                <div key={index} className="bg-nexus-50 p-3 rounded-lg">
                  <span className="text-nexus-700">{application}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-nexus-50 p-6 rounded-lg">
            <h3 className="text-lg font-medium text-nexus-900 mb-2">
              {t('services.modal.cta.title')}
            </h3>
            <p className="text-nexus-700 mb-4">
              {t('services.modal.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="bg-nexus-600 hover:bg-nexus-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex-1">
                {t('services.modal.cta.requestQuote')}
              </button>
              <button className="border border-nexus-600 text-nexus-600 hover:bg-nexus-50 px-6 py-2 rounded-lg font-medium transition-colors flex-1">
                {t('services.modal.cta.contact')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
