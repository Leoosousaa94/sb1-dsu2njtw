import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { useAutenticacao } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Users,
  Search,
  Filter,
  Download,
  Eye,
  Calendar,
  CreditCard,
  RefreshCw,
  BarChart3,
  Award,
  Target,
  Globe,
  Percent,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import toast from 'react-hot-toast';

interface Sale {
  id: string;
  product_title: string;
  product_category: string;
  buyer_name: string;
  buyer_email: string;
  producer_name: string;
  producer_email: string;
  amount: number;
  platform_fee: number;
  commission: number;
  net_revenue: number;
  affiliate_name?: string;
  affiliate_commission?: number;
  status: 'completed' | 'pending' | 'refunded';
  payment_method: string;
  stripe_fee: number;
  created_at: string;
  refunded_at?: string;
  refund_reason?: string;
}

const salesData = [
  { month: 'Jan', sales: 245, revenue: 24500, platform_fee: 6125, commissions: 12250 },
  { month: 'Fev', sales: 289, revenue: 28900, platform_fee: 7225, commissions: 14450 },
  { month: 'Mar', sales: 312, revenue: 31200, platform_fee: 7800, commissions: 15600 },
  { month: 'Abr', sales: 356, revenue: 35600, platform_fee: 8900, commissions: 17800 },
  { month: 'Mai', sales: 398, revenue: 39800, platform_fee: 9950, commissions: 19900 },
  { month: 'Jun', sales: 445, revenue: 44500, platform_fee: 11125, commissions: 22250 },
];

const categoryData = [
  { name: 'Marketing', value: 35, revenue: 87500, color: '#3B82F6' },
  { name: 'Programação', value: 25, revenue: 62500, color: '#10B981' },
  { name: 'Design', value: 20, revenue: 50000, color: '#F59E0B' },
  { name: 'Negócios', value: 15, revenue: 37500, color: '#EF4444' },
  { name: 'Saúde', value: 5, revenue: 12500, color: '#8B5CF6' },
];

