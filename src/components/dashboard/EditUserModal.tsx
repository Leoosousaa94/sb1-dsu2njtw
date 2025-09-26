import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { User } from '../../types';
import { motion } from 'framer-motion';
import {
  X,
  Save,
  User as UserIcon,
  Mail,
  Shield,
  Calendar,
  Crown,
  AlertTriangle
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ExtendedUser extends User {
  status: 'ativo' | 'bloqueado' | 'pendente';
  last_login?: string;
  total_purchases?: number;
  total_sales?: number;
  subscription_plan?: string;
}

interface EditUserModalProps {
  user: ExtendedUser;
  onClose: () => void;
  onSave: (user: ExtendedUser) => void;
}

export const EditUserModal: React.FC<EditUserModalProps> = ({
  user,
  onClose,
  onSave
}) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: user.nome,
    email: user.email,
    papel: user.papel,
    status: user.status,
    subscription_plan: user.subscription_plan || 'Gratuito'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nome.trim()) newErrors.nome = 'Nome é obrigatório';
    if (!formData.email.trim()) newErrors.email = 'Email é obrigatório';
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simular delay de atualização
      await new Promise(resolve => setTimeout(resolve, 1000));

      const updatedUser: ExtendedUser = {
        ...user,
        nome: formData.nome,
        email: formData.email,
        papel: formData.papel as User['papel'],
        status: formData.status as ExtendedUser['status'],
        subscription_plan: formData.subscription_plan,
        updated_at: new Date().toISOString()
      };

      onSave(updatedUser);
    } catch (error) {
      toast.error('Erro ao atualizar usuário');
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'produtor':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'afiliado':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20';
      case 'comprador':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'bloqueado':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'pendente':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Editar Usuário
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Atualize as informações do usuário
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Formulário */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Informações Básicas
                </h3>
                
                <div className="space-y-4">
                  <Input
                    rotulo="Nome Completo"
                    value={formData.nome}
                    onChange={(e) => setFormData(prev => ({ ...prev, nome: e.target.value }))}
                    erro={errors.nome}
                  />

                  <Input
                    rotulo="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    erro={errors.email}
                  />

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Papel do Usuário
                    </label>
                    <select
                      value={formData.papel}
                      onChange={(e) => setFormData(prev => ({ ...prev, papel: e.target.value as User['papel'] }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="comprador">Comprador</option>
                      <option value="produtor">Produtor</option>
                      <option value="afiliado">Afiliado</option>
                      <option value="admin">Administrador</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Status da Conta
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as ExtendedUser['status'] }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="ativo">Ativo</option>
                      <option value="bloqueado">Bloqueado</option>
                      <option value="pendente">Pendente</option>
                    </select>
                  </div>

                  {(formData.papel === 'produtor' || formData.papel === 'afiliado') && (
                    <div className="space-y-1">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Plano de Assinatura
                      </label>
                      <select
                        value={formData.subscription_plan}
                        onChange={(e) => setFormData(prev => ({ ...prev, subscription_plan: e.target.value }))}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      >
                        <option value="Gratuito">Plano Gratuito</option>
                        <option value="Premium">Plano Premium</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* Alertas de Mudança de Papel */}
              {formData.papel !== user.papel && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-start">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                        Alteração de Papel
                      </p>
                      <p className="text-sm text-yellow-700 dark:text-yellow-300">
                        Alterar o papel do usuário pode afetar suas permissões e acesso a recursos da plataforma.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Informações do Usuário */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Informações da Conta
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {user.nome.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Papel Atual</p>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${getRoleColor(user.papel)}`}>
                        {user.papel.charAt(0).toUpperCase() + user.papel.slice(1)}
                      </span>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-1 ${getStatusColor(user.status)}`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Membro desde</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(user.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    {user.last_login && (
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center">
                          <UserIcon className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">Último login</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {new Date(user.last_login).toLocaleDateString()}
                        </span>
                      </div>
                    )}

                    {user.subscription_plan && (
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center">
                          <Crown className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">Plano</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.subscription_plan}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Estatísticas de Atividade */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Atividade
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {user.papel === 'produtor' && (
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {user.total_sales || 0}
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">Vendas</p>
                    </div>
                  )}
                  
                  {user.papel === 'afiliado' && (
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                        {user.total_sales || 0}
                      </p>
                      <p className="text-xs text-purple-600 dark:text-purple-400">Conversões</p>
                    </div>
                  )}
                  
                  {user.papel === 'comprador' && (
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                        {user.total_purchases || 0}
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400">Compras</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-8">
            <Button variante="fantasma" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} carregando={loading}>
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};