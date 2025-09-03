import React from 'react';
import { Container } from '../ui';
import { 
  CheckCircle, 
  Clock, 
  DollarSign, 
  ShieldCheck, 
  Target,
  Dna,
  BarChart3,
  Users
} from 'lucide-react';

export const ZebrafishEducationSection: React.FC = () => {
  const advantages = [
    {
      icon: Dna,
      title: 'Alta previsibilidade toxicológica',
      description: 'Os embriões de Zebrafish compartilham cerca de 70% dos genes com humanos.',
      color: 'text-accent-500'
    },
    {
      icon: Clock,
      title: 'Resultados rápidos e escaláveis',
      description: 'Permite avaliar centenas de compostos em poucos dias.',
      color: 'text-nexus-500'
    },
    {
      icon: DollarSign,
      title: 'Baixo custo e alta reprodutibilidade',
      description: 'Ideal para triagens iniciais antes de avançar para testes em mamíferos.',
      color: 'text-accent-500'
    },
    {
      icon: ShieldCheck,
      title: 'Redução do uso de animais vertebrados superiores',
      description: 'Embriões até 5 dpf não são considerados animais pelo Código de Ética.',
      color: 'text-nexus-500'
    },
    {
      icon: BarChart3,
      title: 'Aplicação multiparamétrica',
      description: 'Comportamento, morfologia, genotoxicidade, neurotoxicidade e mais.',
      color: 'text-accent-500'
    }
  ];

  const regulations = [
    { name: 'OECD', description: 'Organisation for Economic Co-operation and Development' },
    { name: 'ANVISA', description: 'Agência Nacional de Vigilância Sanitária' },
    { name: 'EMA', description: 'European Medicines Agency' },
    { name: 'FDA', description: 'Food and Drug Administration' }
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-800 mb-6">
            Por que testar com <span className="text-accent-500">Zebrafish</span>?
          </h2>
          <p className="text-xl text-biotox-600 max-w-4xl mx-auto leading-relaxed">
            A triagem toxicológica com <em>Danio rerio</em> é reconhecida por autoridades 
            regulatórias como OECD, ANVISA e EMA. Mas o que torna esse modelo tão poderoso?
          </p>
        </div>

        {/* Autoridades Regulatórias */}
        <div className="mb-16">
          <h3 className="text-center text-xl font-semibold text-nexus-700 mb-8">
            Reconhecido por Autoridades Regulatórias Globais
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {regulations.map((reg, index) => (
              <div key={index} className="bg-science-ice p-4 rounded-lg text-center border border-biotox-200">
                <h4 className="font-bold text-nexus-800 text-lg mb-2">{reg.name}</h4>
                <p className="text-biotox-600 text-sm">{reg.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vantagens do Zebrafish */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-nexus-800 mb-8">
              Vantagens Científicas e Éticas
            </h3>
            <div className="space-y-6">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center group-hover:bg-accent-200 transition-colors">
                      <CheckCircle className="w-6 h-6 text-accent-500" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold text-lg mb-2 ${advantage.color}`}>
                      {advantage.title}
                    </h4>
                    <p className="text-biotox-600 leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Área visual/ilustrativa */}
          <div className="relative">
            <div className="bg-nexus-gradient rounded-lg p-8 text-white">
              <div className="text-center">
                <Target className="w-16 h-16 mx-auto mb-6 text-white" />
                <h4 className="text-2xl font-bold mb-4">Modelo Científico Validado</h4>
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold mb-2">70%</div>
                    <div className="text-sm opacity-90">Genes compartilhados com humanos</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">5 dias</div>
                    <div className="text-sm opacity-90">Desenvolvimento completo</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">100+</div>
                    <div className="text-sm opacity-90">Compostos testados simultaneamente</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-2">90%</div>
                    <div className="text-sm opacity-90">Correlação com mamíferos</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decoração */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent-500 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-nexus-500 rounded-full opacity-20"></div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-science-ice p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-nexus-800 mb-4">
            Pronto para conhecer mais sobre nossos testes com Zebrafish?
          </h3>
          <p className="text-biotox-600 mb-6 max-w-2xl mx-auto">
            Descubra como podemos acelerar seu desenvolvimento de produtos com 
            ensaios éticos, rápidos e cientificamente robustos.
          </p>
          <div className="space-x-4">
            <button className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Solicitar Orçamento
            </button>
            <button className="border border-nexus-500 text-nexus-500 hover:bg-nexus-50 px-8 py-3 rounded-lg font-semibold transition-colors">
              Ver Casos de Estudo
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};