export const SalesPage: React.FC = () => {
  const { usuario } = useAutenticacao();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('30d');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Verificar se é o dono da empresa
  const isOwner = usuario?.papel === 'super-admin' && usuario?.is_owner;

  // Dados simulados de todas as vendas da plataforma
  const [allSales] = useState<Sale[]>([
    {
      id: 'SALE-001',
      product_title: 'Curso Completo de Marketing Digital',
      product_category: 'Marketing',
      buyer_name: 'João Silva',
      buyer_email: 'joao@email.com',
      producer_name: 'Maria Especialista',
      producer_email: 'maria@producer.com',
      amount: 99.99,
      platform_fee: 2.50,
      commission: 29.99,
      net_revenue: 67.50,
      affiliate_name: 'Pedro Afiliado',
      affiliate_commission: 29.99,
      status: 'completed',
      payment_method: 'Cartão de Crédito',
      stripe_fee: 3.15,
      created_at: '2024-01-20T10:30:00Z'
    },
    {
      id: 'SALE-002',
      product_title: 'E-book JavaScript Avançado',
      product_category: 'Programação',
      buyer_name: 'Ana Costa',
      buyer_email: 'ana@email.com',
      producer_name: 'Carlos Programador',
      producer_email: 'carlos@producer.com',
      amount: 49.99,
      platform_fee: 1.25,
      commission: 12.49,
      net_revenue: 36.25,
      status: 'completed',
      payment_method: 'PayPal',
      stripe_fee: 1.70,
      created_at: '2024-01-20T14:15:00Z'
    },
    {
      id: 'SALE-003',
      product_title: 'Curso de Design Gráfico',
      product_category: 'Design',
      buyer_name: 'Pedro Oliveira',
      buyer_email: 'pedro@email.com',
      producer_name: 'Sofia Designer',
      producer_email: 'sofia@producer.com',
      amount: 129.99,
      platform_fee: 3.25,
      commission: 45.49,
      net_revenue: 81.25,
      affiliate_name: 'Lucas Afiliado',
      affiliate_commission: 45.49,
      status: 'completed',
      payment_method: 'Transferência',
      stripe_fee: 4.02,
      created_at: '2024-01-19T16:45:00Z'
    },
    {
      id: 'SALE-004',
      product_title: 'Guia de Investimentos',
      product_category: 'Negócios',
      buyer_name: 'Lucia Ferreira',
      buyer_email: 'lucia@email.com',
      producer_name: 'Roberto Consultor',
      producer_email: 'roberto@producer.com',
      amount: 79.99,
      platform_fee: 2.00,
      commission: 27.99,
      net_revenue: 50.00,
      status: 'refunded',
      payment_method: 'Cartão de Crédito',
      stripe_fee: 2.57,
      created_at: '2024-01-18T11:20:00Z',
      refunded_at: '2024-01-19T09:30:00Z',
      refund_reason: 'Solicitação do cliente'
    },
    {
      id: 'SALE-005',
      product_title: 'Curso de Nutrição Esportiva',
      product_category: 'Saúde',
      buyer_name: 'Miguel Santos',
      buyer_email: 'miguel@email.com',
      producer_name: 'Dra. Ana Nutricionista',
      producer_email: 'ana@producer.com',
      amount: 89.99,
      platform_fee: 2.25,
      commission: 31.49,
      net_revenue: 56.25,
      status: 'pending',
      payment_method: 'Cartão de Crédito',
      stripe_fee: 2.87,
      created_at: '2024-01-20T18:30:00Z'
    },
    {
      id: 'SALE-006',
      product_title: 'Masterclass de Fotografia',
      product_category: 'Design',
      buyer_name: 'Carla Mendes',
      buyer_email: 'carla@email.com',
      producer_name: 'João Fotógrafo',
      producer_email: 'joao@producer.com',
      amount: 159.99,
      platform_fee: 4.00,
      commission: 47.99,
      net_revenue: 108.00,
      affiliate_name: 'Rita Afiliada',
      affiliate_commission: 47.99,
      status: 'completed',
      payment_method: 'Cartão de Crédito',
      stripe_fee: 4.89,
      created_at: '2024-01-20T12:10:00Z'
    }
  ]);

  const totalStats = {
    totalRevenue: allSales.filter(s => s.status === 'completed').reduce((sum, sale) => sum + sale.amount, 0),
    totalSales: allSales.filter(s => s.status === 'completed').length,
    totalPlatformFees: allSales.filter(s => s.status === 'completed').reduce((sum, sale) => sum + sale.platform_fee, 0),
    totalCommissions: allSales.filter(s => s.status === 'completed').reduce((sum, sale) => sum + sale.commission, 0),
    pendingSales: allSales.filter(s => s.status === 'pending').length,
    refundedSales: allSales.filter(s => s.status === 'refunded').length,
    netRevenue: allSales.filter(s => s.status === 'completed').reduce((sum, sale) => sum + sale.net_revenue, 0),
    stripeFees: allSales.filter(s => s.status === 'completed').reduce((sum, sale) => sum + sale.stripe_fee, 0)
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'refunded':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Concluída';
      case 'pending':
        return 'Pendente';
      case 'refunded':
        return 'Reembolsada';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'refunded':
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const filteredSales = allSales.filter(sale => {
    const matchesSearch = sale.product_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.buyer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.producer_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || sale.product_category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const exportSalesReport = () => {
    toast.loading('Gerando relatório completo de vendas...', { duration: 3000 });
    setTimeout(() => {
      toast.success('Relatório de vendas exportado com sucesso!');
    }, 3000);
  };

  // Verificar se tem permissão para ver vendas
  if (!isOwner) {
    return (
      <Card className="p-12 text-center">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <DollarSign className="w-8 h-8 text-red-600 dark:text-red-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Acesso Restrito
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Apenas o proprietário da empresa pode acessar dados completos de vendas
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center"
      >
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-8 h-8 text-green-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Vendas da Empresa
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Visão completa de todas as vendas e transações da plataforma
          </p>
        </div>
        
        <div className="flex space-x-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
            <option value="1y">Último ano</option>
          </select>
          <Button variante="contorno" onClick={exportSalesReport}>
            <Download className="w-4 h-4 mr-2" />
            Exportar Relatório
          </Button>
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas Executivas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Receita Total"
          valor={`€${totalStats.totalRevenue.toLocaleString()}`}
          icone={DollarSign}
          tendencia={{ valor: 18.5, positiva: true }}
          cor="verde"
        />
        <StatsCard
          titulo="Taxa da Plataforma"
          valor={`€${totalStats.totalPlatformFees.toLocaleString()}`}
          icone={Target}
          tendencia={{ valor: 22.3, positiva: true }}
          cor="roxo"
        />
        <StatsCard
          titulo="Total de Vendas"
          valor={totalStats.totalSales.toString()}
          icone={ShoppingCart}
          tendencia={{ valor: 12.8, positiva: true }}
          cor="azul"
        />
        <StatsCard
          titulo="Comissões Pagas"
          valor={`€${totalStats.totalCommissions.toLocaleString()}`}
          icone={Users}
          cor="amarelo"
        />
      </div>

      {/* Métricas Financeiras Detalhadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
              Receita Líquida
            </h3>
            <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
            €{totalStats.netRevenue.toLocaleString()}
          </p>
          <p className="text-sm text-green-700 dark:text-green-300">
            Após comissões e taxas
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200">
              Taxas Stripe
            </h3>
            <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            €{totalStats.stripeFees.toLocaleString()}
          </p>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Custos de processamento
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
              Vendas Pendentes
            </h3>
            <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          </div>
          <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
            {totalStats.pendingSales}
          </p>
          <p className="text-sm text-yellow-700 dark:text-yellow-300">
            Aguardando confirmação
          </p>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 border-red-200 dark:border-red-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-red-800 dark:text-red-200">
              Reembolsos
            </h3>
            <XCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
            {totalStats.refundedSales}
          </p>
          <p className="text-sm text-red-700 dark:text-red-300">
            Este período
          </p>
        </Card>
      </div>

      {/* Gráficos de Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Evolução da Receita (6 meses)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`€${value}`, 'Receita']} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#10B981"
                fillOpacity={1}
                fill="url(#colorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Receita por Categoria
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} €${(value * 2500).toLocaleString()}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`€${(value as number * 2500).toLocaleString()}`, 'Receita']} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Breakdown Financeiro */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          💰 Breakdown Financeiro Completo
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#10B981" name="Receita Bruta" />
            <Bar dataKey="platform_fee" fill="#3B82F6" name="Taxa da Plataforma" />
            <Bar dataKey="commissions" fill="#F59E0B" name="Comissões Pagas" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Filtros Avançados */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar vendas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todos os Status</option>
            <option value="completed">Concluídas</option>
            <option value="pending">Pendentes</option>
            <option value="refunded">Reembolsadas</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todas as Categorias</option>
            <option value="Marketing">Marketing</option>
            <option value="Programação">Programação</option>
            <option value="Design">Design</option>
            <option value="Negócios">Negócios</option>
            <option value="Saúde">Saúde</option>
          </select>

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Filtros Avançados
          </Button>
        </div>
      </Card>

      {/* Tabela Detalhada de Vendas */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Venda
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Produto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Comprador
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Produtor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Valores
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Data
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredSales.map((sale, index) => (
                <motion.tr
                  key={sale.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {sale.id}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {sale.payment_method}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white max-w-xs truncate">
                        {sale.product_title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {sale.product_category}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {sale.buyer_name}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {sale.buyer_email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {sale.producer_name}
                      </div>
                      {sale.affiliate_name && (
                        <div className="text-sm text-purple-600 dark:text-purple-400">
                          Via: {sale.affiliate_name}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <div className="font-medium text-gray-900 dark:text-white">
                        €{sale.amount.toFixed(2)}
                      </div>
                      <div className="text-green-600 dark:text-green-400">
                        Taxa: €{sale.platform_fee.toFixed(2)}
                      </div>
                      <div className="text-blue-600 dark:text-blue-400">
                        Líquido: €{sale.net_revenue.toFixed(2)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getStatusIcon(sale.status)}
                      <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(sale.status)}`}>
                        {getStatusText(sale.status)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    <div>
                      <div>{new Date(sale.created_at).toLocaleDateString()}</div>
                      <div>{new Date(sale.created_at).toLocaleTimeString()}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Button size="sm" variante="fantasma">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variante="fantasma">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Resumo Financeiro Executivo */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          📊 Resumo Financeiro Executivo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
              Receita Bruta Total
            </h4>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              €{totalStats.totalRevenue.toLocaleString()}
            </p>
            <div className="space-y-1 text-sm text-green-700 dark:text-green-300">
              <p>- Taxas Stripe: €{totalStats.stripeFees.toLocaleString()}</p>
              <p>- Comissões: €{totalStats.totalCommissions.toLocaleString()}</p>
              <p className="font-semibold border-t border-green-200 dark:border-green-700 pt-1">
                = Receita Líquida: €{totalStats.netRevenue.toLocaleString()}
              </p>
            </div>
          </div>
          
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Taxa da Plataforma (2.5%)
            </h4>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              €{totalStats.totalPlatformFees.toLocaleString()}
            </p>
            <div className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
              <p>Margem: {((totalStats.totalPlatformFees / totalStats.totalRevenue) * 100).toFixed(1)}%</p>
              <p>Crescimento: +22.3% vs mês anterior</p>
            </div>
          </div>
          
          <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <h4 className="text-lg font-semibold text-purple-800 dark:text-purple-200 mb-2">
              Ticket Médio
            </h4>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              €{(totalStats.totalRevenue / totalStats.totalSales).toFixed(2)}
            </p>
            <div className="space-y-1 text-sm text-purple-700 dark:text-purple-300">
              <p>Conversão: 7.2%</p>
              <p>LTV/CAC: 4.8x</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🏆 Top Produtores (Receita)
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Maria Especialista', revenue: 15600, sales: 156, category: 'Marketing' },
              { name: 'Carlos Programador', revenue: 12200, sales: 244, category: 'Programação' },
              { name: 'Sofia Designer', revenue: 9800, sales: 98, category: 'Design' },
              { name: 'Roberto Consultor', revenue: 7300, sales: 73, category: 'Negócios' }
            ].map((producer, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {producer.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{producer.name}</p>
                    <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                      <span>{producer.sales} vendas</span>
                      <span>•</span>
                      <span>{producer.category}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600 dark:text-green-400">
                    €{producer.revenue.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Taxa: €{(producer.revenue * 0.025).toFixed(0)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Top Afiliados (Conversões)
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Pedro Afiliado', conversions: 45, commission: 1350, products: 8 },
              { name: 'Lucas Afiliado', conversions: 38, commission: 1140, products: 6 },
              { name: 'Rita Afiliada', conversions: 32, commission: 960, products: 5 },
              { name: 'Ana Promotora', conversions: 28, commission: 840, products: 4 }
            ].map((affiliate, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {affiliate.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{affiliate.name}</p>
                    <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                      <span>{affiliate.conversions} conversões</span>
                      <span>•</span>
                      <span>{affiliate.products} produtos</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-purple-600 dark:text-purple-400">
                    €{affiliate.commission.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Comissões pagas
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Análise de Tendências */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          📈 Análise de Tendências e Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
              🚀 Crescimento Acelerado
            </h4>
            <p className="text-sm text-green-700 dark:text-green-300 mb-2">
              Receita cresceu 18.5% este mês. Produtos de Marketing lideram as vendas.
            </p>
            <div className="text-xs text-green-600 dark:text-green-400">
              Recomendação: Investir mais em marketing de produtos desta categoria
            </div>
          </div>
          
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              💡 Oportunidade de Afiliados
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">
              Vendas via afiliados representam 65% do total. ROI muito positivo.
            </p>
            <div className="text-xs text-blue-600 dark:text-blue-400">
              Recomendação: Expandir programa de afiliados
            </div>
          </div>
          
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
              ⚠️ Atenção: Reembolsos
            </h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-2">
              Taxa de reembolso: 2.1%. Dentro da média, mas monitorar produtos específicos.
            </p>
            <div className="text-xs text-yellow-600 dark:text-yellow-400">
              Recomendação: Melhorar descrições de produtos
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};