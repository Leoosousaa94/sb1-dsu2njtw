import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Tipos para TypeScript
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          nome: string;
          papel: 'super-admin' | 'admin' | 'produtor' | 'afiliado' | 'comprador';
          avatar_url?: string;
          bio?: string;
          website?: string;
          telefone?: string;
          is_owner: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          nome: string;
          papel: 'super-admin' | 'admin' | 'produtor' | 'afiliado' | 'comprador';
          avatar_url?: string;
          bio?: string;
          website?: string;
          telefone?: string;
          is_owner?: boolean;
        };
        Update: {
          nome?: string;
          papel?: 'super-admin' | 'admin' | 'produtor' | 'afiliado' | 'comprador';
          avatar_url?: string;
          bio?: string;
          website?: string;
          telefone?: string;
          updated_at?: string;
        };
      };
      products: {
        Row: {
          id: string;
          titulo: string;
          descricao: string;
          preco: number;
          categoria: string;
          tags: string[];
          image_url?: string;
          file_url?: string;
          produtor_id: string;
          taxa_comissao: number;
          total_vendas: number;
          avaliacao: number;
          ativo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          titulo: string;
          descricao: string;
          preco: number;
          categoria: string;
          tags?: string[];
          image_url?: string;
          file_url?: string;
          produtor_id: string;
          taxa_comissao?: number;
          ativo?: boolean;
        };
        Update: {
          titulo?: string;
          descricao?: string;
          preco?: number;
          categoria?: string;
          tags?: string[];
          image_url?: string;
          file_url?: string;
          taxa_comissao?: number;
          total_vendas?: number;
          avaliacao?: number;
          ativo?: boolean;
          updated_at?: string;
        };
      };
      purchases: {
        Row: {
          id: string;
          comprador_id: string;
          product_id: string;
          valor: number;
          status: 'pendente' | 'concluido' | 'reembolsado';
          afiliado_id?: string;
          valor_comissao?: number;
          stripe_payment_id?: string;
          created_at: string;
        };
        Insert: {
          comprador_id: string;
          product_id: string;
          valor: number;
          status?: 'pendente' | 'concluido' | 'reembolsado';
          afiliado_id?: string;
          valor_comissao?: number;
          stripe_payment_id?: string;
        };
        Update: {
          status?: 'pendente' | 'concluido' | 'reembolsado';
          valor_comissao?: number;
          stripe_payment_id?: string;
        };
      };
      affiliate_links: {
        Row: {
          id: string;
          afiliado_id: string;
          product_id: string;
          codigo_unico: string;
          clicks: number;
          conversoes: number;
          comissao_ganha: number;
          created_at: string;
        };
        Insert: {
          afiliado_id: string;
          product_id: string;
          codigo_unico: string;
        };
        Update: {
          clicks?: number;
          conversoes?: number;
          comissao_ganha?: number;
        };
      };
      subscriptions: {
        Row: {
          id: string;
          usuario_id: string;
          plano_id: string;
          status: 'ativo' | 'cancelado' | 'expirado';
          data_inicio: string;
          data_fim?: string;
          stripe_subscription_id?: string;
          created_at: string;
        };
        Insert: {
          usuario_id: string;
          plano_id: string;
          status?: 'ativo' | 'cancelado' | 'expirado';
          data_fim?: string;
          stripe_subscription_id?: string;
        };
        Update: {
          status?: 'ativo' | 'cancelado' | 'expirado';
          data_fim?: string;
          stripe_subscription_id?: string;
        };
      };
    };
  };
}

// Funções auxiliares para autenticação
export const signUp = async (email: string, password: string, userData: any) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: userData
    }
  });

  if (error) throw error;

  // Criar perfil do usuário
  if (data.user) {
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        nome: userData.nome,
        papel: userData.papel
      });

    if (profileError) throw profileError;
  }

  return data;
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return profile;
};

// Funções para produtos
export const getProducts = async (filters?: {
  categoria?: string;
  search?: string;
  limit?: number;
  offset?: number;
}) => {
  let query = supabase
    .from('products')
    .select(`
      *,
      profiles:produtor_id (
        id,
        nome,
        avatar_url
      )
    `)
    .eq('ativo', true);

  if (filters?.categoria) {
    query = query.eq('categoria', filters.categoria);
  }

  if (filters?.search) {
    query = query.or(`titulo.ilike.%${filters.search}%,descricao.ilike.%${filters.search}%`);
  }

  if (filters?.limit) {
    query = query.limit(filters.limit);
  }

  if (filters?.offset) {
    query = query.range(filters.offset, filters.offset + (filters.limit || 10) - 1);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

export const createProduct = async (productData: Database['public']['Tables']['products']['Insert']) => {
  const { data, error } = await supabase
    .from('products')
    .insert(productData)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const updateProduct = async (id: string, updates: Database['public']['Tables']['products']['Update']) => {
  const { data, error } = await supabase
    .from('products')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Funções para compras
export const createPurchase = async (purchaseData: Database['public']['Tables']['purchases']['Insert']) => {
  const { data, error } = await supabase
    .from('purchases')
    .insert(purchaseData)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getUserPurchases = async (userId: string) => {
  const { data, error } = await supabase
    .from('purchases')
    .select(`
      *,
      products (
        id,
        titulo,
        descricao,
        image_url,
        file_url,
        categoria
      )
    `)
    .eq('comprador_id', userId)
    .eq('status', 'concluido')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

// Funções para afiliados
export const createAffiliateLink = async (affiliateData: Database['public']['Tables']['affiliate_links']['Insert']) => {
  const { data, error } = await supabase
    .from('affiliate_links')
    .insert(affiliateData)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getAffiliateStats = async (affiliateId: string) => {
  const { data, error } = await supabase
    .from('affiliate_links')
    .select(`
      *,
      products (
        titulo,
        preco
      )
    `)
    .eq('afiliado_id', affiliateId);

  if (error) throw error;
  return data;
};

// Funções para assinaturas
export const createSubscription = async (subscriptionData: Database['public']['Tables']['subscriptions']['Insert']) => {
  const { data, error } = await supabase
    .from('subscriptions')
    .insert(subscriptionData)
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getUserSubscription = async (userId: string) => {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('usuario_id', userId)
    .eq('status', 'ativo')
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

// Upload de arquivos
export const uploadFile = async (bucket: string, path: string, file: File) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    });

  if (error) throw error;
  return data;
};

export const getFileUrl = (bucket: string, path: string) => {
  const { data } = supabase.storage
    .from(bucket)
    .getPublicUrl(path);

  return data.publicUrl;
};

// Função para gerar URLs de download seguras
export const getSecureDownloadUrl = async (bucket: string, path: string, expiresIn: number = 3600) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);

  if (error) throw error;
  return data.signedUrl;
};