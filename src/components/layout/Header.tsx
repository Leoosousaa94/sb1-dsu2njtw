import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useAutenticacao } from '../../contexts/AuthContext';
import { useTema } from '../../contexts/ThemeContext';
import { useCart } from '../../hooks/useCart';
import { useDataSecurity } from '../../hooks/useDataSecurity';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Moon, Sun, Menu, ChevronDown, Bell, Crown, ChartBar as BarChart3, Target, Shield, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const { usuario, sair } = useAutenticacao();
  const { tema, alternarTema } = useTema();
  const { getCartCount } = useCart();
  useDataSecurity(); // Ativar proteções de segurança
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    sair();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/90 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold text-white">
                Avyra
              </span>
              <p className="hidden sm:block text-xs text-slate-400 font-medium">
                DIGITAL EMPIRE
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/produtos"
              className="text-slate-300 hover:text-white font-semibold transition-colors relative group text-base"
            >
              Produtos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              to="/planos"
              className="text-slate-300 hover:text-white font-semibold transition-colors relative group text-base"
            >
              Planos
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
            {usuario && (
              <Link
                to="/dashboard"
                className="text-slate-300 hover:text-white font-semibold transition-colors relative group text-base"
              >
                Dashboard
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={alternarTema}
              className="p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              {tema === 'claro' ? (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              ) : (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              )}
            </button>

            {usuario ? (
              <div className="flex items-center space-x-3">
                {/* Cart */}
                <Link
                  to="/carrinho"
                  className="relative p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
                  {getCartCount() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold">
                      {getCartCount()}
                    </span>
                  )}
                </Link>

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button 
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div className="w-8 h-8 sm:w-9 sm:h-9 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm sm:text-base">
                        {usuario.nome.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="hidden lg:block text-left">
                      <p className="text-sm sm:text-base font-semibold text-white">
                        {usuario.nome}
                      </p>
                      <p className="text-xs text-slate-400 capitalize">
                        {usuario.papel === 'super-admin' && usuario.is_owner ? 'Proprietário' : usuario.papel}
                      </p>
                    </div>
                    <ChevronDown className="hidden lg:block w-4 h-4 text-slate-400" />
                  </button>
                  
                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-3 w-72 sm:w-80 bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 z-50">
                      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-base sm:text-lg">
                              {usuario.nome.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-bold text-white text-base sm:text-lg">{usuario.nome}</p>
                            <p className="text-xs sm:text-sm text-slate-300">{usuario.email}</p>
                            <span className="inline-flex items-center px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold mt-1 sm:mt-2">
                              {usuario.papel === 'super-admin' && usuario.is_owner ? 'Proprietário' : usuario.papel}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="py-2">
                        <Link
                          to="/dashboard"
                          className="flex items-center space-x-3 px-6 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <BarChart3 className="w-5 h-5 text-blue-400" />
                          <span className="font-medium">Dashboard</span>
                        </Link>

                        {usuario.papel === 'produtor' && (
                          <Link
                            to="/dashboard/produtos"
                            className="flex items-center space-x-3 px-6 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Target className="w-5 h-5 text-purple-400" />
                            <span className="font-medium">Meus Produtos</span>
                          </Link>
                        )}

                        <Link
                          to="/dashboard/configuracoes"
                          className="flex items-center space-x-3 px-6 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <User className="w-5 h-5 text-slate-400" />
                          <span className="font-medium">Configurações</span>
                        </Link>

                        <div className="border-t border-white/10 my-2"></div>
                        
                        <button
                          onClick={handleLogout}
                          className="flex items-center space-x-3 w-full px-6 py-3 text-sm sm:text-base text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <div className="w-5 h-5 border border-red-400 rounded-sm flex items-center justify-center">
                            <span className="text-xs">✓</span>
                          </div>
                          <span className="font-medium">Sair</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-4">
                <Link
                  to="/entrar"
                  className="px-4 sm:px-6 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  Entrar
                </Link>
                <Link
                  to="/registrar"
                  className="px-4 sm:px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Começar Grátis
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 sm:p-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-white/20 py-4 bg-slate-900/95 backdrop-blur-xl">
            <div className="px-4 sm:px-6 space-y-2">
              <Link
                to="/produtos"
                className="block px-4 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 rounded-lg transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Produtos
              </Link>
              <Link
                to="/planos"
                className="block px-4 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 rounded-lg transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Planos
              </Link>
              
              {!usuario ? (
                <div className="pt-4 space-y-3">
                  <Link
                    to="/entrar"
                    className="block w-full text-center px-4 py-3 text-sm sm:text-base font-semibold text-slate-300 border-2 border-white/20 rounded-xl hover:bg-white/10 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Entrar
                  </Link>
                  <Link
                    to="/registrar"
                    className="block w-full text-center px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Começar Grátis
                  </Link>
                </div>
              ) : (
                <div className="pt-4 space-y-2">
                  <Link
                    to="/carrinho"
                    className="flex items-center justify-between px-4 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 rounded-lg transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="flex items-center space-x-3">
                      <ShoppingCart className="w-4 h-4" />
                      <span>Carrinho</span>
                    </div>
                    {getCartCount() > 0 && (
                      <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center font-bold">
                        {getCartCount()}
                      </span>
                    )}
                  </Link>
                  <Link
                    to="/dashboard"
                    className="flex items-center space-x-3 px-4 py-3 text-sm sm:text-base text-slate-300 hover:bg-white/10 rounded-lg transition-colors font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};