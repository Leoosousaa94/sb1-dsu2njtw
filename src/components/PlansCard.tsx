import React from 'react';
import { PlanoAssinatura } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Check, Star, Crown, Zap, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlansCardProps {
  plano: PlanoAssinatura;
  planoAtual?: boolean;
  aoEscolherPlano: (plano: PlanoAssinatura) => void;
}

export const PlansCard: React.FC<PlansCardProps> = ({ 
  plano, 
  planoAtual = false, 
  aoEscolherPlano 
}) => {
  const isPremium = plano.id === 'premium';

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="relative h-full"
    >
      <Card 
        className={`p-8 h-full relative overflow-hidden bg-white/5 backdrop-blur-xl border ${
          plano.popular ? 'border-blue-400/50 shadow-2xl shadow-blue-500/25' : 'border-white/10'
        }`}
      >
        {/* Popular Badge */}
        {plano.popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-lg backdrop-blur-lg">
              <Star className="w-4 h-4 mr-2 fill-current" />
              Mais Popular
            </div>
          </div>
        )}
        
        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center shadow-md ${
              isPremium 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
                : 'bg-gradient-to-r from-slate-600 to-slate-700'
            }`}>
              {isPremium ? (
                <Crown className="w-8 h-8 text-white" />
              ) : (
                <Zap className="w-8 h-8 text-white" />
              )}
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">
              {plano.nome}
            </h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {plano.descricao}
            </p>
            
            {/* Price Display */}
            <div className="mb-6">
              <div className="flex items-baseline justify-center space-x-2">
                <span className={`text-4xl font-bold ${
                  isPremium 
                    ? 'text-blue-400' 
                    : 'text-white'
                }`}>
                  €{plano.preco}
                </span>
                {plano.preco > 0 && (
                  <span className="text-slate-400 text-lg">/mês</span>
                )}
              </div>
              
              {plano.preco === 0 && (
                <p className="text-emerald-400 font-semibold mt-2">
                  Grátis para sempre
                </p>
              )}
            </div>
            
            {/* Commission Rate Highlight */}
            <div className={`rounded-lg p-4 mb-8 ${
              isPremium 
                ? 'bg-emerald-500/10 border border-emerald-400/20 backdrop-blur-lg' 
                : 'bg-white/5 border border-white/10 backdrop-blur-lg'
            }`}>
              <div className="flex items-center justify-center space-x-2 mb-2">
                <TrendingUp className={`w-4 h-4 ${isPremium ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span className="text-sm font-semibold text-slate-300">
                  Taxa de Comissão
                </span>
              </div>
              <p className={`text-3xl font-bold ${
                isPremium 
                  ? 'text-emerald-400' 
                  : 'text-slate-300'
              }`}>
                {plano.taxaComissao}%
              </p>
              {isPremium && (
                <p className="text-sm text-emerald-300 mt-1">
                  Economia de 5% por venda
                </p>
              )}
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-3 mb-8">
            {plano.recursos.map((recurso, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  isPremium 
                    ? 'bg-emerald-500' 
                    : 'bg-slate-600'
                }`}>
                  <Check className={`w-3 h-3 ${isPremium ? 'text-white' : 'text-slate-300'}`} />
                </div>
                <span className="text-slate-300 text-sm leading-relaxed">
                  {recurso}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-auto">
            {planoAtual ? (
              <Button 
                className="w-full" 
                variante="contorno"
                disabled
                icon={<Shield className="w-4 h-4" />}
              >
                Plano Atual Ativo
              </Button>
            ) : (
              <Button 
                className="w-full" 
                variante={plano.popular ? 'gradient' : 'contorno'}
                onClick={() => aoEscolherPlano(plano)}
                icon={isPremium ? <Crown className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
              >
                {plano.preco === 0 ? 'Continuar Gratuito' : 'Upgrade Premium'}
                {!planoAtual && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            )}
          </div>

          {/* Value Proposition */}
          {isPremium && (
            <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-400/20 backdrop-blur-lg">
              <p className="text-xs text-center text-blue-300 font-semibold">
                Pague-se em apenas 3 vendas
              </p>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};