import { useState, useEffect } from 'react';
import { useAutenticacao } from '../contexts/AuthContext';
import { Achievement, UserProgress } from '../types';

export const useAchievements = () => {
  const { usuario } = useAutenticacao();
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  const achievements: Achievement[] = [
    {
      id: 'first_sales',
      title: 'Vendedor Bronze',
      description: 'Alcance €100K em vendas totais',
      icon: '🚀',
      target_amount: 100000,
      reward_type: 'badge',
      reward_value: 'Vendedor Bronze',
      reward_description: 'Badge exclusivo + 1% de boost na comissão',
      color: 'from-amber-500 to-orange-600',
      gradient: 'bg-gradient-to-r from-amber-500 to-orange-600',
      unlocked: false,
      progress: 0,
      tier: 'bronze'
    },
    {
      id: 'power_seller',
      title: 'Vendedor Prata',
      description: 'Alcance €500K em vendas totais',
      icon: '🥈',
      target_amount: 500000,
      reward_type: 'commission_boost',
      reward_value: '3% boost permanente',
      reward_description: 'Aumento permanente de 3% na comissão + Badge Prata',
      color: 'from-gray-400 to-gray-600',
      gradient: 'bg-gradient-to-r from-gray-400 to-gray-600',
      unlocked: false,
      progress: 0,
      tier: 'silver'
    },
    {
      id: 'millionaire',
      title: 'Vendedor Ouro',
      description: 'Alcance €1M em vendas totais',
      icon: '🥇',
      target_amount: 1000000,
      reward_type: 'exclusive_access',
      reward_value: '€5.000 bônus',
      reward_description: 'Bônus de €5.000 + Acesso VIP + Badge Ouro',
      color: 'from-yellow-400 to-yellow-600',
      gradient: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
      unlocked: false,
      progress: 0,
      tier: 'gold'
    },
    {
      id: 'legend',
      title: 'Elite Diamante',
      description: 'Alcance €2M em vendas totais',
      icon: '💎',
      target_amount: 2000000,
      reward_type: 'exclusive_access',
      reward_value: '€10.000 + Prêmio Secreto',
      reward_description: 'Bônus de €10.000 + Prêmio Secreto Exclusivo + Badge Diamante',
      color: 'from-blue-400 to-purple-600',
      gradient: 'bg-gradient-to-r from-blue-400 to-purple-600',
      unlocked: false,
      progress: 0,
      tier: 'diamond'
    }
  ];

  useEffect(() => {
    // APENAS para produtores e afiliados
    if (usuario && ['produtor', 'afiliado'].includes(usuario.papel)) {
      loadUserProgress();
    } else {
      setUserProgress(null);
      setLoading(false);
    }
  }, [usuario]);

  const loadUserProgress = () => {
    setLoading(true);
    try {
      // Simular dados de progresso baseados no papel do usuário
      const salesVolume = usuario?.papel === 'produtor' ? 75000 : 35000;
      
      const progressData: UserProgress = {
        user_id: usuario!.id,
        total_sales_volume: salesVolume,
        achievements: achievements.map(achievement => ({
          ...achievement,
          unlocked: salesVolume >= achievement.target_amount,
          unlocked_at: salesVolume >= achievement.target_amount ? '2024-01-15T10:30:00Z' : undefined,
          progress: Math.min((salesVolume / achievement.target_amount) * 100, 100)
        })),
        current_tier: salesVolume >= 1000000 ? 'gold' : 
                     salesVolume >= 500000 ? 'silver' : 
                     salesVolume >= 100000 ? 'bronze' : 'starter',
        next_milestone: salesVolume < 100000 ? 100000 :
                       salesVolume < 500000 ? 500000 :
                       salesVolume < 1000000 ? 1000000 : 2000000,
        commission_boost: salesVolume >= 500000 ? 3 : 
                         salesVolume >= 100000 ? 1 : 0
      };

      setUserProgress(progressData);
    } finally {
      setLoading(false);
    }
  };

  const getNextAchievement = () => {
    if (!userProgress) return null;
    return userProgress.achievements.find(a => !a.unlocked);
  };

  const getTierInfo = (tier: string) => {
    const tierInfo = {
      starter: { name: 'Iniciante', color: 'text-gray-500', icon: '🌱' },
      bronze: { name: 'Bronze', color: 'text-amber-600', icon: '🥉' },
      silver: { name: 'Prata', color: 'text-gray-500', icon: '🥈' },
      gold: { name: 'Ouro', color: 'text-yellow-500', icon: '🥇' },
      diamond: { name: 'Diamante', color: 'text-blue-500', icon: '💎' }
    };
    return tierInfo[tier as keyof typeof tierInfo] || tierInfo.starter;
  };

  return {
    userProgress,
    loading,
    getNextAchievement,
    getTierInfo,
    refreshProgress: loadUserProgress
  };
};