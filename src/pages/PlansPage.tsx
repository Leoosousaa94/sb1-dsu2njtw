import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAutenticacao } from '../contexts/AuthContext';
import { usePlanos } from '../hooks/usePlans';
import { PlansCard } from '../components/PlansCard';
import { PlanoAssinatura, AssinaturaUsuario } from '../types';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export const PaginaPlanos: React.FC = () => {
  const { usuario, assinatura, atualizarAssinatura } = useAutenticacao();
  const { planos, carregando } = usePlanos();
  const navigate = useNavigate();

  const aoEscolherPlano = async (plano: PlanoAssinatura) => {
    if (!usuario) {
      navigate('/entrar');
      return;
    }

    try {
      if (plano.preco === 0) {
        // Redirecionar para checkout de assinatura
        navigate('/checkout/assinatura', { state: { planoId: plano.id } });
      } else {
        // Redirecionar para checkout de assinatura premium
        navigate('/checkout/assinatura', { state: { planoId: plano.id } });
      }
    } catch (error) {
      toast.error('Erro ao processar plano. Tente novamente.');
    }
  };

  if (carregando) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Carregando planos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu Plano
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Comece gratuitamente ou faça upgrade para taxas reduzidas e recursos premium
          </p>
          
          {assinatura && (
            <div className="mt-6 inline-flex items-center px-4 py-2 bg-blue-500/20 backdrop-blur-lg border border-blue-400/20 rounded-full">
              <span className="text-sm font-medium text-blue-300">
                Plano atual: {assinatura.plano.nome}
              </span>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {planos.map((plano, index) => (
            <motion.div
              key={plano.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <PlansCard
                plano={plano}
                planoAtual={assinatura?.plano_id === plano.id}
                aoEscolherPlano={aoEscolherPlano}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-white/10 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Comparação de Taxas
            </h3>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-2">9%</div>
                <p className="text-slate-400">Plano Gratuito</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500 mb-2">4%</div>
                <p className="text-slate-400">Plano Premium</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-4">
              * Taxas aplicadas sobre cada venda realizada
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};