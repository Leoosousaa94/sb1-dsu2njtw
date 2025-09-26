import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Achievement, UserProgress } from '../../types';
import { motion } from 'framer-motion';
import {
  Trophy,
  Target,
  Gift,
  Crown,
  Star,
  Zap,
  Award,
  TrendingUp,
  Lock,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface AchievementsCardProps {
  userProgress: UserProgress;
  onViewAll: () => void;
}

export const AchievementsCard: React.FC<AchievementsCardProps> = ({
  userProgress,
  onViewAll
}) => {
  const nextAchievement = userProgress.achievements.find(a => !a.unlocked);
  const unlockedCount = userProgress.achievements.filter(a => a.unlocked).length;
  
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

  return (
    <Card className="p-6 bg-gradient-to-br from-slate-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Metas & Prêmios
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {unlockedCount}/{userProgress.achievements.length} conquistas
            </p>
          </div>
        </div>
        <Button size="sm" variant="outline" onClick={onViewAll}>
          Ver Todas
        </Button>
      </div>

      {/* Tier Atual */}
      <div className="mb-6">
        <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${getTierColor(userProgress.current_tier)} text-white font-bold text-sm shadow-lg`}>
          <span className="mr-2">{getTierIcon(userProgress.current_tier)}</span>
          Tier {userProgress.current_tier.charAt(0).toUpperCase() + userProgress.current_tier.slice(1)}
          {userProgress.commission_boost > 0 && (
            <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-xs">
              +{userProgress.commission_boost}% boost
            </span>
          )}
        </div>
      </div>

      {/* Progresso Atual */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Vendas Totais
          </span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            €{userProgress.total_sales_volume.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-500"
            style={{
              width: `${Math.min((userProgress.total_sales_volume / userProgress.next_milestone) * 100, 100)}%`
            }}
          />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Próxima meta: €{userProgress.next_milestone.toLocaleString()}
        </p>
      </div>

      {/* Próxima Conquista */}
      {nextAchievement && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="text-2xl">{nextAchievement.icon}</div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white">
                {nextAchievement.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {nextAchievement.description}
              </p>
            </div>
          </div>
          
          <div className="mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-purple-700 dark:text-purple-300">
                Progresso
              </span>
              <span className="text-xs font-bold text-purple-900 dark:text-purple-100">
                {nextAchievement.progress.toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-purple-200 dark:bg-purple-800 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${nextAchievement.progress}%` }}
              />
            </div>
          </div>

          <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Gift className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-bold text-purple-800 dark:text-purple-200">
                Prêmio: {nextAchievement.reward_value}
              </span>
            </div>
            <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">
              {nextAchievement.reward_description}
            </p>
          </div>
        </motion.div>
      )}

      {/* Conquistas Recentes */}
      <div className="mt-6">
        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
          Conquistas Recentes
        </h4>
        <div className="space-y-2">
          {userProgress.achievements
            .filter(a => a.unlocked)
            .slice(-2)
            .map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800"
              >
                <div className="text-lg">{achievement.icon}</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-green-800 dark:text-green-200">
                    {achievement.title}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    {achievement.reward_value}
                  </p>
                </div>
                <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
              </div>
            ))}
        </div>
      </div>
    </Card>
  );
};