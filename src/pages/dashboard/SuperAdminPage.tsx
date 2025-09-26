import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  Shield,
  Database,
  Users,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Activity,
  Server,
  Lock,
  Eye,
  Download,
  RefreshCw,
  Settings,
  BarChart3,
  Globe,
  Zap,
  Crown,
  FileText,
  Mail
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
  Cell
} from 'recharts';
import toast from 'react-hot-toast';

const revenueData = [
  { month: 'Jan', revenue: 45000, users: 1200, transactions: 890 },
  { month: 'Fev', revenue: 52000, users: 1450, transactions: 1020 },
  { month: 'Mar', revenue: 48000, users: 1380, transactions: 950 },
  { month: 'Abr', revenue: 61000, users: 1650, transactions: 1180 },
  { month: 'Mai', revenue: 58000, users: 1580, transactions: 1100 },
  { month: 'Jun', revenue: 67000, users: 1820, transactions: 1350 },
];

const userDistribution = [
  { name: 'Compradores', value: 65, color: '#10B981' },
  { name: 'Produtores', value: 20, color: '#3B82F6' },
  { name: 'Afiliados', value: 12, color: '#8B5CF6' },
  { name: 'Admins', value: 3, color: '#F59E0B' },
];

export const SuperAdminPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [systemStatus, setSystemStatus] = useState({
    database: 'online',
    payments: 'online',
    storage: 'online',
    email: 'warning'
  });

  const companyStats = {
    totalRevenue: 331000,
    totalUsers: 8950,
    totalTransactions: 6490,
    platformFee: 82750, // 25% da receita total
    monthlyGrowth: 18.5,
    activeProducts: 2340,
    totalCommissions: 165500
  };

  const handleSystemAction = (action: string) => {
    toast.loading(`Executando ${action}...`, { duration: 2000 });
    setTimeout(() => {
      toast.success(`${action} executado com sucesso!`);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'offline':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'warning':
        return 'Atenção';
      case 'offline':
        return 'Offline';
      default:
        return 'Desconhecido';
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
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-8 h-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Controle da Empresa
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Painel executivo com controle total da plataforma Avyra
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
            <option value="90d">Últimos 90 dias</option>
            <option value="1y">Último ano</option>
          </select>
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Relatório Executivo
          </Button>
        </div>
      </motion.div>

      {/* Alertas Críticos */}
      <Card className="p-6 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-red-600" />
            <div>
              <h3 className="font-semibold text-red-800 dark:text-red-200">
                Atenção: Sistema de Email com Problemas
              </h3>
              <p className="text-sm text-red-700 dark:text-red-300">
                Alguns emails podem não estar sendo entregues. Verificar configurações SMTP.
              </p>
            </div>
          </div>
          <Button size="sm" variante="perigo">
            Resolver Agora
          </Button>
        </div>
      </Card>

      {/* Estatísticas Executivas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Receita Total"
          valor={`€${companyStats.totalRevenue.toLocaleString()}`}
          icone={DollarSign}
          tendencia={{ valor: companyStats.monthlyGrowth, positiva: true }}
          cor="verde"
        />
        <StatsCard
          titulo="Taxa da Plataforma"
          valor={`€${companyStats.platformFee.toLocaleString()}`}
          icone={Crown}
          tendencia={{ valor: 22.3, positiva: true }}
          cor="roxo"
        />
        <StatsCard
          titulo="Usuários Totais"
          valor={companyStats.totalUsers.toLocaleString()}
          icone={Users}
          tendencia={{ valor: 15.8, positiva: true }}
          cor="azul"
        />
        <StatsCard
          titulo="Transações"
          valor={companyStats.totalTransactions.toLocaleString()}
          icone={BarChart3}
          tendencia={{ valor: 28.4, positiva: true }}
          cor="amarelo"
        />
      </div>

      {/* Status do Sistema */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Status dos Sistemas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Database className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">Base de Dados</span>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(systemStatus.database)}`}>
              {getStatusText(systemStatus.database)}
            </span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">Pagamentos</span>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(systemStatus.payments)}`}>
              {getStatusText(systemStatus.payments)}
            </span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Server className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">Armazenamento</span>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(systemStatus.storage)}`}>
              {getStatusText(systemStatus.storage)}
            </span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">Email</span>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(systemStatus.email)}`}>
              {getStatusText(systemStatus.email)}
            </span>
          </div>
        </div>
      </Card>

      {/* Gráficos Executivos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Receita da Empresa (6 meses)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`€${value}`, 'Receita']} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Distribuição de Usuários
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Ações Administrativas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Ações do Sistema
          </h3>
          <div className="space-y-3">
            <Button 
              className="w-full justify-start" 
              variante="contorno"
              onClick={() => handleSystemAction('Backup da Base de Dados')}
            >
              <Database className="w-4 h-4 mr-2" />
              Fazer Backup da Base de Dados
            </Button>
            <Button 
              className="w-full justify-start" 
              variante="contorno"
              onClick={() => handleSystemAction('Limpeza de Cache')}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Limpar Cache do Sistema
            </Button>
            <Button 
              className="w-full justify-start" 
              variante="contorno"
              onClick={() => handleSystemAction('Verificação de Segurança')}
            >
              <Lock className="w-4 h-4 mr-2" />
              Executar Verificação de Segurança
            </Button>
            <Button 
              className="w-full justify-start" 
              variante="contorno"
              onClick={() => handleSystemAction('Relatório de Auditoria')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Gerar Relatório de Auditoria
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Métricas de Negócio
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-gray-600 dark:text-gray-400">Taxa de Conversão</span>
              <span className="font-semibold text-gray-900 dark:text-white">7.2%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-gray-600 dark:text-gray-400">Ticket Médio</span>
              <span className="font-semibold text-gray-900 dark:text-white">€51.00</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-gray-600 dark:text-gray-400">Churn Rate</span>
              <span className="font-semibold text-red-600 dark:text-red-400">2.1%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-gray-600 dark:text-gray-400">LTV/CAC</span>
              <span className="font-semibold text-green-600 dark:text-green-400">4.8x</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Resumo Financeiro */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Resumo Financeiro da Empresa
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
              Receita Bruta
            </h4>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              €{companyStats.totalRevenue.toLocaleString()}
            </p>
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              +{companyStats.monthlyGrowth}% este mês
            </p>
          </div>
          
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Taxa da Plataforma
            </h4>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              €{companyStats.platformFee.toLocaleString()}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              25% da receita total
            </p>
          </div>
          
          <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-purple-800 dark:text-purple-200 mb-2">
              Comissões Pagas
            </h4>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              €{companyStats.totalCommissions.toLocaleString()}
            </p>
            <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
              50% da receita total
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};