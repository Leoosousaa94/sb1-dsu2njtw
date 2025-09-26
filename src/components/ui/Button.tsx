import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'secundario' | 'contorno' | 'fantasma' | 'perigo' | 'success' | 'gradient';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  carregando?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  variant?: 'primario' | 'secundario' | 'contorno' | 'fantasma' | 'perigo' | 'success' | 'gradient';
  tamanho?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button: React.FC<ButtonProps> = ({
  variante = 'primario',
  size = 'md',
  carregando = false,
  loading = false,
  children,
  className = '',
  disabled,
  icon,
  fullWidth = false,
  ...props
}) => {
  const isLoading = carregando || loading;
  
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 active:translate-y-0';
  const mobileOptimizedClasses = 'sm:hover:-translate-y-1 hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-200 sm:duration-300';
  
  const variantClasses = {
    primario: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 focus:ring-blue-500 shadow-lg sm:shadow-2xl shadow-blue-500/20 sm:shadow-blue-500/25 hover:shadow-blue-500/30 sm:hover:shadow-blue-500/40',
    secundario: 'bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 focus:ring-slate-500 shadow-md sm:shadow-elegant hover:shadow-lg sm:hover:shadow-elegant-lg',
    contorno: 'border-2 border-white/20 text-white hover:bg-white/10 hover:border-white/30 focus:ring-blue-500 backdrop-blur-lg transition-colors duration-200',
    fantasma: 'text-slate-300 hover:bg-white/10 focus:ring-slate-500 backdrop-blur-lg transition-colors duration-200',
    perigo: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:ring-red-500 shadow-md sm:shadow-elegant hover:shadow-lg sm:hover:shadow-elegant-lg',
    success: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 focus:ring-emerald-500 shadow-lg sm:shadow-2xl shadow-emerald-500/20 sm:shadow-emerald-500/25',
    gradient: 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600 text-white hover:from-blue-600 hover:via-purple-700 hover:to-pink-700 focus:ring-blue-500 shadow-lg sm:shadow-2xl shadow-purple-500/20 sm:shadow-purple-500/25'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-2 sm:px-4 sm:py-2 text-xs sm:text-sm',
    md: 'px-4 py-2 sm:px-6 sm:py-3 text-sm',
    lg: 'px-6 py-3 sm:px-8 sm:py-4 text-sm sm:text-base',
    xl: 'px-8 py-4 sm:px-10 sm:py-5 text-base sm:text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      className={`${baseClasses} ${mobileOptimizedClasses} ${variantClasses[variante]} ${sizeClasses[size]} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Carregando...</span>
        </div>
      ) : (
        <div className="flex items-center space-x-2">
          {icon && <span>{icon}</span>}
          <span>{children}</span>
        </div>
      )}
    </button>
  );
};