import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { CreditCard, Lock, Shield, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Globe, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';

interface PaymentFormProps {
  amount: number;
  currency?: string;
  description: string;
  onSuccess: (paymentIntentId: string) => void;
  onError: (error: string) => void;
  loading?: boolean;
  metadata?: Record<string, string>;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  amount,
  currency = 'eur',
  description,
  onSuccess,
  onError,
  loading = false,
  metadata = {}
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card'>('card');

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#f1f5f9',
        backgroundColor: '#1e293b',
        '::placeholder': {
          color: '#64748b',
        },
        iconColor: '#8b5cf6',
      },
      invalid: {
        color: '#ef4444',
        iconColor: '#ef4444',
      },
    },
    hidePostalCode: true,
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      onError('Stripe não foi carregado corretamente');
      return;
    }

    if (paymentMethod === 'card') {
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) {
        onError('Elemento do cartão não encontrado');
        return;
      }

      setProcessing(true);

      try {
        // Criar Payment Intent
        const { error, paymentIntent } = await stripe.confirmCardPayment(
          'pi_demo_client_secret', // Em produção, isso viria do backend
          {
            payment_method: {
              card: cardElement,
              billing_details: {
                name: metadata.customerName || 'Cliente',
                email: metadata.customerEmail || '',
              },
            },
          }
        );

        if (error) {
          onError(error.message || 'Erro no pagamento');
        } else if (paymentIntent?.status === 'succeeded') {
          onSuccess(paymentIntent.id);
        } else {
          onError('Pagamento não foi concluído. Tente novamente.');
        }
      } catch (err) {
        onError('Erro inesperado no pagamento. Verifique seus dados e tente novamente.');
      } finally {
        setProcessing(false);
      }
    } else {
      // Simular outros métodos de pagamento
      setProcessing(true);
      try {
        // Simular processamento mais realista
        await new Promise(resolve => setTimeout(resolve, 3000));
        onSuccess(`${paymentMethod}_${Date.now()}`);
      } catch (err) {
        onError(`Erro no processamento via ${paymentMethod}. Tente novamente.`);
      } finally {
        setProcessing(false);
      }
    }
  };

  const handlePayPalPayment = () => {
    toast.loading('🔄 Redirecionando para PayPal...', { duration: 2000 });
    setTimeout(() => {
      onSuccess(`paypal_${Date.now()}`);
    }, 2000);
  };

  const handleMBWayPayment = () => {
    const phoneNumber = prompt('Digite seu número de telefone para MB WAY:');
    if (phoneNumber) {
      toast.loading('📱 Enviando notificação MB WAY...', { duration: 3000 });
      setTimeout(() => {
        onSuccess(`mbway_${Date.now()}`);
      }, 3000);
    } else {
      toast.error('Número de telefone é obrigatório para MB WAY');
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-slate-100 mb-6">
        Método de Pagamento
      </h3>

      {/* Seleção do Método de Pagamento */}
      <div className="grid grid-cols-1 gap-4 mb-6">
        <button
          onClick={() => setPaymentMethod('card')}
          className="p-4 border-2 border-purple-500 bg-purple-900/20 rounded-lg"
        >
          <div className="flex flex-col items-center space-y-2">
            <CreditCard className="w-6 h-6 text-purple-400" />
            <span className="text-sm font-medium text-slate-100">Cartão</span>
            <span className="text-xs text-slate-400">Visa, Mastercard</span>
          </div>
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-4 mb-6">
          <div className="space-y-1">
            <label className="block text-sm font-medium text-slate-300">
              Informações do Cartão
            </label>
            <div className="p-4 border border-slate-600 rounded-lg bg-slate-800">
              <CardElement options={cardElementOptions} />
            </div>
          </div>

          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-200 mb-1">
                  Pagamento Seguro
                </p>
                <p className="text-sm text-blue-300">
                  Seus dados são protegidos com criptografia SSL de 256 bits. 
                  Não armazenamos informações do cartão.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Resumo do Pagamento */}
        <div className="bg-slate-800 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-slate-100 mb-3">Resumo do Pagamento</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Descrição:</span>
              <span className="text-slate-200">{description}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Valor:</span>
              <span className="text-slate-200">€{amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Moeda:</span>
              <span className="text-slate-200">{currency.toUpperCase()}</span>
            </div>
          </div>
        </div>

        {/* Botão de Pagamento */}
        <Button
          type="submit"
          className="w-full"
          carregando={processing || loading}
          disabled={!stripe || processing || loading}
        >
          <Lock className="w-4 h-4 mr-2" />
          Pagar €{amount.toFixed(2)}
        </Button>

        {/* Garantias de Segurança */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-green-400" />
            <span>SSL 256-bit</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span>PCI DSS Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-green-400" />
            <span>Dados Protegidos</span>
          </div>
        </div>
      </form>
    </Card>
  );
};