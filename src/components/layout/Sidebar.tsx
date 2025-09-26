import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAutenticacao } from '../../contexts/AuthContext';
import { LayoutDashboard, Package, Users, TrendingUp, Settings, CreditCard, FileText, UserCheck, ChartBar as BarChart3, Star, Crown, Shield, Database, Activity, TriangleAlert as AlertTriangle, Lock, DollarSign, X, ChevronRight, Sparkles } from 'lucide-react';

interface SidebarItem {
  nome: string;
  href: string;
  icone: React.ElementType;
  papeis: string[];
  badge?: string;
  color?: string;
}

const itensSidebar: SidebarItem[] = [
  { nome: 'Dashboard', href: '/dashboard', icone: LayoutDashboard, papeis: ['admin', 'produtor', 'afiliado', 'comprador'], color: 'text-emerald-600' },
  
  // Super Admin
  { nome: 'Controle Total', href: '/dashboard/super-admin', icone: Crown, papeis: ['super-admin'], color: 'text-amber-600' },
  { nome: 'Sistema', href: '/dashboard/sistema', icone: Database, papeis: ['super-admin'], color: 'text-red-600' },
  { nome: 'Logs', href: '/dashboard/logs', icone: Activity, papeis: ['super-admin'], color: 'text-purple-600' },
  { nome: 'Segurança', href: '/dashboard/seguranca', icone: Lock, papeis: ['super-admin'], color: 'text-orange-600' },
  { nome: 'Levantamentos', href: '/dashboard/levantamentos', icone: DollarSign, papeis: ['super-admin'], color: 'text-emerald-600' },
  
  // Admin
  { nome: 'Usuários', href: '/dashboard/usuarios', icone: Users, papeis: ['admin'], color: 'text-blue-600' },
  { nome: 'Conteúdo', href: '/dashboard/content-management', icone: FileText, papeis: ['admin'], color: 'text-indigo-600' },
  { nome: 'Moderação', href: '/dashboard/moderation', icone: AlertTriangle, papeis: ['admin'], color: 'text-yellow-600' },
  { nome: 'Suporte', href: '/dashboard/support', icone: Users, papeis: ['admin'], color: 'text-emerald-600' },
  
  // Geral
  { nome: 'Biblioteca', href: '/dashboard/biblioteca', icone: FileText, papeis: ['comprador', 'produtor', 'afiliado', 'admin'], color: 'text-emerald-600' },
  { nome: 'Produtos', href: '/dashboard/produtos', icone: Package, papeis: ['produtor'], color: 'text-blue-600' },
  { nome: 'Afiliados', href: '/dashboard/afiliados', icone: UserCheck, papeis: ['produtor', 'afiliado'], color: 'text-purple-600' },
  { nome: 'Saques', href: '/dashboard/saques', icone: DollarSign, papeis: ['produtor', 'afiliado'], color: 'text-emerald-600' },
  { nome: 'Configurações', href: '/dashboard/configuracoes', icone: Settings, papeis: ['super-admin', 'admin', 'produtor', 'afiliado', 'comprador'], color: 'text-slate-600' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { usuario } = useAutenticacao();
  const location = useLocation();

  if (!usuario) return null;

  const itensFiltrados = itensSidebar.filter(item => {
    if (item.papeis.includes('super-admin') && (!usuario.is_owner || usuario.papel !== 'super-admin')) {
      return false;
    }
    return item.papeis.includes(usuario.papel);
  });

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-slate-800/95 backdrop-blur-lg
        border-r border-slate-700
        transition-transform duration-300 min-h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full px-4 py-6 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-lg font-bold text-white">
                  Painel
                </h2>
              </div>
              <span className="inline-flex items-center px-3 py-1 bg-blue-900/30 text-blue-300 rounded-full text-xs font-bold">
                {usuario.papel === 'super-admin' && usuario.is_owner ? 'Proprietário' : usuario.papel}
              </span>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="space-y-2">
            {itensFiltrados.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icone;
              
              return (
                <Link
                  key={item.nome}
                  to={item.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-glow'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${
                      isActive ? 'text-white' : item.color || 'text-slate-500'
                    }`} />
                    <span>{item.nome}</span>
                  </div>
                  
                  {item.badge && (
                    <span className="bg-blue-900/30 text-blue-300 text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Card */}
          <div className="mt-8 p-4 bg-gradient-to-r from-blue-900/20 to-indigo-900/20 rounded-xl border border-blue-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {usuario.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">
                  {usuario.nome}
                </p>
                <p className="text-xs text-slate-300">
                  {usuario.email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};