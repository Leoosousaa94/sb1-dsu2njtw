import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';
import { useAutenticacao } from '../contexts/AuthContext';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Star, ShoppingCart, Eye, TrendingUp, UserCheck, ArrowRight, Tag, Crown, Zap, Award, Heart, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface ProductCardProps {
  produto: Product;
  mostrarOpcaoAfiliado?: boolean;
  isAffiliateView?: boolean;
  onCreateAffiliateLink?: (productId: string, productTitle: string, commissionRate: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  produto, 
  mostrarOpcaoAfiliado = false,
  isAffiliateView = false,
  onCreateAffiliateLink
}) => {
  const { addToCart } = useCart();
  const { usuario } = useAutenticacao();
  const navigate = useNavigate();

  const adicionarAoCarrinho = () => {
    addToCart(produto);
    toast.success('Produto adicionado ao carrinho!');
  };

  const handleBuyNow = () => {
    if (!usuario) {
      toast.error('Faça login para comprar');
      navigate('/entrar');
      return;
    }
    
    addToCart(produto);
    navigate('/checkout', {
      state: {
        productIds: [produto.id],
        directPurchase: true
      }
    });
  };

  const gerarLinkAfiliado = async () => {
    if (onCreateAffiliateLink) {
      onCreateAffiliateLink(produto.id, produto.titulo, produto.taxa_comissao);
    }
  };

  const isPopular = produto.total_vendas > 100;
  const isHighRated = produto.avaliacao >= 4.5;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card hover className="product-card h-full flex flex-col group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20">
        <div className="product-card-image">
          <img
            src={produto.image_url}
            alt={produto.titulo}
            className="w-full h-full object-cover"
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col space-y-2">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/20 backdrop-blur-lg">
              {produto.categoria}
            </span>
            {isPopular && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-300 border border-yellow-400/20 backdrop-blur-lg">
                <Crown className="w-3 h-3 mr-1" />
                Bestseller
              </span>
            )}
            {isHighRated && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-400/20 backdrop-blur-lg">
                <Award className="w-3 h-3 mr-1" />
                Top Rated
              </span>
            )}
          </div>

          {produto.taxa_comissao > 0 && (
            <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-lg">
              <Tag className="w-3 h-3 inline mr-1" />
              {produto.taxa_comissao}%
            </div>
          )}

          {/* Hover Overlay */}
          <div className="product-card-overlay">
            <Link to={`/produtos/${produto.id}`} className="w-full">
              <Button 
                size="lg" 
                className="bg-white/90 text-slate-900 hover:bg-white shadow-2xl backdrop-blur-lg"
                icon={<Play className="w-5 h-5" />}
              >
                Ver Detalhes
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="p-6 flex-1 flex flex-col space-y-4">
          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-bold text-white line-clamp-2 flex-1 mr-2 group-hover:text-blue-400 transition-colors">
                {produto.titulo}
              </h3>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors group">
                <Heart className="w-4 h-4 text-slate-400 group-hover:text-red-400 transition-colors" />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(produto.avaliacao || 0)
                        ? 'text-yellow-400 fill-current'
                        : 'text-slate-600'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <span>({produto.total_vendas || 0})</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 text-sm">
              <div className="flex items-center space-x-1 text-slate-400">
                <TrendingUp className="w-4 h-4" />
                <span>{produto.total_vendas} vendas</span>
              </div>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">
                Por {produto.produtor.nome}
              </span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-white">
                  €{produto.preco}
                </span>
                {produto.taxa_comissao > 0 && (
                  <p className="text-sm text-emerald-400 font-semibold">
                    Comissão: €{(produto.preco * produto.taxa_comissao / 100).toFixed(2)}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex space-x-2">
              {isAffiliateView ? (
                <Button
                  variante="gradient"
                  size="md"
                  onClick={gerarLinkAfiliado}
                  className="flex-1"
                  icon={<UserCheck className="w-4 h-4" />}
                >
                  Afiliar-se
                </Button>
              ) : mostrarOpcaoAfiliado ? (
                <Button
                  variante="gradient"
                  size="md"
                  className="flex-1"
                  onClick={gerarLinkAfiliado}
                  icon={<UserCheck className="w-4 h-4" />}
                >
                  Afiliar
                </Button>
              ) : (
                <>
                  <Button
                    variante="gradient"
                    size="md"
                    className="flex-1"
                    onClick={handleBuyNow}
                    icon={<ShoppingCart className="w-4 h-4" />}
                  >
                    Comprar
                  </Button>
                  <Button
                    variante="contorno"
                    size="md"
                    onClick={adicionarAoCarrinho}
                    className="px-4"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};