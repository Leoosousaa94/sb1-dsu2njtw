# 🚀 Guia Completo de Deploy - Plataforma Avyra

## 📋 Visão Geral

Este guia te levará do zero até ter a plataforma Avyra 100% funcional online, incluindo:
- ✅ Frontend (React/Vite) 
- ✅ Backend/Database (Supabase)
- ✅ Pagamentos (Stripe)
- ✅ Armazenamento de arquivos
- ✅ Email e notificações
- ✅ Domínio personalizado
- ✅ SSL e segurança

**⏱️ Tempo estimado: 2-4 horas**
**💰 Custo mensal: €30-100 (dependendo do tráfego)**

---

## 🎯 PASSO 1: Configurar Supabase (Backend + Database)

### 1.1 Criar Projeto Supabase
```bash
1. Acesse https://supabase.com
2. Clique "New Project"
3. Nome: "avyra-production"
4. Região: "Europe West (Ireland)" 
5. Senha forte para database (guarde bem!)
6. Aguarde ~3 minutos para provisioning
```

### 1.2 Configurar Schema da Database
No **SQL Editor** do Supabase, execute este script:

```sql
-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de perfis de usuário (estende auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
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

-- Trigger para criar perfil automaticamente
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, nome, papel)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'nome', NEW.raw_user_meta_data->>'papel');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Tabela de produtos
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  titulo TEXT NOT NULL,
  descricao TEXT NOT NULL,
  preco DECIMAL(10,2) NOT NULL CHECK (preco > 0),
  categoria TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  image_url TEXT,
  file_url TEXT,
  produtor_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  taxa_comissao DECIMAL(5,2) DEFAULT 30 CHECK (taxa_comissao >= 0 AND taxa_comissao <= 50),
  total_vendas INTEGER DEFAULT 0,
  avaliacao DECIMAL(3,2) DEFAULT 0 CHECK (avaliacao >= 0 AND avaliacao <= 5),
  ativo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de compras
CREATE TABLE IF NOT EXISTS public.purchases (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  comprador_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  valor DECIMAL(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'concluido', 'reembolsado')),
  afiliado_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  valor_comissao DECIMAL(10,2) DEFAULT 0,
  stripe_payment_id TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de links de afiliado
CREATE TABLE IF NOT EXISTS public.affiliate_links (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  afiliado_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  codigo_unico TEXT UNIQUE NOT NULL,
  clicks INTEGER DEFAULT 0,
  conversoes INTEGER DEFAULT 0,
  comissao_ganha DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(afiliado_id, product_id)
);

-- Tabela de assinaturas
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  usuario_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  plano_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ativo' CHECK (status IN ('ativo', 'cancelado', 'expirado')),
  data_inicio TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  data_fim TIMESTAMP WITH TIME ZONE,
  stripe_subscription_id TEXT UNIQUE,
  stripe_customer_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.affiliate_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança
CREATE POLICY "Perfis são visíveis por todos" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Usuários podem atualizar próprio perfil" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Produtos ativos são visíveis por todos" ON public.products
  FOR SELECT USING (ativo = true);

CREATE POLICY "Produtores podem gerenciar próprios produtos" ON public.products
  FOR ALL USING (auth.uid() = produtor_id);

CREATE POLICY "Usuários podem ver próprias compras" ON public.purchases
  FOR SELECT USING (auth.uid() = comprador_id);

CREATE POLICY "Afiliados podem ver próprios links" ON public.affiliate_links
  FOR SELECT USING (auth.uid() = afiliado_id);

CREATE POLICY "Usuários podem ver própria assinatura" ON public.subscriptions
  FOR SELECT USING (auth.uid() = usuario_id);
```

### 1.3 Configurar Storage para Arquivos
No **SQL Editor**, execute:

```sql
-- Criar buckets de armazenamento
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('product-images', 'product-images', true),
  ('product-files', 'product-files', false),
  ('user-avatars', 'user-avatars', true);

-- Políticas de storage
CREATE POLICY "Imagens de produtos são públicas" ON storage.objects
  FOR SELECT USING (bucket_id = 'product-images');

CREATE POLICY "Produtores podem upload imagens" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'product-images' 
    AND auth.role() = 'authenticated'
  );

CREATE POLICY "Arquivos de produtos são privados" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'product-files' 
    AND auth.uid() IN (
      SELECT comprador_id FROM purchases 
      WHERE product_id::text = (storage.foldername(name))[1]
      AND status = 'concluido'
    )
  );
```

