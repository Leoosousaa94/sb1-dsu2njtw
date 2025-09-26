import React from 'react';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  titulo: string;
  valor: string | number;
  icone: React.ElementType;
  tendencia?: {
    valor: number;
    positiva: boolean;
  };
  cor?: 'azul' | 'verde' | 'roxo' | 'amarelo' | 'vermelho';
  subtitle?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  titulo,
  valor,
  icone: Icone,
  tendencia,
  cor = 'azul',
  subtitle
}) => {
  const getColorClasses = (color: string) => {
    const colorMap = {
      azul: {
        bg: 'from-blue-500 to-indigo-600',
        iconBg: 'bg-blue-100 dark:bg-blue-900/30',
        iconText: 'text-blue-600 dark:text-blue-400',
        accent: 'bg-blue-500'
      },
      verde: {
        bg: 'from-emerald-500 to-teal-600',
        iconBg: 'bg-emerald-100 dark:bg-emerald-900/30',
        iconText: 'text-emerald-600 dark:text-emerald-400',
        accent: 'bg-emerald-500'
      },
      roxo: {
        bg: 'from-purple-500 to-violet-600',
        iconBg: 'bg-purple-100 dark:bg-purple-900/30',
        iconText: 'text-purple-600 dark:text-purple-400',
        accent: 'bg-purple-500'
      },
      amarelo: {
        bg: 'from-amber-500 to-orange-600',
        iconBg: 'bg-amber-100 dark:bg-amber-900/30',
        iconText: 'text-amber-600 dark:text-amber-400',
        accent: 'bg-amber-500'
      },
      vermelho: {
        bg: 'from-red-500 to-red-600',
        iconBg: 'bg-red-100 dark:bg-red-900/30',
        iconText: 'text-red-600 dark:text-red-400',
        accent: 'bg-red-500'
      }
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.azul;
  };

  const colorClasses = getColorClasses(cor);

  return (
    <Card className="p-6 group hover:shadow-elegant-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden">
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${colorClasses.bg}`}></div>
      
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wide">
            {titulo}
          </p>
          <motion.div 
            className="flex items-baseline space-x-2 mb-4"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <p className="text-3xl font-bold text-slate-900 dark:text-white">
              {valor}
            </p>
            {subtitle && (
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {subtitle}
              </span>
            )}
          </motion.div>
          
          {tendencia && (
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-bold ${
                tendencia.positiva 
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' 
                  : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
              }`}>
                {tendencia.positiva ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>
                  {tendencia.positiva ? '+' : ''}{tendencia.valor}%
                </span>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                vs anterior
              </span>
            </div>
          )}
        </div>
        
        <div className={`w-14 h-14 ${colorClasses.iconBg} rounded-2xl flex items-center justify-center shadow-elegant group-hover:shadow-glow transition-all duration-300`}>
          <Icone className={`w-7 h-7 ${colorClasses.iconText}`} />
        </div>
      </div>
    </Card>
  );
};