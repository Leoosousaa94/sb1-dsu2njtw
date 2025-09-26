import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  FileText,
  Eye,
  Share2,
  Target,
  Award,
  ShoppingCart,
  CreditCard,
  Globe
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
import { useAutenticacao } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const salesData = [
  { month: 'Jan', sales: 45, revenue: 4500, users: 120, products: 15 },
  { month: 'Fev', sales: 52, revenue: 5200, users: 145, products: 18 },
  { month: 'Mar', sales: 48, revenue: 4800, users: 138, products: 22 },
  { month: 'Abr', sales: 61, revenue: 6100, users: 165, products: 25 },
  { month: 'Mai', sales: 58, revenue: 5800, users: 158, products: 28 },
  { month: 'Jun', sales: 67, revenue: 6700, users: 182, products: 32 },
];

const categoryData = [
  { name: 'Marketing', value: 35, color: '#3B82F6', revenue: 15400 },
  { name: 'Programação', value: 25, color: '#10B981', revenue: 12200 },
  { name: 'Design', value: 20, color: '#F59E0B', revenue: 9800 },
  { name: 'Negócios', value: 15, color: '#EF4444', revenue: 7300 },
  { name: 'Outros', value: 5, color: '#8B5CF6', revenue: 2100 },
];

const topProducts = [
  { name: 'Curso de Marketing Digital', sales: 156, revenue: 15600, rating: 4.8 },
  { name: 'E-book JavaScript', sales: 89, revenue: 4450, rating: 4.6 },
  { name: 'Guia de Fitness', sales: 203, revenue: 16240, rating: 4.9 },
  { name: 'Curso de Design', sales: 67, revenue: 6700, rating: 4.5 },
  { name: 'Podcast Empreendedorismo', sales: 134, revenue: 8040, rating: 4.7 },
];

const topProducers = [
  { name: 'João Silva', products: 8, sales: 342, revenue: 34200, rating: 4.8 },
  { name: 'Maria Santos', products: 5, sales: 289, revenue: 28900, rating: 4.9 },
  { name: 'Pedro Costa', products: 12, sales: 456, revenue: 45600, rating: 4.7 },
  { name: 'Ana Oliveira', products: 6, sales: 234, revenue: 23400, rating: 4.6 },
];

