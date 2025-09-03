import React from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { TestType } from '../../types';

interface ServiceModalProps {
  service: TestType | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, isOpen, onClose }) => {
  const { t } = useTranslation();

  if (!isOpen || !service) return null;

  const getServiceDetails = (serviceName: string) => {
    const { i18n } = useTranslation();
    const isEnglish = i18n.language === 'en';
    
    switch (serviceName) {
      case 'Zebrafish (Danio rerio)':
        return {
          advantages: isEnglish ? [
            '70% of genes homologous to humans',
            'External and rapid development (embryo to larva in 5 days)',
            'Ideal for cardiac, hepatic, reproductive and neurotoxic toxicity screenings',
            'Recognized in OECD guidelines (such as Tests 236, 229 and 210)',
            'High scalability and real-time visualization of morphological and behavioral effects'
          ] : [
            '70% de genes homólogos aos humanos',
            'Desenvolvimento externo e rápido (embrião até larva em 5 dias)',
            'Ideal para triagens de toxicidade cardíaca, hepática, reprodutiva e neurotóxica',
            'Reconhecido em diretrizes OECD (como os Testes 236, 229 e 210)',
            'Alta escalabilidade e visualização em tempo real de efeitos morfológicos e comportamentais'
          ],
          icon: '🐟',
          fullDescription: isEnglish 
            ? 'Vertebrate model for studies in developmental toxicology, neurobehavior and drug safety.'
            : 'Vertebrado modelo para estudos em toxicologia do desenvolvimento, neurocomportamento e segurança de fármacos.'
        };
      case 'Mosca-da-fruta (Drosophila Melanogaster )':
        return {
          advantages: isEnglish ? [
            '60% of genes related to human diseases',
            'Robust model for neurobehavioral screenings',
            'Ideal for testing compounds with action in specific molecular pathways',
            'Reproduces toxic effects related to longevity and metabolism'
          ] : [
            '60% de genes relacionados a doenças humanas',
            'Modelo robusto para triagens neurocomportamentais',
            'Ideal para testes de compostos com ação em vias moleculares específicas',
            'Reproduz efeitos tóxicos relacionados à longevidade e metabolismo'
          ],
          icon: '🪰',
          fullDescription: isEnglish
            ? 'Invertebrate with strong genetic base, excellent for functional toxicity studies, neurodegeneration and genotoxicity.'
            : 'Invertebrado com forte base genética, excelente para estudos de toxicidade funcional, neurodegeneração e genotoxicidade.'
        };
      case 'Artemia salina':
        return {
          advantages: isEnglish ? [
            'Easy cultivation and hatching in laboratory',
            'Rapid response to toxic compounds (24–48h)',
            'Ideal for preliminary assessment of general toxicity (screening)',
            'Recognized for its correlation with more complex assays'
          ] : [
            'Fácil cultivo e eclosão em laboratório',
            'Rápida resposta a compostos tóxicos (24–48h)',
            'Ideal para avaliação prévia de toxicidade geral (screening)',
            'Reconhecido pela sua correlação com ensaios mais complexos'
          ],
          icon: '🦐',
          fullDescription: isEnglish
            ? 'Crustacean widely used as initial screening for acute environmental and pharmacological toxicity.'
            : 'Crustáceo amplamente utilizado como triagem inicial de toxicidade aguda ambiental e farmacológica.'
        };
      case 'Planárias (Dugesia japonica)':
        return {
          advantages: isEnglish ? [
            'Neural and body regeneration capacity',
            'Sensitive to neurotoxic compounds and behavioral disruptors',
            'Ideal for motility, phototaxis and regeneration screenings',
            'Used in recent research focusing on molecular and redox mechanisms'
          ] : [
            'Capacidade de regeneração neural e corporal',
            'Sensível a compostos neurotóxicos e disruptores do comportamento',
            'Ideal para triagens de motricidade, fototaxia e regeneração',
            'Usado em pesquisas recentes com foco em mecanismos moleculares e redox'
          ],
          icon: '🪱',
          fullDescription: isEnglish
            ? 'Emerging model organism for neurotoxicity and regeneration studies.'
            : 'Organismo modelo emergente para estudos de neurotoxicidade e regeneração.'
        };
      case 'Análises Bioquímicas (Biologia Redox)':
        return {
          advantages: isEnglish ? [
            'Quantification of reactive oxygen species (ROS)',
            'Evaluation of antioxidant enzymes such as SOD, CAT and GPx',
            'Detection of oxidative stress and cellular damage',
            'Analysis of inflammatory and redox biomarkers',
            'Complementary to in vivo models for mechanistic interpretation of toxic effects'
          ] : [
            'Quantificação de espécies reativas de oxigênio (EROs)',
            'Avaliação de enzimas antioxidantes como SOD, CAT e GPx',
            'Detecção de estresse oxidativo e danos celulares',
            'Análise de biomarcadores inflamatórios e redox',
            'Complementar aos modelos in vivo para interpretação mecanística dos efeitos tóxicos'
          ],
          icon: '🧪',
          fullDescription: isEnglish
            ? 'Essential tool for investigating toxic effects at cellular and molecular level, focusing on oxidative processes and antioxidant response.'
            : 'Ferramenta essencial para investigação dos efeitos tóxicos em nível celular e molecular, com foco nos processos oxidativos e resposta antioxidante.'
        };
      default:
        return {
          advantages: [],
          icon: '🔬',
          fullDescription: service.description
        };
    }
  };

  const details = getServiceDetails(service.name);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="relative">
          <img 
            src={service.image} 
            alt={service.name}
            className="w-full h-64 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300 shadow-lg"
          >
            <X className="w-6 h-6 text-nexus-600" />
          </button>
          <div className="absolute bottom-4 left-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${service.color} shadow-lg`}>
              <service.icon className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl">{details.icon}</span>
            <h2 className="text-3xl font-bold text-nexus-900 italic">{service.name}</h2>
          </div>

          <p className="text-lg text-nexus-600 mb-8 leading-relaxed">
            {details.fullDescription}
          </p>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-nexus-900 mb-4">
              {t('common.advantages')}:
            </h3>
            <ul className="space-y-3">
              {details.advantages.map((advantage, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-nexus-600 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-nexus-700">{advantage}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to Action */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h4 className="text-lg font-semibold text-nexus-900 mb-3">
              {t('services.modal.interested')}
            </h4>
            <p className="text-nexus-600 mb-4">
              {t('services.modal.contact')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="bg-nexus-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-nexus-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
                {t('services.cta.quoteButton')}
              </button>
              <button className="border-2 border-nexus-600 text-nexus-600 px-6 py-3 rounded-lg font-semibold hover:bg-nexus-600 hover:text-white transition-all duration-300">
                {t('services.cta.specialistButton')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
