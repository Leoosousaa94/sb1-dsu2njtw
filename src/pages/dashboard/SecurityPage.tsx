import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  Shield,
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Key,
  Smartphone,
  Globe,
  Activity,
  Ban,
  RefreshCw,
  Download,
  Upload,
  Settings,
  Users,
  Database,
  Server,
  Wifi,
  Clock,
  FileText,
  Mail,
  Phone,
  Trash2,
  Plus,
  Edit,
  Save
} from 'lucide-react';
import toast from 'react-hot-toast';

interface SecurityEvent {
  id: string;
  type: 'login_attempt' | 'password_change' | 'permission_change' | 'system_access' | 'data_export';
  severity: 'low' | 'medium' | 'high' | 'critical';
  user_id?: string;
  user_name?: string;
  ip_address: string;
  user_agent?: string;
  description: string;
  timestamp: string;
  resolved: boolean;
}

interface BlockedIP {
  id: string;
  ip_address: string;
  reason: string;
  blocked_at: string;
  expires_at?: string;
  permanent: boolean;
  attempts: number;
}

interface SecurityRule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high';
  conditions: string[];
  actions: string[];
}

export const SecurityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);

  // Estados de configuração
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    requireSpecialChars: true,
    ipWhitelist: ['192.168.1.0/24', '10.0.0.0/8'],
    apiRateLimit: 100,
    enableAuditLog: true,
    autoBlockSuspiciousIPs: true
  });

  // Dados simulados de eventos de segurança
  const [securityEvents] = useState<SecurityEvent[]>([
    {
      id: '1',
      type: 'login_attempt',
      severity: 'high',
      user_name: 'Tentativa Suspeita',
      ip_address: '203.45.67.89',
      user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      description: '15 tentativas de login falhadas em 5 minutos',
      timestamp: '2024-01-20T14:30:00Z',
      resolved: false
    },
    {
      id: '2',
      type: 'system_access',
      severity: 'critical',
      user_id: '1',
      user_name: 'Admin User',
      ip_address: '192.168.1.100',
      description: 'Acesso às configurações críticas do sistema',
      timestamp: '2024-01-20T14:25:00Z',
      resolved: true
    },
    {
      id: '3',
      type: 'data_export',
      severity: 'medium',
      user_id: '2',
      user_name: 'João Produtor',
      ip_address: '192.168.1.50',
      description: 'Exportação de dados de usuários',
      timestamp: '2024-01-20T14:20:00Z',
      resolved: true
    },
    {
      id: '4',
      type: 'permission_change',
      severity: 'high',
      user_id: '1',
      user_name: 'Admin User',
      ip_address: '192.168.1.100',
      description: 'Alteração de permissões de usuário para admin',
      timestamp: '2024-01-20T14:15:00Z',
      resolved: true
    }
  ]);

  // IPs bloqueados
  const [blockedIPs, setBlockedIPs] = useState<BlockedIP[]>([
    {
      id: '1',
      ip_address: '203.45.67.89',
      reason: 'Múltiplas tentativas de login falhadas',
      blocked_at: '2024-01-20T14:30:00Z',
      expires_at: '2024-01-21T14:30:00Z',
      permanent: false,
      attempts: 15
    },
    {
      id: '2',
      ip_address: '198.51.100.42',
      reason: 'Atividade suspeita de bot',
      blocked_at: '2024-01-20T12:15:00Z',
      permanent: true,
      attempts: 50
    },
    {
      id: '3',
      ip_address: '192.0.2.146',
      reason: 'Tentativa de acesso não autorizado',
      blocked_at: '2024-01-20T10:45:00Z',
      expires_at: '2024-01-20T22:45:00Z',
      permanent: false,
      attempts: 8
    }
  ]);

  // Regras de segurança
  const [securityRules, setSecurityRules] = useState<SecurityRule[]>([
    {
      id: '1',
      name: 'Bloqueio por Tentativas de Login',
      description: 'Bloqueia IPs após múltiplas tentativas de login falhadas',
      enabled: true,
      severity: 'high',
      conditions: ['failed_login_attempts > 5', 'time_window < 10_minutes'],
      actions: ['block_ip_temporary', 'send_alert', 'log_event']
    },
    {
      id: '2',
      name: 'Detecção de Bot',
      description: 'Identifica e bloqueia atividade automatizada suspeita',
      enabled: true,
      severity: 'medium',
      conditions: ['requests_per_minute > 100', 'user_agent_suspicious'],
      actions: ['rate_limit', 'require_captcha', 'log_event']
    },
    {
      id: '3',
      name: 'Acesso Administrativo',
      description: 'Monitora acessos a áreas administrativas sensíveis',
      enabled: true,
      severity: 'critical',
      conditions: ['admin_area_access', 'outside_business_hours'],
      actions: ['require_2fa', 'send_alert', 'log_event']
    }
  ]);

  const securityStats = {
    totalEvents: securityEvents.length,
    criticalEvents: securityEvents.filter(e => e.severity === 'critical').length,
    blockedIPs: blockedIPs.length,
    activeRules: securityRules.filter(r => r.enabled).length
  };

  const tabs = [
    { id: 'overview', name: 'Visão Geral', icon: Shield },
    { id: 'events', name: 'Eventos de Segurança', icon: AlertTriangle },
    { id: 'blocked-ips', name: 'IPs Bloqueados', icon: Ban },
    { id: 'rules', name: 'Regras de Segurança', icon: Settings },
    { id: 'access-control', name: 'Controle de Acesso', icon: Lock },
    { id: 'audit', name: 'Auditoria Avançada', icon: FileText }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <XCircle className="w-4 h-4" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4" />;
      case 'medium':
        return <Eye className="w-4 h-4" />;
      case 'low':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const handleUnblockIP = (ipId: string) => {
    setBlockedIPs(prev => prev.filter(ip => ip.id !== ipId));
    toast.success('IP desbloqueado com sucesso!');
  };

  const handleBlockIP = (ipAddress: string, reason: string, permanent: boolean = false) => {
    const newBlockedIP: BlockedIP = {
      id: Date.now().toString(),
      ip_address: ipAddress,
      reason,
      blocked_at: new Date().toISOString(),
      expires_at: permanent ? undefined : new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      permanent,
      attempts: 1
    };
    
    setBlockedIPs(prev => [...prev, newBlockedIP]);
    toast.success(`IP ${ipAddress} bloqueado com sucesso!`);
  };

  const handleToggleRule = (ruleId: string) => {
    setSecurityRules(prev => prev.map(rule => 
      rule.id === ruleId 
        ? { ...rule, enabled: !rule.enabled }
        : rule
    ));
    toast.success('Regra de segurança atualizada!');
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Configurações de segurança salvas!');
    } catch (error) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Alertas Críticos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                      🚨 Alertas Críticos
                    </h4>
                    <p className="text-sm text-red-700 dark:text-red-300">
                      {securityStats.criticalEvents} eventos críticos nas últimas 24h
                    </p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
              </Card>

              <Card className="p-6 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                      🛡️ IPs Bloqueados
                    </h4>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      {securityStats.blockedIPs} endereços IP atualmente bloqueados
                    </p>
                  </div>
                  <Ban className="w-8 h-8 text-yellow-600" />
                </div>
              </Card>
            </div>

            {/* Configurações Principais */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Configurações de Segurança Principais
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Autenticação 2FA</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Obrigatória para contas administrativas
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={securitySettings.twoFactorEnabled}
                        onChange={(e) => setSecuritySettings(prev => ({
                          ...prev,
                          twoFactorEnabled: e.target.checked
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Bloqueio Automático</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Bloquear IPs suspeitos automaticamente
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={securitySettings.autoBlockSuspiciousIPs}
                        onChange={(e) => setSecuritySettings(prev => ({
                          ...prev,
                          autoBlockSuspiciousIPs: e.target.checked
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Timeout de Sessão (minutos)
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="480"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        sessionTimeout: parseInt(e.target.value)
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Máximo de Tentativas de Login
                    </label>
                    <input
                      type="number"
                      min="3"
                      max="10"
                      value={securitySettings.maxLoginAttempts}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        maxLoginAttempts: parseInt(e.target.value)
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <Button onClick={handleSaveSettings} carregando={loading}>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Configurações
                </Button>
              </div>
            </Card>

            {/* Status de Segurança */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Status de Segurança em Tempo Real
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">
                    Firewall Ativo
                  </p>
                </div>
                
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <Shield className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">
                    SSL Válido
                  </p>
                </div>
                
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    3 Alertas Pendentes
                  </p>
                </div>
                
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                    Monitoramento Ativo
                  </p>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'events':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Eventos de Segurança Recentes
              </h3>
              <div className="flex space-x-2">
                <Button variante="contorno" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Atualizar
                </Button>
                <Button variante="contorno" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {securityEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${getSeverityColor(event.severity)}`}>
                          {getSeverityIcon(event.severity)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {event.description}
                            </h4>
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(event.severity)}`}>
                              {event.severity.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                            <p>
                              <strong>IP:</strong> {event.ip_address}
                              {event.user_name && (
                                <span> • <strong>Usuário:</strong> {event.user_name}</span>
                              )}
                            </p>
                            <p>
                              <strong>Timestamp:</strong> {new Date(event.timestamp).toLocaleString()}
                            </p>
                            {event.user_agent && (
                              <p className="text-xs">
                                <strong>User Agent:</strong> {event.user_agent}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        {!event.resolved && (
                          <Button size="sm" variante="contorno">
                            Resolver
                          </Button>
                        )}
                        <Button size="sm" variante="fantasma">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'blocked-ips':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Endereços IP Bloqueados
              </h3>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Bloquear IP
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Endereço IP
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Motivo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Tentativas
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Bloqueado em
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Expira em
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  {blockedIPs.map((ip, index) => (
                    <motion.tr
                      key={ip.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <code className="text-sm font-mono text-gray-900 dark:text-white">
                            {ip.ip_address}
                          </code>
                          {ip.permanent && (
                            <span className="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400">
                              Permanente
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 dark:text-white max-w-xs">
                          {ip.reason}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-red-600 dark:text-red-400">
                          {ip.attempts}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {new Date(ip.blocked_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {ip.permanent ? 'Nunca' : (ip.expires_at ? new Date(ip.expires_at).toLocaleString() : 'N/A')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variante="contorno"
                            onClick={() => handleUnblockIP(ip.id)}
                          >
                            Desbloquear
                          </Button>
                          <Button size="sm" variante="fantasma">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'rules':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Regras de Segurança Automáticas
              </h3>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Nova Regra
              </Button>
            </div>

            <div className="space-y-4">
              {securityRules.map((rule, index) => (
                <motion.div
                  key={rule.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {rule.name}
                          </h4>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(rule.severity)}`}>
                            {rule.severity.toUpperCase()}
                          </span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={rule.enabled}
                              onChange={() => handleToggleRule(rule.id)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          {rule.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                              Condições
                            </h5>
                            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                              {rule.conditions.map((condition, i) => (
                                <li key={i} className="flex items-center">
                                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                                  {condition}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h5 className="font-medium text-gray-900 dark:text-white mb-2">
                              Ações
                            </h5>
                            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                              {rule.actions.map((action, i) => (
                                <li key={i} className="flex items-center">
                                  <div className="w-2 h-2 bg-green-600 rounded-full mr-2"></div>
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variante="fantasma">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variante="fantasma">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'access-control':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Controle de Acesso Avançado
            </h3>

            {/* Whitelist de IPs */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Lista Branca de IPs
              </h4>
              <div className="space-y-3">
                {securitySettings.ipWhitelist.map((ip, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <code className="text-sm font-mono text-gray-900 dark:text-white">
                      {ip}
                    </code>
                    <Button size="sm" variante="fantasma">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                ))}
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="192.168.1.0/24"
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Configurações de API */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Segurança da API
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Rate Limit (req/min)
                  </label>
                  <input
                    type="number"
                    min="10"
                    max="1000"
                    value={securitySettings.apiRateLimit}
                    onChange={(e) => setSecuritySettings(prev => ({
                      ...prev,
                      apiRateLimit: parseInt(e.target.value)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tamanho Mínimo da Senha
                  </label>
                  <input
                    type="number"
                    min="6"
                    max="20"
                    value={securitySettings.passwordMinLength}
                    onChange={(e) => setSecuritySettings(prev => ({
                      ...prev,
                      passwordMinLength: parseInt(e.target.value)
                    }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Exigir Caracteres Especiais</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Senhas devem conter símbolos especiais
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={securitySettings.requireSpecialChars}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        requireSpecialChars: e.target.checked
                      }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </Card>

            {/* Sessões Ativas */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Sessões Administrativas Ativas
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800 dark:text-green-200">
                      Sua Sessão Atual
                    </p>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      192.168.1.100 • Chrome • Há 2 horas
                    </p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Admin User
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      192.168.1.101 • Firefox • Há 1 hora
                    </p>
                  </div>
                  <Button size="sm" variante="perigo">
                    Terminar Sessão
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'audit':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Auditoria Avançada
            </h3>

            {/* Configurações de Auditoria */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Configurações de Auditoria
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Log de Auditoria</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Registrar todas as ações administrativas
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={securitySettings.enableAuditLog}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        enableAuditLog: e.target.checked
                      }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="font-medium text-gray-900 dark:text-white mb-2">
                    Retenção de Logs
                  </p>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                    <option value="30">30 dias</option>
                    <option value="90">90 dias</option>
                    <option value="365">1 ano</option>
                    <option value="forever">Permanente</option>
                  </select>
                </div>
              </div>
            </Card>

            {/* Relatórios de Compliance */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Relatórios de Compliance
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button variante="contorno" className="justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Relatório GDPR
                </Button>
                <Button variante="contorno" className="justify-start">
                  <Shield className="w-4 h-4 mr-2" />
                  Auditoria de Segurança
                </Button>
                <Button variante="contorno" className="justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Atividade de Usuários
                </Button>
                <Button variante="contorno" className="justify-start">
                  <Database className="w-4 h-4 mr-2" />
                  Acesso a Dados
                </Button>
                <Button variante="contorno" className="justify-start">
                  <Lock className="w-4 h-4 mr-2" />
                  Alterações de Permissão
                </Button>
                <Button variante="contorno" className="justify-start">
                  <Activity className="w-4 h-4 mr-2" />
                  Log Completo
                </Button>
              </div>
            </Card>

            {/* Backup de Segurança */}
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Backup de Segurança
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-800 dark:text-blue-200">
                      Backup Automático de Logs
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      Último backup: Hoje às 02:15
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variante="contorno">
                      <Upload className="w-4 h-4 mr-2" />
                      Backup Manual
                    </Button>
                    <Button size="sm" variante="contorno">
                      <Download className="w-4 h-4 mr-2" />
                      Restaurar
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">2.4 GB</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Tamanho dos Logs</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">30 dias</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Retenção</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Integridade</p>
                  </div>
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
          <div className="flex items-center space-x-3 mb-2">
            <Shield className="w-8 h-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Centro de Segurança
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Monitoramento e controle avançado de segurança da plataforma
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Relatório de Segurança
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas de Segurança */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Eventos de Segurança"
          valor={securityStats.totalEvents.toString()}
          icone={Activity}
          cor="azul"
        />
        <StatsCard
          titulo="Eventos Críticos"
          valor={securityStats.criticalEvents.toString()}
          icone={AlertTriangle}
          cor="vermelho"
        />
        <StatsCard
          titulo="IPs Bloqueados"
          valor={securityStats.blockedIPs.toString()}
          icone={Ban}
          cor="amarelo"
        />
        <StatsCard
          titulo="Regras Ativas"
          valor={securityStats.activeRules.toString()}
          icone={Shield}
          cor="verde"
        />
      </div>

      {/* Navegação por Abas */}
      <Card className="p-6">
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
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

        {renderTabContent()}
      </Card>
    </div>
  );
};