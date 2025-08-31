import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/images/icons/Logo Horizontal - Versão digitail - Branco.png"
                alt="NexusBioTox Logo"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-secondary-300 mb-8 max-w-md leading-relaxed">
              Especialistas em biotoxicologia e análises laboratoriais avançadas. 
              Comprometidos com a excelência em pesquisa e desenvolvimento científico 
              utilizando modelos alternativos inovadores.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-primary-400 mr-4" />
                <span className="text-secondary-300">contato@nexusbiotox.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-primary-400 mr-4" />
                <span className="text-secondary-300">(11) 99999-9999</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-primary-400 mr-4" />
                <span className="text-secondary-300">
                  Centro de Biociências - Universidade Federal do Rio Grande do Norte | Brasil
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/sobre" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link 
                  to="/modelo" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  O modelo
                </Link>
              </li>
              <li>
                <Link 
                  to="/servicos" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Serviços
                </Link>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  to="/contato" 
                  className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                >
                  <span className="w-2 h-2 bg-primary-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                  Contatos
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Nossos Serviços</h4>
            <ul className="space-y-3">
              <li className="text-secondary-300">Z-TOX - Toxicidade Geral</li>
              <li className="text-secondary-300">Z-TOX 2.0 - Toxicidade Avançada</li>
              <li className="text-secondary-300">Z-NeuroTox - Neurotoxicidade</li>
              <li className="text-secondary-300">Z-OxiStress - Estresse Oxidativo</li>
              <li className="text-secondary-300">Z-BioMol - Biomarcadores</li>
              <li className="text-secondary-300">Z-EcoTox - Ecotoxicidade</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-secondary-400 text-sm mb-4 md:mb-0">
              <p>© {currentYear} NexusBioTox | BIOTECNOLOGIA LTDA</p>
              <p className="mt-1">Departamento de Fisiologia e Comportamento</p>
              <p className="mt-1">Centro de Biociências - Universidade Federal do Rio Grande do Norte | Brasil</p>
            </div>
            
            {/* Social Media */}
            <div className="flex space-x-6">
              <p className="text-secondary-400 text-sm mr-6">Sigam nossas redes:</p>
              <a 
                href="#" 
                className="text-secondary-400 hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-secondary-400 hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="#" 
                className="text-secondary-400 hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