export const ReportsPage: React.FC = () => {
  const { usuario } = useAutenticacao();
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const [selectedReport, setSelectedReport] = useState('overview');

  const platformStats = {
    totalRevenue: 331000,
    totalSales: 2340,
    totalUsers: 8950,
    totalProducts: 1234,
    conversionRate: 7.2,
    averageOrderValue: 141.45,
    monthlyGrowth: 18.5,
    churnRate: 2.1
  };

  // Verificar se é super-admin para mostrar dados financeiros
  const canViewFinancials = usuario?.papel === 'super-admin' && usuario?.is_owner;

  const reportTypes = [
    { id: 'overview', name: 'Visão Geral', icon: BarChart3 },
    { id: 'sales', name: 'Vendas', icon: DollarSign },
    { id: 'users', name: 'Usuários', icon: Users },
    { id: 'products', name: 'Produtos', icon: ShoppingCart },
    { id: 'affiliates', name: 'Afiliados', icon: Target },
    ...(canViewFinancials ? [{ id: 'financial', name: 'Financeiro', icon: CreditCard }] : [])
  ];

  const generateReport = (type: string) => {
    toast.loading(`Gerando relatório de ${type}...`, { duration: 2000 });
    setTimeout(() => {
      toast.success(`Relatório de ${type} gerado com sucesso!`);
    }, 2000);
  };

  const renderReportContent = () => {
    switch (selectedReport) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Métricas Principais */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {canViewFinancials && (
                <StatsCard
                  titulo="Receita Total"
                  valor={`€${platformStats.totalRevenue.toLocaleString()}`}
                  icone={DollarSign}
                  tendencia={{ valor: platformStats.monthlyGrowth, positiva: true }}
                  cor="verde"
                />
              )}
              <StatsCard
                titulo="Total de Vendas"
                valor={platformStats.totalSales.toLocaleString()}
                icone={ShoppingCart}
                tendencia={{ valor: 12.3, positiva: true }}
                cor="azul"
              />
              <StatsCard
                titulo="Usuários Ativos"
                valor={platformStats.totalUsers.toLocaleString()}
                icone={Users}
                tendencia={{ valor: 15.8, positiva: true }}
                cor="roxo"
              />
              <StatsCard
                titulo="Taxa de Conversão"
                valor={`${platformStats.conversionRate}%`}
                icone={TrendingUp}
                tendencia={{ valor: -0.5, positiva: false }}
                cor="amarelo"
              />
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {canViewFinancials && (
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Tendência de Receita (6 meses)
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`€${value}`, 'Receita']} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#3B82F6"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>
              )}

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Distribuição por Categoria
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </div>
          </div>
        );

      case 'sales':
        if (!canViewFinancials) {
          return (
            <Card className="p-12 text-center">
              <DollarSign className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Acesso Restrito
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Apenas o proprietário da empresa pode acessar relatórios de vendas
              </p>
            </Card>
          );
        }
        return (
          <div className="space-y-8">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Vendas por Mês
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Top 5 Produtos Mais Vendidos
              </h3>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span>{product.sales} vendas</span>
                          <span>•</span>
                          <div className="flex items-center">
                            <Award className="w-3 h-3 mr-1" />
                            <span>{product.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {canViewFinancials && (
                      <span className="text-green-600 dark:text-green-400 font-semibold">
                        €{product.revenue.toLocaleString()}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'financial':
        if (!canViewFinancials) {
          return (
            <Card className="p-12 text-center">
              <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Acesso Restrito
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Apenas o proprietário da empresa pode acessar relatórios financeiros
              </p>
            </Card>
          );
        }
        return (
          <Card className="p-12 text-center">
            <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Relatório Financeiro
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Relatório financeiro detalhado estará disponível em breve
            </p>
          </Card>
        );

      case 'users':
        return (
          <div className="space-y-8">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Crescimento de Usuários
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Top Produtores
              </h3>
              <div className="space-y-4">
                {topProducers.map((producer, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {producer.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{producer.name}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                          <span>{producer.products} produtos</span>
                          <span>•</span>
                          <span>{producer.sales} vendas</span>
                          <span>•</span>
                          <div className="flex items-center">
                            <Award className="w-3 h-3 mr-1" />
                            <span>{producer.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {canViewFinancials && (
                      <span className="text-green-600 dark:text-green-400 font-semibold">
                        €{producer.revenue.toLocaleString()}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      default:
        return (
          <Card className="p-12 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Relatório em Desenvolvimento
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Este tipo de relatório estará disponível em breve
            </p>
          </Card>
        );
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Relatórios e Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Análises detalhadas e relatórios executivos da plataforma
          </p>
        </div>
        
        <div className="flex space-x-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="6m">Últimos 6 meses</option>
            <option value="1y">Último ano</option>
          </select>
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno" onClick={() => generateReport('completo')}>
            <Download className="w-4 h-4 mr-2" />
            Exportar Tudo
          </Button>
        </div>
      </motion.div>

      {/* Navegação de Relatórios */}
      <Card className="p-6">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {reportTypes.map((report) => (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  selectedReport === report.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <report.icon className="w-4 h-4 mr-2" />
                {report.name}
              </button>
            ))}
          </nav>
        </div>

        {renderReportContent()}
      </Card>

      {/* Ações Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button 
          variante="contorno" 
          className="justify-start h-auto p-4"
          onClick={() => canViewFinancials ? generateReport('vendas') : toast.error('Acesso restrito ao proprietário')}
        >
          <div className="flex items-center space-x-3">
            <DollarSign className="w-6 h-6 text-green-600" />
            <div className="text-left">
              <p className="font-medium">Relatório de Vendas</p>
              <p className="text-sm text-gray-500">
                {canViewFinancials ? 'Análise completa de vendas' : 'Acesso restrito'}
              </p>
            </div>
          </div>
        </Button>

        <Button 
          variante="contorno" 
          className="justify-start h-auto p-4"
          onClick={() => generateReport('usuarios')}
        >
          <div className="flex items-center space-x-3">
            <Users className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="font-medium">Relatório de Usuários</p>
              <p className="text-sm text-gray-500">Crescimento e engajamento</p>
            </div>
          </div>
        </Button>

        <Button 
          variante="contorno" 
          className="justify-start h-auto p-4"
          onClick={() => generateReport('produtos')}
        >
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 text-purple-600" />
            <div className="text-left">
              <p className="font-medium">Relatório de Produtos</p>
              <p className="text-sm text-gray-500">Performance de produtos</p>
            </div>
          </div>
        </Button>

        <Button 
          variante="contorno" 
          className="justify-start h-auto p-4"
          onClick={() => canViewFinancials ? generateReport('financeiro') : toast.error('Acesso restrito ao proprietário')}
        >
          <div className="flex items-center space-x-3">
            <CreditCard className="w-6 h-6 text-yellow-600" />
            <div className="text-left">
              <p className="font-medium">Relatório Financeiro</p>
              <p className="text-sm text-gray-500">
                {canViewFinancials ? 'Análise financeira detalhada' : 'Acesso restrito'}
              </p>
            </div>
          </div>
        </Button>
      </div>
    </div>
  );
};