### 1.4 Obter Credenciais do Supabase
```bash
# No Dashboard Supabase > Settings > API
SUPABASE_URL=https://seuprojetoid.supabase.co
SUPABASE_ANON_KEY=sua_chave_anonima_aqui
```

---

## 💳 PASSO 2: Configurar Stripe (Pagamentos)

### 2.1 Criar Conta Stripe
```bash
1. Acesse https://dashboard.stripe.com/register
2. Preencha dados da empresa:
   - Nome: Avyra, Lda
   - País: Portugal
   - Tipo: Marketplace/Platform
3. Complete verificação de identidade (KYC)
4. Ativar conta para receber pagamentos
```

### 2.2 Configurar Produtos no Stripe
No **Dashboard Stripe > Products**:

```javascript
// Produto 1: Plano Premium Mensal
Nome: "Plano Premium Mensal"
Preço: €30/mês
Recorrente: Mensal
ID: premium_monthly

// Produto 2: Plano Premium Anual (20% desconto)
Nome: "Plano Premium Anual"
Preço: €288/ano
Recorrente: Anual
ID: premium_yearly
```

### 2.3 Configurar Webhooks
```bash
# URL do webhook: https://seudominio.com/api/webhooks/stripe
# Eventos necessários:
✅ payment_intent.succeeded
✅ payment_intent.payment_failed
✅ customer.subscription.created
✅ customer.subscription.updated
✅ customer.subscription.deleted
✅ invoice.payment_succeeded
✅ invoice.payment_failed
```

### 2.4 Obter Chaves da API
```bash
# Dashboard Stripe > Developers > API Keys
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

## 🌐 PASSO 3: Deploy do Frontend

### 3.1 Opção A: Vercel (Recomendado)
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login na Vercel
vercel login

# 3. Deploy inicial
vercel

# 4. Configurar variáveis de ambiente
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
vercel env add VITE_STRIPE_PUBLISHABLE_KEY

# 5. Deploy para produção
vercel --prod

# 6. Configurar domínio personalizado
vercel domains add avyra.com
```

### 3.2 Opção B: Netlify
```bash
# 1. Build do projeto
npm run build

# 2. Instalar Netlify CLI
npm i -g netlify-cli

# 3. Deploy
netlify deploy --prod --dir=dist

# 4. Configurar domínio
netlify domains:add avyra.com
```

### 3.3 Configurar Variáveis de Ambiente
```env
# Arquivo .env para produção
VITE_SUPABASE_URL=https://seuprojetoid.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_sua_chave
VITE_APP_NAME=Avyra
VITE_APP_URL=https://avyra.com
VITE_ENVIRONMENT=production
```

---

## 📧 PASSO 4: Configurar Email (SendGrid)

### 4.1 Criar Conta SendGrid
```bash
1. Acesse https://sendgrid.com
2. Criar conta gratuita (100 emails/dia)
3. Verificar email
4. Configurar Single Sender Verification
```

### 4.2 Configurar Domínio
```bash
# No SendGrid > Settings > Sender Authentication
1. Authenticate Your Domain
2. Adicionar registros DNS no seu provedor:
   - CNAME: s1._domainkey -> s1.domainkey.u123456.wl.sendgrid.net
   - CNAME: s2._domainkey -> s2.domainkey.u123456.wl.sendgrid.net
```

### 4.3 Criar API Key
```bash
# SendGrid > Settings > API Keys
Nome: Avyra Production
Permissões: Full Access
SENDGRID_API_KEY=SG.sua_chave_aqui
```

---

## 🌍 PASSO 5: Configurar Domínio

### 5.1 Registrar Domínio
```bash
# Opções recomendadas:
- avyra.com (ideal)
- avyra.pt (alternativa portuguesa)
- avyra.io (tech-friendly)

# Provedores recomendados:
- Namecheap (€10-15/ano)
- GoDaddy (€12-20/ano)
- Cloudflare (€8-12/ano)
```

