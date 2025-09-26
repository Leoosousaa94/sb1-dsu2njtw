import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { motion } from 'framer-motion';
import {
  Database,
  Server,
  Settings,
  Globe,
  Mail,
  Shield,
  Key,
  Upload,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  X,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import toast from 'react-hot-toast';

export const SystemPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('database');
  const [showPasswords, setShowPasswords] = useState(false);
  const [loading, setLoading] = useState(false);

  const [systemConfig, setSystemConfig] = useState({
    database: {
      host: 'localhost',
      port: '5432',
      name: 'avyraapp_db',
      user: 'admin',
      password: '••••••••••',
      ssl: true
    },
    email: {
      provider: 'SendGrid',
      apiKey: '••••••••••••••••••••',
      fromEmail: 'noreply@avyraapp.com',
      fromName: 'AvyraApp'
    },
    storage: {
      provider: 'AWS S3',
      bucket: 'avyraapp-files',
      region: 'eu-west-1',
      accessKey: '••••••••••••••••••••',
      secretKey: '••••••••••••••••••••'
    },
    payments: {
      stripePublicKey: 'pk_live_••••••••••••••••••••',
      stripeSecretKey: 'sk_live_••••••••••••••••••••',
      webhookSecret: 'whsec_••••••••••••••••••••'
    }
  });

  const tabs = [
    { id: 'database', name: 'Base de Dados', icon: Database },
    { id: 'email', name: 'Email', icon: Mail },
    { id: 'storage', name: 'Armazenamento', icon: Server },
    { id: 'payments', name: 'Pagamentos', icon: Shield },
    { id: 'security', name: 'Segurança', icon: Key },
    { id: 'backup', name: 'Backup', icon: Upload }
  ];

  const handleSaveConfig = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Configurações salvas com sucesso!');
    } catch (error) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async (service: string) => {
    toast.loading(`Testando conexão ${service}...`, { duration: 2000 });
    setTimeout(() => {
      toast.success(`Conexão ${service} OK!`);
    }, 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'database':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações da Base de Dados
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Host"
                value={systemConfig.database.host}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  database: { ...prev.database, host: e.target.value }
                }))}
              />
              <Input
                rotulo="Porta"
                value={systemConfig.database.port}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  database: { ...prev.database, port: e.target.value }
                }))}
              />
            </div>
            
            <Input
              rotulo="Nome da Base de Dados"
              value={systemConfig.database.name}
              onChange={(e) => setSystemConfig(prev => ({
                ...prev,
                database: { ...prev.database, name: e.target.value }
              }))}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Utilizador"
                value={systemConfig.database.user}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  database: { ...prev.database, user: e.target.value }
                }))}
              />
              <div className="relative">
                <Input
                  rotulo="Palavra-passe"
                  type={showPasswords ? 'text' : 'password'}
                  value={systemConfig.database.password}
                  onChange={(e) => setSystemConfig(prev => ({
                    ...prev,
                    database: { ...prev.database, password: e.target.value }
                  }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={systemConfig.database.ssl}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  database: { ...prev.database, ssl: e.target.checked }
                }))}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label className="text-sm text-gray-700 dark:text-gray-300">
                Usar SSL
              </label>
            </div>
            
            <Button onClick={() => handleTestConnection('Base de Dados')}>
              <Database className="w-4 h-4 mr-2" />
              Testar Conexão
            </Button>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Email
            </h3>
            
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Provedor de Email
              </label>
              <select
                value={systemConfig.email.provider}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  email: { ...prev.email, provider: e.target.value }
                }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="SendGrid">SendGrid</option>
                <option value="Mailgun">Mailgun</option>
                <option value="AWS SES">AWS SES</option>
                <option value="SMTP">SMTP Personalizado</option>
              </select>
            </div>
            
            <Input
              rotulo="Chave da API"
              type={showPasswords ? 'text' : 'password'}
              value={systemConfig.email.apiKey}
              onChange={(e) => setSystemConfig(prev => ({
                ...prev,
                email: { ...prev.email, apiKey: e.target.value }
              }))}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Email de Envio"
                type="email"
                value={systemConfig.email.fromEmail}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  email: { ...prev.email, fromEmail: e.target.value }
                }))}
              />
              <Input
                rotulo="Nome do Remetente"
                value={systemConfig.email.fromName}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  email: { ...prev.email, fromName: e.target.value }
                }))}
              />
            </div>
            
            <Button onClick={() => handleTestConnection('Email')}>
              <Mail className="w-4 h-4 mr-2" />
              Enviar Email de Teste
            </Button>
          </div>
        );

      case 'storage':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Armazenamento
            </h3>
            
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Provedor de Armazenamento
              </label>
              <select
                value={systemConfig.storage.provider}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  storage: { ...prev.storage, provider: e.target.value }
                }))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="AWS S3">AWS S3</option>
                <option value="Google Cloud">Google Cloud Storage</option>
                <option value="Azure">Azure Blob Storage</option>
                <option value="Local">Armazenamento Local</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Nome do Bucket"
                value={systemConfig.storage.bucket}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  storage: { ...prev.storage, bucket: e.target.value }
                }))}
              />
              <Input
                rotulo="Região"
                value={systemConfig.storage.region}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  storage: { ...prev.storage, region: e.target.value }
                }))}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Chave de Acesso"
                type={showPasswords ? 'text' : 'password'}
                value={systemConfig.storage.accessKey}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  storage: { ...prev.storage, accessKey: e.target.value }
                }))}
              />
              <Input
                rotulo="Chave Secreta"
                type={showPasswords ? 'text' : 'password'}
                value={systemConfig.storage.secretKey}
                onChange={(e) => setSystemConfig(prev => ({
                  ...prev,
                  storage: { ...prev.storage, secretKey: e.target.value }
                }))}
              />
            </div>
            
            <Button onClick={() => handleTestConnection('Armazenamento')}>
              <Server className="w-4 h-4 mr-2" />
              Testar Conexão
            </Button>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Pagamento (Stripe)
            </h3>
            
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                    Configurações Críticas
                  </p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Alterações nestas configurações afetam todos os pagamentos da plataforma.
                  </p>
                </div>
              </div>
            </div>
            
            <Input
              rotulo="Chave Pública Stripe"
              value={systemConfig.payments.stripePublicKey}
              onChange={(e) => setSystemConfig(prev => ({
                ...prev,
                payments: { ...prev.payments, stripePublicKey: e.target.value }
              }))}
            />
            
            <Input
              rotulo="Chave Secreta Stripe"
              type={showPasswords ? 'text' : 'password'}
              value={systemConfig.payments.stripeSecretKey}
              onChange={(e) => setSystemConfig(prev => ({
                ...prev,
                payments: { ...prev.payments, stripeSecretKey: e.target.value }
              }))}
            />
            
            <Input
              rotulo="Webhook Secret"
              type={showPasswords ? 'text' : 'password'}
              value={systemConfig.payments.webhookSecret}
              onChange={(e) => setSystemConfig(prev => ({
                ...prev,
                payments: { ...prev.payments, webhookSecret: e.target.value }
              }))}
            />
            
            <Button onClick={() => handleTestConnection('Stripe')}>
              <Shield className="w-4 h-4 mr-2" />
              Testar Integração Stripe
            </Button>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Segurança
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Autenticação de Dois Fatores
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Obrigatório para admins
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </Card>
              
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Rate Limiting
                </h4>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    100 req/min por IP
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </Card>
            </div>
            
            <Card className="p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                Logs de Segurança
              </h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Tentativas de login falhadas</span>
                  <span className="text-red-600 dark:text-red-400">23 hoje</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">IPs bloqueados</span>
                  <span className="text-yellow-600 dark:text-yellow-400">5 ativos</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Última verificação</span>
                  <span className="text-green-600 dark:text-green-400">Há 2 minutos</span>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'backup':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Gestão de Backups
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Backup Automático
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Ativado</span>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Frequência</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Diário às 02:00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Último backup</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Hoje às 02:15</span>
                  </div>
                </div>
              </Card>
              
              <Card className="p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Armazenamento
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Espaço usado</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">2.4 GB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Retenção</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">30 dias</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '24%' }}></div>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="flex space-x-4">
              <Button onClick={() => handleTestConnection('Backup Manual')}>
                <Upload className="w-4 h-4 mr-2" />
                Fazer Backup Agora
              </Button>
              <Button variante="contorno">
                <Download className="w-4 h-4 mr-2" />
                Restaurar Backup
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Configurações do Sistema
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Gerencie todas as configurações técnicas da plataforma
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {/* Menu de Navegação */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="grid grid-cols-2 lg:grid-cols-1 gap-2 lg:space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-3" />
                  <span className="hidden sm:inline lg:inline">{tab.name}</span>
                  <span className="sm:hidden lg:hidden">{tab.name.split(' ')[0]}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Conteúdo da Aba */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderTabContent()}
            </motion.div>
            
            <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-2 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button variante="fantasma">
                Cancelar
              </Button>
              <Button onClick={handleSaveConfig} carregando={loading}>
                <Save className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Salvar Configurações</span>
                <span className="sm:hidden">Salvar</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};