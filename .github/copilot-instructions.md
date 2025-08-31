<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# NexusBioTox - Site Institucional

## Contexto do Projeto
Este é um site institucional moderno para a empresa NexusBioTox, desenvolvido com React + TypeScript e backend Node.js. O projeto inclui:

- **Frontend**: React 19 + TypeScript + Vite
- **Estilização**: Tailwind CSS com tema personalizado
- **Roteamento**: React Router DOM
- **UI/UX**: Design moderno e responsivo
- **Funcionalidades**: Blog, catálogo de serviços, formulários de contato

## Estrutura do Projeto
- `src/components/` - Componentes reutilizáveis
- `src/pages/` - Páginas principais do site
- `src/hooks/` - Custom hooks
- `src/services/` - Serviços e APIs
- `src/types/` - Definições TypeScript
- `src/utils/` - Utilitários diversos

## Padrões de Código
- Use TypeScript para tipagem estática
- Componentes funcionais com hooks
- Tailwind CSS para estilização
- Organize imports: React → bibliotecas → componentes locais
- Use nomes descritivos para variáveis e funções
- Implemente error boundaries para componentes críticos

## UI/UX Guidelines
- Design responsivo mobile-first
- Utilize o sistema de cores definido no tema Tailwind
- Mantenha consistência visual entre componentes
- Implemente loading states e feedback visual
- Garanta acessibilidade (ARIA labels, contraste, navegação por teclado)

## Boas Práticas
- Valide dados com Zod
- Use React Hook Form para formulários
- Implemente lazy loading para otimização
- Adicione meta tags para SEO
- Mantenha componentes pequenos e focados
- Use custom hooks para lógica reutilizável
