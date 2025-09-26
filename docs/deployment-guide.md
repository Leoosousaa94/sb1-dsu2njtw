# 🚀 Guia Completo de Deployment - AvyraApp

## 📋 Visão Geral

Este guia te ajudará a colocar a AvyraApp online e 100% funcional, incluindo:
- Frontend (React/Vite)
- Backend/Database (Supabase)
- Pagamentos (Stripe)
- Armazenamento de arquivos
- Email e notificações

## 🏗️ Opções de Deployment

### 1. **Vercel (Recomendado para Frontend)**
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Fazer login
vercel login

# 3. Deploy
vercel --prod

# 4. Configurar domínio personalizado (opcional)
vercel domains add seudominio.com
```

**Vantagens:**
- Deploy automático via Git
- CDN global
- SSL automático
- Integração com GitHub

### 2. **Netlify (Alternativa)**
```bash
# 1. Build do projeto
npm run build

# 2. Instalar Netlify CLI
npm i -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=dist

# 4. Configurar domínio
netlify domains:add seudominio.com
```

### 3. **AWS S3 + CloudFront (Escalável)**
```bash
# 1. Build
npm run build

# 2. Configurar AWS CLI
aws configure

# 3. Criar bucket S3
aws s3 mb s3://avyraapp-frontend

# 4. Upload dos arquivos
aws s3 sync dist/ s3://avyraapp-frontend --delete

# 5. Configurar CloudFront para SPA
# (Configuração via console AWS)
```

## 🗄️ Configuração do Backend (Supabase)

### 1. **Criar Projeto Supabase**
1. Acesse [supabase.com](https://supabase.com)
2. Clique em "New Project"
3. Escolha organização e nome do projeto
4. Defina senha da database
5. Selecione região (Europe West para Portugal)

### 2. **Configurar Database Schema**
```sql
-- Executar no SQL Editor do Supabase

-- Tabela de usuários (estende auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  nome TEXT NOT NULL,
  papel TEXT NOT NULL CHECK (papel IN ('super-admin', 'admin', 'produtor', 'afiliado', 'comprador')),
  avatar_url TEXT,
  bio TEXT,
  website TEXT,
  telefone TEXT,
  is_owner BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de produtos
CREATE TABLE public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  preco DECIMAL(10,2) NOT NULL,
  categoria TEXT NOT NULL,
  tags TEXT[],
  image_url TEXT,
  file_url TEXT,
  produtor_id UUID REFERENCES public.profiles(id),
  taxa_comissao DECIMAL(5,2) DEFAULT 30,
  total_vendas INTEGER DEFAULT 0,
  avaliacao DECIMAL(3,2) DEFAULT 0,
  ativo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de compras
CREATE TABLE public.purchases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  comprador_id UUID REFERENCES public.profiles(id),
  product_id UUID REFERENCES public.products(id),
  valor DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pendente', 'concluido', 'reembolsado')),
  afiliado_id UUID REFERENCES public.profiles(id),
  valor_comissao DECIMAL(10,2),
  stripe_payment_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de links de afiliado
CREATE TABLE public.affiliate_links (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  afiliado_id UUID REFERENCES public.profiles(id),
  product_id UUID REFERENCES public.products(id),
  codigo_unico TEXT UNIQUE NOT NULL,
  clicks INTEGER DEFAULT 0,
  conversoes INTEGER DEFAULT 0,
  comissao_ganha DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de assinaturas
CREATE TABLE public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  usuario_id UUID REFERENCES public.profiles(id),
  plano_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('ativo', 'cancelado', 'expirado')),
  data_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  data_fim TIMESTAMP WITH TIME ZONE,
  stripe_subscription_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Products are viewable by everyone" ON public.products
  FOR SELECT USING (ativo = true);

CREATE POLICY "Producers can manage own products" ON public.products
  FOR ALL USING (auth.uid() = produtor_id);

-- Adicionar mais políticas conforme necessário...
```

### 3. **Configurar Storage para Arquivos**
```sql
-- Criar buckets no Supabase Storage
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('product-images', 'product-images', true),
  ('product-files', 'product-files', false);

-- Políticas de storage
CREATE POLICY "Anyone can view product images" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Producers can upload product images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');
```

## 💳 Configuração do Stripe

### 1. **Criar Conta Stripe**
1. Acesse [stripe.com](https://stripe.com)
2. Crie conta business
3. Complete verificação KYC
4. Ative conta para Portugal/Europa

### 2. **Configurar Webhooks**
```javascript
// URL do webhook: https://seudominio.com/api/webhooks/stripe
// Eventos necessários:
- payment_intent.succeeded
- payment_intent.payment_failed
- customer.subscription.created
- customer.subscription.updated
- customer.subscription.deleted
- invoice.payment_succeeded
- invoice.payment_failed
```

### 3. **Obter Chaves da API**
```bash
# No Dashboard do Stripe > Developers > API Keys
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

## 🔧 Configuração de Variáveis de Ambiente

### 1. **Arquivo .env para Produção**
```env
# Supabase
VITE_SUPABASE_URL=https://seuprojetoid.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima

# Stripe
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_sua_chave_publica

# App
VITE_APP_NAME=AvyraApp
VITE_APP_URL=https://seudominio.com
VITE_ENVIRONMENT=production

# Analytics (opcional)
VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### 2. **Configurar no Vercel**
```bash
# Via CLI
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
vercel env add VITE_STRIPE_PUBLISHABLE_KEY

# Ou via Dashboard do Vercel > Settings > Environment Variables
```

## 📧 Configuração de Email

### 1. **SendGrid (Recomendado)**
```bash
# 1. Criar conta SendGrid
# 2. Verificar domínio
# 3. Criar API Key
# 4. Configurar templates de email
```

### 2. **Templates de Email Necessários**
- Confirmação de registro
- Confirmação de compra
- Download de produto
- Notificação de comissão
- Fatura de assinatura

## 🔐 Configuração de Segurança

### 1. **SSL/HTTPS**
```bash
# Vercel/Netlify: Automático
# AWS: Configurar Certificate Manager
# Domínio próprio: Let's Encrypt
```

### 2. **Headers de Segurança**
```javascript
// vercel.json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' https://js.stripe.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co https://api.stripe.com;"
        }
      ]
    }
  ]
}
```

## 📊 Monitoramento e Analytics

### 1. **Google Analytics 4**
```javascript
// Adicionar ao index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 2. **Sentry (Error Tracking)**
```bash
npm install @sentry/react @sentry/tracing

# Configurar no main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://sua_dsn@sentry.io/projeto",
  environment: "production"
});
```

