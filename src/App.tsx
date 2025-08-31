import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  Fish, 
  FlaskConical,
  Microscope,
  Beaker,
  Heart,
  Leaf,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-full flex items-center justify-center">
                <Fish className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-blue-600">Z-SAFE</h1>
                <p className="text-xs md:text-sm text-gray-600 -mt-1">BIOTECNOLOGIA</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#inicio" className="bg-blue-600 text-white px-4 py-2 rounded-sm hover:bg-blue-700 transition-colors">
                Início
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">
                Sobre nós
              </a>
              <a href="#modelo" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">
                O modelo
              </a>
              <a href="#servicos" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">
                Serviços
              </a>
              <a href="#blog" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">
                Blog
              </a>
              <a href="#contatos" className="text-gray-700 hover:text-blue-600 border-b-2 border-transparent hover:border-blue-600 pb-1 transition-all">
                Contatos
              </a>
            </nav>

            {/* Right side items */}
            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-blue-600 transition-colors" />
              
              {/* Language selector */}
              <div className="hidden md:flex items-center space-x-1 border border-gray-300 px-3 py-1 rounded cursor-pointer hover:border-blue-600 transition-colors">
                <span className="text-sm text-gray-700">PT</span>
                <ChevronDown className="w-4 h-4 text-gray-600" />
              </div>

              {/* Mobile menu button */}
              <button 
                onClick={toggleMobileMenu}
                className="lg:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col space-y-4">
                <a href="#inicio" className="text-blue-600 font-medium px-4 py-2">Início</a>
                <a href="#sobre" className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors">Sobre nós</a>
                <a href="#modelo" className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors">O modelo</a>
                <a href="#servicos" className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors">Serviços</a>
                <a href="#blog" className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors">Blog</a>
                <a href="#contatos" className="text-gray-700 hover:text-blue-600 px-4 py-2 transition-colors">Contatos</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute top-40 right-40 w-24 h-24 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-40 left-40 w-28 h-28 border border-white/20 rounded-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                Líder no uso de modelo alternativo{' '}
                <span className="italic text-blue-300">in vivo</span> para testes toxicológicos no Brasil
              </h1>
              
              <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
                A expertise da Z-Safe na manipulação do <strong>Zebrafish</strong> possibilita a avaliação da toxicidade de novas moléculas utilizando embriões desse organismo. Essa capacidade permite investigar e compreender os efeitos potenciais de compostos químicos e candidatos a fármacos em um sistema vivo relevante para a pesquisa biomédica.
              </p>

              <button className="inline-flex items-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm hover:bg-white hover:text-blue-900 transition-all duration-300 group">
                <span className="font-medium">QUERO TESTAR MEUS PRODUTOS</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent rounded-full"></div>
              <div className="grid grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Fish className="w-12 h-12 text-white/60" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Info Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="lg:w-1/2">
              <div className="border-l-4 border-blue-600 pl-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Nossos <span className="text-blue-600">ensaios com Zebrafish</span> estão contribuindo em pesquisas com diversos laboratórios e pesquisadores do país
                </h2>
              </div>
            </div>
            <div className="lg:w-1/2 flex justify-center lg:justify-end space-x-8">
              {/* Partner logos placeholder */}
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <FlaskConical className="w-8 h-8 text-blue-600" />
              </div>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Microscope className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zebrafish Model Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/20 rounded-full"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-lg md:text-xl mb-8 leading-relaxed">
              Utilizamos o modelo alternativo de pesquisa, <strong className="text-blue-300">Zebrafish</strong>, que cumpre o propósito de{' '}
              <strong className="text-blue-300">reduzir, refinar e substituir</strong> o uso de modelos animais experimentais.
            </p>
            
            <button className="inline-flex items-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm hover:bg-white hover:text-blue-900 transition-all duration-300">
              <span className="font-medium">SAIBA MAIS SOBRE O ZEBRAFISH</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nosso portfólio conta com 6 diferentes ensaios toxicológicos
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              que avaliam a biossegurança no desenvolvimento de novos{' '}
              <strong className="text-blue-600">fármacos, cosméticos, alimentos, agrotóxicos e outras substâncias químicas.</strong>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Test Types */}
            {[
              { 
                name: 'Z-TOX', 
                icon: FlaskConical, 
                color: 'bg-blue-100 text-blue-600',
                description: 'Teste básico de toxicidade'
              },
              { 
                name: 'Z-TOX 2.0', 
                icon: Beaker, 
                color: 'bg-cyan-100 text-cyan-600',
                description: 'Versão avançada do teste de toxicidade'
              },
              { 
                name: 'Z-NeuroTox', 
                icon: Fish, 
                color: 'bg-indigo-100 text-indigo-600',
                description: 'Avaliação de neurotoxicidade'
              },
              { 
                name: 'Z-OxiStress', 
                icon: Heart, 
                color: 'bg-pink-100 text-pink-600',
                description: 'Análise de estresse oxidativo'
              },
              { 
                name: 'Z-BioMol', 
                icon: Microscope, 
                color: 'bg-purple-100 text-purple-600',
                description: 'Teste de biomoléculas'
              },
              { 
                name: 'Z-EcoTox', 
                icon: Leaf, 
                color: 'bg-green-100 text-green-600',
                description: 'Avaliação ecotoxicológica'
              }
            ].map((test, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className={`w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center ${test.color} group-hover:scale-110 transition-transform duration-300`}>
                  <test.icon className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{test.name}</h3>
                <p className="text-gray-600 text-sm">{test.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Laboratory Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-3 gap-4">
              {/* Laboratory images grid */}
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square bg-blue-700/50 rounded-lg overflow-hidden group cursor-pointer">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600/30 to-blue-800/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Microscope className="w-8 h-8 text-white/60" />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold">
                A <span className="text-blue-300">Z-Safe</span> disponibiliza um{' '}
                <span className="text-blue-300">serviço personalizado</span> adaptado às suas necessidades.
              </h2>
              
              <p className="text-blue-100 leading-relaxed">
                Nossos pesquisadores proporcionam um acompanhamento dedicado, desde a concepção até a execução e entrega do relatório. Seguindo rigorosamente o{' '}
                <strong className="text-white">princípio de Boas Práticas de Laboratório (BPL)</strong> para assegurar resultados rastreáveis com qualidade e confiabilidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="border-l-4 border-white pl-8 text-left max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Gostaria de saber mais sobre <span className="text-blue-300">nossa empresa</span>, missão, visão e valores?
            </h2>
            <p className="text-xl text-blue-100">
              Ou sobre o nosso laboratório e equipe de pesquisadores?
            </p>
          </div>

          <button className="inline-flex items-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-3 rounded-sm hover:bg-white hover:text-blue-900 transition-all duration-300">
            <span className="font-medium">SAIBA MAIS SOBRE A EMPRESA</span>
          </button>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            PARCEIROS
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {/* Partner logos */}
            {[
              { name: 'Partner 1', color: 'bg-green-100 text-green-600' },
              { name: 'Partner 2', color: 'bg-blue-100 text-blue-600' },
              { name: 'Partner 3', color: 'bg-yellow-100 text-yellow-600' },
              { name: 'Partner 4', color: 'bg-red-100 text-red-600' },
              { name: 'Partner 5', color: 'bg-purple-100 text-purple-600' },
              { name: 'Partner 6', color: 'bg-indigo-100 text-indigo-600' }
            ].map((partner, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className={`w-20 h-20 mx-auto rounded-lg flex items-center justify-center ${partner.color} group-hover:scale-105 transition-transform duration-300`}>
                  <FlaskConical className="w-10 h-10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <Fish className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Z-SAFE</h3>
                  <p className="text-sm text-gray-400">BIOTECNOLOGIA</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Líder em modelos alternativos para testes toxicológicos no Brasil.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#sobre" className="text-gray-400 hover:text-white transition-colors">Sobre nós</a></li>
                <li><a href="#modelo" className="text-gray-400 hover:text-white transition-colors">O modelo</a></li>
                <li><a href="#servicos" className="text-gray-400 hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#contatos" className="text-gray-400 hover:text-white transition-colors">Contatos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>contato@zsafebiotecnologia.com</p>
                <p>+55 (11) 99999-9999</p>
                <p>São Paulo, Brasil</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Z-Safe Biotecnologia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;