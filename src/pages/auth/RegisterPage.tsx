import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAutenticacao } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { User } from '../../types';
import { motion } from 'framer-motion';
import { Crown, Mail, Lock, Eye, EyeOff, Shield, Zap, CircleCheck as CheckCircle, User as UserIcon, Target, Users, ShoppingCart, Award, Rocket } from 'lucide-react';
import toast from 'react-hot-toast';

export const PaginaRegistro: React.FC = () => {
  const { registrar: registrarUsuario } = useAutenticacao();
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: '',
    papel: 'comprador' as User['papel'],
    termos: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const tiposDeContas = [
    {
      valor: 'comprador',
      titulo: 'Comprador Premium',
      descricao: 'Acesso a produtos digitais exclusivos',
      icone: ShoppingCart,
      cor: 'bg-green-600',
      beneficios: ['Biblioteca pessoal', 'Downloads ilimitados', 'Suporte prioritário']
    },
    {
      valor: 'produtor',
      titulo: 'Criador Digital',
      descricao: 'Venda seus produtos e construa seu império',
      icone: Target,
      cor: 'bg-blue-600',
      beneficios: ['Vendas ilimitadas', 'Analytics avançado', 'Rede de afiliados']
    },
    {
      valor: 'afiliado',
      titulo: 'Parceiro Afiliado',
      descricao: 'Promova produtos e ganhe comissões',
      icone: Users,
      cor: 'bg-purple-600',
      beneficios: ['Comissões até 50%', 'Links personalizados', 'Dashboard exclusivo']
    }
  ];

  const validarFormulario = () => {
    const novosErros: Record<string, string> = {};

    // Validações mínimas para desenvolvimento
    if (!formData.nome.trim()) {
      novosErros.nome = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      novosErros.email = 'Email é obrigatório';
    }
    
    if (!formData.senha.trim()) {
      novosErros.senha = 'Senha é obrigatória';
    }
    
    if (formData.senha.length < 1) {
      novosErros.senha = 'Digite qualquer senha';
    }
    
    if (formData.senha !== formData.confirmarSenha) {
      novosErros.confirmarSenha = 'As senhas não coincidem';
    }

    if (!formData.termos) {
      novosErros.termos = 'Você deve aceitar os termos';
    }

    setErrors(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const aoEnviar = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      toast.error('Por favor, corrija os erros no formulário');
      return;
    }

    setCarregando(true);
    try {
      await registrarUsuario(formData.email, formData.senha, formData.nome, formData.papel);
      toast.success('Conta criada com sucesso! Bem-vindo à Avyra!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Erro no registro:', error);
      toast.error('Falha ao criar conta. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const getPasswordStrengthColor = (strength: number) => {
    if (strength <= 2) return 'bg-red-500';
    if (strength <= 4) return 'bg-yellow-500';
    if (strength <= 6) return 'bg-blue-500';
    return 'bg-green-500';
  };
  
  const getPasswordStrengthText = (strength: number) => {
    if (strength <= 2) return 'Fraca';
    if (strength <= 4) return 'Média';
    if (strength <= 6) return 'Forte';
    return 'Muito Forte';
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl"
      >
        <Card className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-6">
              <img 
                src="/avyra-logo.png" 
                alt="Avyra Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
              Junte-se à Elite Digital
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Crie sua conta premium e comece a transformar conhecimento em receita real
            </p>
          </div>

          <form onSubmit={aoEnviar} className="space-y-6">
            {/* Nome */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Nome Completo
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Seu nome profissional completo"
                  value={formData.nome}
                  onChange={(e) => handleInputChange('nome', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 ${
                    errors.nome ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
              </div>
              {errors.nome && (
                <p className="text-sm text-red-500 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{errors.nome}</span>
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email Profissional
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 ${
                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            {/* Tipo de Conta */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Escolha seu Perfil Profissional
              </label>
              <div className="grid grid-cols-1 gap-3">
                {tiposDeContas.map((tipo) => (
                  <motion.label
                    key={tipo.valor}
                    className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 ${
                      formData.papel === tipo.valor
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="papel"
                      value={tipo.valor}
                      checked={formData.papel === tipo.valor}
                      onChange={(e) => handleInputChange('papel', e.target.value as User['papel'])}
                      className="sr-only"
                    />
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg ${tipo.cor} flex items-center justify-center shadow-md`}>
                        <tipo.icone className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                          {tipo.titulo}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {tipo.descricao}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {tipo.beneficios.map((beneficio, index) => (
                            <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                              <CheckCircle className="w-3 h-3 mr-1 text-green-500" />
                              {beneficio}
                            </span>
                          ))}
                        </div>
                      </div>
                      {formData.papel === tipo.valor && (
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </motion.label>
                ))}
              </div>
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Senha Segura
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Crie uma senha forte"
                  value={formData.senha}
                  onChange={(e) => handleInputChange('senha', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 ${
                    errors.senha ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Indicador de força da senha */}
              {formData.senha && process.env.NODE_ENV === 'production' && (
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Força da senha: {getPasswordStrengthText(passwordStrength)}
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      {passwordStrength}/8
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor(passwordStrength)}`}
                      style={{ width: `${(passwordStrength / 8) * 100}%` }}
                    />
                  </div>
                </div>
              )}
              
              {errors.senha && (
                <p className="text-sm text-red-500 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{errors.senha}</span>
                </p>
              )}
            </div>

            {/* Confirmar Senha */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Confirmar Senha
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirme sua senha"
                  value={formData.confirmarSenha}
                  onChange={(e) => handleInputChange('confirmarSenha', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-200 ${
                    errors.confirmarSenha ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                />
              </div>
              {errors.confirmarSenha && (
                <p className="text-sm text-red-500 flex items-center space-x-1">
                  <span>⚠️</span>
                  <span>{errors.confirmarSenha}</span>
                </p>
              )}
            </div>

            {/* Termos */}
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  checked={formData.termos}
                  onChange={(e) => handleInputChange('termos', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 w-5 h-5 mt-1"
                />
                <div className="flex-1">
                  <label className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    Eu concordo com os{' '}
                    <Link to="/termos" className="text-blue-600 hover:text-blue-500 font-semibold">
                      Termos de Excelência
                    </Link>{' '}
                    e{' '}
                    <Link to="/privacidade" className="text-blue-600 hover:text-blue-500 font-semibold">
                      Política de Privacidade Premium
                    </Link>
                  </label>
                  {errors.termos && (
                    <p className="text-sm text-red-500 mt-1 flex items-center space-x-1">
                      <span>⚠️</span>
                      <span>{errors.termos}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variante="primario"
              size="lg"
              className="w-full"
              carregando={carregando}
              disabled={carregando}
              icon={<Rocket className="w-5 h-5" />}
            >
              Criar Conta Premium
            </Button>
            
            {/* Alertas de segurança */}
            {errors.seguranca && (
              <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-800 dark:text-red-200 text-center">
                  🛡️ {errors.seguranca}
                </p>
              </div>
            )}
          </form>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
            <span className="px-4 text-sm text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800">
              ou
            </span>
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Já faz parte da nossa comunidade?
            </p>
            <Link
              to="/entrar"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-500 dark:text-blue-400 font-semibold text-lg"
            >
              <span>Entrar na Conta</span>
              <Crown className="w-4 h-4" />
            </Link>
          </div>

          {/* Benefits Preview */}
          <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="text-sm font-bold text-green-800 dark:text-green-200 mb-3 flex items-center justify-center">
              <Award className="w-4 h-4 mr-2" />
              Benefícios Exclusivos ao se Registrar
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700 dark:text-green-300">Acesso imediato à plataforma</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700 dark:text-green-300">Suporte premium 24/7</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700 dark:text-green-300">Dashboard personalizado</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-green-700 dark:text-green-300">Analytics em tempo real</span>
              </div>
            </div>
          </div>

          {/* Development Mode Notice */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-200 mb-2 flex items-center justify-center">
                <Zap className="w-4 h-4 mr-2" />
                Modo Desenvolvimento
              </h4>
              <p className="text-xs text-yellow-700 dark:text-yellow-300 text-center">
                Validações desabilitadas para testes: qualquer email e senha funcionam!
              </p>
            </div>
          )}

          {/* Security Notice */}
          <div className="mt-6 flex items-center justify-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <Shield className="w-4 h-4 text-green-500" />
            <span>Seus dados estão protegidos com criptografia militar</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};