## 🚀 Processo de Deploy Completo

### 1. **Preparação**
```bash
# 1. Clonar repositório
git clone https://github.com/seuusuario/avyraapp.git
cd avyraapp

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações

# 4. Testar localmente
npm run dev
```

### 2. **Deploy Frontend**
```bash
# Opção A: Vercel
vercel --prod

# Opção B: Netlify
npm run build
netlify deploy --prod --dir=dist

# Opção C: AWS S3
npm run build
aws s3 sync dist/ s3://seu-bucket --delete
```

### 3. **Configurar Domínio Personalizado**
```bash
# Vercel
vercel domains add avyraapp.com

# Netlify
netlify domains:add avyraapp.com

# Configurar DNS:
# A record: @ -> IP do provedor
# CNAME: www -> dominio.vercel.app
```

## 🔧 Configurações Específicas por Provedor

### **Vercel**
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### **Netlify**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### **AWS CloudFront**
```json
{
  "ErrorPages": [
    {
      "ErrorCode": 404,
      "ResponsePagePath": "/index.html",
      "ResponseCode": 200
    }
  ]
}
```

## 💰 Configuração de Pagamentos

### 1. **Stripe Connect (Para Marketplace)**
```javascript
// Configurar no Dashboard Stripe
- Ativar Stripe Connect
- Configurar split payments
- Definir taxas da plataforma (2.5%)
- Configurar webhooks
```

### 2. **Webhooks Essenciais**
```javascript
// Criar endpoint: /api/webhooks/stripe
const webhookEvents = [
  'payment_intent.succeeded',
  'payment_intent.payment_failed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'invoice.payment_succeeded'
];
```

## 📱 Configuração Mobile/PWA

