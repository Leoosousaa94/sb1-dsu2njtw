import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  Flag,
  AlertTriangle,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  MessageSquare,
  User,
  Clock,
  Shield,
  Search,
  Filter,
  RefreshCw,
  Download,
  Mail,
  Phone,
  FileText,
  Image,
  Video,
  Trash2,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Report {
  id: string;
  type: 'inappropriate_content' | 'spam' | 'copyright' | 'fraud' | 'harassment' | 'other';
  target_type: 'product' | 'user' | 'review' | 'comment';
  target_id: string;
  target_title: string;
  reporter_name: string;
  reporter_email: string;
  reported_user: string;
  reason: string;
  description: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  created_at: string;
  updated_at: string;
  admin_notes?: string;
  evidence_urls?: string[];
}

export const ModerationPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  // Dados simulados de denúncias
  const [reports, setReports] = useState<Report[]>([
    {
      id: '1',
      type: 'inappropriate_content',
      target_type: 'product',
      target_id: 'prod_123',
      target_title: 'Curso de Marketing Questionável',
      reporter_name: 'João Silva',
      reporter_email: 'joao@email.com',
      reported_user: 'Pedro Vendedor',
      reason: 'Conteúdo enganoso',
      description: 'O produto promete resultados irreais e usa táticas de marketing enganosas.',
      status: 'pending',
      priority: 'high',
      created_at: '2024-01-20T14:30:00Z',
      updated_at: '2024-01-20T14:30:00Z',
      evidence_urls: ['https://example.com/screenshot1.png']
    },
    {
      id: '2',
      type: 'spam',
      target_type: 'user',
      target_id: 'user_456',
      target_title: 'Perfil de Usuário Spam',
      reporter_name: 'Maria Santos',
      reporter_email: 'maria@email.com',
      reported_user: 'Spammer Bot',
      reason: 'Spam em comentários',
      description: 'Usuário está enviando spam em todos os produtos e comentários.',
      status: 'investigating',
      priority: 'medium',
      created_at: '2024-01-19T16:45:00Z',
      updated_at: '2024-01-20T09:15:00Z',
      admin_notes: 'Verificando padrão de comportamento'
    },
    {
      id: '3',
      type: 'copyright',
      target_type: 'product',
      target_id: 'prod_789',
      target_title: 'E-book Copiado',
      reporter_name: 'Ana Costa',
      reporter_email: 'ana@email.com',
      reported_user: 'Copiador Malicioso',
      reason: 'Violação de direitos autorais',
      description: 'Este e-book é uma cópia exata do meu trabalho publicado em 2023.',
      status: 'resolved',
      priority: 'urgent',
      created_at: '2024-01-18T11:20:00Z',
      updated_at: '2024-01-19T14:30:00Z',
      admin_notes: 'Produto removido e usuário suspenso'
    },
    {
      id: '4',
      type: 'fraud',
      target_type: 'user',
      target_id: 'user_999',
      target_title: 'Atividade Fraudulenta',
      reporter_name: 'Carlos Lima',
      reporter_email: 'carlos@email.com',
      reported_user: 'Fraudador Suspeito',
      reason: 'Tentativa de fraude',
      description: 'Usuário está tentando vender produtos que não possui e usando identidade falsa.',
      status: 'dismissed',
      priority: 'low',
      created_at: '2024-01-17T08:30:00Z',
      updated_at: '2024-01-18T12:45:00Z',
      admin_notes: 'Falso alarme - verificação concluída'
    }
  ]);

  const moderationStats = {
    totalReports: reports.length,
    pendingReports: reports.filter(r => r.status === 'pending').length,
    urgentReports: reports.filter(r => r.priority === 'urgent').length,
    resolvedToday: reports.filter(r => r.status === 'resolved' && 
      new Date(r.updated_at).toDateString() === new Date().toDateString()).length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'investigating':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'resolved':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'dismissed':
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'inappropriate_content':
        return <AlertTriangle className="w-4 h-4" />;
      case 'spam':
        return <Ban className="w-4 h-4" />;
      case 'copyright':
        return <Shield className="w-4 h-4" />;
      case 'fraud':
        return <XCircle className="w-4 h-4" />;
      case 'harassment':
        return <User className="w-4 h-4" />;
      default:
        return <Flag className="w-4 h-4" />;
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.target_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reporter_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reported_user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || report.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || report.priority === priorityFilter;
    return matchesSearch && matchesType && matchesStatus && matchesPriority;
  });

  const handleResolveReport = (reportId: string, action: 'resolve' | 'dismiss') => {
    const notes = prompt(`Notas administrativas para ${action === 'resolve' ? 'resolução' : 'dismissão'}:`);
    if (notes) {
      setReports(prev => prev.map(report => 
        report.id === reportId 
          ? { 
              ...report, 
              status: action === 'resolve' ? 'resolved' : 'dismissed',
              updated_at: new Date().toISOString(),
              admin_notes: notes
            }
          : report
      ));
      toast.success(`Denúncia ${action === 'resolve' ? 'resolvida' : 'dismissada'} com sucesso!`);
    }
  };

  const handleInvestigate = (reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'investigating', updated_at: new Date().toISOString() }
        : report
    ));
    toast.success('Investigação iniciada!');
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
            Centro de Moderação
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie denúncias e mantenha a qualidade da plataforma
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Relatório de Moderação
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Total de Denúncias"
          valor={moderationStats.totalReports.toString()}
          icone={Flag}
          cor="azul"
        />
        <StatsCard
          titulo="Pendentes"
          valor={moderationStats.pendingReports.toString()}
          icone={Clock}
          cor="amarelo"
        />
        <StatsCard
          titulo="Urgentes"
          valor={moderationStats.urgentReports.toString()}
          icone={AlertTriangle}
          cor="vermelho"
        />
        <StatsCard
          titulo="Resolvidas Hoje"
          valor={moderationStats.resolvedToday.toString()}
          icone={CheckCircle}
          cor="verde"
        />
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar denúncias..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todos os Tipos</option>
            <option value="inappropriate_content">Conteúdo Inapropriado</option>
            <option value="spam">Spam</option>
            <option value="copyright">Direitos Autorais</option>
            <option value="fraud">Fraude</option>
            <option value="harassment">Assédio</option>
            <option value="other">Outros</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todos os Status</option>
            <option value="pending">Pendente</option>
            <option value="investigating">Investigando</option>
            <option value="resolved">Resolvido</option>
            <option value="dismissed">Dismissado</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todas as Prioridades</option>
            <option value="urgent">Urgente</option>
            <option value="high">Alta</option>
            <option value="medium">Média</option>
            <option value="low">Baixa</option>
          </select>

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Filtros Avançados
          </Button>
        </div>
      </Card>

      {/* Lista de Denúncias */}
      <div className="space-y-4">
        {filteredReports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-2 rounded-lg ${getPriorityColor(report.priority)}`}>
                      {getTypeIcon(report.type)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {report.target_title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>Denunciado por: {report.reporter_name}</span>
                        <span>•</span>
                        <span>Usuário reportado: {report.reported_user}</span>
                        <span>•</span>
                        <span>{new Date(report.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                      {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(report.priority)}`}>
                      Prioridade {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Tipo: {report.type.replace(/_/g, ' ')}
                    </span>
                  </div>

                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                      Motivo da Denúncia
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                      <strong>Razão:</strong> {report.reason}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      <strong>Descrição:</strong> {report.description}
                    </p>
                  </div>

                  {report.admin_notes && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
                      <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                        Notas Administrativas
                      </h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        {report.admin_notes}
                      </p>
                    </div>
                  )}

                  {report.evidence_urls && report.evidence_urls.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Evidências Anexadas
                      </h4>
                      <div className="flex space-x-2">
                        {report.evidence_urls.map((url, i) => (
                          <Button key={i} size="sm" variante="contorno">
                            <Eye className="w-4 h-4 mr-1" />
                            Evidência {i + 1}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col space-y-2 min-w-[150px]">
                  <Button
                    size="sm"
                    variante="contorno"
                    onClick={() => setSelectedReport(report)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalhes
                  </Button>

                  {report.status === 'pending' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleInvestigate(report.id)}
                      >
                        <Search className="w-4 h-4 mr-2" />
                        Investigar
                      </Button>
                      <Button
                        size="sm"
                        variante="contorno"
                        onClick={() => handleResolveReport(report.id, 'resolve')}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Resolver
                      </Button>
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => handleResolveReport(report.id, 'dismiss')}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Dismissar
                      </Button>
                    </>
                  )}

                  {report.status === 'investigating' && (
                    <>
                      <Button
                        size="sm"
                        variante="contorno"
                        onClick={() => handleResolveReport(report.id, 'resolve')}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Resolver
                      </Button>
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => handleResolveReport(report.id, 'dismiss')}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Dismissar
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Flag className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Nenhuma denúncia encontrada
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não há denúncias que correspondam aos filtros selecionados
          </p>
        </Card>
      )}

      {/* Resumo de Moderação */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📊 Estatísticas de Moderação
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Taxa de Resolução</span>
              <span className="font-semibold text-green-600 dark:text-green-400">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tempo Médio de Resposta</span>
              <span className="font-semibold text-gray-900 dark:text-white">4.2 horas</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Denúncias Falsas</span>
              <span className="font-semibold text-yellow-600 dark:text-yellow-400">12%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Usuários Suspensos</span>
              <span className="font-semibold text-red-600 dark:text-red-400">8</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            ⚠️ Alertas de Moderação
          </h3>
          <div className="space-y-4">
            {moderationStats.urgentReports > 0 && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">
                  🚨 Denúncias Urgentes
                </h4>
                <p className="text-sm text-red-700 dark:text-red-300 mb-2">
                  {moderationStats.urgentReports} denúncia(s) requerem atenção imediata.
                </p>
                <Button size="sm" variante="perigo">
                  Revisar Agora
                </Button>
              </div>
            )}
            
            {moderationStats.pendingReports > 5 && (
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
                  📋 Backlog Alto
                </h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  {moderationStats.pendingReports} denúncias pendentes. Considere priorizar.
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Modal de Detalhes */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Detalhes da Denúncia
                </h2>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Informações da Denúncia
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">ID:</span>
                        <span className="font-mono text-gray-900 dark:text-white">{selectedReport.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Tipo:</span>
                        <span className="text-gray-900 dark:text-white">{selectedReport.type.replace(/_/g, ' ')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Alvo:</span>
                        <span className="text-gray-900 dark:text-white">{selectedReport.target_type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Prioridade:</span>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedReport.priority)}`}>
                          {selectedReport.priority.charAt(0).toUpperCase() + selectedReport.priority.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Detalhes do Relato
                    </h3>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                        <strong>Motivo:</strong> {selectedReport.reason}
                      </p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <strong>Descrição:</strong> {selectedReport.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Informações do Denunciante
                    </h3>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        <span className="font-medium text-blue-800 dark:text-blue-200">
                          {selectedReport.reporter_name}
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
                          <span className="text-blue-700 dark:text-blue-300">{selectedReport.reporter_email}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {selectedReport.status === 'pending' && (
                      <>
                        <Button
                          className="w-full"
                          onClick={() => {
                            handleInvestigate(selectedReport.id);
                            setSelectedReport(null);
                          }}
                        >
                          <Search className="w-4 h-4 mr-2" />
                          Iniciar Investigação
                        </Button>
                        <Button
                          variante="contorno"
                          className="w-full"
                          onClick={() => {
                            handleResolveReport(selectedReport.id, 'resolve');
                            setSelectedReport(null);
                          }}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Resolver Imediatamente
                        </Button>
                        <Button
                          variante="fantasma"
                          className="w-full"
                          onClick={() => {
                            handleResolveReport(selectedReport.id, 'dismiss');
                            setSelectedReport(null);
                          }}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Dismissar
                        </Button>
                      </>
                    )}

                    {selectedReport.status === 'investigating' && (
                      <>
                        <Button
                          variante="contorno"
                          className="w-full"
                          onClick={() => {
                            handleResolveReport(selectedReport.id, 'resolve');
                            setSelectedReport(null);
                          }}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Marcar como Resolvido
                        </Button>
                        <Button
                          variante="fantasma"
                          className="w-full"
                          onClick={() => {
                            handleResolveReport(selectedReport.id, 'dismiss');
                            setSelectedReport(null);
                          }}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Dismissar
                        </Button>
                      </>
                    )}

                    <Button
                      variante="fantasma"
                      className="w-full"
                      onClick={() => setSelectedReport(null)}
                    >
                      Fechar
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
};