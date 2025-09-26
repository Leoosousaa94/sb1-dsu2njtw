#!/bin/bash

# Script de Deploy Automatizado - AvyraApp
echo "🚀 Iniciando deploy da AvyraApp..."

# Verificar se estamos na branch main
current_branch=$(git branch --show-current)
if [ "$current_branch" != "main" ]; then
    echo "❌ Deploy deve ser feito a partir da branch main"
    echo "Branch atual: $current_branch"
    exit 1
fi

# Verificar se há mudanças não commitadas
if [ -n "$(git status --porcelain)" ]; then
    echo "❌ Há mudanças não commitadas. Commit primeiro."
    git status --short
    exit 1
fi

echo "✅ Verificações de Git passaram"

# Instalar dependências
echo "📦 Instalando dependências..."
npm ci

# Executar testes (se existirem)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
    echo "🧪 Executando testes..."
    npm test
fi

# Build do projeto
echo "🏗️ Fazendo build do projeto..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build falhou"
    exit 1
fi

echo "✅ Build concluído com sucesso"

# Verificar variáveis de ambiente necessárias
echo "🔧 Verificando configurações..."

required_vars=(
    "VITE_SUPABASE_URL"
    "VITE_SUPABASE_ANON_KEY"
    "VITE_STRIPE_PUBLISHABLE_KEY"
)

for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Variável de ambiente $var não está definida"
        echo "Configure no seu provedor de hosting"
        exit 1
    fi
done

echo "✅ Variáveis de ambiente verificadas"

# Deploy baseado no provedor escolhido
if command -v vercel &> /dev/null; then
    echo "🚀 Fazendo deploy no Vercel..."
    vercel --prod --yes
elif command -v netlify &> /dev/null; then
    echo "🚀 Fazendo deploy no Netlify..."
    netlify deploy --prod --dir=dist
else
    echo "📁 Build pronto para upload manual"
    echo "Pasta: ./dist"
    echo "Configure seu provedor de hosting para servir esta pasta"
fi

echo ""
echo "✅ Deploy concluído!"
echo ""
echo "📖 Próximos passos:"
echo "1. Configurar domínio personalizado"
echo "2. Verificar SSL ativo"
echo "3. Testar fluxo completo de pagamento"
echo "4. Configurar monitoramento"
echo ""
echo "🔗 Links úteis:"
echo "- Supabase Dashboard: https://app.supabase.com"
echo "- Stripe Dashboard: https://dashboard.stripe.com"
echo "- Documentação: ./docs/"