import React from 'react';
import { useTranslation } from 'react-i18next';
import type { TestType } from '../../types';

interface TestCardProps {
  test: TestType;
  onLearnMore: (test: TestType) => void;
}

export const TestCard: React.FC<TestCardProps> = ({ test, onLearnMore }) => {
  const { t } = useTranslation();

  const handleCardClick = () => {
    onLearnMore(test);
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden group h-full flex flex-col"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={test.image || 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'} 
          alt={test.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Icon overlay */}
        <div className={`absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center ${test.color} shadow-lg`}>
          <test.icon className="w-6 h-6" />
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-nexus-900 mb-3 group-hover:text-nexus-600 transition-colors duration-300 italic">
          {test.name}
        </h3>
        <p className="text-nexus-600 text-sm mb-6 flex-1 leading-relaxed">
          {test.description}
        </p>
        
        {/* Learn More Button */}
        <div className="mt-auto">
          <div className="inline-flex items-center text-nexus-600 font-semibold text-sm group-hover:text-nexus-700 transition-colors duration-300">
            {t('common.learnMore')}
            <svg 
              className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
