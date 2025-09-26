import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Shield,
  Eye,
  Download,
  RefreshCw,
  Search,
  Filter,
  Calendar,
  User,
  Database,
  Lock,
  DollarSign,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  Info,
  Zap,
  Globe,
  Server
} from 'lucide-react';
import toast from 'react-hot-toast';

interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  category: 'auth' | 'payment' | 'system' | 'user' | 'security' | 'api';
  action: string;
  user_id?: string;
  user_name?: string;
  ip_address: string;
  user_agent?: string;
  details: string;
  metadata?: Record<string, any>;
}

interface AuditEntry {
  id: string;
  timestamp: string;
  user_id: string;
  user_name: string;
  user_role: string;
  action: string;
  resource: string;
  resource_id?: string;
  old_values?: Record<string, any>;
  new_values?: Record<string, any>;
  ip_address: string;
  success: boolean;
}

export const LogsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('system');
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateRange, setDateRange] = useState('24h');

  // Dados simulados de logs do sistema
  const [systemLogs] = useState<LogEntry[]>([
    {
      id: '1',
      timestamp: '2024-01-20T14:30:15Z',
      level: 'error',
      category: 'payment',
      action: 'payment_failed',
      user_id: '123',
      user_name: 'João Silva',
      ip_address: '192.168.1.100',
      details: 'Falha no pagamento Stripe: Cartão recusado',
      metadata: { amount: 99.99, product_id: 'prod_123' }
    },
    {
      id: '2',
      timestamp: '2024-01-20T14:25:30Z',
      level: 'warning',
      category: 'security',
      action: 'multiple_login_attempts',
      ip_address: '203.45.67.89',
      details: '5 tentativas de login falhadas em 2 minutos',
      metadata: { attempts: 5, email: 'hacker@test.com' }
    },
    {
      id: '3',
      timestamp: '2024-01-20T14:20:45Z',
      level: 'info',
      category: 'user',
      action: 'user_registered',
      user_id: '124',
      user_name: 'Maria Santos',
      ip_address: '192.168.1.101',
      details: 'Novo usuário registrado como produtor',
      metadata: { role: 'produtor' }
    },
    {
      id: '4',
      timestamp: '2024-01-20T14:15:20Z',
      level: 'critical',
      category: 'system',
      action: 'database_connection_lost',
      ip_address: '127.0.0.1',
      details: 'Conexão com a base de dados perdida por 30 segundos',
      metadata: { duration: 30, auto_recovered: true }
    },
    {
      id: '5',
      timestamp: '2024-01-20T14:10:10Z',
      level: 'info',
      category: 'api',
      action: 'api_request',
      user_id: '125',
      user_name: 'Pedro Costa',
      ip_address: '192.168.1.102',
      details: 'Requisição API para listar produtos',
      metadata: { endpoint: '/api/products', method: 'GET' }
    }
  ]);

  // Dados simulados de auditoria
  const [auditLogs] = useState<AuditEntry[]>([
    {
      id: '1',
      timestamp: '2024-01-20T14:35:00Z',
      user_id: '1',
      user_name: 'Admin User',
      user_role: 'admin',
      action: 'user_blocked',
      resource: 'user',
      resource_id: '456',
      old_values: { status: 'ativo' },
      new_values: { status: 'bloqueado' },
      ip_address: '192.168.1.1',
      success: true
    },
    {
      id: '2',
      timestamp: '2024-01-20T14:30:00Z',
      user_id: '2',
      user_name: 'Super Admin',
      user_role: 'super-admin',
      action: 'system_config_updated',
      resource: 'system_config',
      resource_id: 'email_settings',
      old_values: { smtp_host: 'old.smtp.com' },
      new_values: { smtp_host: 'new.smtp.com' },
      ip_address: '192.168.1.1',
      success: true
    },
    {
      id: '3',
      timestamp: '2024-01-20T14:25:00Z',
      user_id: '3',
      user_name: 'João Produtor',
      user_role: 'produtor',
      action: 'product_created',
      resource: 'product',
      resource_id: 'prod_789',
      new_values: { title: 'Novo Curso', price: 149.99 },
      ip_address: '192.168.1.50',
      success: true
    },
    {
      id: '4',
      timestamp: '2024-01-20T14:20:00Z',
      user_id: '1',
      user_name: 'Admin User',
      user_role: 'admin',
      action: 'user_role_changed',
      resource: 'user',
      resource_id: '789',
      old_values: { role: 'comprador' },
      new_values: { role: 'produtor' },
      ip_address: '192.168.1.1',
      success: true
    }
  ]);

  const logStats = {
    totalLogs: systemLogs.length,
    errorLogs: systemLogs.filter(log => log.level === 'error' || log.level === 'critical').length,
    warningLogs: systemLogs.filter(log => log.level === 'warning').length,
    auditEntries: auditLogs.length
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'critical':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-500" />;
      default:
        return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'error':
        return 'text-red-500 bg-red-50 dark:bg-red-900/10 dark:text-red-400';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'info':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'auth':
        return <Lock className="w-4 h-4" />;
      case 'payment':
        return <DollarSign className="w-4 h-4" />;
      case 'system':
        return <Server className="w-4 h-4" />;
      case 'user':
        return <User className="w-4 h-4" />;
      case 'security':
        return <Shield className="w-4 h-4" />;
      case 'api':
        return <Globe className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const filteredSystemLogs = systemLogs.filter(log => {
    const matchesSearch = log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (log.user_name && log.user_name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = !levelFilter || log.level === levelFilter;
    const matchesCategory = !categoryFilter || log.category === categoryFilter;
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const filteredAuditLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const handleExportLogs = () => {
    toast.loading('Gerando relatório de logs...', { duration: 2000 });
    setTimeout(() => {
      toast.success('Relatório exportado com sucesso!');
    }, 2000);
  };

  const tabs = [
    { id: 'system', name: 'Logs do Sistema', icon: Server },
    { id: 'audit', name: 'Auditoria', icon: Shield },
    { id: 'security', name: 'Segurança', icon: Lock },
    { id: 'performance', name: 'Performance', icon: Zap }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'system':
        return (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Nível
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Categoria
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Ação
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Usuário
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Detalhes
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredSystemLogs.map((log, index) => (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getLevelIcon(log.level)}
                          <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(log.level)}`}>
                            {log.level.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getCategoryIcon(log.category)}
                          <span className="ml-2 text-sm text-gray-900 dark:text-white capitalize">
                            {log.category}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {log.action.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {log.user_name ? (
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {log.user_name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {log.ip_address}
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {log.ip_address}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 dark:text-white max-w-xs truncate">
                          {log.details}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'audit':
        return (
          <div className="space-y-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Usuário
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Ação
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Recurso
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Alterações
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredAuditLogs.map((log, index) => (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {log.user_name}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {log.user_role} • {log.ip_address}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {log.action.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900 dark:text-white">
                            {log.resource}
                          </div>
                          {log.resource_id && (
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              ID: {log.resource_id}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          {log.old_values && (
                            <div className="text-red-600 dark:text-red-400 mb-1">
                              Antes: {JSON.stringify(log.old_values)}
                            </div>
                          )}
                          {log.new_values && (
                            <div className="text-green-600 dark:text-green-400">
                              Depois: {JSON.stringify(log.new_values)}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {log.success ? (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Sucesso
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400">
                            <XCircle className="w-3 h-3 mr-1" />
                            Falha
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Tentativas de Login Falhadas
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Última hora</span>
                    <span className="text-lg font-bold text-red-600 dark:text-red-400">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Hoje</span>
                    <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Esta semana</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">892</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  IPs Bloqueados
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">203.45.67.89</span>
                    <span className="text-red-600 dark:text-red-400">Ativo</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">198.51.100.42</span>
                    <span className="text-red-600 dark:text-red-400">Ativo</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 dark:text-gray-400">192.0.2.146</span>
                    <span className="text-yellow-600 dark:text-yellow-400">Temporário</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Alertas de Segurança
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Múltiplas tentativas de login
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Há 15 minutos
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <XCircle className="w-4 h-4 text-red-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Tentativa de acesso não autorizado
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Há 1 hora
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Atividade Suspeita Recente
              </h4>
              <div className="space-y-4">
                {systemLogs.filter(log => log.category === 'security').map((log) => (
                  <div key={log.id} className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {log.details}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {log.ip_address} • {new Date(log.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Tempo de Resposta
                    </p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      245ms
                    </p>
                  </div>
                  <Zap className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      CPU Usage
                    </p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      34%
                    </p>
                  </div>
                  <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Memória
                    </p>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      67%
                    </p>
                  </div>
                  <Database className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Uptime
                    </p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      99.9%
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Logs de Performance
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <span className="text-sm text-gray-900 dark:text-white">
                      Sistema operando normalmente
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Há 2 minutos
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    <span className="text-sm text-gray-900 dark:text-white">
                      Pico de tráfego detectado - 150% acima da média
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Há 15 minutos
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm text-gray-900 dark:text-white">
                      Cache limpo automaticamente
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Há 1 hora
                  </span>
                </div>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Logs e Auditoria
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitoramento completo de atividades e segurança do sistema
          </p>
        </div>
        
        <div className="flex space-x-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="1h">Última hora</option>
            <option value="24h">Últimas 24 horas</option>
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
          </select>
          <Button variante="contorno" onClick={handleExportLogs}>
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Total de Logs"
          valor={logStats.totalLogs.toString()}
          icone={FileText}
          cor="azul"
        />
        <StatsCard
          titulo="Erros Críticos"
          valor={logStats.errorLogs.toString()}
          icone={AlertTriangle}
          cor="vermelho"
        />
        <StatsCard
          titulo="Avisos"
          valor={logStats.warningLogs.toString()}
          icone={Eye}
          cor="amarelo"
        />
        <StatsCard
          titulo="Entradas de Auditoria"
          valor={logStats.auditEntries.toString()}
          icone={Shield}
          cor="verde"
        />
      </div>

      {/* Navegação por Abas */}
      <Card className="p-6">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          {activeTab === 'system' && (
            <>
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="">Todos os Níveis</option>
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
                <option value="critical">Critical</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="">Todas as Categorias</option>
                <option value="auth">Autenticação</option>
                <option value="payment">Pagamentos</option>
                <option value="system">Sistema</option>
                <option value="user">Usuário</option>
                <option value="security">Segurança</option>
                <option value="api">API</option>
              </select>
            </>
          )}

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Filtros Avançados
          </Button>
        </div>

        {renderTabContent()}
      </Card>
    </div>
  );
};