### 1. **Manifest.json**
```json
{
  "name": "AvyraApp",
  "short_name": "AvyraApp",
  "description": "Marketplace Digital Premium",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#8b5cf6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### 2. **Service Worker**
```javascript
// public/sw.js
const CACHE_NAME = 'avyraapp-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});
```

## 🔍 SEO e Performance

### 1. **Meta Tags**
```html
<!-- index.html -->
<meta name="description" content="AvyraApp - A plataforma líder em marketplace digital para criadores de conteúdo em Portugal">
<meta name="keywords" content="marketplace digital, produtos digitais, afiliados, cursos online">
<meta property="og:title" content="AvyraApp - Marketplace Digital">
<meta property="og:description" content="Transforme seu conhecimento em receita">
<meta property="og:image" content="https://avyraapp.com/og-image.jpg">
<meta property="og:url" content="https://avyraapp.com">
<meta name="twitter:card" content="summary_large_image">
```

### 2. **Sitemap.xml**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://avyraapp.com/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://avyraapp.com/produtos</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://avyraapp.com/planos</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

## 📈 Monitoramento e Analytics

### 1. **Google Analytics 4**
```javascript
// src/lib/analytics.ts
export const trackEvent = (eventName: string, parameters: any) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

// Eventos importantes:
- purchase (compra de produto)
- subscribe (assinatura de plano)
- affiliate_click (click em link de afiliado)
- product_view (visualização de produto)
```

### 2. **Hotjar (Heatmaps)**
```html
<!-- Adicionar ao index.html -->
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:XXXXXXX,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

## 🛡️ Segurança em Produção

### 1. **Rate Limiting**
```javascript
// Configurar no Supabase Edge Functions
const rateLimit = {
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
  message: 'Muitas tentativas, tente novamente em 15 minutos'
};
```

### 2. **Validação de Dados**
```javascript
// Usar Zod para validação
import { z } from 'zod';

const productSchema = z.object({
  titulo: z.string().min(5).max(100),
  preco: z.number().positive(),
  categoria: z.enum(['Marketing', 'Programação', 'Saúde', 'Design', 'Negócios'])
});
```

## 📋 Checklist de Deploy

### **Antes do Deploy**
- [ ] Todas as variáveis de ambiente configuradas
- [ ] Database schema criado no Supabase
- [ ] Stripe configurado e testado
- [ ] Domínio registrado e DNS configurado
- [ ] SSL certificado ativo
- [ ] Analytics configurado
- [ ] Error tracking ativo

### **Após o Deploy**
- [ ] Testar fluxo completo de compra
- [ ] Verificar pagamentos Stripe
- [ ] Testar criação de contas
- [ ] Verificar emails sendo enviados
- [ ] Confirmar analytics funcionando
- [ ] Testar em dispositivos móveis

### **Monitoramento Contínuo**
- [ ] Configurar alertas de erro
- [ ] Monitorar performance
- [ ] Acompanhar métricas de conversão
- [ ] Verificar logs de segurança

## 🚨 Troubleshooting Comum

### **Erro de CORS**
```javascript
// Configurar no Supabase
const corsOptions = {
  origin: ['https://avyraapp.com', 'https://www.avyraapp.com'],
  credentials: true
};
```

### **Erro de Routing (404)**
```javascript
// Configurar redirects para SPA
// Vercel: automático
// Netlify: _redirects file
/* /index.html 200
```

### **Erro de Build**
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 💡 Dicas de Otimização

### **Performance**
- Usar lazy loading para componentes
- Otimizar imagens (WebP)
- Implementar code splitting
- Configurar cache headers

### **SEO**
- Implementar meta tags dinâmicas
- Criar sitemap automático
- Configurar robots.txt
- Otimizar Core Web Vitals

### **Conversão**
- A/B testing de páginas de checkout
- Otimizar formulários
- Implementar abandoned cart recovery
- Personalizar experiência por região

## 📞 Suporte e Manutenção

### **Backup Strategy**
- Database: Backup automático diário (Supabase)
- Files: Replicação cross-region
- Code: Git com múltiplos remotes

### **Monitoring**
- Uptime monitoring (UptimeRobot)
- Performance monitoring (Lighthouse CI)
- Error tracking (Sentry)
- Business metrics (Custom dashboard)

---

## 🎯 Próximos Passos

1. **Escolher provedor de hosting** (Vercel recomendado)
2. **Configurar Supabase** (database + auth)
3. **Configurar Stripe** (pagamentos)
4. **Deploy inicial** e testar
5. **Configurar domínio** personalizado
6. **Implementar monitoramento**
7. **Lançar em produção** 🚀

**Tempo estimado para deploy completo: 4-6 horas**
**Custo mensal estimado: €50-150 (dependendo do tráfego)**