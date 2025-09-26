import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { EditUserModal } from '../../components/dashboard/EditUserModal';
import { User } from '../../types';
import { motion } from 'framer-motion';
import {
  Users,
  UserCheck,
  UserX,
  Crown,
  Search,
  Filter,
  Edit,
  Ban,
  CheckCircle,
  Mail,
  Calendar,
  MoreVertical,
  Download,
  RefreshCw,
  Shield,
  AlertTriangle,
  Eye,
  Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ExtendedUser extends User {
  status: 'ativo' | 'bloqueado' | 'pendente';
  last_login?: string;
  total_purchases?: number;
  total_sales?: number;
  subscription_plan?: string;
}

export const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [editingUser, setEditingUser] = useState<ExtendedUser | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  // Dados simulados de usuários
  const [users, setUsers] = useState<ExtendedUser[]>([
    {
      id: '1',
      nome: 'João Silva',
      email: 'joao@email.com',
      papel: 'produtor',
      status: 'ativo',
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:30:00Z',
      last_login: '2024-01-20T14:22:00Z',
      total_sales: 15,
      subscription_plan: 'Premium'
    },
    {
      id: '2',
      nome: 'Maria Santos',
      email: 'maria@email.com',
      papel: 'afiliado',
      status: 'ativo',
      created_at: '2024-01-10T09:15:00Z',
      updated_at: '2024-01-10T09:15:00Z',
      last_login: '2024-01-19T16:45:00Z',
      total_sales: 8,
      subscription_plan: 'Gratuito'
    },
    {
      id: '3',
      nome: 'Pedro Costa',
      email: 'pedro@email.com',
      papel: 'comprador',
      status: 'ativo',
      created_at: '2024-01-08T11:20:00Z',
      updated_at: '2024-01-08T11:20:00Z',
      last_login: '2024-01-18T10:30:00Z',
      total_purchases: 12
    },
    {
      id: '4',
      nome: 'Ana Oliveira',
      email: 'ana@email.com',
      papel: 'produtor',
      status: 'bloqueado',
      created_at: '2024-01-05T15:45:00Z',
      updated_at: '2024-01-05T15:45:00Z',
      last_login: '2024-01-10T12:15:00Z',
      total_sales: 3,
      subscription_plan: 'Gratuito'
    },
    {
      id: '5',
      nome: 'Carlos Lima',
      email: 'carlos@email.com',
      papel: 'afiliado',
      status: 'pendente',
      created_at: '2024-01-22T08:30:00Z',
      updated_at: '2024-01-22T08:30:00Z',
      subscription_plan: 'Gratuito'
    }
  ]);

  const userStats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'ativo').length,
    blockedUsers: users.filter(u => u.status === 'bloqueado').length,
    pendingUsers: users.filter(u => u.status === 'pendente').length
  };

  const roleStats = {
    producers: users.filter(u => u.papel === 'produtor').length,
    affiliates: users.filter(u => u.papel === 'afiliado').length,
    buyers: users.filter(u => u.papel === 'comprador').length,
    admins: users.filter(u => u.papel === 'admin').length
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.papel === roleFilter;
    const matchesStatus = !statusFilter || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'produtor':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'afiliado':
        return 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400';
      case 'comprador':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'bloqueado':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'pendente':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getRoleText = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrador';
      case 'produtor':
        return 'Produtor';
      case 'comprador':
        return 'Comprador';
      default:
        return role;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ativo':
        return 'Ativo';
      case 'bloqueado':
        return 'Bloqueado';
      case 'pendente':
        return 'Pendente';
      default:
        return status;
    }
  };

  const handleBlockUser = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'bloqueado' ? 'ativo' : 'bloqueado' as const }
        : user
    ));
    const user = users.find(u => u.id === userId);
    toast.success(`Usuário ${user?.status === 'bloqueado' ? 'desbloqueado' : 'bloqueado'} com sucesso!`);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita.')) {
      setUsers(prev => prev.filter(user => user.id !== userId));
      toast.success('Usuário excluído com sucesso!');
    }
  };

  const handleBulkAction = (action: 'block' | 'unblock' | 'delete') => {
    if (selectedUsers.length === 0) return;

    const confirmMessage = {
      block: `Tem certeza que deseja bloquear ${selectedUsers.length} usuário(s)?`,
      unblock: `Tem certeza que deseja desbloquear ${selectedUsers.length} usuário(s)?`,
      delete: `Tem certeza que deseja excluir ${selectedUsers.length} usuário(s)? Esta ação não pode ser desfeita.`
    };

    if (window.confirm(confirmMessage[action])) {
      if (action === 'delete') {
        setUsers(prev => prev.filter(user => !selectedUsers.includes(user.id)));
      } else {
        const newStatus = action === 'block' ? 'bloqueado' : 'ativo';
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user.id) 
            ? { ...user, status: newStatus as const }
            : user
        ));
      }
      setSelectedUsers([]);
      toast.success(`${selectedUsers.length} usuário(s) ${action === 'delete' ? 'excluído(s)' : action === 'block' ? 'bloqueado(s)' : 'desbloqueado(s)'} com sucesso!`);
    }
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const selectAllUsers = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(u => u.id));
    }
  };

  const handleEditUser = (updatedUser: ExtendedUser) => {
    setUsers(prev => prev.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
    setEditingUser(null);
    toast.success('Usuário atualizado com sucesso!');
  };

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Gestão de Usuários
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Gerencie todos os usuários da plataforma
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Atualizar</span>
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Exportar</span>
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Total de Usuários"
          valor={userStats.totalUsers.toString()}
          icone={Users}
          cor="azul"
        />
        <StatsCard
          titulo="Usuários Ativos"
          valor={userStats.activeUsers.toString()}
          icone={UserCheck}
          cor="verde"
        />
        <StatsCard
          titulo="Usuários Bloqueados"
          valor={userStats.blockedUsers.toString()}
          icone={UserX}
          cor="vermelho"
        />
        <StatsCard
          titulo="Pendentes"
          valor={userStats.pendingUsers.toString()}
          icone={AlertTriangle}
          cor="amarelo"
        />
      </div>

      {/* Estatísticas por Papel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Produtores
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {roleStats.producers}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
              <Crown className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Afiliados
              </p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {roleStats.affiliates}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/20">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Compradores
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {roleStats.buyers}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/20">
              <UserCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Administradores
              </p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {roleStats.admins}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/20">
              <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Pesquisar usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">Todos os Papéis</option>
              <option value="admin">Administrador</option>
              <option value="produtor">Produtor</option>
              <option value="afiliado">Afiliado</option>
              <option value="comprador">Comprador</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">Todos os Status</option>
              <option value="ativo">Ativo</option>
              <option value="bloqueado">Bloqueado</option>
              <option value="pendente">Pendente</option>
            </select>
          </div>

          {selectedUsers.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedUsers.length} selecionado(s)
              </span>
              <Button variante="contorno" size="sm" onClick={() => handleBulkAction('block')} className="flex-1 sm:flex-none">
                <Ban className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Bloquear</span>
              </Button>
              <Button variante="contorno" size="sm" onClick={() => handleBulkAction('unblock')} className="flex-1 sm:flex-none">
                <CheckCircle className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Desbloquear</span>
              </Button>
              <Button variante="perigo" size="sm" onClick={() => handleBulkAction('delete')} className="flex-1 sm:flex-none">
                <Trash2 className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Excluir</span>
              </Button>
            </div>
          )}
        </div>

        {users.length > 0 && (
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
              onChange={selectAllUsers}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              Selecionar todos
            </label>
          </div>
        )}
      </Card>

      {/* Lista de Usuários */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={selectAllUsers}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Usuário
                </th>
                <th className="hidden sm:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Papel
                </th>
                <th className="hidden md:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="hidden lg:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Último Login
                </th>
                <th className="hidden lg:table-cell px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Atividade
                </th>
                <th className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => toggleUserSelection(user.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-3 sm:px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-semibold text-sm">
                          {user.nome.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[120px] sm:max-w-none">
                          {user.nome}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate max-w-[120px] sm:max-w-none">
                          {user.email}
                        </div>
                        {/* Show role and status on mobile */}
                        <div className="sm:hidden flex flex-wrap gap-1 mt-1">
                          <span className={`inline-flex px-1.5 py-0.5 text-xs font-semibold rounded ${getRoleColor(user.papel)}`}>
                            {getRoleText(user.papel)}
                          </span>
                          <span className={`inline-flex px-1.5 py-0.5 text-xs font-semibold rounded ${getStatusColor(user.status)}`}>
                            {getStatusText(user.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-3 sm:px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.papel)}`}>
                      {getRoleText(user.papel)}
                    </span>
                  </td>
                  <td className="hidden md:table-cell px-3 sm:px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.status)}`}>
                      {getStatusText(user.status)}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {user.last_login ? new Date(user.last_login).toLocaleDateString() : 'Nunca'}
                  </td>
                  <td className="hidden lg:table-cell px-3 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {user.papel === 'produtor' && (
                      <span>{user.total_sales || 0} vendas</span>
                    )}
                    {user.papel === 'afiliado' && (
                      <span>{user.total_sales || 0} conversões</span>
                    )}
                    {user.papel === 'comprador' && (
                      <span>{user.total_purchases || 0} compras</span>
                    )}
                  </td>
                  <td className="px-3 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2">
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => setEditingUser(user)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => handleBlockUser(user.id)}
                      >
                        {user.status === 'bloqueado' ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <Ban className="w-4 h-4 text-red-600" />
                        )}
                      </Button>
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Insights e Alertas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📊 Insights de Usuários
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                📈 Crescimento de Usuários
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                {userStats.totalUsers} usuários registrados. Crescimento de 15% este mês.
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="font-medium text-green-900 dark:text-green-100 mb-2">
                ✅ Taxa de Ativação
              </h4>
              <p className="text-sm text-green-700 dark:text-green-300">
                {Math.round((userStats.activeUsers / userStats.totalUsers) * 100)}% dos usuários estão ativos.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            ⚠️ Alertas e Ações
          </h3>
          <div className="space-y-4">
            {userStats.pendingUsers > 0 && (
              <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
                  🕐 Usuários Pendentes
                </h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mb-2">
                  {userStats.pendingUsers} usuários aguardando aprovação.
                </p>
                <Button size="sm" variante="contorno">
                  Revisar Pendentes
                </Button>
              </div>
            )}
            {userStats.blockedUsers > 0 && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h4 className="font-medium text-red-900 dark:text-red-100 mb-2">
                  🚫 Usuários Bloqueados
                </h4>
                <p className="text-sm text-red-700 dark:text-red-300">
                  {userStats.blockedUsers} usuários estão bloqueados.
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Modal de Edição */}
      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleEditUser}
        />
      )}
    </div>
  );
};