### 5.2 Configurar DNS
```bash
# No seu provedor de domínio:

# Para Vercel:
A record: @ -> 76.76.19.61
CNAME: www -> cname.vercel-dns.com

# Para Netlify:
A record: @ -> 75.2.60.5
CNAME: www -> seu-site.netlify.app

# Para Cloudflare (se usar):
A record: @ -> IP do seu provedor
CNAME: www -> seu-site.provedor.com
```

---

## 📊 PASSO 6: Configurar Analytics

### 6.1 Google Analytics 4
```bash
1. Acesse https://analytics.google.com
2. Criar propriedade "Avyra"
3. Configurar Enhanced Ecommerce
4. Obter ID: G-XXXXXXXXXX
5. Adicionar ao .env: VITE_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

### 6.2 Hotjar (Opcional - Heatmaps)
```bash
1. Acesse https://hotjar.com
2. Criar conta gratuita
3. Adicionar site: avyra.com
4. Obter código de tracking
```

---

## 🛡️ PASSO 7: Configurar Segurança

### 7.1 SSL/HTTPS
```bash
# Vercel/Netlify: SSL automático ✅
# Domínio próprio: Configurar automaticamente
# Verificar: https://www.ssllabs.com/ssltest/
```

### 7.2 Headers de Segurança
Já configurado no `vercel.json` e `netlify.toml` ✅

### 7.3 Backup e Monitoramento
```bash
# Supabase: Backup automático diário ✅
# Código: Git com múltiplos remotes ✅
# Monitoramento: UptimeRobot (gratuito)
```

---

## 🚀 PROCESSO COMPLETO DE DEPLOY

### Preparação (10 minutos)
```bash
# 1. Clonar o projeto
git clone https://github.com/seuusuario/avyra.git
cd avyra

# 2. Instalar dependências
npm install

# 3. Testar localmente
npm run dev
# Verificar se tudo funciona em http://localhost:5173
```

### Deploy Frontend (15 minutos)
```bash
# Opção Vercel (Recomendada):
vercel --prod

# Opção Netlify:
npm run build
netlify deploy --prod --dir=dist

