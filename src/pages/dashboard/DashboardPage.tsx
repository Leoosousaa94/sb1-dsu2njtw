import React from 'react';
import { useState, useEffect } from 'react';
import { useAutenticacao } from '../../contexts/AuthContext';
import { useAchievements } from '../../hooks/useAchievements';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { AchievementsCard } from '../../components/dashboard/AchievementsCard';
import { AchievementsModal } from '../../components/dashboard/AchievementsModal';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, Package, Users, TrendingUp, Eye, Download, Share2, Award, Crown, TriangleAlert as AlertTriangle, FileText, Tag, Sparkles, Target, ChartBar as BarChart3, Trophy, Gift } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const dadosVendas = [
  { mes: 'Jan', vendas: 12, receita: 1200 },
  { mes: 'Fev', vendas: 19, receita: 1900 },
  { mes: 'Mar', vendas: 25, receita: 2500 },
  { mes: 'Abr', vendas: 31, receita: 3100 },
  { mes: 'Mai', vendas: 28, receita: 2800 },
  { mes: 'Jun', vendas: 35, receita: 3500 },
];

export const PaginaPainel: React.FC = () => {
  const { usuario, assinatura } = useAutenticacao();
  const { userProgress, loading: achievementsLoading, getNextAchievement, getTierInfo } = useAchievements();
  const [loading, setLoading] = useState(true);
  const [showAchievements, setShowAchievements] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const renderizarConteudoPainel = () => {
    if (!usuario) {
      return <div>Acesso negado</div>;
    }

    switch (usuario?.papel) {
      case 'super-admin':
        return usuario.is_owner ? <PainelSuperAdmin /> : <PainelAdmin />;
      case 'admin':
        return <PainelAdmin />;
      case 'produtor':
        return <PainelProdutor />;
      case 'afiliado':
        return <PainelAfiliado />;
      case 'comprador':
        return <PainelComprador />;
      default:
        return <div>Papel de usuário não reconhecido</div>;
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 dark:bg-dark-700 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded w-1/2 mb-8"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse bg-slate-200 dark:bg-dark-700 rounded-2xl p-6 h-32"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Sistema de Conquistas - APENAS para Produtores e Afiliados */}
      {userProgress && usuario && ['produtor', 'afiliado'].includes(usuario.papel) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white shadow-glow"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Bem-vindo, {usuario?.nome}!
              </h1>
              <p className="text-emerald-100">
                Continue crescendo e desbloqueie novas conquistas
              </p>
            </div>
          </div>
          
          {assinatura && (usuario?.papel === 'produtor' || usuario?.papel === 'afiliado') && (
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Crown className="w-5 h-5 text-amber-300" />
                  <span className="font-semibold text-white">
                    {assinatura.plano.nome} - Taxa: {assinatura.plano.taxaComissao}%
                  </span>
                </div>
                {assinatura.plano.id === 'gratuito' && (
                  <Link to="/planos">
                    <Button size="sm" className="bg-white text-emerald-600 hover:bg-emerald-50">
                      Upgrade
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Sistema de Conquistas - Apenas para Produtores e Afiliados */}
      {userProgress && ['produtor', 'afiliado'].includes(usuario?.papel || '') && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AchievementsCard
            userProgress={userProgress}
            onViewAll={() => setShowAchievements(true)}
          />
        </motion.div>
      )}

      {renderizarConteudoPainel()}
        <AchievementsModal
          isOpen={showAchievements}
          onClose={() => setShowAchievements(false)}
          userProgress={userProgress}
        />
    </div>
  );
};

const PainelSuperAdmin: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        titulo="Receita Total"
        valor="€331.000"
        icone={DollarSign}
        tendencia={{ valor: 18.5, positiva: true }}
        cor="verde"
      />
      <StatsCard
        titulo="Usuários"
        valor="8.950"
        icone={Users}
        tendencia={{ valor: 15.8, positiva: true }}
        cor="azul"
      />
      <StatsCard
        titulo="Taxa Plataforma"
        valor="€82.750"
        icone={Crown}
        tendencia={{ valor: 22.3, positiva: true }}
        cor="amarelo"
      />
      <StatsCard
        titulo="Transações"
        valor="6.490"
        icone={TrendingUp}
        tendencia={{ valor: 28.4, positiva: true }}
        cor="roxo"
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Receita da Empresa
        </h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dadosVendas}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => [`€${value}`, 'Receita']} />
              <Line
                type="monotone"
                dataKey="receita"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Ações Executivas
        </h3>
        <div className="space-y-3">
          <Link to="/dashboard/super-admin">
            <Button className="w-full justify-start bg-gradient-to-r from-amber-500 to-orange-600 text-white">
              <Crown className="w-4 h-4 mr-2" />
              Controle Total
            </Button>
          </Link>
          <Link to="/dashboard/sistema">
            <Button className="w-full justify-start" variante="contorno">
              <Package className="w-4 h-4 mr-2" />
              Sistema
            </Button>
          </Link>
          <Link to="/dashboard/levantamentos">
            <Button className="w-full justify-start" variante="contorno">
              <DollarSign className="w-4 h-4 mr-2" />
              Levantamentos
            </Button>
          </Link>
          <Link to="/dashboard/seguranca">
            <Button className="w-full justify-start" variante="contorno">
              <Eye className="w-4 h-4 mr-2" />
              Segurança
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  </div>
);

