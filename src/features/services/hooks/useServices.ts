import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Award, Shield, CheckCircle } from 'lucide-react';
import type { ServiceDetail, ProcessStep, BenefitWithIcon, Sector } from '../types/service.types';

/**
 * Hook customizado otimizado para gerenciamento de dados de serviços
 * Centraliza toda a lógica de dados relacionada a serviços
 */
export const useServices = () => {
  const { t } = useTranslation();

  // Service Details com memoização
  const serviceDetails = useMemo(() => 
    t('services.page.serviceDetails', { returnObjects: true }) as ServiceDetail[],
    [t]
  );

  // Process Steps com memoização e estrutura otimizada
  const processSteps = useMemo((): ProcessStep[] => {
    const processData = t('services.process', { returnObjects: true }) as {
      consultation: { title: string; description: string };
      proposal: { title: string; description: string };
      execution: { title: string; description: string };
      analysis: { title: string; description: string };
      report: { title: string; description: string };
    };

    return [
      { step: 1, key: 'consultation', title: processData.consultation.title, description: processData.consultation.description },
      { step: 2, key: 'proposal', title: processData.proposal.title, description: processData.proposal.description },
      { step: 3, key: 'execution', title: processData.execution.title, description: processData.execution.description },
      { step: 4, key: 'analysis', title: processData.analysis.title, description: processData.analysis.description },
      { step: 5, key: 'report', title: processData.report.title, description: processData.report.description },
    ];
  }, [t]);

  // Benefits com ícones associados
  const benefitsWithIcons = useMemo((): BenefitWithIcon[] => {
    const benefits = t('services.page.benefits.list', { returnObjects: true }) as Array<{
      title: string;
      description: string;
    }>;

    const icons = [Clock, Award, Shield, CheckCircle];

    return benefits.map((benefit, index) => ({
      ...benefit,
      icon: icons[index % icons.length],
    }));
  }, [t]);

  // Sectors/Industries servidas
  const sectors = useMemo((): Sector[] => 
    t('services.page.sectors.list', { returnObjects: true }) as Sector[],
    [t]
  );

  // Computed values
  const totalServices = serviceDetails.length;
  const totalBenefits = benefitsWithIcons.length;
  const totalSectors = sectors.length;

  // Service finder by ID
  const findServiceById = useMemo(() => {
    return (id: number) => serviceDetails.find((_, index) => index === id);
  }, [serviceDetails]);

  return {
    serviceDetails,
    processSteps,
    benefitsWithIcons,
    sectors,
    totalServices,
    totalBenefits,
    totalSectors,
    findServiceById,
  };
};
