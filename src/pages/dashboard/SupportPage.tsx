import React, { useState } from 'react';
import { useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Mail,
  Phone,
  Search,
  Filter,
  Send,
  Eye,
  Star,
  RefreshCw,
  Download,
  Tag,
  Calendar,
  Headphones,
  FileText,
  Zap,
  Users,
  TrendingUp,
  CreditCard,
  XCircle,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';

interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  user_name: string;
  user_email: string;
  user_role: string;
  category: 'technical' | 'billing' | 'account' | 'product' | 'general';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'waiting_user' | 'resolved' | 'closed';
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  last_response?: string;
  response_time?: number;
  satisfaction_rating?: number;
  messages: Array<{
    id: string;
    sender: 'user' | 'admin';
    sender_name: string;
    message: string;
    timestamp: string;
    attachments?: string[];
  }>;
}

export const SupportPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [responseMessage, setResponseMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // Dados simulados de tickets de suporte
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([
    {
      id: 'TICK-001',
      subject: 'Problema com download do produto',
      description: 'Não consegui fazer o download do curso que comprei ontem. O link não funciona.',
      user_name: 'João Silva',
      user_email: 'joao@email.com',
      user_role: 'comprador',
      category: 'technical',
      priority: 'high',
      status: 'open',
      created_at: '2024-01-20T14:30:00Z',
      updated_at: '2024-01-20T14:30:00Z',
      messages: [
        {
          id: '1',
          sender: 'user',
          sender_name: 'João Silva',
          message: 'Não consegui fazer o download do curso que comprei ontem. O link não funciona.',
          timestamp: '2024-01-20T14:30:00Z'
        }
      ]
    },
    {
      id: 'TICK-002',
      subject: 'Cobrança duplicada no cartão',
      description: 'Fui cobrado duas vezes pelo mesmo produto. Preciso de reembolso.',
      user_name: 'Maria Santos',
      user_email: 'maria@email.com',
      user_role: 'comprador',
      category: 'billing',
      priority: 'urgent',
      status: 'in_progress',
      assigned_to: 'Admin User',
      created_at: '2024-01-20T10:15:00Z',
      updated_at: '2024-01-20T11:30:00Z',
      response_time: 75,
      messages: [
        {
          id: '1',
          sender: 'user',
          sender_name: 'Maria Santos',
          message: 'Fui cobrado duas vezes pelo mesmo produto. Preciso de reembolso.',
          timestamp: '2024-01-20T10:15:00Z'
        },
        {
          id: '2',
          sender: 'admin',
          sender_name: 'Admin User',
          message: 'Olá Maria, estou verificando sua cobrança. Vou resolver isso em breve.',
          timestamp: '2024-01-20T11:30:00Z'
        }
      ]
    },
    {
      id: 'TICK-003',
      subject: 'Como alterar dados da conta',
      description: 'Preciso alterar meu email e dados de faturação.',
      user_name: 'Pedro Costa',
      user_email: 'pedro@email.com',
      user_role: 'produtor',
      category: 'account',
      priority: 'medium',
      status: 'resolved',
      assigned_to: 'Support Agent',
      created_at: '2024-01-19T16:45:00Z',
      updated_at: '2024-01-20T09:20:00Z',
      response_time: 45,
      satisfaction_rating: 5,
      messages: [
        {
          id: '1',
          sender: 'user',
          sender_name: 'Pedro Costa',
          message: 'Preciso alterar meu email e dados de faturação.',
          timestamp: '2024-01-19T16:45:00Z'
        },
        {
          id: '2',
          sender: 'admin',
          sender_name: 'Support Agent',
          message: 'Você pode alterar seus dados em Configurações > Perfil. Precisa de mais ajuda?',
          timestamp: '2024-01-19T17:30:00Z'
        },
        {
          id: '3',
          sender: 'user',
          sender_name: 'Pedro Costa',
          message: 'Perfeito! Consegui alterar. Obrigado!',
          timestamp: '2024-01-20T09:20:00Z'
        }
      ]
    }
  ]);

  useEffect(() => {
    // Simular carregamento dos dados
    const loadSupportData = async () => {
      setLoading(true);
      try {
        // Simular delay de carregamento
        await new Promise(resolve => setTimeout(resolve, 500));
      } finally {
        setLoading(false);
      }
    };

    loadSupportData();
  }, []);

  const supportStats = {
    totalTickets: supportTickets.length,
    openTickets: supportTickets.filter(t => ['open', 'in_progress'].includes(t.status)).length,
    urgentTickets: supportTickets.filter(t => t.priority === 'urgent').length,
    avgResponseTime: 52, // minutos
    satisfactionRate: 4.6
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'in_progress':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'waiting_user':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'resolved':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'closed':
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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'technical':
        return <Zap className="w-4 h-4" />;
      case 'billing':
        return <CreditCard className="w-4 h-4" />;
      case 'account':
        return <User className="w-4 h-4" />;
      case 'product':
        return <FileText className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const filteredTickets = supportTickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.user_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    const matchesCategory = categoryFilter === 'all' || ticket.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  const handleAssignTicket = (ticketId: string) => {
    setSupportTickets(prev => prev.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, assigned_to: 'Admin User', status: 'in_progress', updated_at: new Date().toISOString() }
        : ticket
    ));
    toast.success('Ticket atribuído com sucesso!');
  };

  const handleResolveTicket = (ticketId: string) => {
    setSupportTickets(prev => prev.map(ticket => 
      ticket.id === ticketId 
        ? { ...ticket, status: 'resolved', updated_at: new Date().toISOString() }
        : ticket
    ));
    toast.success('Ticket resolvido!');
  };

  const handleSendResponse = (ticketId: string) => {
    if (!responseMessage.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      sender: 'admin' as const,
      sender_name: 'Admin User',
      message: responseMessage,
      timestamp: new Date().toISOString()
    };

    setSupportTickets(prev => prev.map(ticket => 
      ticket.id === ticketId 
        ? { 
            ...ticket, 
            messages: [...ticket.messages, newMessage],
            status: 'waiting_user',
            updated_at: new Date().toISOString()
          }
        : ticket
    ));

    setResponseMessage('');
    toast.success('Resposta enviada!');
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse bg-gray-300 dark:bg-gray-700 rounded-xl p-6 h-24"></div>
          ))}
        </div>
      </div>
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Centro de Suporte
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie tickets de suporte e atendimento ao cliente
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Relatório de Suporte
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard
          titulo="Total de Tickets"
          valor={supportStats.totalTickets.toString()}
          icone={MessageSquare}
          cor="azul"
        />
        <StatsCard
          titulo="Tickets Abertos"
          valor={supportStats.openTickets.toString()}
          icone={Clock}
          cor="amarelo"
        />
        <StatsCard
          titulo="Urgentes"
          valor={supportStats.urgentTickets.toString()}
          icone={AlertTriangle}
          cor="vermelho"
        />
        <StatsCard
          titulo="Tempo de Resposta"
          valor={`${supportStats.avgResponseTime}min`}
          icone={Zap}
          cor="verde"
        />
        <StatsCard
          titulo="Satisfação"
          valor={`${supportStats.satisfactionRate}/5`}
          icone={Star}
          cor="roxo"
        />
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar tickets..."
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
            <option value="open">Aberto</option>
            <option value="in_progress">Em Progresso</option>
            <option value="waiting_user">Aguardando Usuário</option>
            <option value="resolved">Resolvido</option>
            <option value="closed">Fechado</option>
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

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todas as Categorias</option>
            <option value="technical">Técnico</option>
            <option value="billing">Faturação</option>
            <option value="account">Conta</option>
            <option value="product">Produto</option>
            <option value="general">Geral</option>
          </select>

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Filtros Avançados
          </Button>
        </div>
      </Card>

      {/* Lista de Tickets */}
      {filteredTickets.length === 0 && !loading && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Nenhum ticket encontrado
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não há tickets de suporte que correspondam aos filtros selecionados
          </p>
        </Card>
      )}

      {/* Lista de Tickets */}
      <div className="space-y-4">
        {filteredTickets.map((ticket, index) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-2 rounded-lg ${getPriorityColor(ticket.priority)}`}>
                      {getCategoryIcon(ticket.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        #{ticket.id} - {ticket.subject}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>{ticket.user_name} ({ticket.user_role})</span>
                        <span>•</span>
                        <span>{ticket.user_email}</span>
                        <span>•</span>
                        <span>{new Date(ticket.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                      {ticket.status.replace(/_/g, ' ').charAt(0).toUpperCase() + ticket.status.replace(/_/g, ' ').slice(1)}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {ticket.category.charAt(0).toUpperCase() + ticket.category.slice(1)}
                    </span>
                    {ticket.assigned_to && (
                      <span className="text-sm text-blue-600 dark:text-blue-400">
                        Atribuído a: {ticket.assigned_to}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {ticket.description}
                  </p>

                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <span>{ticket.messages.length} mensagem(s)</span>
                    {ticket.response_time && (
                      <span>Tempo de resposta: {ticket.response_time}min</span>
                    )}
                    {ticket.satisfaction_rating && (
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                        <span>{ticket.satisfaction_rating}/5</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col space-y-2 min-w-[150px]">
                  <Button
                    size="sm"
                    variante="contorno"
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Conversa
                  </Button>

                  {ticket.status === 'open' && !ticket.assigned_to && (
                    <Button
                      size="sm"
                      onClick={() => handleAssignTicket(ticket.id)}
                    >
                      <User className="w-4 h-4 mr-2" />
                      Atribuir a Mim
                    </Button>
                  )}

                  {['open', 'in_progress', 'waiting_user'].includes(ticket.status) && (
                    <Button
                      size="sm"
                      variante="contorno"
                      onClick={() => handleResolveTicket(ticket.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Resolver
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal de Conversa */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {`#${selectedTicket.id} - ${selectedTicket.subject}`}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    {selectedTicket.user_name} • {selectedTicket.user_email}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Conversa */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {selectedTicket.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === 'admin'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}>
                      <p className="text-sm font-medium mb-1">{message.sender_name}</p>
                      <p className="text-sm">{message.message}</p>
                      <p className="text-xs opacity-75 mt-1">
                        {new Date(message.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Resposta */}
              {['open', 'in_progress', 'waiting_user'].includes(selectedTicket.status) && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="flex space-x-4">
                    <textarea
                      value={responseMessage}
                      onChange={(e) => setResponseMessage(e.target.value)}
                      placeholder="Digite sua resposta..."
                      rows={3}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                    />
                    <div className="flex flex-col space-y-2">
                      <Button
                        onClick={() => handleSendResponse(selectedTicket.id)}
                        disabled={!responseMessage.trim()}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Enviar
                      </Button>
                      <Button
                        variante="contorno"
                        onClick={() => handleResolveTicket(selectedTicket.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Resolver
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      )}

      {/* Métricas de Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📈 Performance do Suporte
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tickets Resolvidos Hoje</span>
              <span className="font-semibold text-green-600 dark:text-green-400">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tempo Médio de Resolução</span>
              <span className="font-semibold text-gray-900 dark:text-white">2.3 horas</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Taxa de Primeira Resposta</span>
              <span className="font-semibold text-blue-600 dark:text-blue-400">94%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tickets Escalados</span>
              <span className="font-semibold text-yellow-600 dark:text-yellow-400">3</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🎯 Metas de Atendimento
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">Resposta em 1 hora</span>
                <span className="text-green-600 dark:text-green-400">85%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">Resolução em 24h</span>
                <span className="text-blue-600 dark:text-blue-400">92%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">{"Satisfação > 4.5"}</span>
                <span className="text-purple-600 dark:text-purple-400">96%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '96%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};