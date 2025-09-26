import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  CreditCard,
  Shield
} from 'lucide-react';
import { Check, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

export const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const taxas = subtotal * 0.023; // 2.3% taxa de processamento
  const total = subtotal + taxas;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Carrinho vazio');
      return;
    }
    
    navigate('/checkout', {
      state: {
        productIds: cartItems.map(item => item.productId)
      }
    });
  };

  const handleClearCart = () => {
    if (window.confirm('Tem certeza que deseja limpar o carrinho?')) {
      clearCart();
      toast.success('Carrinho limpo!');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/produtos"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continuar Comprando
          </Link>
          
          <Card className="p-12 text-center">
            <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-8 h-8 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100 mb-4">
              Seu carrinho está vazio
            </h2>
            <p className="text-slate-400 mb-6">
              Explore nossos produtos digitais e adicione ao carrinho
            </p>
            <Button onClick={() => navigate('/produtos')}>
              Explorar Produtos
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <Link
          to="/produtos"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continuar Comprando
        </Link>
        
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">
              Carrinho de Compras
            </h1>
            <p className="text-slate-400">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'} no carrinho
            </p>
          </div>
          
          {cartItems.length > 0 && (
            <Button variante="fantasma" onClick={handleClearCart}>
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar Carrinho
            </Button>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Produtos */}
        <div className="lg:col-span-2 space-y-4 order-2 lg:order-1">
          {cartItems.map((item, index) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                  <img
                    src={item.product.image_url}
                    alt={item.product.titulo}
                    className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-lg mobile-image-fix"
                  />
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-100 mb-2">
                      {item.product.titulo}
                    </h3>
                    <p className="text-slate-400 text-sm mb-2 line-clamp-2">
                      {item.product.descricao}
                    </p>
                    <div className="flex items-center space-x-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-900/20 text-purple-300">
                        {item.product.categoria}
                      </span>
                      <span className="text-sm text-slate-400">
                        Por {item.product.produtor.nome}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                    {/* Controles de Quantidade */}
                    <div className="flex items-center justify-center space-x-2 w-full sm:w-auto">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-4 h-4 text-slate-300" />
                      </button>
                      <span className="w-8 text-center text-slate-100 font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-4 h-4 text-slate-300" />
                      </button>
                    </div>
                    
                    {/* Preço */}
                    <div className="text-center sm:text-right w-full sm:w-auto">
                      <p className="text-xl font-bold text-slate-100">
                        €{(item.product.preco * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-sm text-slate-400">
                          €{item.product.preco.toFixed(2)} cada
                        </p>
                      )}
                    </div>
                    
                    {/* Remover */}
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-lg transition-colors self-center sm:self-auto"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Resumo do Pedido */}
        <div className="lg:col-span-1 order-1 lg:order-2">
          <Card className="p-6 sticky top-8">
            <h3 className="text-lg font-semibold text-slate-100 mb-6">
              Resumo do Pedido
            </h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal ({cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'})</span>
                <span>€{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Taxa de processamento</span>
                <span>€{taxas.toFixed(2)}</span>
              </div>
            </div>

            <hr className="border-slate-600 mb-6" />

            <div className="flex justify-between text-xl font-bold text-slate-100 mb-6">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>

            <Button 
              className="w-full mb-4" 
              size="lg"
              onClick={handleCheckout}
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Finalizar Compra
            </Button>

            {/* Garantias */}
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-400" />
                <span>Pagamento 100% seguro</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-400" />
                <span>Garantia de reembolso 30 dias</span>
              </div>
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-green-400" />
                <span>Acesso imediato após pagamento</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};