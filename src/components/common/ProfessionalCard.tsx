import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface ProfessionalCardProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  features?: string[];
  action?: {
    text: string;
    href?: string;
    onClick?: () => void;
  };
  className?: string;
  variant?: 'default' | 'featured' | 'minimal';
}

const ProfessionalCard: React.FC<ProfessionalCardProps> = ({
  icon,
  title,
  subtitle,
  description,
  features,
  action,
  className = '',
  variant = 'default'
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'featured':
        return 'bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200 shadow-professional-lg';
      case 'minimal':
        return 'bg-white border-secondary-200 shadow-md hover:shadow-professional';
      default:
        return 'bg-white border-secondary-100 shadow-professional hover:shadow-professional-lg';
    }
  };

  return (
    <div className={`
      group relative overflow-hidden rounded-2xl border transition-all duration-500 
      hover:scale-[1.02] hover:-translate-y-2 ${getVariantClasses()} ${className}
    `}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700"></div>
      
      <div className="relative p-8">
        {/* Icon */}
        {icon && (
          <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <div className="text-white">
              {icon}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-6">
          {subtitle && (
            <p className="text-sm font-medium text-primary-600 mb-2 tracking-wide uppercase">
              {subtitle}
            </p>
          )}
          <h3 className="text-xl font-bold text-secondary-900 mb-3 group-hover:text-primary-700 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-secondary-600 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Features */}
        {features && features.length > 0 && (
          <div className="mb-6">
            <ul className="space-y-2">
              {features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-start text-sm text-secondary-700">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action */}
        {action && (
          <div className="relative z-10">
            {action.href ? (
              <a
                href={action.href}
                className="inline-flex items-center text-primary-700 hover:text-primary-800 font-semibold text-sm group-hover:translate-x-1 transition-all duration-300"
              >
                {action.text}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            ) : (
              <button
                onClick={action.onClick}
                className="inline-flex items-center text-primary-700 hover:text-primary-800 font-semibold text-sm group-hover:translate-x-1 transition-all duration-300"
              >
                {action.text}
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Shine effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
      </div>
    </div>
  );
};

export default ProfessionalCard;
