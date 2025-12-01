import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui';

export const HeroSection: React.FC<any> = ({ slogan, subtitle, onScrollToModels }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-20 bg-nexus-gradient animate-[pulse_10s_infinite]" aria-hidden="true" />

      {/* subtle molecular overlay */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.12), transparent 45%)' }}
      />

      <div className="container mx-auto px-4 text-center relative z-10 max-w-6xl">
        <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-6 text-white opacity-0 animate-fadeInUp">
          {slogan}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 font-light opacity-0 animate-fadeInUp delay-200">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/orcamento">
            <Button className="w-full sm:w-auto bg-[#28a745] text-white text-lg py-4 px-6 rounded-lg shadow-lg hover:scale-105 transition-transform flex items-center gap-2 justify-center">
              QUERO TESTAR MEUS PRODUTOS
              <ArrowRight className="ml-2 h-5 w-5 transform transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          <button
            onClick={onScrollToModels}
            className="w-full sm:w-auto inline-flex items-center justify-center border-2 border-white text-white hover:bg-white/10 bg-transparent text-lg py-4 px-6 rounded-lg"
          >
            Conhecer o Modelo
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
