import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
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
import {
  TrendingUp,
  DollarSign,
  Users,
  Eye,
  ShoppingCart,
  Calendar,
  Download,
  Filter
} from 'lucide-react';

const salesData = [
  { month: 'Jan', sales: 12, revenue: 1200, visitors: 2400 },
  { month: 'Fev', sales: 19, revenue: 1900, visitors: 3200 },
  { month: 'Mar', sales: 25, revenue: 2500, visitors: 2800 },
  { month: 'Abr', sales: 31, revenue: 3100, visitors: 4100 },
  { month: 'Mai', sales: 28, revenue: 2800, visitors: 3800 },
  { month: 'Jun', sales: 35, revenue: 3500, visitors: 4500 },
];

const categoryData = [
  { name: 'Marketing', value: 35, color: '#3B82F6' },
  { name: 'Programação', value: 25, color: '#8B5CF6' },
  { name: 'Design', value: 20, color: '#10B981' },
  { name: 'Negócios', value: 15, color: '#F59E0B' },
  { name: 'Outros', value: 5, color: '#EF4444' },
];

const topProducts = [
  { name: 'Curso de Marketing Digital', sales: 156, revenue: 15600 },
  { name: 'E-book JavaScript', sales: 89, revenue: 4450 },
  { name: 'Guia de Fitness', sales: 203, revenue: 16240 },
  { name: 'Curso de Design', sales: 67, revenue: 6700 },
];

export const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('6m');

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
            Análises e Relatórios
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Acompanhe o desempenho detalhado do seu negócio
          </p>
        </div>
        
        <div className="flex space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="6m">Últimos 6 meses</option>
            <option value="1y">Último ano</option>
          </select>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Receita Total"
          valor="€45.231"
          icone={DollarSign}
          tendencia={{ valor: 12.5, positiva: true }}
          cor="verde"
        />
        <StatsCard
          titulo="Total de Vendas"
          valor="1.234"
          icone={ShoppingCart}
          tendencia={{ valor: 8.2, positiva: true }}
          cor="azul"
        />
        <StatsCard
          titulo="Visitantes"
          valor="15.678"
          icone={Eye}
          tendencia={{ valor: 15.3, positiva: true }}
          cor="roxo"
        />
        <StatsCard
          titulo="Taxa de Conversão"
          valor="3.24%"
          icone={TrendingUp}
          tendencia={{ valor: -2.1, positiva: false }}
          cor="amarelo"
        />
      </div>

      {/* Gráficos Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tendência de Receita */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Tendência de Receita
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
              <Tooltip />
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

        {/* Vendas por Categoria */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Vendas por Categoria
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

      {/* Comparação Mensal */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Comparação Mensal - Vendas vs Visitantes
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Bar yAxisId="left" dataKey="sales" fill="#3B82F6" name="Vendas" />
            <Bar yAxisId="right" dataKey="visitors" fill="#8B5CF6" name="Visitantes" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Produtos com Melhor Desempenho */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Produtos com Melhor Desempenho
          </h3>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{product.sales} vendas</p>
                </div>
                <span className="text-green-600 dark:text-green-400 font-semibold">
                  €{product.revenue.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Métricas de Conversão */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Funil de Conversão
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Visitantes</span>
              <span className="font-semibold text-gray-900 dark:text-white">15.678</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Visualizações de Produto</span>
              <span className="font-semibold text-gray-900 dark:text-white">8.234</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-purple-600 h-2 rounded-full" style={{ width: '52%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Adicionado ao Carrinho</span>
              <span className="font-semibold text-gray-900 dark:text-white">2.456</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '16%' }}></div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Compras Finalizadas</span>
              <span className="font-semibold text-gray-900 dark:text-white">1.234</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '8%' }}></div>
            </div>
          </div>
        </Card>
      </div>

      {/* Insights e Recomendações */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          💡 Insights e Recomendações
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
              📈 Crescimento Positivo
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Suas vendas aumentaram 12.5% no último mês. Continue investindo em marketing.
            </p>
          </div>
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
              ⚠️ Taxa de Conversão
            </h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              A taxa de conversão diminuiu 2.1%. Considere otimizar suas páginas de produto.
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
              🎯 Oportunidade
            </h4>
            <p className="text-sm text-green-700 dark:text-green-300">
              Produtos de Marketing têm alta demanda. Considere criar mais conteúdo nesta categoria.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};