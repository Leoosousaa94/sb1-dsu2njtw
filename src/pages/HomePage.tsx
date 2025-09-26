import React from 'react';
import { Link } from 'react-router-dom';
import { useAutenticacao } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Users, TrendingUp, Star, CircleCheck as CheckCircle, Globe, Zap, Award, ChartBar as BarChart3, CreditCard, Headphones, Play, Download, Target, Sparkles, Rocket, Crown, Lock, Clock, Heart, Layers, Briefcase, Lightbulb, ChevronRight, MousePointer, Palette, Code, Smartphone } from 'lucide-react';

const animConfig = {
  duration: {
    normal: 1,
    slow: 1.2
  },
  delay: {
    medium: 0.2
  },
  ease: "easeOut"
};

export const HomePage: React.FC = () => {
  const { usuario } = useAutenticacao();

  const recursos = [
    {
      icone: Palette,
      titulo: 'Design Premium',
      descricao: 'Interface elegante e intuitiva que impressiona seus clientes.',
      cor: 'from-pink-500 to-rose-600',
      delay: 0.1
    },
    {
      icone: Code,
      titulo: 'Tecnologia Avançada',
      descricao: 'Plataforma construída com as mais modernas tecnologias web.',
      cor: 'from-blue-500 to-indigo-600',
      delay: 0.2
    },
    {
      icone: Shield,
      titulo: 'Segurança Máxima',
      descricao: 'Proteção bancária com criptografia de nível militar.',
      cor: 'from-emerald-500 to-teal-600',
      delay: 0.3
    },
    {
      icone: Smartphone,
      titulo: 'Mobile First',
      descricao: 'Experiência perfeita em qualquer dispositivo.',
      cor: 'from-purple-500 to-violet-600',
      delay: 0.4
    }
  ];

  const beneficios = [
    { icone: Rocket, titulo: 'Setup em 60s', descricao: 'Configure em menos de 1 minuto' },
    { icone: Globe, titulo: 'Alcance Global', descricao: 'Venda para o mundo todo' },
    { icone: Zap, titulo: 'Ultra Rápido', descricao: 'Carregamento instantâneo' },
    { icone: Lock, titulo: 'Segurança Total', descricao: 'Proteção de nível bancário' },
    { icone: Headphones, titulo: 'Suporte VIP', descricao: 'Atendimento premium 24/7' },
    { icone: Award, titulo: 'Certificação', descricao: 'Selo de qualidade premium' }
  ];

  const estatisticas = [
    { numero: '€50M+', label: 'Volume Processado', icon: TrendingUp, cor: 'text-emerald-400' },
    { numero: '25K+', label: 'Criadores Ativos', icon: Users, cor: 'text-blue-400' },
    { numero: '1M+', label: 'Produtos Vendidos', icon: Award, cor: 'text-purple-400' },
    { numero: '99.9%', label: 'Uptime', icon: Shield, cor: 'text-pink-400' }
  ];

  const depoimentos = [
    {
      nome: 'Sofia Mendes',
      papel: 'CEO Digital',
      avatar: 'SM',
      comentario: 'A Avyra revolucionou completamente nosso negócio digital. Interface incrível!',
      avaliacao: 5,
      receita: '€125K/mês',
      cor: 'from-emerald-400 to-teal-500',
      empresa: 'TechFlow'
    },
    {
      nome: 'Ricardo Santos',
      papel: 'Top Afiliado',
      avatar: 'RS',
      comentario: 'Plataforma perfeita para afiliados. Design moderno e funcionalidades incríveis.',
      avaliacao: 5,
      receita: '€15K/mês',
      cor: 'from-blue-400 to-indigo-500',
      empresa: 'Digital Pro'
    },
    {
      nome: 'Ana Rodrigues',
      papel: 'Empreendedora',
      avatar: 'AR',
      comentario: 'Interface linda, suporte excepcional. Resultados surpreendentes desde o primeiro dia.',
      avaliacao: 5,
      receita: '€80K/mês',
      cor: 'from-purple-400 to-violet-500',
      empresa: 'Creative Studio'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
      {/* Modern Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-blue-900/15 to-slate-800/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-r from-slate-800/20 to-blue-900/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 sm:w-72 sm:h-72 bg-gradient-to-r from-indigo-900/10 to-slate-800/10 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Additional Floating Elements */}
        <div className="absolute top-1/2 right-1/3 w-32 h-32 sm:w-64 sm:h-64 bg-gradient-to-r from-slate-700/12 to-blue-800/12 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-40 h-40 sm:w-72 sm:h-72 bg-gradient-to-r from-blue-900/8 to-slate-800/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-3/4 left-1/4 w-36 h-36 sm:w-80 sm:h-80 bg-gradient-to-r from-indigo-800/6 to-slate-900/6 rounded-full blur-3xl animate-float-delayed"></div>
        
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20 animate-pulse"></div>
        
        {/* Dynamic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-900/60 to-slate-900/95"></div>
        
        {/* Animated Particles */}
        <div className="absolute top-1/4 left-1/2 w-2 h-2 bg-blue-400 rounded-full animate-ping opacity-30"></div>
        <div className="absolute top-2/3 left-1/3 w-1 h-1 bg-slate-400 rounded-full animate-ping opacity-25" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping opacity-20" style={{ animationDelay: '4s' }}></div>
        
        {/* Shooting Stars Effect */}
        <div className="absolute top-1/4 left-0 w-px h-px bg-blue-600 opacity-40 animate-ping" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 right-0 w-px h-px bg-slate-600 opacity-35 animate-ping" style={{ animationDelay: '6s' }}></div>
        <div className="absolute bottom-1/3 left-1/2 w-px h-px bg-indigo-700 opacity-30 animate-ping" style={{ animationDelay: '9s' }}></div>
        
        {/* Starfield - Campo de Estrelas */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Estrelas pequenas */}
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
          
          {/* Estrelas médias */}
          <div className="absolute top-[20%] left-[25%] w-1 h-1 bg-white rounded-full opacity-70 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-[45%] left-[75%] w-1 h-1 bg-blue-100 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '3.5s' }}></div>
          <div className="absolute top-[70%] left-[35%] w-1 h-1 bg-slate-200 rounded-full opacity-65 animate-pulse" style={{ animationDelay: '5.5s' }}></div>
          <div className="absolute top-[85%] left-[65%] w-1 h-1 bg-white rounded-full opacity-55 animate-pulse" style={{ animationDelay: '7.5s' }}></div>
          
          {/* Estrelas brilhantes (maiores) */}
          <div className="absolute top-[30%] left-[50%] w-1.5 h-1.5 bg-blue-300 rounded-full opacity-80 animate-pulse" style={{ animationDelay: '2.5s' }}></div>
          <div className="absolute top-[65%] left-[15%] w-1.5 h-1.5 bg-white rounded-full opacity-75 animate-pulse" style={{ animationDelay: '4.5s' }}></div>
          <div className="absolute top-[50%] left-[85%] w-1.5 h-1.5 bg-slate-100 rounded-full opacity-70 animate-pulse" style={{ animationDelay: '6.5s' }}></div>
          
          {/* Estrelas cintilantes */}
          <div className="absolute top-[12%] left-[40%] w-0.5 h-0.5 bg-blue-400 rounded-full animate-ping opacity-60" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-[38%] left-[65%] w-0.5 h-0.5 bg-white rounded-full animate-ping opacity-50" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-[72%] left-[25%] w-0.5 h-0.5 bg-slate-300 rounded-full animate-ping opacity-45" style={{ animationDelay: '5s' }}></div>
          <div className="absolute top-[88%] left-[75%] w-0.5 h-0.5 bg-blue-200 rounded-full animate-ping opacity-40" style={{ animationDelay: '7s' }}></div>
          
          {/* Constelações (grupos de estrelas) */}
          <div className="absolute top-[18%] left-[55%]">
            <div className="relative">
              <div className="w-px h-px bg-white rounded-full opacity-50 animate-pulse"></div>
              <div className="absolute top-1 left-1 w-px h-px bg-white rounded-full opacity-40 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-2 left-0.5 w-px h-px bg-white rounded-full opacity-45 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          <div className="absolute top-[42%] left-[22%]">
            <div className="relative">
              <div className="w-0.5 h-0.5 bg-blue-200 rounded-full opacity-55 animate-pulse"></div>
              <div className="absolute top-1.5 left-2 w-px h-px bg-blue-200 rounded-full opacity-45 animate-pulse" style={{ animationDelay: '0.8s' }}></div>
              <div className="absolute top-0.5 left-3 w-px h-px bg-blue-200 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1.2s' }}></div>
              <div className="absolute top-2.5 left-1 w-px h-px bg-blue-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1.6s' }}></div>
            </div>
          </div>
          
          <div className="absolute top-[78%] left-[68%]">
            <div className="relative">
              <div className="w-0.5 h-0.5 bg-slate-200 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute top-1 left-1.5 w-px h-px bg-slate-200 rounded-full opacity-45 animate-pulse" style={{ animationDelay: '0.7s' }}></div>
              <div className="absolute top-2 left-0 w-px h-px bg-slate-200 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1.4s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="inline-flex items-center px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/20 rounded-full text-blue-300 text-sm font-bold mb-8 shadow-2xl hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></div>
              Plataforma #1 em Inovação Digital
              <Sparkles className="w-4 h-4 ml-2" />
            </motion.div>
            
            {/* Hero Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9] mb-8 tracking-tight"
            >
              <span className="block text-white mb-2 sm:mb-4">
                Transforme
              </span>
              <span className="block">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
                  Conhecimento
                </span>
              </span>
              <span className="block text-white mt-2 sm:mt-4">
                em Receita
              </span>
            </motion.h1>
            
            {/* Hero Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed mb-12 max-w-4xl mx-auto px-4"
            >
              A plataforma mais avançada para criadores digitais. 
              <span className="text-blue-400 font-semibold"> Design premium</span>, 
              <span className="text-purple-400 font-semibold"> tecnologia de ponta</span>, 
              <span className="text-emerald-400 font-semibold"> resultados reais</span>.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-16 px-4"
            >
              {!usuario ? (
                <>
                  <Link to="/registrar">
                    <Button 
                      size="xl" 
                      className="w-full sm:w-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-2xl shadow-purple-500/25 border-0 px-8 sm:px-12 py-4 text-lg font-bold transform hover:scale-105 transition-all duration-300"
                    >
                      <Rocket className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                      Começar Grátis
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
                    </Button>
                  </Link>
                  <Link to="/produtos">
                    <Button 
                      size="xl" 
                      className="w-full sm:w-auto bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-8 sm:px-12 py-4 text-lg font-bold transform hover:scale-105 transition-all duration-300"
                    >
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                      Ver Demo
                    </Button>
                  </Link>
                </>
              ) : (
                <Link to="/dashboard">
                  <Button 
                    size="xl" 
                    className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-2xl shadow-emerald-500/25 px-8 sm:px-12 py-4 text-lg font-bold transform hover:scale-105 transition-all duration-300"
                  >
                    <Target className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                    Acessar Dashboard
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 sm:ml-3" />
                  </Button>
                </Link>
              )}
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 1 }}
              className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 text-sm px-4"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                <span className="text-slate-300 font-medium">Setup gratuito</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                <span className="text-slate-300 font-medium">SSL premium</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                <span className="text-slate-300 font-medium">Suporte 24/7</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-pink-400" />
                <span className="text-slate-300 font-medium">Certificado ISO</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, delay: 1.2 }}
            className="relative mt-16 sm:mt-20 lg:mt-24"
          >
            <div className="relative max-w-6xl mx-auto px-4">
              {/* Main Dashboard Card */}
              <div className="bg-white/5 backdrop-blur-2xl border border-white/20 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl">
                <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-white/10">
                  {/* Dashboard Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">Dashboard Premium</h3>
                        <p className="text-sm sm:text-base text-slate-400">Análises em tempo real</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-emerald-400 text-xs sm:text-sm font-medium">Online</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <div className="bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-xs sm:text-sm">Receita</span>
                        <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                      </div>
                      <p className="text-lg sm:text-2xl font-bold text-white">€12.5K</p>
                      <p className="text-emerald-400 text-xs">+18.5%</p>
                    </div>
                    <div className="bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-xs sm:text-sm">Vendas</span>
                        <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                      </div>
                      <p className="text-lg sm:text-2xl font-bold text-white">342</p>
                      <p className="text-blue-400 text-xs">+25.3%</p>
                    </div>
                    <div className="bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-xs sm:text-sm">Afiliados</span>
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
                      </div>
                      <p className="text-lg sm:text-2xl font-bold text-white">24</p>
                      <p className="text-purple-400 text-xs">+12.1%</p>
                    </div>
                    <div className="bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-xs sm:text-sm">Taxa</span>
                        <Target className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400" />
                      </div>
                      <p className="text-lg sm:text-2xl font-bold text-white">7.2%</p>
                      <p className="text-pink-400 text-xs">+2.1%</p>
                    </div>
                  </div>

                  {/* Chart Visualization */}
                  <div className="bg-white/5 rounded-lg sm:rounded-xl p-4 sm:p-6 border border-white/10">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
                      <h4 className="text-white font-semibold text-sm sm:text-base">Performance de Vendas</h4>
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-400 rounded-full"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-emerald-400 rounded-full"></div>
                      </div>
                    </div>
                    <div className="h-24 sm:h-32 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 rounded-lg flex items-end justify-between p-2 sm:p-4 gap-1 sm:gap-2">
                      {[40, 65, 45, 80, 60, 90, 75, 55, 85, 70].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 1.5, delay: 1.8 + i * 0.1 }}
                          className="bg-gradient-to-t from-blue-500 to-purple-500 flex-1 max-w-[20px] rounded-t-sm hover:from-blue-400 hover:to-purple-400 transition-all duration-300"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Success Indicators */}
              <motion.div 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 sm:-top-8 -right-4 sm:-right-8 bg-gradient-to-r from-emerald-500/95 to-teal-600/95 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-emerald-400/30"
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 bg-emerald-300 rounded-full animate-pulse"></div>
                  <div>
                    <span className="text-lg sm:text-2xl font-bold text-white">€12.450</span>
                    <p className="text-xs sm:text-sm text-emerald-100">hoje</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [15, -15, 15] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 sm:-bottom-8 -left-4 sm:-left-8 bg-gradient-to-r from-purple-500/95 to-pink-600/95 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 border border-purple-400/30"
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Users className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                  <div>
                    <span className="text-lg sm:text-2xl font-bold text-white">8.9K</span>
                    <p className="text-xs sm:text-sm text-purple-100">usuários</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ x: [-4, 4, -4] }}
                transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 -left-8 sm:-left-16 bg-gradient-to-r from-blue-500/95 to-indigo-600/95 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-4 border border-blue-400/30"
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <div>
                    <span className="text-base sm:text-lg font-bold text-white">+25%</span>
                    <p className="text-xs text-blue-100">crescimento</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-lg hover:border-white/50 transition-colors duration-300">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 sm:py-24 lg:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: animConfig.duration.normal, ease: animConfig.ease }}
            viewport={{ once: true }}
            className="text-center mb-16 sm:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 sm:mb-8 leading-tight">
              Números que
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Impressionam
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">
              Resultados reais de uma plataforma que transforma vidas e constrói impérios digitais
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {estatisticas.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="bg-white/5 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:bg-white/10 h-full">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-white/10 to-white/5 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className={`w-8 h-8 sm:w-10 sm:h-10 ${stat.cor}`} />
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black mb-2 sm:mb-4 text-white">
                    {stat.numero}
                  </div>
                  <p className="text-slate-400 font-semibold text-sm sm:text-base lg:text-lg">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-24 lg:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16 sm:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 sm:mb-8 leading-tight">
              Por que Escolher a
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                Avyra?
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">
              Tecnologia de ponta com design excepcional para resultados extraordinários
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20">
            {recursos.map((recurso, index) => (
              <motion.div
                key={recurso.titulo}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: recurso.delay }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full border border-white/10 hover:border-white/20 transition-all duration-500 group-hover:scale-105 group-hover:bg-white/10">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${recurso.cor} rounded-2xl sm:rounded-3xl flex items-center justify-center mb-6 sm:mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                    <recurso.icone className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                    {recurso.titulo}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-base sm:text-lg">
                    {recurso.descricao}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {beneficios.map((beneficio, index) => (
              <motion.div
                key={beneficio.titulo}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 sm:space-x-6 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  <beneficio.icone className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">
                    {beneficio.titulo}
                  </h4>
                  <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                    {beneficio.descricao}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-24 lg:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: animConfig.duration.normal, ease: animConfig.ease }}
            viewport={{ once: true }}
            className="text-center mb-16 sm:mb-20"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 sm:mb-8 leading-tight">
              Histórias de
              <span className="block bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Sucesso
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">
              Veja como nossa comunidade está prosperando e construindo impérios digitais
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {depoimentos.map((depoimento, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: animConfig.duration.normal, 
                  delay: index * animConfig.delay.medium,
                  ease: animConfig.ease
                }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-2xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 h-full border border-white/10 hover:border-white/20 transition-all duration-200 group-hover:scale-[1.005] sm:group-hover:scale-[1.02] group-hover:bg-white/10">
                  <div className="flex items-center mb-4 sm:mb-6">
                    {[...Array(depoimento.avaliacao)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <blockquote className="text-slate-300 mb-6 sm:mb-8 leading-relaxed italic text-base sm:text-lg lg:text-xl">
                    "{depoimento.comentario}"
                  </blockquote>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-3 sm:space-x-4">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${depoimento.cor} rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl`}>
                        <span className="text-white font-bold text-base sm:text-xl">
                          {depoimento.avatar}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-white text-base sm:text-lg lg:text-xl">
                          {depoimento.nome}
                        </p>
                        <p className="text-slate-400 text-sm sm:text-base">
                          {depoimento.papel} • {depoimento.empresa}
                        </p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-lg sm:text-xl font-bold text-emerald-400">
                        {depoimento.receita}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-24 lg:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Enhanced CTA Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-black/8 via-gray-900/8 to-black/8 animate-gradient"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-900/4 to-black/4 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-black/3 to-gray-900/3 rounded-full blur-3xl animate-float-delayed"></div>
          </div>
        
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: animConfig.duration.normal, ease: animConfig.ease }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 sm:mb-8 leading-tight">
                Pronto para
                <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_200%]">
                  Começar?
                </span>
              </h2>
              
              <p className="text-lg sm:text-xl lg:text-2xl text-slate-300 mb-12 sm:mb-16 max-w-4xl mx-auto leading-relaxed px-4">
                Junte-se a milhares de criadores que já estão construindo seus impérios digitais
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8 justify-center px-4">
                <Link to="/registrar">
                  <Button 
                    size="xl" 
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white shadow-2xl shadow-purple-500/25 px-8 sm:px-12 lg:px-16 py-4 sm:py-6 text-lg sm:text-xl font-bold transform hover:scale-105 transition-all duration-300"
                  >
                    <Rocket className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-3 sm:mr-4" />
                    Começar Agora
                    <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 ml-3 sm:ml-4" />
                  </Button>
                </Link>
                <Link to="/produtos">
                  <Button 
                    size="xl" 
                    className="w-full sm:w-auto bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white hover:bg-white/20 hover:border-white/30 px-8 sm:px-12 lg:px-16 py-4 sm:py-6 text-lg sm:text-xl font-bold transform hover:scale-105 transition-all duration-300"
                  >
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-3 sm:mr-4" />
                    Explorar Produtos
                  </Button>
                </Link>
              </div>

              {/* Final Trust Indicators */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: animConfig.duration.slow, 
                  delay: animConfig.delay.medium,
                  ease: animConfig.ease
                }}
                viewport={{ once: true }}
                className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
              >
                <div className="text-center group">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <p className="text-white font-bold text-base sm:text-lg">100% Seguro</p>
                  <p className="text-slate-400 text-sm sm:text-base">SSL Premium</p>
                </div>
                <div className="text-center group">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <p className="text-white font-bold text-base sm:text-lg">Setup Rápido</p>
                  <p className="text-slate-400 text-sm sm:text-base">Em 60 segundos</p>
                </div>
                <div className="text-center group">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <Headphones className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <p className="text-white font-bold text-base sm:text-lg">Suporte VIP</p>
                  <p className="text-slate-400 text-sm sm:text-base">24/7 Premium</p>
                </div>
                <div className="text-center group">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <p className="text-white font-bold text-base sm:text-lg">Certificado</p>
                  <p className="text-slate-400 text-sm sm:text-base">ISO 27001</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Integration */}
      <div className="border-t border-white/5 bg-black/80 backdrop-blur-2xl relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-4 sm:space-x-6">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl">
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black text-white">Avyra</span>
                <p className="text-slate-400 font-semibold text-sm sm:text-base">DIGITAL EMPIRE PLATFORM</p>
              </div>
            </div>
            
            <p className="text-slate-400 text-sm sm:text-base text-center md:text-right">
              © 2024 Avyra. Transformando conhecimento em receita.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};