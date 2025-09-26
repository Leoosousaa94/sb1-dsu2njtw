# 🏭 Configuração de Produção - AvyraApp

## 🎯 Resumo Executivo

Para colocar a AvyraApp 100% funcional online, você precisará configurar:

1. **Frontend Hosting** (Vercel/Netlify) - €0-20/mês
2. **Backend Database** (Supabase) - €0-25/mês  
3. **Pagamentos** (Stripe) - 2.9% + €0.25 por transação
4. **Domínio** - €10-50/ano
5. **Email Service** (SendGrid) - €0-15/mês

**Custo total estimado: €30-100/mês**

## 🚀 Passo a Passo Completo

### **PASSO 1: Configurar Supabase (Backend)**

#### 1.1 Criar Projeto
```bash
1. Acesse https://supabase.com
2. Clique "New Project"
3. Nome: "avyraapp-production"
4. Região: "Europe West (Ireland)" 
5. Senha forte para database
6. Aguarde ~2 minutos para provisioning
```

#### 1.2 Configurar Database
```sql
-- Copie e cole no SQL Editor do Supabase:

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de perfis de usuário
CREATE TABLE public.profiles (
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
CREATE TABLE public.products (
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

-- Índices para performance
CREATE INDEX idx_products_categoria ON public.products(categoria);
CREATE INDEX idx_products_produtor ON public.products(produtor_id);
CREATE INDEX idx_products_ativo ON public.products(ativo);

-- Tabela de compras
CREATE TABLE public.purchases (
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
CREATE TABLE public.affiliate_links (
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
CREATE TABLE public.subscriptions (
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

#### 1.3 Configurar Storage
```sql
-- No SQL Editor:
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

#### 1.4 Obter Credenciais
```bash
# No Dashboard Supabase > Settings > API
SUPABASE_URL=https://seuprojetoid.supabase.co
SUPABASE_ANON_KEY=sua_chave_anonima_aqui
SUPABASE_SERVICE_ROLE_KEY=sua_chave_service_role_aqui
```

### **PASSO 2: Configurar Stripe (Pagamentos)**

#### 2.1 Criar Conta Stripe
```bash
1. Acesse https://dashboard.stripe.com/register
2. Preencha dados da empresa:
   - Nome: AvyraApp, Lda
   - País: Portugal
   - Tipo: Marketplace/Platform
3. Complete verificação de identidade
4. Ativar conta para receber pagamentos
```

#### 2.2 Configurar Produtos no Stripe
```javascript
// No Dashboard Stripe > Products
1. Criar produto "Plano Premium"
   - Preço: €30/mês
   - Recorrente: Mensal
   - ID: premium_monthly

2. Criar produto "Plano Premium Anual"
   - Preço: €288/ano (20% desconto)
   - Recorrente: Anual
   - ID: premium_yearly
```

#### 2.3 Configurar Webhooks
```bash
# URL: https://seudominio.com/api/webhooks/stripe
# Eventos:
- payment_intent.succeeded
- payment_intent.payment_failed
- customer.subscription.created
- customer.subscription.updated
- customer.subscription.deleted
- invoice.payment_succeeded
- invoice.payment_failed
```

#### 2.4 Obter Chaves
```bash
# Dashboard Stripe > Developers > API Keys
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### **PASSO 3: Deploy do Frontend**

#### 3.1 Preparar Projeto
```bash
# 1. Clonar repositório
git clone https://github.com/seuusuario/avyraapp.git
cd avyraapp

# 2. Instalar dependências
npm install

# 3. Criar arquivo .env.production
cat > .env.production << EOF
VITE_SUPABASE_URL=https://seuprojetoid.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_sua_chave
VITE_APP_NAME=AvyraApp
VITE_APP_URL=https://avyraapp.com
VITE_ENVIRONMENT=production
EOF

# 4. Testar build
npm run build
```

#### 3.2 Deploy no Vercel (Recomendado)
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy inicial
vercel

# 4. Configurar variáveis de ambiente
vercel env add VITE_SUPABASE_URL production
vercel env add VITE_SUPABASE_ANON_KEY production
vercel env add VITE_STRIPE_PUBLISHABLE_KEY production

# 5. Deploy para produção
vercel --prod

# 6. Configurar domínio personalizado
vercel domains add avyraapp.com
```

