import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeContextType } from '../types';

const ContextoTema = createContext<ThemeContextType | undefined>(undefined);

export const useTema = () => {
  const context = useContext(ContextoTema);
  if (context === undefined) {
    throw new Error('useTema deve ser usado dentro de um ProvedorTema');
  }
  return context;
};

export const ProvedorTema: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tema, setTema] = useState<'claro' | 'escuro'>('escuro');

  useEffect(() => {
    const temaArmazenado = localStorage.getItem('tema') as 'claro' | 'escuro' | null;
    if (temaArmazenado) {
      setTema(temaArmazenado);
    } else {
      // Definir escuro como padrão
      setTema('escuro');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'escuro');
    localStorage.setItem('tema', tema);
  }, [tema]);

  const alternarTema = () => {
    setTema(prev => prev === 'claro' ? 'escuro' : 'claro');
  };

  return (
    <ContextoTema.Provider value={{ tema, alternarTema }}>
      {children}
    </ContextoTema.Provider>
  );
};