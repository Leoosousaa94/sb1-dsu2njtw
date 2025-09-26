import React from 'react';
import { Card } from '../ui/Card';
import { Product } from '../../types';
import { calculateFees, formatCurrency } from '../../lib/stripe';
import {
  ShoppingCart,
  Tag,
  Calculator,
  CreditCard,
  Shield,
  Clock,
  CheckCircle
} from 'lucide-react';

interface OrderSummaryProps {
  items: Array<{
    product: Product;
    quantity: number;
  }>;
  affiliateCode?: string;
  discountAmount?: number;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  items,
  affiliateCode,
  discountAmount = 0
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.product.preco * item.quantity), 0);
  const fees = calculateFees(subtotal);
  const discount = discountAmount;
  const total = subtotal + fees.totalFees - discount;

  return (
    <Card className="p-6 sticky top-8">
      <div className="flex items-center space-x-2 mb-6">
        <ShoppingCart className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-slate-100">
          Resumo do Pedido
        </h3>
      </div>
      
      {/* Lista de Produtos */}
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.product.id} className="flex items-center space-x-3">
            <img
              src={item.product.image_url}
              alt={item.product.titulo}
              className="w-12 h-12 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h4 className="font-medium text-slate-100 text-sm line-clamp-1">
                {item.product.titulo}
              </h4>
              <p className="text-xs text-slate-400">
                Qtd: {item.quantity} × €{item.product.preco.toFixed(2)}
              </p>
            </div>
            <span className="font-semibold text-slate-100">
              €{(item.product.preco * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <hr className="border-slate-600 mb-4" />

      {/* Cálculos */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-slate-300">
          <span>Subtotal</span>
          <span>€{subtotal.toFixed(2)}</span>
        </div>
        
        {affiliateCode && (
          <div className="flex justify-between text-green-400">
            <div className="flex items-center space-x-1">
              <Tag className="w-4 h-4" />
              <span>Código: {affiliateCode}</span>
            </div>
            <span>Aplicado</span>
          </div>
        )}
        
        {discount > 0 && (
          <div className="flex justify-between text-green-400">
            <span>Desconto</span>
            <span>-€{discount.toFixed(2)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-slate-400 text-sm">
          <span>Taxa Stripe (2.9% + €0.25)</span>
          <span>€{fees.stripeFee.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between text-slate-400 text-sm">
          <span>Taxa da Plataforma (2.5%)</span>
          <span>€{fees.platformFee.toFixed(2)}</span>
        </div>
      </div>

      <hr className="border-slate-600 mb-4" />

      <div className="flex justify-between text-xl font-bold text-slate-100 mb-6">
        <span>Total</span>
        <span>€{total.toFixed(2)}</span>
      </div>

      {/* Garantias */}
      <div className="space-y-3 text-sm text-slate-400">
        <div className="flex items-center space-x-2">
          <Shield className="w-4 h-4 text-green-400" />
          <span>Pagamento 100% seguro</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-4 h-4 text-green-400" />
          <span>Garantia de reembolso 30 dias</span>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-green-400" />
          <span>Acesso imediato após pagamento</span>
        </div>
        <div className="flex items-center space-x-2">
          <CreditCard className="w-4 h-4 text-green-400" />
          <span>Suporte a todos os cartões</span>
        </div>
      </div>

      {/* Informações Fiscais */}
      <div className="mt-6 p-4 bg-slate-800 rounded-lg">
        <h4 className="font-medium text-slate-200 mb-2">Informações Fiscais</h4>
        <div className="text-xs text-slate-400 space-y-1">
          <p>• IVA incluído quando aplicável</p>
          <p>• Fatura enviada por email</p>
          <p>• Empresa: AvyraApp, Lda.</p>
          <p>• NIPC: 123 456 789</p>
        </div>
      </div>
    </Card>
  );
};