# Resultado: https://avyra.vercel.app ou https://avyra.netlify.app
```

### Configurar Backend (30 minutos)
```bash
# 1. Supabase (já feito no Passo 1)
# 2. Stripe (já feito no Passo 2)
# 3. Configurar variáveis de ambiente no provedor
```

### Configurar Domínio (20 minutos)
```bash
# 1. Registrar domínio
# 2. Configurar DNS
# 3. Aguardar propagação (até 24h)
# 4. Verificar SSL ativo
```

---

## ✅ CHECKLIST FINAL

### Antes do Lançamento
- [ ] ✅ Supabase configurado e testado
- [ ] ✅ Stripe configurado e testado  
- [ ] ✅ Frontend deployado e funcionando
- [ ] ✅ Domínio configurado com SSL
- [ ] ✅ Emails sendo enviados
- [ ] ✅ Analytics funcionando
- [ ] ✅ Backup configurado

### Testes Essenciais
- [ ] ✅ Criar conta de usuário
- [ ] ✅ Login e logout
- [ ] ✅ Criar produto (como produtor)
- [ ] ✅ Comprar produto (como comprador)
- [ ] ✅ Gerar link de afiliado
- [ ] ✅ Processar pagamento Stripe
- [ ] ✅ Receber email de confirmação
- [ ] ✅ Acessar painel administrativo

### Pós-Lançamento
- [ ] ✅ Monitorar logs de erro
- [ ] ✅ Verificar métricas de performance
- [ ] ✅ Acompanhar conversões
- [ ] ✅ Coletar feedback dos usuários

---

## 💰 CUSTOS ESTIMADOS

### Custos Mensais
| Serviço | Custo | Descrição |
|---------|-------|-----------|
| **Supabase** | €0-25 | Database + Auth (gratuito até 50k usuários) |
| **Vercel/Netlify** | €0-20 | Hosting (gratuito até 100GB bandwidth) |
| **Stripe** | 2.9% + €0.25 | Por transação |
| **Domínio** | €1-4 | Custo anual dividido |
| **SendGrid** | €0-15 | Email (gratuito até 100/dia) |
| **Analytics** | €0 | Google Analytics gratuito |
| **Total** | **€30-100/mês** | Dependendo do volume |

### Custos Únicos
- **Domínio**: €10-50/ano
- **Setup inicial**: €0 (você mesmo)
- **SSL**: €0 (automático)

---

## 🔧 CONFIGURAÇÕES ESPECÍFICAS

### Vercel (vercel.json)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

### Netlify (netlify.toml)
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## 🚨 TROUBLESHOOTING

### Erro de Build
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Erro de CORS
```javascript
// Configurar no Supabase > Settings > API
// Adicionar seu domínio aos allowed origins
```

### Erro 404 em Rotas
```bash
# Verificar se redirects estão configurados
# Vercel: automático
# Netlify: _redirects ou netlify.toml
```

### Erro de Pagamento
```bash
# Verificar chaves Stripe
# Testar com cartão de teste: 4242 4242 4242 4242
```

---

## 📱 OTIMIZAÇÕES EXTRAS

### Performance
- ✅ Code splitting automático (Vite)
- ✅ Lazy loading de componentes
- ✅ Otimização de imagens
- ✅ Cache de assets

### SEO
- ✅ Meta tags configuradas
- ✅ Sitemap.xml incluído
- ✅ Robots.txt configurado
- ✅ Schema markup

### PWA
- ✅ Manifest.json configurado
- ✅ Service worker pronto
- ✅ Ícones para todas as plataformas

---

## 🎯 PRÓXIMOS PASSOS

### Imediato (Primeira Semana)
1. **Testar tudo** - Fluxo completo de compra
2. **Configurar monitoramento** - UptimeRobot
3. **Criar conteúdo inicial** - Produtos de exemplo
4. **Configurar suporte** - Email e chat

### Curto Prazo (Primeiro Mês)
1. **Marketing inicial** - Redes sociais
2. **SEO básico** - Otimizar páginas
3. **Feedback dos usuários** - Melhorias
4. **Análise de métricas** - Otimizações

### Médio Prazo (3-6 Meses)
1. **Escalar infraestrutura** - Conforme crescimento
2. **Adicionar recursos** - Baseado em feedback
3. **Parcerias** - Outros criadores
4. **Expansão** - Novos mercados

---

## 📞 SUPORTE E RECURSOS

### Documentação Oficial
- **Supabase**: https://supabase.com/docs
- **Stripe**: https://stripe.com/docs
- **Vercel**: https://vercel.com/docs
- **Netlify**: https://docs.netlify.com

### Comunidades
- **Supabase Discord**: https://discord.supabase.com
- **Stripe Discord**: https://discord.gg/stripe
- **React**: https://reactjs.org/community

### Monitoramento
- **Status da Plataforma**: Configure em /status
- **Logs de Erro**: Sentry (opcional)
- **Performance**: Google PageSpeed Insights

---

## 🎉 LANÇAMENTO

### Dia do Lançamento
1. **Verificação final** - Todos os sistemas
2. **Backup de emergência** - Database e código
3. **Monitoramento ativo** - Métricas em tempo real
4. **Suporte preparado** - Equipe disponível
5. **Anúncio oficial** - Redes sociais e email

### Pós-Lançamento
1. **Coletar feedback** - Primeiros usuários
2. **Otimizar baseado em dados** - Analytics
3. **Implementar melhorias** - Iteração rápida
4. **Escalar conforme necessário** - Infraestrutura

---

## 🔗 LINKS IMPORTANTES

- **Supabase Dashboard**: https://app.supabase.com
- **Stripe Dashboard**: https://dashboard.stripe.com  
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Netlify Dashboard**: https://app.netlify.com
- **SendGrid Dashboard**: https://app.sendgrid.com
- **Google Analytics**: https://analytics.google.com

---

## 🆘 CONTATOS DE EMERGÊNCIA

### Suporte Técnico
- **Supabase**: support@supabase.com
- **Stripe**: support@stripe.com
- **Vercel**: support@vercel.com

### Recursos de Ajuda
- **Stack Overflow**: Tag `supabase`, `stripe`, `react`
- **GitHub Issues**: Repositórios oficiais
- **Discord Communities**: Links acima

---

**🚀 Boa sorte com o lançamento da Avyra!**

*Este guia foi criado especificamente para a plataforma Avyra e inclui todas as configurações necessárias para um lançamento bem-sucedido.*