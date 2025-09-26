import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Elements } from '@stripe/react-stripe-js';
import { useAutenticacao } from '../contexts/AuthContext';
import { useProdutos } from '../hooks/useProducts';
import { stripePromise } from '../lib/stripe';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PaymentForm } from '../components/checkout/PaymentForm';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { Product } from '../types';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, User, Mail, MapPin, Phone, Building, FileText, Shield, CreditCard, TriangleAlert as AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

interface CheckoutItem {
  product: Product;
  quantity: number;
}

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

export const CheckoutPage: React.FC = () => {
  const { usuario } = useAutenticacao();
  const { produtos } = useProdutos();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [affiliateCode, setAffiliateCode] = useState('');
  const [isCompanyPurchase, setIsCompanyPurchase] = useState(false);
  
  // Obter produtos do carrinho ou da URL
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  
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

  useEffect(() => {
    // Verificar se há produtos para checkout
    const state = location.state as { productIds?: string[] };
    if (state?.productIds) {
      const items = state.productIds.map(id => {
        const product = produtos.find(p => p.id === id);
        return product ? { product, quantity: 1 } : null;
      }).filter(Boolean) as CheckoutItem[];
      setCheckoutItems(items);
    } else {
      // Carregar do localStorage (carrinho)
      const carrinho = localStorage.getItem('carrinho');
      if (carrinho) {
        try {
          const carrinhoData = JSON.parse(carrinho);
          const items = carrinhoData.map((item: any) => {
            const product = produtos.find(p => p.id === item.productId);
            return product ? { product, quantity: item.quantity } : null;
          }).filter(Boolean) as CheckoutItem[];
          setCheckoutItems(items);
        } catch (error) {
          console.error('Erro ao carregar carrinho:', error);
        }
      }
    }
  }, [location.state, produtos]);

  // Verificar código de afiliado na URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const refCode = urlParams.get('ref');
    if (refCode) {
      setAffiliateCode(refCode);
    }
  }, [location.search]);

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
      
      if (isCompanyPurchase) {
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

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    setLoading(true);
    try {
      toast.loading('Processando pagamento...', { duration: 2000 });
      
      // Simular processamento
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Salvar compra no localStorage
      const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
      const newPurchases = checkoutItems.map(item => ({
        id: `${paymentIntentId}_${item.product.id}`,
        product: item.product,
        amount: item.product.preco,
        status: 'completed',
        affiliate_code: affiliateCode || null,
        download_count: 0,
        created_at: new Date().toISOString(),
        billing_info: billingInfo,
        payment_intent_id: paymentIntentId
      }));
      
      purchases.push(...newPurchases);
      localStorage.setItem('purchases', JSON.stringify(purchases));
      
      // Limpar carrinho
      if (location.state?.directPurchase) {
        // Se foi compra direta, não limpar todo o carrinho
        const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
        const carrinhoAtualizado = carrinho.filter((item: any) => 
          !checkoutItems.some(checkoutItem => checkoutItem.product.id === item.productId)
        );
        localStorage.setItem('carrinho', JSON.stringify(carrinhoAtualizado));
      } else {
        localStorage.removeItem('carrinho');
      }
      
      toast.success('🎉 Pagamento realizado com sucesso!');
      navigate('/dashboard/biblioteca', { 
        state: { 
          purchaseSuccess: true, 
          products: checkoutItems.map(item => item.product) 
        } 
      });
    } catch (error) {
      toast.error('❌ Erro ao processar compra. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentError = (error: string) => {
    toast.error(`❌ Erro no pagamento: ${error}`);
  };

  if (checkoutItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            Carrinho Vazio
          </h2>
          <p className="text-slate-400 mb-6">
            Não há produtos para checkout
          </p>
          <Button onClick={() => navigate('/produtos')}>
            Explorar Produtos
          </Button>
        </Card>
      </div>
    );
  }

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
                  id="company-purchase"
                  checked={isCompanyPurchase}
                  onChange={(e) => setIsCompanyPurchase(e.target.checked)}
                  className="rounded border-slate-600 text-purple-600 focus:ring-purple-500"
                />
                <label htmlFor="company-purchase" className="text-sm text-slate-300">
                  Compra empresarial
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
                rotulo={isCompanyPurchase ? "NIF Pessoal" : "NIF"}
                value={billingInfo.nif}
                onChange={(e) => setBillingInfo(prev => ({ ...prev, nif: e.target.value }))}
                placeholder="123456789"
                erro={errors.nif}
              />
            </div>

            {/* Informações da Empresa */}
            {isCompanyPurchase && (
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

            {/* Código de Afiliado */}
            <div className="bg-slate-800 border border-slate-600 rounded-lg p-4">
              <h4 className="font-medium text-slate-200 mb-3 flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                Código de Afiliado (Opcional)
              </h4>
              <input
                type="text"
                value={affiliateCode}
                onChange={(e) => setAffiliateCode(e.target.value.toUpperCase())}
                placeholder="Digite o código do afiliado"
                className="w-full px-3 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-700 text-slate-100 placeholder-slate-400"
              />
              {affiliateCode && (
                <p className="text-sm text-green-400 mt-2 flex items-center">
                  <Check className="w-4 h-4 mr-1" />
                  Código aplicado: {affiliateCode}
                </p>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <Elements stripe={stripePromise}>
            <PaymentForm
              amount={checkoutItems.reduce((sum, item) => sum + (item.product.preco * item.quantity), 0)}
              description={`Compra de ${checkoutItems.length} produto(s) digital(is)`}
              onSuccess={handlePaymentSuccess}
              onError={handlePaymentError}
              loading={loading}
              metadata={{
                customerName: billingInfo.nome,
                customerEmail: billingInfo.email,
                affiliateCode: affiliateCode,
                productIds: checkoutItems.map(item => item.product.id).join(',')
              }}
            />
          </Elements>
        );

      default:
        return null;
    }
  };

  if (checkoutItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            Carrinho Vazio
          </h2>
          <p className="text-slate-400 mb-6">
            Não há produtos para checkout
          </p>
          <Button onClick={() => navigate('/produtos')}>
            Explorar Produtos
          </Button>
        </Card>
      </div>
    );
  }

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
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </button>
          
          <h1 className="text-3xl font-bold text-slate-100 mb-2">
            Finalizar Compra
          </h1>
          <p className="text-slate-400">
            Complete sua compra de forma segura e rápida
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
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-700 text-slate-400'
                    }`}>
                      {step < currentStep ? <Check className="w-5 h-5" /> : step}
                    </div>
                    {step < 2 && (
                      <div className={`flex-1 h-1 mx-4 ${
                        step < currentStep
                          ? 'bg-blue-600'
                          : 'bg-slate-700'
                      }`} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-slate-100">
                  {currentStep === 1 ? 'Dados de Faturação' : 'Pagamento'}
                </h2>
                <p className="text-slate-400">
                  {currentStep === 1 
                    ? 'Preencha seus dados para emissão da fatura' 
                    : 'Escolha seu método de pagamento preferido'
                  }
                </p>
              </div>

              {renderStep()}

              {/* Navegação */}
              {currentStep === 1 && (
                <div className="flex justify-between mt-8">
                  <Button
                    variante="fantasma"
                    onClick={() => navigate('/carrinho')}
                  >
                    Voltar ao Carrinho
                  </Button>
                  <Button onClick={handleNext}>
                    <span style={{ color: 'white' }}>
                    Continuar para Pagamento
                    </span>
                  </Button>
                </div>
              )}
            </Card>

            {/* Informações de Segurança */}
            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-green-400" />
                Segurança e Garantias
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-900/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-4 h-4 text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Pagamento Seguro</p>
                      <p className="text-sm text-slate-400">Criptografia SSL 256-bit</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-900/20 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">PCI DSS Compliant</p>
                      <p className="text-sm text-slate-400">Padrão de segurança de cartões</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-900/20 rounded-lg flex items-center justify-center">
                      <Check className="w-4 h-4 text-purple-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Garantia 30 Dias</p>
                      <p className="text-sm text-slate-400">Reembolso total garantido</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-900/20 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">Suporte 24/7</p>
                      <p className="text-sm text-slate-400">Ajuda sempre disponível</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <OrderSummary
              items={checkoutItems}
              affiliateCode={affiliateCode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};