# Backend NexusBioTox

API REST para o site institucional da NexusBioTox, desenvolvida com Node.js + Express + TypeScript.

## 🚀 Tecnologias

- **Runtime**: Node.js
- **Framework**: Express.js
- **Linguagem**: TypeScript
- **Banco de Dados**: PostgreSQL
- **ORM**: Prisma
- **Autenticação**: JWT
- **Validação**: Express Validator
- **Upload**: Multer

## 📋 Funcionalidades (Planejadas)

- [ ] Sistema de autenticação JWT
- [ ] CRUD de posts do blog
- [ ] CRUD de serviços
- [ ] Upload de imagens
- [ ] Sistema de categorias
- [ ] API de contato
- [ ] Newsletter
- [ ] Painel administrativo
- [ ] Documentação Swagger

## 🛠️ Como executar

### Pré-requisitos

- Node.js 18+
- PostgreSQL
- npm ou yarn

### Instalação

1. Navegue até a pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

4. Execute as migrações do banco:
```bash
npx prisma migrate dev
```

5. Execute o servidor:
```bash
npm run dev
```

## 📁 Estrutura (Planejada)

```
backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── utils/
│   └── server.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── uploads/
```

## 🔐 Variáveis de Ambiente

```env
DATABASE_URL="postgresql://user:password@localhost:5432/nexusbiotox"
JWT_SECRET="your-secret-key"
PORT=3001
NODE_ENV=development
```

## 📊 Banco de Dados

O projeto utiliza PostgreSQL com Prisma ORM para gerenciar:

- **Posts** - Artigos do blog
- **Services** - Serviços oferecidos
- **Categories** - Categorias de posts e serviços
- **Users** - Usuários administrativos
- **Contacts** - Mensagens de contato

## 🔄 Status

Este backend está em fase de planejamento. A implementação será feita na próxima fase do projeto.
