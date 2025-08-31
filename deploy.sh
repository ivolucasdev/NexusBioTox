#!/bin/bash

# Script de Deploy Automático - NexusBioTox
# Este script prepara e faz o deploy do site

echo "🚀 Iniciando Deploy do NexusBioTox..."

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Erro: Execute este script na raiz do projeto NexusBioTox${NC}"
    exit 1
fi

# Instalar dependências
echo -e "${BLUE}📦 Instalando dependências...${NC}"
npm install

# Build de produção
echo -e "${BLUE}🔨 Gerando build de produção...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erro no build! Verifique os erros acima.${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build concluído com sucesso!${NC}"

# Verificar se o diretório dist foi criado
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Diretório 'dist' não foi criado!${NC}"
    exit 1
fi

echo -e "${GREEN}📁 Arquivos gerados em './dist/'${NC}"
echo -e "${BLUE}📊 Estatísticas do build:${NC}"
ls -la dist/

echo ""
echo -e "${GREEN}🎉 PROJETO PRONTO PARA DEPLOY!${NC}"
echo ""
echo -e "${BLUE}📋 Opções de Deploy:${NC}"
echo ""
echo -e "${GREEN}1. Vercel (Recomendado)${NC}"
echo "   • Acesse: https://vercel.com"
echo "   • Import Git Repository"
echo "   • Deploy automático"
echo ""
echo -e "${GREEN}2. Netlify${NC}"
echo "   • Acesse: https://netlify.com"
echo "   • Drag & drop da pasta 'dist'"
echo "   • Ou conectar Git"
echo ""
echo -e "${GREEN}3. GitHub Pages${NC}"
echo "   • npm install -g gh-pages"
echo "   • npm run deploy (se configurado)"
echo ""
echo -e "${BLUE}💡 Dica: O arquivo DEPLOY_GUIDE.md contém instruções detalhadas!${NC}"