const PainelAdmin: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        titulo="Usuários Ativos"
        valor="5.678"
        icone={Users}
        tendencia={{ valor: 15.3, positiva: true }}
        cor="azul"
      />
      <StatsCard
        titulo="Produtos"
        valor="1.234"
        icone={Package}
        tendencia={{ valor: 8.2, positiva: true }}
        cor="verde"
      />
      <StatsCard
        titulo="Moderação"
        valor="892"
        icone={Eye}
        tendencia={{ valor: 12.1, positiva: true }}
        cor="roxo"
      />
      <StatsCard
        titulo="Suporte"
        valor="23"
        icone={Users}
        tendencia={{ valor: -8.5, positiva: true }}
        cor="amarelo"
      />
    </div>

    <Card className="p-6">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Ações Administrativas
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/dashboard/usuarios">
          <Button className="w-full justify-start" variante="contorno">
            <Users className="w-4 h-4 mr-2" />
            Gestão de Usuários
          </Button>
        </Link>
        <Link to="/dashboard/content-management">
          <Button className="w-full justify-start" variante="contorno">
            <FileText className="w-4 h-4 mr-2" />
            Gestão de Conteúdo
          </Button>
        </Link>
        <Link to="/dashboard/support">
          <Button className="w-full justify-start" variante="contorno">
            <Users className="w-4 h-4 mr-2" />
            Centro de Suporte
          </Button>
        </Link>
        <Link to="/dashboard/moderation">
          <Button className="w-full justify-start" variante="contorno">
            <AlertTriangle className="w-4 h-4 mr-2" />
            Moderação
          </Button>
        </Link>
      </div>
    </Card>
  </div>
);

const PainelProdutor: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        titulo="Receita"
        valor="€12.450"
        icone={DollarSign}
        tendencia={{ valor: 18.5, positiva: true }}
        cor="verde"
      />
      <StatsCard
        titulo="Produtos"
        valor="8"
        icone={Package}
        cor="azul"
      />
      <StatsCard
        titulo="Vendas"
        valor="342"
        icone={TrendingUp}
        tendencia={{ valor: 25.3, positiva: true }}
        cor="roxo"
      />
      <StatsCard
        titulo="Afiliados"
        valor="24"
        icone={Users}
        cor="amarelo"
      />
    </div>

    {/* Próxima Meta */}
    <Card className="p-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Target className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              Próxima Meta: Vendedor Bronze
            </h3>
            <p className="text-purple-100">
              Faltam €87.550 para €100K em vendas
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">12%</p>
          <p className="text-purple-100 text-sm">Progresso</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="bg-white h-2 rounded-full" style={{ width: '12%' }}></div>
        </div>
      </div>
    </Card>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Performance de Vendas
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dadosVendas}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="mes" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="receita"
                  stroke="#10B981"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
          Ações Rápidas
        </h3>
        <div className="space-y-3">
          <Link to="/dashboard/produtos">
            <Button className="w-full justify-start" variante="contorno">
              <Package className="w-4 h-4 mr-2" />
              Meus Produtos
            </Button>
          </Link>
          <Link to="/dashboard/afiliados">
            <Button className="w-full justify-start" variante="contorno">
              <Users className="w-4 h-4 mr-2" />
              Afiliados
            </Button>
          </Link>
          <Link to="/dashboard/saques">
            <Button className="w-full justify-start" variante="contorno">
              <DollarSign className="w-4 h-4 mr-2" />
              Saques
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  </div>
);

