import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { WithdrawalRequest } from '../../types';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Search,
  Filter,
  CreditCard,
  Building,
  User,
  MapPin,
  FileText,
  AlertTriangle,
  RefreshCw,
  Send,
  Ban,
  Calendar,
  Euro,
  Percent,
  Shield,
  Phone,
  Mail,
  Globe,
  X,
  XCircle as CloseIcon
} from 'lucide-react';
import toast from 'react-hot-toast';

export const WithdrawalsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState<WithdrawalRequest | null>(null);
  const [processingRequest, setProcessingRequest] = useState<string | null>(null);

  // Dados simulados de pedidos de levantamento
  const [withdrawalRequests, setWithdrawalRequests] = useState<WithdrawalRequest[]>([
    {
      id: '1',
      user_id: 'user_1',
      user_name: 'João Silva',
      user_email: 'joao.silva@email.com',
      user_role: 'produtor',
      amount: 1250.00,
      status: 'pendente',
      payment_method: 'bank_transfer',
      bank_details: {
        iban: 'PT50 0033 0000 0012 3456 7890 5',
        bank_name: 'Banco Santander',
        account_holder: 'João Silva',
        swift_code: 'BSCHPTPL'
      },
      tax_id: '123456789',
      address: {
        street: 'Rua das Flores, 123',
        city: 'Lisboa',
        postal_code: '1000-001',
        country: 'Portugal'
      },
      documents: {
        identity_verified: true,
        address_verified: true,
        tax_verified: true
      },
      requested_at: '2024-01-20T10:30:00Z',
      commission_period: 'Janeiro 2024',
      total_earnings: 2500.00,
      previous_withdrawals: 1250.00
    },
    {
      id: '2',
      user_id: 'user_2',
      user_name: 'Maria Santos',
      user_email: 'maria.santos@email.com',
      user_role: 'afiliado',
      amount: 850.00,
      status: 'aprovado',
      payment_method: 'paypal',
      paypal_email: 'maria.santos@paypal.com',
      tax_id: '987654321',
      address: {
        street: 'Avenida da República, 456',
        city: 'Porto',
        postal_code: '4000-001',
        country: 'Portugal'
      },
      documents: {
        identity_verified: true,
        address_verified: true,
        tax_verified: false
      },
      requested_at: '2024-01-19T14:15:00Z',
      processed_at: '2024-01-20T09:00:00Z',
      processed_by: 'Admin User',
      commission_period: 'Janeiro 2024',
      total_earnings: 1700.00,
      previous_withdrawals: 850.00
    },
    {
      id: '3',
      user_id: 'user_3',
      user_name: 'Pedro Costa',
      user_email: 'pedro.costa@email.com',
      user_role: 'afiliado',
      amount: 320.00,
      status: 'processado',
      payment_method: 'bank_transfer',
      bank_details: {
        iban: 'PT50 0018 0000 0098 7654 3210 1',
        bank_name: 'Caixa Geral de Depósitos',
        account_holder: 'Pedro Miguel Costa',
        swift_code: 'CGDIPTPL'
      },
      tax_id: '456789123',
      address: {
        street: 'Praça do Comércio, 789',
        city: 'Coimbra',
        postal_code: '3000-001',
        country: 'Portugal'
      },
      documents: {
        identity_verified: true,
        address_verified: true,
        tax_verified: true
      },
      requested_at: '2024-01-18T16:45:00Z',
      processed_at: '2024-01-19T11:30:00Z',
      processed_by: 'Super Admin',
      commission_period: 'Janeiro 2024',
      total_earnings: 980.00,
      previous_withdrawals: 660.00
    },
    {
      id: '4',
      user_id: 'user_4',
      user_name: 'Ana Oliveira',
      user_email: 'ana.oliveira@email.com',
      user_role: 'produtor',
      amount: 2100.00,
      status: 'rejeitado',
      payment_method: 'bank_transfer',
      bank_details: {
        iban: 'PT50 0007 0000 0056 7890 1234 8',
        bank_name: 'Banco BPI',
        account_holder: 'Ana Cristina Oliveira',
        swift_code: 'BBPIPTPL'
      },
      tax_id: '789123456',
      address: {
        street: 'Rua Augusta, 321',
        city: 'Lisboa',
        postal_code: '1100-001',
        country: 'Portugal'
      },
      documents: {
        identity_verified: false,
        address_verified: true,
        tax_verified: true
      },
      requested_at: '2024-01-17T12:20:00Z',
      processed_at: '2024-01-18T08:45:00Z',
      processed_by: 'Admin User',
      notes: 'Documentos de identidade não verificados',
      commission_period: 'Janeiro 2024',
      total_earnings: 4200.00,
      previous_withdrawals: 2100.00
    }
  ]);

  const withdrawalStats = {
    totalPending: withdrawalRequests.filter(r => r.status === 'pendente').length,
    totalAmount: withdrawalRequests.filter(r => r.status === 'pendente').reduce((sum, r) => sum + r.amount, 0),
    totalProcessed: withdrawalRequests.filter(r => r.status === 'processado').length,
    totalRejected: withdrawalRequests.filter(r => r.status === 'rejeitado').length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pendente':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'aprovado':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'processado':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'rejeitado':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pendente':
        return 'Pendente';
      case 'aprovado':
        return 'Aprovado';
      case 'processado':
        return 'Processado';
      case 'rejeitado':
        return 'Rejeitado';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pendente':
        return <Clock className="w-4 h-4" />;
      case 'aprovado':
        return <CheckCircle className="w-4 h-4" />;
      case 'processado':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejeitado':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'produtor':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'afiliado':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const filteredRequests = withdrawalRequests.filter(request => {
    const matchesSearch = request.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.user_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesRole = roleFilter === 'all' || request.user_role === roleFilter;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleApproveRequest = async (requestId: string) => {
    setProcessingRequest(requestId);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setWithdrawalRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { ...req, status: 'aprovado', processed_at: new Date().toISOString(), processed_by: 'Super Admin' }
          : req
      ));
      toast.success('Pedido aprovado com sucesso!');
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleRejectRequest = async (requestId: string, reason: string) => {
    setProcessingRequest(requestId);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWithdrawalRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { 
              ...req, 
              status: 'rejeitado', 
              processed_at: new Date().toISOString(), 
              processed_by: 'Super Admin',
              notes: reason
            }
          : req
      ));
      toast.success('Pedido rejeitado!');
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleProcessPayment = async (requestId: string) => {
    setProcessingRequest(requestId);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setWithdrawalRequests(prev => prev.map(req => 
        req.id === requestId 
          ? { ...req, status: 'processado', processed_at: new Date().toISOString() }
          : req
      ));
      toast.success('Pagamento processado com sucesso!');
    } finally {
      setProcessingRequest(null);
    }
  };

  const exportWithdrawals = () => {
    toast.loading('Gerando relatório de levantamentos...', { duration: 2000 });
    setTimeout(() => {
      toast.success('Relatório exportado com sucesso!');
    }, 2000);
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
            <DollarSign className="w-8 h-8 text-green-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Pedidos de Levantamento
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie todos os pedidos de saque de afiliados e produtores
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno" onClick={exportWithdrawals}>
            <Download className="w-4 h-4 mr-2" />
            Exportar Relatório
          </Button>
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Pedidos Pendentes"
          valor={withdrawalStats.totalPending.toString()}
          icone={Clock}
          cor="amarelo"
        />
        <StatsCard
          titulo="Valor Pendente"
          valor={`€${withdrawalStats.totalAmount.toFixed(2)}`}
          icone={Euro}
          cor="roxo"
        />
        <StatsCard
          titulo="Processados Hoje"
          valor={withdrawalStats.totalProcessed.toString()}
          icone={CheckCircle}
          cor="verde"
        />
        <StatsCard
          titulo="Rejeitados"
          valor={withdrawalStats.totalRejected.toString()}
          icone={XCircle}
          cor="vermelho"
        />
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar por nome ou email..."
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
            <option value="pendente">Pendentes</option>
            <option value="aprovado">Aprovados</option>
            <option value="processado">Processados</option>
            <option value="rejeitado">Rejeitados</option>
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todos os Papéis</option>
            <option value="produtor">Produtores</option>
            <option value="afiliado">Afiliados</option>
          </select>

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Filtros Avançados
          </Button>
        </div>
      </Card>

      {/* Lista de Pedidos */}
      <div className="space-y-4">
        {filteredRequests.map((request, index) => (
          <motion.div
            key={request.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                {/* Informações do Usuário */}
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {request.user_name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {request.user_name}
                      </h3>
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(request.user_role)}`}>
                          {request.user_role.charAt(0).toUpperCase() + request.user_role.slice(1)}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {request.user_email}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Valor Solicitado</p>
                      <p className="text-xl font-bold text-green-600 dark:text-green-400">
                        €{request.amount.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ganhos Totais</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        €{request.total_earnings.toFixed(2)}
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Período</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {request.commission_period}
                      </p>
                    </div>
                  </div>

                  {/* Status e Data */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(request.status)}
                      <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(request.status)}`}>
                        {getStatusText(request.status)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      Solicitado em {new Date(request.requested_at).toLocaleDateString()}
                    </span>
                    {request.processed_at && (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        • Processado em {new Date(request.processed_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>

                  {/* Verificação de Documentos */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Shield className={`w-4 h-4 ${request.documents.identity_verified ? 'text-green-500' : 'text-red-500'}`} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Identidade {request.documents.identity_verified ? 'Verificada' : 'Não Verificada'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className={`w-4 h-4 ${request.documents.address_verified ? 'text-green-500' : 'text-red-500'}`} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Morada {request.documents.address_verified ? 'Verificada' : 'Não Verificada'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className={`w-4 h-4 ${request.documents.tax_verified ? 'text-green-500' : 'text-red-500'}`} />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        NIF {request.documents.tax_verified ? 'Verificado' : 'Não Verificado'}
                      </span>
                    </div>
                  </div>

                  {request.notes && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mb-4">
                      <div className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 mr-2 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">
                            Motivo da Rejeição
                          </p>
                          <p className="text-sm text-red-700 dark:text-red-300">
                            {request.notes}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Ações */}
                <div className="flex flex-col space-y-2 min-w-[200px]">
                  <Button
                    size="sm"
                    variante="contorno"
                    onClick={() => setSelectedRequest(request)}
                    className="justify-start"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalhes
                  </Button>

                  {request.status === 'pendente' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => handleApproveRequest(request.id)}
                        carregando={processingRequest === request.id}
                        className="justify-start"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Aprovar
                      </Button>
                      <Button
                        size="sm"
                        variante="perigo"
                        onClick={() => {
                          const reason = prompt('Motivo da rejeição:');
                          if (reason) handleRejectRequest(request.id, reason);
                        }}
                        className="justify-start"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Rejeitar
                      </Button>
                    </>
                  )}

                  {request.status === 'aprovado' && (
                    <Button
                      size="sm"
                      variante="secundario"
                      onClick={() => handleProcessPayment(request.id)}
                      carregando={processingRequest === request.id}
                      className="justify-start"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Processar Pagamento
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variante="fantasma"
                    className="justify-start"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Exportar Dados
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Nenhum pedido encontrado
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Não há pedidos de levantamento que correspondam aos filtros selecionados
          </p>
        </Card>
      )}

      {/* Modal de Detalhes */}
      {selectedRequest && (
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
                    Detalhes do Pedido de Levantamento
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    ID: {selectedRequest.id} • {selectedRequest.user_name}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <CloseIcon className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Informações do Pedido */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      📋 Informações do Pedido
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Valor Solicitado</span>
                        <span className="text-xl font-bold text-green-600 dark:text-green-400">
                          €{selectedRequest.amount.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Período de Comissão</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {selectedRequest.commission_period}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Ganhos Totais</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          €{selectedRequest.total_earnings.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Levantamentos Anteriores</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          €{selectedRequest.previous_withdrawals.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Informações Fiscais */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      🏛️ Informações Fiscais
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="text-gray-600 dark:text-gray-400">NIF/NIPC</span>
                        </div>
                        <span className="font-mono text-gray-900 dark:text-white">
                          {selectedRequest.tax_id}
                        </span>
                      </div>
                      
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center mb-2">
                          <MapPin className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="text-gray-600 dark:text-gray-400">Morada Fiscal</span>
                        </div>
                        <div className="text-sm text-gray-900 dark:text-white">
                          <p>{selectedRequest.address.street}</p>
                          <p>{selectedRequest.address.postal_code} {selectedRequest.address.city}</p>
                          <p>{selectedRequest.address.country}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status de Verificação */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      ✅ Status de Verificação
                    </h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Documento de Identidade</span>
                        <div className="flex items-center">
                          {selectedRequest.documents.identity_verified ? (
                            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${
                            selectedRequest.documents.identity_verified ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {selectedRequest.documents.identity_verified ? 'Verificado' : 'Não Verificado'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Comprovativo de Morada</span>
                        <div className="flex items-center">
                          {selectedRequest.documents.address_verified ? (
                            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${
                            selectedRequest.documents.address_verified ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {selectedRequest.documents.address_verified ? 'Verificado' : 'Não Verificado'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-600 dark:text-gray-400">Informações Fiscais</span>
                        <div className="flex items-center">
                          {selectedRequest.documents.tax_verified ? (
                            <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-500 mr-1" />
                          )}
                          <span className={`text-sm font-medium ${
                            selectedRequest.documents.tax_verified ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {selectedRequest.documents.tax_verified ? 'Verificado' : 'Não Verificado'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Informações de Pagamento */}
                <div className="space-y-6 min-w-[300px]">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      💳 Informações de Pagamento
                    </h3>
                    
                    {selectedRequest.payment_method === 'bank_transfer' && selectedRequest.bank_details && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <Building className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                          <span className="font-medium text-blue-800 dark:text-blue-200">
                            Transferência Bancária
                          </span>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-700 dark:text-blue-300 font-medium">Titular:</span>
                            <p className="text-blue-800 dark:text-blue-200">{selectedRequest.bank_details.account_holder}</p>
                          </div>
                          <div>
                            <span className="text-blue-700 dark:text-blue-300 font-medium">IBAN:</span>
                            <p className="font-mono text-blue-800 dark:text-blue-200">{selectedRequest.bank_details.iban}</p>
                          </div>
                          <div>
                            <span className="text-blue-700 dark:text-blue-300 font-medium">Banco:</span>
                            <p className="text-blue-800 dark:text-blue-200">{selectedRequest.bank_details.bank_name}</p>
                          </div>
                          {selectedRequest.bank_details.swift_code && (
                            <div>
                              <span className="text-blue-700 dark:text-blue-300 font-medium">SWIFT:</span>
                              <p className="font-mono text-blue-800 dark:text-blue-200">{selectedRequest.bank_details.swift_code}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Ações do Modal */}
                  <div className="space-y-2">
                    {selectedRequest.status === 'pendente' && (
                      <>
                        <Button
                          className="w-full"
                          onClick={() => {
                            handleApproveRequest(selectedRequest.id);
                            setSelectedRequest(null);
                          }}
                          carregando={processingRequest === selectedRequest.id}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Aprovar Pedido
                        </Button>
                        <Button
                          variante="perigo"
                          className="w-full"
                          onClick={() => {
                            const reason = prompt('Motivo da rejeição:');
                            if (reason) {
                              handleRejectRequest(selectedRequest.id, reason);
                              setSelectedRequest(null);
                            }
                          }}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Rejeitar Pedido
                        </Button>
                      </>
                    )}

                    {selectedRequest.status === 'aprovado' && (
                      <Button
                        variante="secundario"
                        className="w-full"
                        onClick={() => {
                          handleProcessPayment(selectedRequest.id);
                          setSelectedRequest(null);
                        }}
                        carregando={processingRequest === selectedRequest.id}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Processar Pagamento
                      </Button>
                    )}

                    <Button
                      variante="contorno"
                      className="w-full"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Exportar Comprovativo
                    </Button>

                    <Button
                      variante="fantasma"
                      className="w-full"
                      onClick={() => setSelectedRequest(null)}
                    >
                      Fechar
                    </Button>
                  </div>

                  {/* Informações Adicionais */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                      ℹ️ Informações Adicionais
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                      <p><strong>Solicitado:</strong> {new Date(selectedRequest.requested_at).toLocaleString()}</p>
                      {selectedRequest.processed_at && (
                        <p><strong>Processado:</strong> {new Date(selectedRequest.processed_at).toLocaleString()}</p>
                      )}
                      {selectedRequest.processed_by && (
                        <p><strong>Processado por:</strong> {selectedRequest.processed_by}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      )}

      {/* Resumo Financeiro */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          💰 Resumo Financeiro de Levantamentos
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
              Pendentes de Aprovação
            </h4>
            <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">
              €{withdrawalRequests.filter(r => r.status === 'pendente').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
            </p>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              {withdrawalRequests.filter(r => r.status === 'pendente').length} pedidos
            </p>
          </div>
          
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
              Aprovados para Pagamento
            </h4>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              €{withdrawalRequests.filter(r => r.status === 'aprovado').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              {withdrawalRequests.filter(r => r.status === 'aprovado').length} pedidos
            </p>
          </div>
          
          <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
              Processados Este Mês
            </h4>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              €{withdrawalRequests.filter(r => r.status === 'processado').reduce((sum, r) => sum + r.amount, 0).toFixed(2)}
            </p>
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              {withdrawalRequests.filter(r => r.status === 'processado').length} pagamentos
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};