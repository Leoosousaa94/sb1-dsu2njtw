export interface User {
  id: string;
  email: string;
  nome: string;
  papel: 'super-admin' | 'admin' | 'produtor' | 'afiliado' | 'comprador';
  avatar?: string;
  created_at: string;
  updated_at: string;
  is_owner?: boolean;
  permissions?: string[];
  session_hash?: string;
  last_activity?: string;
  security_level?: 'low' | 'medium' | 'high';
}

export interface Product {
  id: string;
  titulo: string;
  descricao: string;
  preco: number;
  categoria: string;
  tags: string[];
  image_url: string;
  file_url: string;
  produtor_id: string;
  produtor: User;
  taxa_comissao: number;
  total_vendas: number;
  avaliacao: number;
  created_at: string;
  updated_at: string;
}

export interface AffiliateLink {
  id: string;
  afiliado_id: string;
  product_id: string;
  codigo_unico: string;
  clicks: number;
  conversoes: number;
  comissao_ganha: number;
  created_at: string;
}

export interface Purchase {
  id: string;
  comprador_id: string;
  product_id: string;
  produto: Product;
  valor: number;
  status: 'pendente' | 'concluido' | 'reembolsado';
  afiliado_id?: string;
  valor_comissao?: number;
  stripe_payment_id: string;
  created_at: string;
}

export interface DashboardStats {
  totalVendas: number;
  totalProdutos: number;
  totalAfiliados: number;
  receitaMensal: number;
  tendenciaVendas: Array<{ mes: string; vendas: number; receita: number }>;
}

export interface ThemeContextType {
  tema: 'claro' | 'escuro';
  alternarTema: () => void;
}

export interface PlanoAssinatura {
  id: string;
  nome: string;
  preco: number;
  taxaComissao: number;
  descricao: string;
  recursos: string[];
  popular?: boolean;
}

export interface AssinaturaUsuario {
  id: string;
  usuario_id: string;
  plano_id: string;
  plano: PlanoAssinatura;
  status: 'ativo' | 'cancelado' | 'expirado';
  data_inicio: string;
  data_fim?: string;
  created_at: string;
}

export interface WithdrawalRequest {
  id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  user_role: 'produtor' | 'afiliado';
  amount: number;
  status: 'pendente' | 'aprovado' | 'processado' | 'rejeitado';
 payment_method: 'bank_transfer';
  bank_details?: {
    iban: string;
    bank_name: string;
    account_holder: string;
    swift_code?: string;
  };
  tax_id: string;
  address: {
    street: string;
    city: string;
    postal_code: string;
    country: string;
  };
  documents: {
    identity_verified: boolean;
    address_verified: boolean;
    tax_verified: boolean;
  };
  requested_at: string;
  processed_at?: string;
  processed_by?: string;
  notes?: string;
  commission_period: string;
  total_earnings: number;
  previous_withdrawals: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  target_amount: number;
  reward_type: 'badge' | 'commission_boost' | 'exclusive_access' | 'cash_bonus';
  reward_value: string;
  reward_description: string;
  color: string;
  gradient: string;
  unlocked: boolean;
  unlocked_at?: string;
  progress: number;
  tier: 'bronze' | 'silver' | 'gold' | 'diamond';
}

export interface UserProgress {
  user_id: string;
  total_sales_volume: number;
  achievements: Achievement[];
  current_tier: 'starter' | 'bronze' | 'silver' | 'gold' | 'diamond';
  next_milestone: number;
  commission_boost: number;
}