const PainelAfiliado: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        titulo="Links"
        valor="12"
        icone={Users}
        cor="azul"
      />
      <StatsCard
        titulo="Comissões"
        valor="€1.450"
        icone={DollarSign}
        tendencia={{ valor: 22.3, positiva: true }}
        cor="verde"
      />
      <StatsCard
        titulo="Conversões"
        valor="89"
        icone={TrendingUp}
        tendencia={{ valor: 15.8, positiva: true }}
        cor="roxo"
      />
      <StatsCard
        titulo="Taxa Conversão"
        valor="7.2%"
        icone={Award}
        cor="amarelo"
      />
    </div>

    {/* Meta do Afiliado */}
    <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              Meta Afiliado: €100K em Comissões
            </h3>
            <p className="text-emerald-100">
              Faltam €98.550 para o Tier Bronze
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">1.5%</p>
          <p className="text-emerald-100 text-sm">Progresso</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="bg-white h-2 rounded-full" style={{ width: '1.5%' }}></div>
        </div>
      </div>
    </Card>

    <Card className="p-6">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Ações Rápidas
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/dashboard/afiliados">
          <Button className="w-full justify-start" variante="contorno">
            <Users className="w-4 h-4 mr-2" />
            Meus Links
          </Button>
        </Link>
        <Link to="/produtos">
          <Button className="w-full justify-start" variante="contorno">
            <Package className="w-4 h-4 mr-2" />
            Explorar Produtos
          </Button>
        </Link>
        <Link to="/dashboard/saques">
          <Button className="w-full justify-start" variante="contorno">
            <DollarSign className="w-4 h-4 mr-2" />
            Saques
          </Button>
        </Link>
        <Link to="/dashboard/analises">
          <Button className="w-full justify-start" variante="contorno">
            <BarChart3 className="w-4 h-4 mr-2" />
            Análises
          </Button>
        </Link>
      </div>
    </Card>
  </div>
);

const PainelComprador: React.FC = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        titulo="Produtos"
        valor="12"
        icone={Package}
        cor="azul"
      />
      <StatsCard
        titulo="Gasto Total"
        valor="€890"
        icone={DollarSign}
        cor="verde"
      />
      <StatsCard
        titulo="Downloads"
        valor="156"
        icone={Download}
        cor="roxo"
      />
      <StatsCard
        titulo="Avaliações"
        valor="8"
        icone={Award}
        cor="amarelo"
      />
    </div>

    {/* Programa de Fidelidade para Compradores - SEM sistema de conquistas */}
    <Card className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Gift className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              Programa de Fidelidade VIP
            </h3>
            <p className="text-blue-100">
              Quanto mais compra, maiores os descontos
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">€890</p>
          <p className="text-blue-100 text-sm">Gasto total</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm font-bold">€1.000</p>
          <p className="text-xs text-blue-100">5% desconto</p>
        </div>
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm font-bold">€2.500</p>
          <p className="text-xs text-blue-100">10% desconto</p>
        </div>
        <div className="bg-white/10 rounded-lg p-3">
          <p className="text-sm font-bold">€5.000</p>
          <p className="text-xs text-blue-100">15% desconto</p>
        </div>
      </div>
    </Card>

    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Biblioteca
        </h3>
        <Link to="/dashboard/biblioteca">
          <Button variante="contorno" size="sm">
            Ver Todos
          </Button>
        </Link>
      </div>
      
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-slate-100 dark:bg-dark-800 rounded-xl">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-semibold">P{i}</span>
              </div>
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Produto Digital {i}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Comprado há 2 dias</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variante="contorno" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Baixar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);