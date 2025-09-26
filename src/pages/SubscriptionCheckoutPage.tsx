import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Elements } from '@stripe/react-stripe-js';
import { useAutenticacao } from '../contexts/AuthContext';
import { usePlanos } from '../hooks/usePlans';
import { stripePromise } from '../lib/stripe';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PaymentForm } from '../components/checkout/PaymentForm';
import { SubscriptionSummary } from '../components/checkout/SubscriptionSummary';
import { PlanoAssinatura, AssinaturaUsuario } from '../types';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Crown, Calendar, Shield, TriangleAlert as AlertTriangle, Building, User, Mail, MapPin, Phone, CreditCard, Percent, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

interface BillingInfo {
  nome: string;
  email: string;
  telefone: string;
  endereco: {
    rua: string;
    cidade: string;
    codigoPostal: string;
    pais: string;
  };
  nif: string;
  empresa?: {
    nome: string;
    nipc: string;
  };
}

export const SubscriptionCheckoutPage: React.FC = () => {
  const { usuario, assinatura, atualizarAssinatura } = useAutenticacao();
  const { planos } = usePlanos();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [isCompanySubscription, setIsCompanySubscription] = useState(false);
  
  // Obter plano selecionado
  const state = location.state as { planoId?: string };
  const planoSelecionado = planos.find(p => p.id === state?.planoId);
  
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    nome: usuario?.nome || '',
    email: usuario?.email || '',
    telefone: '',
    endereco: {
      rua: '',
      cidade: '',
      codigoPostal: '',
      pais: 'Portugal'
    },
    nif: '',
    empresa: {
      nome: '',
      nipc: ''
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!planoSelecionado) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            Plano não encontrado
          </h2>
          <p className="text-slate-400 mb-6">
            O plano selecionado não foi encontrado
          </p>
          <Button onClick={() => navigate('/planos')}>
            Ver Planos
          </Button>
        </Card>
      </div>
    );
  }

  // Se for plano gratuito, ativar imediatamente
  if (planoSelecionado.preco === 0) {
    const ativarPlanoGratuito = () => {
      const novaAssinatura: AssinaturaUsuario = {
        id: Date.now().toString(),
        usuario_id: usuario!.id,
        plano_id: planoSelecionado.id,
        plano: planoSelecionado,
        status: 'ativo',
        data_inicio: new Date().toISOString(),
        created_at: new Date().toISOString()
      };
      
      atualizarAssinatura(novaAssinatura);
      toast.success('Plano gratuito ativado com sucesso!');
      navigate('/dashboard');
    };

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-12 text-center">
          <Crown className="w-16 h-16 text-purple-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            Ativar Plano Gratuito
          </h2>
          <p className="text-slate-400 mb-6">
            Confirme a ativação do seu plano gratuito
          </p>
          <Button onClick={ativarPlanoGratuito}>
            Ativar Plano Gratuito
          </Button>
        </Card>
      </div>
    );
  }

  const currentPrice = billingCycle === 'yearly' ? planoSelecionado.preco * 12 * 0.8 : planoSelecionado.preco;

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!billingInfo.nome.trim()) newErrors.nome = 'Nome é obrigatório';
      if (!billingInfo.email.trim()) newErrors.email = 'Email é obrigatório';
      if (!/\S+@\S+\.\S+/.test(billingInfo.email)) newErrors.email = 'Email inválido';
      if (!billingInfo.nif.trim()) newErrors.nif = 'NIF é obrigatório';
      if (!billingInfo.endereco.rua.trim()) newErrors.rua = 'Endereço é obrigatório';
      if (!billingInfo.endereco.cidade.trim()) newErrors.cidade = 'Cidade é obrigatória';
      if (!billingInfo.endereco.codigoPostal.trim()) newErrors.codigoPostal = 'Código postal é obrigatório';
      
      if (isCompanySubscription) {
        if (!billingInfo.empresa?.nome.trim()) newErrors.empresaNome = 'Nome da empresa é obrigatório';
        if (!billingInfo.empresa?.nipc.trim()) newErrors.empresaNipc = 'NIPC é obrigatório';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    } else {
      toast.error('Por favor, corrija os erros no formulário');
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubscriptionSuccess = async (paymentIntentId: string) => {
    setLoading(true);
    try {
      toast.loading('Ativando sua assinatura...', { duration: 2500 });
      
      // Simular processamento
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const novaAssinatura: AssinaturaUsuario = {
        id: Date.now().toString(),
        usuario_id: usuario!.id,
        plano_id: planoSelecionado.id,
        plano: planoSelecionado,
        status: 'ativo',
        data_inicio: new Date().toISOString(),
        data_fim: billingCycle === 'yearly' 
          ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
          : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date().toISOString()
      };
      
      atualizarAssinatura(novaAssinatura);
      
      // Salvar dados da assinatura
      const subscriptionData = {
        subscription: novaAssinatura,
        billing_info: billingInfo,
        payment_intent_id: paymentIntentId,
        billing_cycle: billingCycle
      };
      localStorage.setItem('current_subscription', JSON.stringify(subscriptionData));
      
      toast.success('🎉 Assinatura ativada com sucesso! Bem-vindo ao plano Premium!');
      navigate('/dashboard', { state: { subscriptionSuccess: true } });
    } catch (error) {
      toast.error('❌ Erro ao processar assinatura. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscriptionError = (error: string) => {
    toast.error(`❌ Erro na assinatura: ${error}`);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-slate-100">
                Informações de Faturação
              </h3>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="company-subscription"
                  checked={isCompanySubscription}
                  onChange={(e) => setIsCompanySubscription(e.target.checked)}
                  className="rounded border-slate-600 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="company-subscription" className="text-sm text-slate-300">
                  Assinatura empresarial
                </label>
              </div>
            </div>
            
            {/* Informações Pessoais */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Nome Completo"
                value={billingInfo.nome}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, nome: e.target.value }))}
                placeholder="Seu nome completo"
                erro={errors.nome}
              />
              <Input
                rotulo="Email"
                type="email"
                value={billingInfo.email}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, email: e.target.value }))}
                placeholder="seu@email.com"
                erro={errors.email}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Telefone"
                value={billingInfo.telefone}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, telefone: e.target.value }))}
                placeholder="+351 123 456 789"
              />
              <Input
                rotulo={isCompanySubscription ? "NIF Pessoal" : "NIF"}
                value={billingInfo.nif}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, nif: e.target.value }))}
                placeholder="123456789"
                erro={errors.nif}
              />
            </div>

            {/* Informações da Empresa */}
            {isCompanySubscription && (
              <div className="bg-slate-800 border border-slate-600 rounded-lg p-4">
                <h4 className="font-medium text-slate-200 mb-4 flex items-center">
                  <Building className="w-4 h-4 mr-2" />
                  Dados da Empresa
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    rotulo="Nome da Empresa"
                    value={billingInfo.empresa?.nome || ''}
                    onChange={(e) => setBillingInfo(prev => ({ 
                      ...prev, 
                      empresa: { ...prev.empresa!, nome: e.target.value }
                    }))}
                    placeholder="Nome da sua empresa"
                    erro={errors.empresaNome}
                  />
                  <Input
                    rotulo="NIPC"
                    value={billingInfo.empresa?.nipc || ''}
                    onChange={(e) => setBillingInfo(prev => ({ 
                      ...prev, 
                      empresa: { ...prev.empresa!, nipc: e.target.value }
                    }))}
                    placeholder="123456789"
                    erro={errors.empresaNipc}
                  />
                </div>
              </div>
            )}
            
            {/* Endereço */}
            <div className="space-y-4">
              <h4 className="font-medium text-slate-200 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Endereço de Faturação
              </h4>
              <Input
                rotulo="Rua e Número"
                value={billingInfo.endereco.rua}
                onChange={(e) => setBillingInfo(prev => ({ 
                  ...prev, 
                  endereco: { ...prev.endereco, rua: e.target.value }
                }))}
                placeholder="Rua das Flores, 123"
                erro={errors.rua}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  rotulo="Cidade"
                  value={billingInfo.endereco.cidade}
                  onChange={(e) => setBillingInfo(prev => ({ 
                    ...prev, 
                    endereco: { ...prev.endereco, cidade: e.target.value }
                  }))}
                  placeholder="Lisboa"
                  erro={errors.cidade}
                />
                <Input
                  rotulo="Código Postal"
                  value={billingInfo.endereco.codigoPostal}
                  onChange={(e) => setBillingInfo(prev => ({ 
                    ...prev, 
                    endereco: { ...prev.endereco, codigoPostal: e.target.value }
                  }))}
                  placeholder="1000-001"
                  erro={errors.codigoPostal}
                />
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-slate-300">
                    País
                  </label>
                  <select
                    value={billingInfo.endereco.pais}
                    onChange={(e) => setBillingInfo(prev => ({ 
                      ...prev, 
                      endereco: { ...prev.endereco, pais: e.target.value }
                    }))}
                    className="w-full px-3 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-800 text-slate-100"
                  >
                    <option value="Portugal">Portugal</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Espanha">Espanha</option>
                    <option value="França">França</option>
                    <option value="Alemanha">Alemanha</option>
                    <option value="Itália">Itália</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Benefícios do Upgrade */}
            <div className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-700 rounded-lg p-4">
              <h4 className="font-medium text-purple-200 mb-3 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Benefícios do Upgrade
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Percent className="w-4 h-4 text-green-400" />
                  <span className="text-purple-300">
                    Taxa reduzida para {planoSelecionado.taxaComissao}%
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Crown className="w-4 h-4 text-yellow-400" />
                  <span className="text-purple-300">Recursos premium</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span className="text-purple-300">Suporte prioritário</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-green-400" />
                  <span className="text-purple-300">Sem limites de produtos</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <Elements stripe={stripePromise}>
            <PaymentForm
              amount={currentPrice}
              description={`Assinatura ${planoSelecionado.nome} - ${billingCycle === 'yearly' ? 'Anual' : 'Mensal'}`}
              onSuccess={handleSubscriptionSuccess}
              onError={handleSubscriptionError}
              loading={loading}
              metadata={{
                customerName: billingInfo.nome,
                customerEmail: billingInfo.email,
                subscriptionPlan: planoSelecionado.id,
                billingCycle: billingCycle,
                isCompany: isCompanySubscription.toString()
              }}
            />
          </Elements>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/planos')}
            className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar aos Planos
          </button>
          
          <h1 className="text-3xl font-bold text-slate-100 mb-2">
            Upgrade para {planoSelecionado.nome}
          </h1>
          <p className="text-slate-400">
            Complete sua assinatura premium e comece a economizar nas taxas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário de Checkout */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              {/* Indicador de Progresso */}
              <div className="flex items-center mb-8">
                {[1, 2].map((step) => (
                  <React.Fragment key={step}>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-700 text-slate-400'
                    }`}>
                      {step < currentStep ? <Check className="w-5 h-5" /> : step}
                    </div>
                    {step < 2 && (
                      <div className={`flex-1 h-1 mx-4 ${
                        step < currentStep
                          ? 'bg-purple-600'
                          : 'bg-slate-700'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-100">
                  {currentStep === 1 ? 'Dados de Faturação' : 'Pagamento da Assinatura'}
                </h2>
                <p className="text-slate-400">
                  {currentStep === 1 
                    ? 'Preencha seus dados para a assinatura' 
                    : 'Configure seu método de pagamento recorrente'
                  }
                </p>
              </div>

              {renderStep()}

              {/* Navegação */}
              {currentStep === 1 && (
                <div className="flex justify-between mt-8">
                  <Button
                    variante="fantasma"
                    onClick={() => navigate('/planos')}
                  >
                    Voltar aos Planos
                  </Button>
                  <Button onClick={handleNext}>
                    Continuar para Pagamento
                  </Button>
                </div>
              )}
            </Card>

            {/* Informações sobre Assinatura */}
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-purple-400" />
                Como Funciona a Assinatura
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-900/20 rounded-full flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Cobrança Automática</p>
                      <p className="text-sm text-slate-400">
                        Renovação automática {billingCycle === 'yearly' ? 'anual' : 'mensal'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-900/20 rounded-full flex items-center justify-center mt-0.5">
                      <Shield className="w-3 h-3 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Cancele Quando Quiser</p>
                      <p className="text-sm text-slate-400">Sem taxas de cancelamento</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-900/20 rounded-full flex items-center justify-center mt-0.5">
                      <Crown className="w-3 h-3 text-purple-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Ativação Imediata</p>
                      <p className="text-sm text-slate-400">Benefícios aplicados na hora</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-yellow-900/20 rounded-full flex items-center justify-center mt-0.5">
                      <AlertTriangle className="w-3 h-3 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Fatura Mensal</p>
                      <p className="text-sm text-slate-400">Recibo enviado por email</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Resumo da Assinatura */}
          <div className="lg:col-span-1">
            <SubscriptionSummary
              plano={planoSelecionado}
              currentPlan={assinatura?.plano}
              billingCycle={billingCycle}
              onBillingCycleChange={setBillingCycle}
            />
          </div>
        </div>
      </div>
    </div>
  );
};