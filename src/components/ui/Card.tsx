import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  variant = 'default',
  padding = 'md'
}) => {
  const baseClasses = 'bg-white/5 dark:bg-slate-800/50 backdrop-blur-xl transition-all duration-500';
  
  const variantClasses = {
    default: 'rounded-xl sm:rounded-2xl shadow-2xl border border-white/10',
    elevated: 'rounded-xl sm:rounded-2xl shadow-2xl border border-white/20',
    outlined: 'rounded-xl sm:rounded-2xl border-2 border-white/20 shadow-lg',
    glass: 'rounded-xl sm:rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10'
  };

  const paddingClasses = {
    none: '',
    sm: 'p-3 sm:p-4',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
    xl: 'p-8 sm:p-10'
  };

  const hoverClasses = hover 
    ? 'hover:shadow-2xl hover:-translate-y-0.5 sm:hover:-translate-y-1 hover:border-white/30 cursor-pointer transform hover:scale-[1.005] sm:hover:scale-[1.02] transition-all duration-200 sm:duration-300' 
    : '';

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${paddingClasses[padding]} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};