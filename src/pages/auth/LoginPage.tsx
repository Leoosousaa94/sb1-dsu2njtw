import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAutenticacao } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';
import { Crown, Mail, Lock, Eye, EyeOff, Shield, Zap, CircleCheck as CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const PaginaLogin: React.FC = () => {
  const { entrar } = useAutenticacao();
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const aoEnviar = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validações mínimas para desenvolvimento
    if (!email.trim()) {
      toast.error('Email é obrigatório');
      return;
    }
    
    if (!senha.trim()) {
      toast.error('Senha é obrigatória');
      return;
    }

    setCarregando(true);
    try {
      await entrar(email.trim(), senha);
      
      toast.success('Login realizado com sucesso!');
      navigate('/dashboard');
    } catch (error) {
      // Em desenvolvimento, mostrar erro simples
      toast.error('Erro no login. Tente novamente.');
      
      console.error('Erro no login:', error);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Starfield Background */}
      <div className="fixed inset-0 z-0">
        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-blue-900/15 to-slate-800/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-slate-800/20 to-blue-900/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-gradient-to-r from-indigo-900/10 to-slate-800/10 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Starfield */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Small stars */}
          <div className="absolute top-[10%] left-[15%] w-0.5 h-0.5 bg-white rounded-full opacity-60 animate-pulse" style={{ animationDelay: '0s' }}></div>
          <div className="absolute top-[25%] left-[80%] w-0.5 h-0.5 bg-blue-200 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-[40%] left-[30%] w-px h-px bg-white rounded-full opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-[60%] left-[70%] w-0.5 h-0.5 bg-slate-300 rounded-full opacity-45 animate-pulse" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-[80%] left-[20%] w-px h-px bg-blue-100 rounded-full opacity-35 animate-pulse" style={{ animationDelay: '4s' }}></div>
          <div className="absolute top-[15%] left-[60%] w-0.5 h-0.5 bg-white rounded-full opacity-55 animate-pulse" style={{ animationDelay: '5s' }}></div>
          <div className="absolute top-[35%] left-[90%] w-px h-px bg-slate-200 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '6s' }}></div>
          <div className="absolute top-[55%] left-[10%] w-0.5 h-0.5 bg-blue-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '7s' }}></div>
          <div className="absolute top-[75%] left-[85%] w-px h-px bg-white rounded-full opacity-30 animate-pulse" style={{ animationDelay: '8s' }}></div>
          <div className="absolute top-[90%] left-[45%] w-0.5 h-0.5 bg-slate-300 rounded-full opacity-45 animate-pulse" style={{ animationDelay: '9s' }}></div>
          
          {/* Medium stars */}
          <div className="absolute top-[20%] left-[25%] w-1 h-1 bg-white rounded-full opacity-70 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-[45%] left-[75%] w-1 h-1 bg-blue-100 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '3.5s' }}></div>
          <div className="absolute top-[70%] left-[35%] w-1 h-1 bg-slate-200 rounded-full opacity-65 animate-pulse" style={{ animationDelay: '5.5s' }}></div>
          
          {/* Twinkling stars */}
          <div className="absolute top-[12%] left-[40%] w-0.5 h-0.5 bg-blue-400 rounded-full animate-ping opacity-60" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-[38%] left-[65%] w-0.5 h-0.5 bg-white rounded-full animate-ping opacity-50" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-[72%] left-[25%] w-0.5 h-0.5 bg-slate-300 rounded-full animate-ping opacity-45" style={{ animationDelay: '5s' }}></div>
        </div>
      </div>

      {/* Tablet Mockup - Bottom Right */}
      <div className="hidden lg:block fixed bottom-0 right-0 z-10 transform translate-x-1/3 translate-y-1/4">
        <motion.div
          initial={{ opacity: 0, x: 100, y: 100 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="relative"
        >
          {/* Tablet Frame */}
          <div className="w-80 h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-4 shadow-2xl border-2 border-slate-700 transform rotate-12">
            {/* Screen */}
            <div className="w-full h-full bg-slate-900 rounded-2xl overflow-hidden relative">
              {/* Mini Dashboard Preview */}
              <div className="p-4 space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg"></div>
                    <span className="text-white text-sm font-bold">Avyra</span>
                  </div>
                  <div className="w-6 h-6 bg-slate-700 rounded-full"></div>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800 rounded-lg p-2">
                    <div className="text-green-400 text-xs font-bold">€12.5K</div>
                    <div className="text-slate-400 text-xs">Receita</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-2">
                    <div className="text-blue-400 text-xs font-bold">342</div>
                    <div className="text-slate-400 text-xs">Vendas</div>
                  </div>
                </div>
                
                {/* Chart Area */}
                <div className="bg-slate-800 rounded-lg p-3 h-24">
                  <div className="flex items-end justify-between h-full gap-1">
                    {[40, 65, 45, 80, 60, 90, 75].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 1, delay: 1.5 + i * 0.1 }}
                        className="bg-gradient-to-t from-blue-500 to-purple-500 flex-1 max-w-[8px] rounded-t-sm"
                      />
                    ))}
                  </div>
                </div>
                
                {/* Product Cards */}
                <div className="space-y-2">
                  <div className="bg-slate-800 rounded-lg p-2 flex items-center space-x-2">
                    <div className="w-8 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded"></div>
                    <div className="flex-1">
                      <div className="w-16 h-1 bg-slate-600 rounded mb-1"></div>
                      <div className="w-12 h-1 bg-slate-700 rounded"></div>
                    </div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-2 flex items-center space-x-2">
                    <div className="w-8 h-6 bg-gradient-to-r from-purple-500 to-pink-600 rounded"></div>
                    <div className="flex-1">
                      <div className="w-20 h-1 bg-slate-600 rounded mb-1"></div>
                      <div className="w-10 h-1 bg-slate-700 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Screen Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Tablet Reflection */}
            <div className="absolute inset-2 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none"></div>
          </div>
          
          {/* Floating Success Indicator */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -left-8 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-3 shadow-2xl border border-emerald-400/30"
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></div>
              <span className="text-white text-sm font-bold">€2.4K hoje</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-20 mx-auto"
      >
        <Card className="p-6 sm:p-8 mx-4 sm:mx-0">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6">
              <img 
                src="/avyra-logo.png" 
                alt="Avyra Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              Bem-vindo de Volta
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 px-2">
              Acesse sua conta premium e continue construindo seu império digital
            </p>
          </div>

          <form onSubmit={aoEnviar} className="space-y-4 sm:space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email Profissional
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Senha Segura
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(e) => {
                    setSenha(e.target.value);
                  }}
                  className="w-full pl-9 sm:pl-10 pr-10 sm:pr-12 py-2.5 sm:py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 text-sm sm:text-base"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Eye className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-4 h-4 flex-shrink-0"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Lembrar por 30 dias
                </span>
              </label>
              <Link
                to="/esqueci-senha"
                className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 font-semibold whitespace-nowrap"
              >
                Esqueceu a senha?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variante="primario"
              size={window.innerWidth < 640 ? "md" : "lg"}
              className="w-full"
              carregando={carregando}
              disabled={carregando || !email.trim() || !senha.trim()}
              icon={<Shield className="w-5 h-5" />}
            >
              Entrar na Plataforma
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 sm:my-8 flex items-center">
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
            <span className="px-4 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800">
              ou
            </span>
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4">
              Novo na Avyra?
            </p>
            <Link
              to="/registrar"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-500 dark:text-blue-400 font-semibold text-base sm:text-lg"
            >
              <span>Criar Conta Premium</span>
              <Zap className="w-4 h-4" />
            </Link>
          </div>

          {/* Test Accounts Info */}
          <div className="mt-6 sm:mt-8 p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="text-sm font-bold text-blue-800 dark:text-blue-200 mb-3 flex items-center">
              <Zap className="w-4 h-4 mr-2" />
              Contas de Demonstração
            </h4>
            <div className="space-y-1.5 sm:space-y-2 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white/50 dark:bg-gray-900/50 rounded gap-1 sm:gap-0">
                <span className="font-semibold text-blue-700 dark:text-blue-300">👑 Proprietário:</span>
                <code className="text-blue-600 dark:text-blue-400 text-xs break-all">dono@avyra.com</code>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white/50 dark:bg-gray-900/50 rounded gap-1 sm:gap-0">
                <span className="font-semibold text-blue-700 dark:text-blue-300">🛡️ Admin:</span>
                <code className="text-blue-600 dark:text-blue-400 text-xs break-all">admin@teste.com</code>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white/50 dark:bg-gray-900/50 rounded gap-1 sm:gap-0">
                <span className="font-semibold text-blue-700 dark:text-blue-300">🎯 Produtor:</span>
                <code className="text-blue-600 dark:text-blue-400 text-xs break-all">produtor@teste.com</code>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white/50 dark:bg-gray-900/50 rounded gap-1 sm:gap-0">
                <span className="font-semibold text-blue-700 dark:text-blue-300">🤝 Afiliado:</span>
                <code className="text-blue-600 dark:text-blue-400 text-xs break-all">afiliado@teste.com</code>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-2 bg-white/50 dark:bg-gray-900/50 rounded gap-1 sm:gap-0">
                <span className="font-semibold text-blue-700 dark:text-blue-300">🛒 Comprador:</span>
                <code className="text-blue-600 dark:text-blue-400 text-xs break-all">comprador@teste.com</code>
              </div>
              <div className="text-center mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded">
                <span className="font-semibold text-gray-700 dark:text-gray-300">🔑 Senha:</span>
                <code className="block sm:inline sm:ml-2 text-gray-600 dark:text-gray-400 mt-1 sm:mt-0">123456 (modo desenvolvimento)</code>
              </div>
            </div>
            <div className="mt-3 p-2 bg-green-100 dark:bg-green-900/30 rounded text-center">
              <p className="text-xs text-green-700 dark:text-green-300 leading-relaxed">
                Senhas simplificadas para testes: qualquer senha funciona (ex: "123", "abc", "test", "1")
              </p>
            </div>
          </div>

          {/* Security Notice */}
          <div className="mt-4 sm:mt-6 flex items-center justify-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <Shield className="w-4 h-4 text-green-500" />
            <span className="text-center">Protegido por criptografia SSL de 256 bits</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};