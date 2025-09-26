import React from 'react';
import { Card } from '../ui/Card';
import { PlanoAssinatura } from '../../types';
import { calculateFees } from '../../lib/stripe';
import {
  Crown,
  Calendar,
  Percent,
  Calculator,
  TrendingDown,
  Star,
  Check,
  Shield,
  RefreshCw,
  X
} from 'lucide-react';

interface SubscriptionSummaryProps {
  plano: PlanoAssinatura;
  currentPlan?: PlanoAssinatura;
  billingCycle?: 'monthly' | 'yearly';
  onBillingCycleChange?: (cycle: 'monthly' | 'yearly') => void;
}

export const SubscriptionSummary: React.FC<SubscriptionSummaryProps> = ({
  plano,
  currentPlan,
  billingCycle = 'monthly',
  onBillingCycleChange
}) => {
  const monthlyPrice = plano.preco;
  const yearlyPrice = monthlyPrice * 12 * 0.8; // 20% desconto anual
  const currentPrice = billingCycle === 'yearly' ? yearlyPrice : monthlyPrice;
  
  const fees = calculateFees(currentPrice);
  const total = currentPrice + fees.totalFees;

  const savings = currentPlan ? (currentPlan.taxaComissao - plano.taxaComissao) : 0;
  const yearlySavings = monthlyPrice * 12 - yearlyPrice;

  return (
    <Card className="p-6 sticky top-8">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-slate-100 mb-2">
          {plano.nome}
        </h3>
        <p className="text-slate-400">{plano.descricao}</p>
      </div>

      {/* Seleção de Ciclo de Faturação */}
      {plano.preco > 0 && onBillingCycleChange && (
        <div className="mb-6">
          <div className="bg-slate-800 rounded-lg p-1 grid grid-cols-2">
            <button
              onClick={() => onBillingCycleChange('monthly')}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mensal
            </button>
            <button
              onClick={() => onBillingCycleChange('yearly')}
              className={`py-2 px-3 rounded-md text-sm font-medium transition-all relative ${
                billingCycle === 'yearly'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Anual
              <span className="absolute -top-2 -right-1 bg-green-500 text-white text-xs px-1 rounded">
                -20%
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Preço */}
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-purple-400 mb-2">
          €{currentPrice.toFixed(2)}
        </div>
        <p className="text-slate-400">
          {billingCycle === 'yearly' ? 'por ano' : 'por mês'}
        </p>
        
        {billingCycle === 'yearly' && yearlySavings > 0 && (
          <div className="mt-2 inline-flex items-center px-3 py-1 bg-green-900/20 text-green-400 rounded-full text-sm">
            <TrendingDown className="w-4 h-4 mr-1" />
            Economize €{yearlySavings.toFixed(2)}/ano
          </div>
        )}
      </div>

      {/* Nova Taxa de Comissão */}
      <div className="bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-lg p-4 mb-6">
        <div className="text-center">
          <p className="text-sm font-medium text-slate-200 mb-1">
            Nova Taxa de Comissão
          </p>
          <p className="text-3xl font-bold text-green-400">
            {plano.taxaComissao}%
          </p>
          {currentPlan && savings > 0 && (
            <p className="text-sm text-green-300 mt-1">
              Economia de {savings}% por venda
            </p>
          )}
        </div>
      </div>

      {/* Comparação com Plano Atual */}
      {currentPlan && currentPlan.id !== plano.id && (
        <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-4 mb-6">
          <h4 className="font-medium text-yellow-200 mb-3">
            Comparação de Planos
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-400">Atual</p>
              <p className="font-medium text-slate-200">{currentPlan.nome}</p>
              <p className="text-red-400">Taxa: {currentPlan.taxaComissao}%</p>
            </div>
            <div>
              <p className="text-slate-400">Novo</p>
              <p className="font-medium text-slate-200">{plano.nome}</p>
              <p className="text-green-400">Taxa: {plano.taxaComissao}%</p>
            </div>
          </div>
        </div>
      )}

      {/* Recursos Incluídos */}
      <div className="space-y-3 mb-6">
        <h4 className="font-medium text-slate-200">Recursos Incluídos:</h4>
        {plano.recursos.map((recurso, index) => (
          <div key={index} className="flex items-center space-x-2">
            <Check className="w-4 h-4 text-green-400" />
            <span className="text-sm text-slate-300">{recurso}</span>
          </div>
        ))}
      </div>

      {/* Detalhes da Cobrança */}
      <div className="bg-slate-800 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-slate-200 mb-3">Detalhes da Cobrança</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Plano:</span>
            <span className="text-slate-200">€{currentPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Taxa de processamento:</span>
            <span className="text-slate-200">€{fees.totalFees.toFixed(2)}</span>
          </div>
          <hr className="border-slate-600" />
          <div className="flex justify-between font-medium">
            <span className="text-slate-200">Total:</span>
            <span className="text-slate-100">€{total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Informações da Assinatura */}
      <div className="space-y-3 text-sm text-slate-400">
        <div className="flex items-center space-x-2">
          <RefreshCw className="w-4 h-4 text-blue-400" />
          <span>Renovação automática</span>
        </div>
        <div className="flex items-center space-x-2">
          <X className="w-4 h-4 text-green-400" />
          <span>Cancele a qualquer momento</span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-purple-400" />
          <span>Primeira cobrança hoje</span>
        </div>
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-green-400" />
          <span>Sem taxas de cancelamento</span>
        </div>
      </div>

      {/* Simulador de Economia */}
      {savings > 0 && (
        <div className="mt-6 p-4 bg-green-900/20 border border-green-700 rounded-lg">
          <h4 className="font-medium text-green-200 mb-2">
            💰 Simulador de Economia
          </h4>
          <div className="text-sm text-green-300 space-y-1">
            <p>Com 10 vendas de €100:</p>
            <p>• Plano atual: €{(1000 * currentPlan!.taxaComissao / 100).toFixed(2)} em taxas</p>
            <p>• Novo plano: €{(1000 * plano.taxaComissao / 100).toFixed(2)} em taxas</p>
            <p className="font-semibold">
              Economia: €{(1000 * savings / 100).toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};