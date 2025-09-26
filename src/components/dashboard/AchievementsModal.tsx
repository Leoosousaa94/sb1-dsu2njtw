import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { UserProgress, Achievement } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Trophy,
  Gift,
  Crown,
  Star,
  Target,
  CheckCircle,
  Lock,
  TrendingUp,
  Award,
  Zap,
  Sparkles
} from 'lucide-react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProgress: UserProgress;
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  userProgress
}) => {
  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'bronze': return '🥉';
      case 'silver': return '🥈';
      case 'gold': return '🥇';
      case 'diamond': return '💎';
      default: return '🌱';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze': return 'from-amber-500 to-orange-600';
      case 'silver': return 'from-gray-400 to-gray-600';
      case 'gold': return 'from-yellow-400 to-yellow-600';
      case 'diamond': return 'from-blue-400 to-purple-600';
      default: return 'from-gray-500 to-gray-700';
    }
  };

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'badge': return <Award className="w-4 h-4" />;
      case 'commission_boost': return <TrendingUp className="w-4 h-4" />;
      case 'exclusive_access': return <Crown className="w-4 h-4" />;
      case 'cash_bonus': return <Gift className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={onClose}
          />

          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Card className="p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Sistema de Conquistas
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300">
                        Alcance metas e ganhe prêmios exclusivos
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Status Atual */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-emerald-800 dark:text-emerald-200">
                        Vendas Totais
                      </h3>
                      <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      €{userProgress.total_sales_volume.toLocaleString()}
                    </p>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200 dark:border-purple-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-purple-800 dark:text-purple-200">
                        Tier Atual
                      </h3>
                      <Crown className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{getTierIcon(userProgress.current_tier)}</span>
                      <span className="text-xl font-bold text-purple-600 dark:text-purple-400 capitalize">
                        {userProgress.current_tier}
                      </span>
                    </div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-200 dark:border-amber-800">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-amber-800 dark:text-amber-200">
                        Boost Ativo
                      </h3>
                      <Zap className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                      +{userProgress.commission_boost}%
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Comissão extra
                    </p>
                  </Card>
                </div>

                {/* Lista de Conquistas */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Todas as Conquistas
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {userProgress.achievements.map((achievement, index) => (
                      <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`relative overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                          achievement.unlocked
                            ? 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/20'
                            : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                        }`}
                      >
                        {achievement.unlocked && (
                          <div className="absolute top-3 right-3">
                            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                          </div>
                        )}
                        
                        <div className="p-6">
                          <div className="flex items-start space-x-4 mb-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                              achievement.unlocked 
                                ? `bg-gradient-to-r ${achievement.color} shadow-lg` 
                                : 'bg-gray-200 dark:bg-gray-700 grayscale'
                            }`}>
                              {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6 text-gray-400" />}
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-bold mb-1 ${
                                achievement.unlocked 
                                  ? 'text-gray-900 dark:text-white' 
                                  : 'text-gray-500 dark:text-gray-400'
                              }`}>
                                {achievement.title}
                              </h4>
                              <p className={`text-sm ${
                                achievement.unlocked 
                                  ? 'text-gray-600 dark:text-gray-300' 
                                  : 'text-gray-400 dark:text-gray-500'
                              }`}>
                                {achievement.description}
                              </p>
                            </div>
                          </div>

                          {/* Progresso */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                €{userProgress.total_sales_volume.toLocaleString()} / €{achievement.target_amount.toLocaleString()}
                              </span>
                              <span className="text-xs font-bold text-gray-900 dark:text-white">
                                {achievement.progress.toFixed(1)}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-500 ${
                                  achievement.unlocked 
                                    ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                                    : `bg-gradient-to-r ${achievement.color}`
                                }`}
                                style={{ width: `${Math.min(achievement.progress, 100)}%` }}
                              />
                            </div>
                          </div>

                          {/* Recompensa */}
                          <div className={`flex items-center space-x-2 p-3 rounded-lg ${
                            achievement.unlocked 
                              ? 'bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700' 
                              : 'bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                          }`}>
                            {getRewardIcon(achievement.reward_type)}
                            <div>
                              <p className={`text-sm font-bold ${
                                achievement.unlocked 
                                  ? 'text-green-800 dark:text-green-200' 
                                  : 'text-gray-600 dark:text-gray-400'
                              }`}>
                                {achievement.reward_value}
                              </p>
                              <p className={`text-xs ${
                                achievement.unlocked 
                                  ? 'text-green-600 dark:text-green-400' 
                                  : 'text-gray-500 dark:text-gray-500'
                              }`}>
                                {achievement.reward_description}
                              </p>
                            </div>
                          </div>

                          {achievement.unlocked && achievement.unlocked_at && (
                            <p className="text-xs text-green-600 dark:text-green-400 mt-2 text-center">
                              Desbloqueado em {new Date(achievement.unlocked_at).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Informações sobre o Sistema */}
                <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                  <div className="flex items-center space-x-3 mb-4">
                    <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100">
                      Como Funciona o Sistema de Prêmios
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">
                        🎯 Metas de Vendas
                      </h4>
                      <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                        <li>• €100K - Tier Bronze + 1% boost</li>
                        <li>• €500K - Tier Prata + 3% boost</li>
                        <li>• €1M - Tier Ouro + 5% boost</li>
                        <li>• €2M - Tier Diamante + 10% boost</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">
                        🎁 Tipos de Prêmios
                      </h4>
                      <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                        <li>• Badges exclusivos no perfil</li>
                        <li>• Boost permanente na comissão</li>
                        <li>• Acesso a recursos VIP</li>
                        <li>• Bônus em dinheiro</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};