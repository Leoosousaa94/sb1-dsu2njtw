import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  rotulo?: string;
  erro?: string;
}

export const Input: React.FC<InputProps> = ({ 
  rotulo, 
  erro, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="space-y-2">
      {rotulo && (
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
          {rotulo}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-white dark:bg-dark-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-200 shadow-sm hover:shadow-md ${
          erro ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-dark-600'
        } ${className}`}
        {...props}
      />
      {erro && (
        <p className="text-sm text-red-600 dark:text-red-400 flex items-center space-x-1">
          <span>⚠️</span>
          <span>{erro}</span>
        </p>
      )}
    </div>
  );
};