#### 3.3 Configurar DNS
```bash
# No seu provedor de domínio (ex: GoDaddy, Namecheap):
# Tipo A:
@ -> 76.76.19.61 (IP do Vercel)

# Tipo CNAME:
www -> cname.vercel-dns.com
```

### **PASSO 4: Configurar Email (SendGrid)**

#### 4.1 Criar Conta SendGrid
```bash
1. Acesse https://sendgrid.com
2. Criar conta gratuita (100 emails/dia)
3. Verificar email
4. Configurar Single Sender Verification
```

#### 4.2 Configurar Domínio
```bash
# No SendGrid > Settings > Sender Authentication
1. Authenticate Your Domain
2. Adicionar registros DNS:
   - CNAME: s1._domainkey -> s1.domainkey.u123456.wl.sendgrid.net
   - CNAME: s2._domainkey -> s2.domainkey.u123456.wl.sendgrid.net
```

#### 4.3 Criar API Key
```bash
# SendGrid > Settings > API Keys
Nome: AvyraApp Production
Permissões: Full Access
SENDGRID_API_KEY=SG.sua_chave_aqui
```

### **PASSO 5: Configurar Monitoramento**

#### 5.1 Google Analytics
```bash
1. Acesse https://analytics.google.com
2. Criar propriedade "AvyraApp"
3. Configurar Enhanced Ecommerce
4. Obter ID: G-XXXXXXXXXX
```

#### 5.2 Sentry (Error Tracking)
```bash
1. Acesse https://sentry.io
2. Criar projeto React
3. Obter DSN
4. Configurar alertas por email
```

## 🔧 Configurações Avançadas

### **SSL e Segurança**
```bash
# Vercel: SSL automático
# Configurar headers de segurança no vercel.json
# Implementar CSP (Content Security Policy)
# Configurar HSTS
```

### **Performance**
```bash
# Otimizações automáticas do Vercel:
- Compressão Gzip/Brotli
- CDN global
- Image optimization
- Edge caching
```

### **Backup e Disaster Recovery**
```bash
# Supabase: Backup automático diário
# Código: Git com múltiplos remotes
# Configurações: Documentadas e versionadas
```

## 📊 Métricas de Sucesso

### **Técnicas**
- Uptime > 99.9%
- Tempo de carregamento < 2s
- Core Web Vitals verdes
- Zero erros críticos

### **Negócio**
- Taxa de conversão > 3%
- Churn rate < 5%
- NPS > 50
- Crescimento MRR > 10%/mês

## 🆘 Suporte e Manutenção

### **Monitoramento 24/7**
- UptimeRobot para disponibilidade
- Sentry para erros
- Google Analytics para métricas
- Stripe Dashboard para pagamentos

### **Atualizações**
- Deploy automático via Git
- Rollback em caso de problemas
- Feature flags para releases graduais
- Testes A/B para otimizações

## 🎉 Go Live Checklist

### **Pré-Launch**
- [ ] Supabase configurado e testado
- [ ] Stripe configurado e testado
- [ ] Frontend deployado e funcionando
- [ ] Domínio configurado com SSL
- [ ] Emails sendo enviados
- [ ] Analytics funcionando
- [ ] Backup configurado

### **Launch Day**
- [ ] Anunciar nas redes sociais
- [ ] Enviar email para lista de espera
- [ ] Monitorar métricas em tempo real
- [ ] Suporte ao cliente ativo
- [ ] Backup de emergência pronto

### **Pós-Launch**
- [ ] Coletar feedback dos usuários
- [ ] Otimizar baseado em dados
- [ ] Implementar melhorias
- [ ] Escalar infraestrutura conforme necessário

---

## 🔗 Links Importantes

- **Supabase Dashboard**: https://app.supabase.com
- **Stripe Dashboard**: https://dashboard.stripe.com  
- **Vercel Dashboard**: https://vercel.com/dashboard
- **SendGrid Dashboard**: https://app.sendgrid.com
- **Google Analytics**: https://analytics.google.com
- **Documentação Completa**: ./docs/

**🚀 Boa sorte com o lançamento da AvyraApp!**