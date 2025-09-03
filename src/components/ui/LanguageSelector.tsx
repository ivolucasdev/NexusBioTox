import React from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const LanguageSelector: React.FC = () => {
  const { languages, changeLanguage, toggleDropdown, isOpen, getCurrentLanguage } = useLanguage();
  const currentLang = getCurrentLanguage();

  return (
    <div className="relative language-dropdown">
      <button
        onClick={toggleDropdown}
        className="hidden md:flex items-center space-x-2 border border-biotox-300 px-3 py-2 rounded cursor-pointer hover:border-nexus-600 transition-colors bg-white"
        aria-label="Select language"
      >
        <Globe className="w-4 h-4 text-biotox-600" />
        <span className="text-sm text-biotox-700 font-medium">
          {currentLang.code.toUpperCase()}
        </span>
        <ChevronDown className={`w-4 h-4 text-biotox-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[140px] z-50">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => changeLanguage(language.code)}
              className={`w-full px-4 py-2 text-left hover:bg-nexus-50 transition-colors flex items-center space-x-3 ${
                currentLang.code === language.code ? 'bg-nexus-50 text-nexus-700' : 'text-nexus-700'
              }`}
            >
              <span className="text-lg">{language.flag}</span>
              <div className="flex flex-col">
                <span className="text-sm font-medium">{language.name}</span>
                <span className="text-xs text-nexus-500">{language.code.toUpperCase()}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
