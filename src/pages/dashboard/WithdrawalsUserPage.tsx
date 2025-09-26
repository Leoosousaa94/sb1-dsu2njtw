import React, { useState, useEffect } from 'react';
import { useAutenticacao } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import { DollarSign, Wallet, CreditCard, Building, Smartphone, Mail, Clock, CircleCheck as CheckCircle, Circle as XCircle, TriangleAlert as AlertTriangle, Send, Eye, Download, Calendar, TrendingUp, Euro, FileText, Shield, User, MapPin, Phone, Save, RefreshCw, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface WithdrawalData {
  amount: number;
  payment_method: 'bank_transfer';
  bank_details?: {
    iban: string;
    account_holder: string;
    bank_name: string;
    swift_code?: string;
  };
  tax_id: string;
  address: {
    street: string;
    city: string;
    postal_code: string;
    country: string;
  };
}

interface WithdrawalHistory {
  id: string;
  amount: number;
  status: 'pendente' | 'aprovado' | 'processado' | 'rejeitado';
  payment_method: string;
  requested_at: string;
  processed_at?: string;
  notes?: string;
}

interface EarningsData {
  available_balance: number;
  pending_balance: number;
  total_earned: number;
  this_month: number;
  last_withdrawal: string;
  minimum_withdrawal: number;
}

export const WithdrawalsUserPage: React.FC = () => {
  const { usuario, assinatura } = useAutenticacao();
  const [activeTab, setActiveTab] = useState('balance');
  const [loading, setLoading] = useState(false);
  const [showWithdrawalForm, setShowWithdrawalForm] = useState(false);

  // Estados dos dados
  const [earnings, setEarnings] = useState<EarningsData | null>(null);
  const [withdrawalHistory, setWithdrawalHistory] = useState<WithdrawalHistory[]>([]);
  const [withdrawalData, setWithdrawalData] = useState<WithdrawalData>({
    amount: 0,
    payment_method: 'bank_transfer',
    tax_id: '',
    address: {
      street: '',
      city: '',
      postal_code: '',
      country: 'Portugal'
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    loadEarningsData();
    loadWithdrawalHistory();
  }, [usuario]);

  const loadEarningsData = () => {
    // Simular dados de ganhos baseados no papel do usuário
    const mockEarnings: EarningsData = {
      available_balance: usuario?.papel === 'produtor' ? 1250.75 : 850.50,
      pending_balance: usuario?.papel === 'produtor' ? 320.25 : 180.75,
      total_earned: usuario?.papel === 'produtor' ? 5420.80 : 2340.90,
      this_month: usuario?.papel === 'produtor' ? 890.50 : 420.30,
      last_withdrawal: '2024-01-15T10:30:00Z',
      minimum_withdrawal: 50
    };
    setEarnings(mockEarnings);
  };

  const loadWithdrawalHistory = () => {
    // Simular histórico de saques
    const mockHistory: WithdrawalHistory[] = [
      {
        id: 'WD001',
        amount: 500.00,
        status: 'processado',
        payment_method: 'Transferência Bancária',
        requested_at: '2024-01-15T10:30:00Z',
        processed_at: '2024-01-16T14:20:00Z'
      },
      {
        id: 'WD002',
        amount: 750.00,
        status: 'pendente',
        payment_method: 'PayPal',
        requested_at: '2024-01-20T09:15:00Z'
      },
      {
        id: 'WD003',
        amount: 300.00,
        status: 'rejeitado',
        payment_method: 'MB WAY',
        requested_at: '2024-01-18T16:45:00Z',
        processed_at: '2024-01-19T11:30:00Z',
        notes: 'Documentos de identidade não verificados'
      }
    ];
    setWithdrawalHistory(mockHistory);
  };

  const validateWithdrawal = () => {
    const newErrors: Record<string, string> = {};

    if (!withdrawalData.amount || withdrawalData.amount < (earnings?.minimum_withdrawal || 50)) {
      newErrors.amount = `Valor mínimo para saque é €${earnings?.minimum_withdrawal || 50}`;
    }

    if (withdrawalData.amount > (earnings?.available_balance || 0)) {
      newErrors.amount = 'Valor excede o saldo disponível';
    }

    if (!withdrawalData.tax_id.trim()) {
      newErrors.tax_id = 'NIF é obrigatório';
    }

    if (!withdrawalData.address.street.trim()) {
      newErrors.street = 'Endereço é obrigatório';
    }

    if (!withdrawalData.address.city.trim()) {
      newErrors.city = 'Cidade é obrigatória';
    }

    if (!withdrawalData.address.postal_code.trim()) {
      newErrors.postal_code = 'Código postal é obrigatório';
    }

    // Validações específicas por método de pagamento
    if (withdrawalData.payment_method === 'bank_transfer') {
      if (!withdrawalData.bank_details?.iban.trim()) {
        newErrors.iban = 'IBAN é obrigatório';
      }
      if (!withdrawalData.bank_details?.account_holder.trim()) {
        newErrors.account_holder = 'Nome do titular é obrigatório';
      }
      if (!withdrawalData.bank_details?.bank_name.trim()) {
        newErrors.bank_name = 'Nome do banco é obrigatório';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitWithdrawal = async () => {
    if (!validateWithdrawal()) {
      toast.error('Por favor, corrija os erros no formulário');
      return;
    }

    setLoading(true);
    try {
      // Simular processamento do pedido
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newWithdrawal: WithdrawalHistory = {
        id: `WD${Date.now().toString().slice(-3)}`,
        amount: withdrawalData.amount,
        status: 'pendente',
        payment_method: withdrawalData.payment_method === 'bank_transfer' ? 'Transferência Bancária' : 
                        withdrawalData.payment_method === 'paypal' ? 'PayPal' : 'MB WAY',
        requested_at: new Date().toISOString()
      };

      setWithdrawalHistory(prev => [newWithdrawal, ...prev]);
      
      // Atualizar saldo disponível
      if (earnings) {
        setEarnings(prev => ({
          ...prev!,
          available_balance: prev!.available_balance - withdrawalData.amount,
          pending_balance: prev!.pending_balance + withdrawalData.amount
        }));
      }

      setShowWithdrawalForm(false);
      setWithdrawalData({
        amount: 0,
        payment_method: 'bank_transfer',
        tax_id: '',
        address: {
          street: '',
          city: '',
          postal_code: '',
          country: 'Portugal'
        }
      });

      toast.success('Pedido de saque enviado com sucesso! Será processado em até 48 horas.');
    } catch (error) {
      toast.error('Erro ao processar pedido de saque');
    } finally {
      setLoading(false);
    }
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

  const tabs = [
    { id: 'balance', name: 'Saldo', icon: Wallet },
    { id: 'withdraw', name: 'Solicitar Saque', icon: Send },
    { id: 'history', name: 'Histórico', icon: FileText },
    { id: 'settings', name: 'Config. Pagamento', icon: CreditCard }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'balance':
        return (
          <div className="space-y-6">
            {earnings && (
              <>
                {/* Saldo Principal */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                        Saldo Disponível
                      </h3>
                      <Wallet className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                      €{earnings.available_balance.toFixed(2)}
                    </p>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Pronto para saque
                    </p>
                    <Button 
                      className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => {
                        setActiveTab('withdraw');
                        setWithdrawalData(prev => ({ ...prev, amount: earnings.available_balance }));
                      }}
                      disabled={earnings.available_balance < earnings.minimum_withdrawal}
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Solicitar Saque
                    </Button>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-yellow-200 dark:border-yellow-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                        Saldo Pendente
                      </h3>
                      <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                      €{earnings.pending_balance.toFixed(2)}
                    </p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      Em processamento
                    </p>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                        Total Ganho
                      </h3>
                      <TrendingUp className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                    </div>
                    <p className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-2">
                      €{earnings.total_earned.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Desde o início
                    </p>
                  </Card>
                </div>

                {/* Resumo Mensal */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    📊 Resumo Este Mês
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        €{earnings.this_month.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Ganhos este mês</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {usuario?.papel === 'produtor' ? '15' : '8'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {usuario?.papel === 'produtor' ? 'Vendas' : 'Conversões'}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {assinatura?.plano.taxaComissao || 9}%
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Taxa atual</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        €{earnings.minimum_withdrawal}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Mínimo p/ saque</p>
                    </div>
                  </div>
                </Card>

                {/* Informações Importantes */}
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    ℹ️ Informações Importantes
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">Prazos de Pagamento</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <li>• Transferência bancária: 3-5 dias úteis</li>
                        <li>• Processamento: até 48 horas</li>
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900 dark:text-white">Requisitos</h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <li>• Valor mínimo: €{earnings.minimum_withdrawal}</li>
                        <li>• Documentos verificados</li>
                        <li>• Conta ativa há mais de 30 dias</li>
                        <li>• Sem violações de termos</li>
                      </ul>
                    </div>
                  </div>
                </Card>
              </>
            )}
          </div>
        );

      case 'withdraw':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Solicitar Novo Saque
              </h3>
              <div className="text-right">
                <p className="text-sm text-gray-600 dark:text-gray-400">Saldo disponível</p>
                <p className="text-xl font-bold text-green-600 dark:text-green-400">
                  €{earnings?.available_balance.toFixed(2) || '0.00'}
                </p>
              </div>
            </div>

            {/* Valor do Saque */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                💰 Valor do Saque
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Valor a Sacar (€)
                  </label>
                  <div className="relative">
                    <Euro className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="number"
                      step="0.01"
                      min={earnings?.minimum_withdrawal || 50}
                      max={earnings?.available_balance || 0}
                      value={withdrawalData.amount || ''}
                      onChange={(e) => setWithdrawalData(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                      className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                        errors.amount ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                    />
                  </div>
                  {errors.amount && (
                    <p className="text-sm text-red-600 dark:text-red-400">{errors.amount}</p>
                  )}
                </div>
                <div className="flex items-end">
                  <Button
                    variante="contorno"
                    onClick={() => setWithdrawalData(prev => ({ ...prev, amount: earnings?.available_balance || 0 }))}
                    className="w-full"
                  >
                    Sacar Tudo
                  </Button>
                </div>
              </div>
            </Card>

            {/* Método de Pagamento */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                💳 Método de Pagamento
              </h4>
              
              <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Building className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Transferência Bancária</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Único método disponível - Processamento: 3-5 dias úteis</p>
                  </div>
                </div>
              </div>

              {/* Formulário baseado no método selecionado */}
              <div className="space-y-4">
                <h5 className="font-medium text-gray-900 dark:text-white">Dados Bancários</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    rotulo="IBAN"
                    placeholder="PT50 0000 0000 0000 0000 0000 0"
                    value={withdrawalData.bank_details?.iban || ''}
                    onChange={(e) => setWithdrawalData(prev => ({
                      ...prev,
                      bank_details: { ...prev.bank_details!, iban: e.target.value }
                    }))}
                    erro={errors.iban}
                  />
                  <Input
                    rotulo="Nome do Titular"
                    placeholder="Seu nome completo"
                    value={withdrawalData.bank_details?.account_holder || ''}
                    onChange={(e) => setWithdrawalData(prev => ({
                      ...prev,
                      bank_details: { ...prev.bank_details!, account_holder: e.target.value }
                    }))}
                    erro={errors.account_holder}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    rotulo="Nome do Banco"
                    placeholder="Ex: Banco Santander"
                    value={withdrawalData.bank_details?.bank_name || ''}
                    onChange={(e) => setWithdrawalData(prev => ({
                      ...prev,
                      bank_details: { ...prev.bank_details!, bank_name: e.target.value }
                    }))}
                    erro={errors.bank_name}
                  />
                  <Input
                    rotulo="Código SWIFT (opcional)"
                    placeholder="BSCHPTPL"
                    value={withdrawalData.bank_details?.swift_code || ''}
                    onChange={(e) => setWithdrawalData(prev => ({
                      ...prev,
                      bank_details: { ...prev.bank_details!, swift_code: e.target.value }
                    }))}
                  />
                </div>
              </div>
            </Card>

            {/* Informações Fiscais */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                🏛️ Informações Fiscais
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <Input
                  rotulo="NIF/NIPC"
                  placeholder="123456789"
                  value={withdrawalData.tax_id}
                  onChange={(e) => setWithdrawalData(prev => ({ ...prev, tax_id: e.target.value }))}
                  erro={errors.tax_id}
                />
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    País
                  </label>
                  <select
                    value={withdrawalData.address.country}
                    onChange={(e) => setWithdrawalData(prev => ({
                      ...prev,
                      address: { ...prev.address, country: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="Portugal">Portugal</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Espanha">Espanha</option>
                    <option value="França">França</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>
              </div>

              <Input
                rotulo="Endereço Completo"
                placeholder="Rua das Flores, 123"
                value={withdrawalData.address.street}
                onChange={(e) => setWithdrawalData(prev => ({
                  ...prev,
                  address: { ...prev.address, street: e.target.value }
                }))}
                erro={errors.street}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  rotulo="Cidade"
                  placeholder="Lisboa"
                  value={withdrawalData.address.city}
                  onChange={(e) => setWithdrawalData(prev => ({
                    ...prev,
                    address: { ...prev.address, city: e.target.value }
                  }))}
                  erro={errors.city}
                />
                <Input
                  rotulo="Código Postal"
                  placeholder="1000-001"
                  value={withdrawalData.address.postal_code}
                  onChange={(e) => setWithdrawalData(prev => ({
                    ...prev,
                    address: { ...prev.address, postal_code: e.target.value }
                  }))}
                  erro={errors.postal_code}
                />
              </div>
            </Card>

            {/* Resumo e Confirmação */}
            <Card className="p-6 bg-gray-50 dark:bg-gray-800">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                📋 Resumo do Saque
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Valor solicitado:</span>
                  <span className="font-bold text-gray-900 dark:text-white">€{withdrawalData.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Método de pagamento:</span>
                  <span className="text-gray-900 dark:text-white">
                    Transferência Bancária
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Tempo estimado:</span>
                  <span className="text-gray-900 dark:text-white">
                    3-5 dias úteis
                  </span>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="text-gray-600 dark:text-gray-400">Saldo após saque:</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    €{((earnings?.available_balance || 0) - withdrawalData.amount).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <Button
                  variante="contorno"
                  onClick={() => setActiveTab('balance')}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleSubmitWithdrawal}
                  carregando={loading}
                  className="flex-1"
                  disabled={!withdrawalData.amount || withdrawalData.amount < (earnings?.minimum_withdrawal || 50)}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Confirmar Saque
                </Button>
              </div>
            </Card>
          </div>
        );

      case 'history':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Histórico de Saques
              </h3>
              <Button variante="contorno">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>

            <div className="space-y-4">
              {withdrawalHistory.map((withdrawal) => (
                <Card key={withdrawal.id} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${getStatusColor(withdrawal.status)}`}>
                        {getStatusIcon(withdrawal.status)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          Saque #{withdrawal.id}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Transferência Bancária
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900 dark:text-white">
                        €{withdrawal.amount.toFixed(2)}
                      </p>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(withdrawal.status)}`}>
                        {getStatusText(withdrawal.status)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">Solicitado em:</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(withdrawal.requested_at).toLocaleDateString('pt-PT', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    {withdrawal.processed_at && (
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Processado em:</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {new Date(withdrawal.processed_at).toLocaleDateString('pt-PT', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    )}
                    <div className="flex justify-end">
                      <Button variante="contorno" tamanho="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>

                  {withdrawal.notes && (
                    <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <strong>Observação:</strong> {withdrawal.notes}
                      </p>
                    </div>
                  )}
                </Card>
              ))}

              {withdrawalHistory.length === 0 && (
                <Card className="p-12 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Nenhum saque realizado
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Você ainda não fez nenhuma solicitação de saque
                  </p>
                  <Button onClick={() => setActiveTab('withdraw')}>
                    <Send className="w-4 h-4 mr-2" />
                    Fazer Primeiro Saque
                  </Button>
                </Card>
              )}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Pagamento
            </h3>

            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                ⚙️ Preferências de Saque
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Saque Automático</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Solicitar saque automaticamente quando atingir €{earnings?.minimum_withdrawal}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-300 dark:peer-focus:ring-gray-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Valor Mínimo Personalizado (€)
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="1000"
                    defaultValue={earnings?.minimum_withdrawal || 50}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Valor mínimo entre €50 e €1.000
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                📧 Notificações de Saque
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Email quando saque for aprovado</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-300 dark:peer-focus:ring-gray-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300">SMS quando pagamento for processado</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-gray-300 dark:peer-focus:ring-gray-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-gray-600"></div>
                  </label>
                </div>
              </div>
            </Card>

            <div className="flex justify-end">
              <Button>
                <Save className="w-4 h-4 mr-2" />
                Salvar Configurações
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Verificar se o usuário tem permissão
  if (!usuario || !['produtor', 'afiliado', 'admin', 'super-admin'].includes(usuario.papel)) {
    return (
      <Card className="p-12 text-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Acesso Restrito
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Esta área é exclusiva para produtores e afiliados
        </p>
        <Button onClick={() => window.history.back()}>
          Voltar
        </Button>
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            💰 Meus Saques
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie seus ganhos e solicite saques de forma segura
          </p>
          
          {assinatura && (
            <div className="mt-3 inline-flex items-center px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm border border-gray-300 dark:border-gray-600">
              <Shield className="w-4 h-4 mr-2" />
              Plano {assinatura.plano.nome} - Taxa: {assinatura.plano.taxaComissao}%
            </div>
          )}
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar Saldo
          </Button>
          {earnings && earnings.available_balance >= earnings.minimum_withdrawal && (
            <Button 
              onClick={() => setActiveTab('withdraw')}
              className="bg-gray-900 hover:bg-gray-800 text-white"
            >
              <Send className="w-4 h-4 mr-2" />
              Novo Saque
            </Button>
          )}
        </div>
      </motion.div>

      {/* Navegação por Abas */}
      <Card className="p-6">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-gray-500 text-gray-700 dark:text-gray-300'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {renderTabContent()}
      </Card>

      {/* Informações de Segurança */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          🔒 Segurança e Conformidade
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900 dark:text-white">Proteção de Dados</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Todos os dados são criptografados</li>
              <li>• Conformidade com GDPR</li>
              <li>• Verificação de identidade obrigatória</li>
              <li>• Monitoramento anti-fraude</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900 dark:text-white">Processo de Verificação</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <li>• Análise manual de cada pedido</li>
              <li>• Verificação de documentos</li>
              <li>• Validação de dados bancários</li>
              <li>• Aprovação em até 48 horas</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};