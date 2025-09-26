import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { motion } from 'framer-motion';
import {
  Settings,
  Globe,
  Mail,
  Bell,
  Shield,
  Users,
  CreditCard,
  Database,
  Key,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  Upload,
  Download,
  Zap,
  Lock,
  Server,
  Smartphone
} from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('platform');
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  const [platformSettings, setPlatformSettings] = useState({
    siteName: 'AvyraApp',
    siteDescription: 'Marketplace Digital Premium',
    maintenanceMode: false,
    registrationEnabled: true,
    emailVerificationRequired: false,
    defaultUserRole: 'comprador',
    maxFileSize: 100, // MB
    allowedFileTypes: '.pdf,.zip,.mp4,.mp3,.epub',
    defaultCommissionRate: 30,
    platformFeeRate: 2.5,
    minimumWithdrawal: 50,
    autoApproveProducts: false
  });

  const [emailSettings, setEmailSettings] = useState({
    provider: 'SendGrid',
    apiKey: '••••••••••••••••••••',
    fromEmail: 'noreply@avyraapp.com',
    fromName: 'AvyraApp',
    replyToEmail: 'support@avyraapp.com',
    enableWelcomeEmail: true,
    enablePurchaseConfirmation: true,
    enableCommissionNotifications: true,
    enableMarketingEmails: false
  });

  const [notificationSettings, setNotificationSettings] = useState({
    enablePushNotifications: true,
    enableEmailNotifications: true,
    enableSMSNotifications: false,
    notifyOnNewUser: true,
    notifyOnNewProduct: true,
    notifyOnNewSale: true,
    notifyOnReport: true,
    notifyOnSystemError: true,
    adminEmailAlerts: 'admin@avyraapp.com'
  });

  const [securitySettings, setSecuritySettings] = useState({
    sessionTimeout: 30, // minutos
    maxLoginAttempts: 5,
    enableTwoFactor: true,
    requireStrongPasswords: true,
    enableRateLimiting: true,
    rateLimitRequests: 100,
    rateLimitWindow: 15, // minutos
    enableIPWhitelist: false,
    logSecurityEvents: true,
    autoBlockSuspiciousIPs: true
  });

  const [paymentSettings, setPaymentSettings] = useState({
    stripePublicKey: 'pk_live_••••••••••••••••••••',
    stripeSecretKey: 'sk_live_••••••••••••••••••••',
    webhookSecret: 'whsec_••••••••••••••••••••',
    enablePayPal: true,
    enableMBWay: true,
    enableBankTransfer: false,
    currency: 'EUR',
    taxRate: 23, // IVA Portugal
    enableInvoices: true,
    invoicePrefix: 'AVY-',
    nextInvoiceNumber: 1001
  });

  const tabs = [
    { id: 'platform', name: 'Plataforma', icon: Globe },
    { id: 'email', name: 'Email', icon: Mail },
    { id: 'notifications', name: 'Notificações', icon: Bell },
    { id: 'security', name: 'Segurança', icon: Shield },
    { id: 'payments', name: 'Pagamentos', icon: CreditCard },
    { id: 'users', name: 'Usuários', icon: Users },
    { id: 'advanced', name: 'Avançado', icon: Settings }
  ];

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Configurações salvas com sucesso!');
    } catch (error) {
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const handleTestEmail = async () => {
    toast.loading('Enviando email de teste...', { duration: 2000 });
    setTimeout(() => {
      toast.success('Email de teste enviado com sucesso!');
    }, 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'platform':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações da Plataforma
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Nome do Site"
                value={platformSettings.siteName}
                onChange={(e) => setPlatformSettings(prev => ({ ...prev, siteName: e.target.value }))}
              />
              <Input
                rotulo="Descrição do Site"
                value={platformSettings.siteDescription}
                onChange={(e) => setPlatformSettings(prev => ({ ...prev, siteDescription: e.target.value }))}
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Modo de Manutenção</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Desabilita o acesso público ao site
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={platformSettings.maintenanceMode}
                    onChange={(e) => setPlatformSettings(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Registros Habilitados</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Permitir novos usuários se registrarem
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={platformSettings.registrationEnabled}
                    onChange={(e) => setPlatformSettings(prev => ({ ...prev, registrationEnabled: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Aprovação Automática de Produtos</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Produtos são publicados automaticamente
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={platformSettings.autoApproveProducts}
                    onChange={(e) => setPlatformSettings(prev => ({ ...prev, autoApproveProducts: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tamanho Máximo de Arquivo (MB)
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={platformSettings.maxFileSize}
                  onChange={(e) => setPlatformSettings(prev => ({ ...prev, maxFileSize: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Taxa de Comissão Padrão (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={platformSettings.defaultCommissionRate}
                  onChange={(e) => setPlatformSettings(prev => ({ ...prev, defaultCommissionRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Taxa da Plataforma (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={platformSettings.platformFeeRate}
                  onChange={(e) => setPlatformSettings(prev => ({ ...prev, platformFeeRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Email
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Provedor de Email
                </label>
                <select
                  value={emailSettings.provider}
                  onChange={(e) => setEmailSettings(prev => ({ ...prev, provider: e.target.value }))}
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
                value={emailSettings.apiKey}
                onChange={(e) => setEmailSettings(prev => ({ ...prev, apiKey: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Email de Envio"
                type="email"
                value={emailSettings.fromEmail}
                onChange={(e) => setEmailSettings(prev => ({ ...prev, fromEmail: e.target.value }))}
              />
              <Input
                rotulo="Nome do Remetente"
                value={emailSettings.fromName}
                onChange={(e) => setEmailSettings(prev => ({ ...prev, fromName: e.target.value }))}
              />
            </div>

            <Input
              rotulo="Email de Resposta"
              type="email"
              value={emailSettings.replyToEmail}
              onChange={(e) => setEmailSettings(prev => ({ ...prev, replyToEmail: e.target.value }))}
            />

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Emails Automáticos</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Email de Boas-vindas</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailSettings.enableWelcomeEmail}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, enableWelcomeEmail: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Confirmação de Compra</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailSettings.enablePurchaseConfirmation}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, enablePurchaseConfirmation: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <Button onClick={handleTestEmail}>
              <Mail className="w-4 h-4 mr-2" />
              Enviar Email de Teste
            </Button>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Segurança
            </h3>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                    Configurações Críticas
                  </p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Alterações nestas configurações afetam a segurança de toda a plataforma.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Timeout de Sessão (minutos)
                </label>
                <input
                  type="number"
                  min="5"
                  max="480"
                  value={securitySettings.sessionTimeout}
                  onChange={(e) => setSecuritySettings(prev => ({ ...prev, sessionTimeout: Number(e.target.value) }))}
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
                  onChange={(e) => setSecuritySettings(prev => ({ ...prev, maxLoginAttempts: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Autenticação de Dois Fatores</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Obrigatório para contas administrativas
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securitySettings.enableTwoFactor}
                    onChange={(e) => setSecuritySettings(prev => ({ ...prev, enableTwoFactor: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Bloqueio Automático de IPs</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Bloquear IPs suspeitos automaticamente
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securitySettings.autoBlockSuspiciousIPs}
                    onChange={(e) => setSecuritySettings(prev => ({ ...prev, autoBlockSuspiciousIPs: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Pagamento
            </h3>

            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">
                    Configurações Sensíveis
                  </p>
                  <p className="text-sm text-red-700 dark:text-red-300">
                    Alterações aqui afetam todos os pagamentos da plataforma. Teste em ambiente de desenvolvimento primeiro.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                rotulo="Chave Pública Stripe"
                value={paymentSettings.stripePublicKey}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, stripePublicKey: e.target.value }))}
              />
              <Input
                rotulo="Chave Secreta Stripe"
                type={showPasswords ? 'text' : 'password'}
                value={paymentSettings.stripeSecretKey}
                onChange={(e) => setPaymentSettings(prev => ({ ...prev, stripeSecretKey: e.target.value }))}
              />
            </div>

            <Input
              rotulo="Webhook Secret"
              type={showPasswords ? 'text' : 'password'}
              value={paymentSettings.webhookSecret}
              onChange={(e) => setPaymentSettings(prev => ({ ...prev, webhookSecret: e.target.value }))}
            />

            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white">Métodos de Pagamento</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Cartão de Crédito</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={true}
                      disabled
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Transferência</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={paymentSettings.enableBankTransfer}
                      onChange={(e) => setPaymentSettings(prev => ({ ...prev, enableBankTransfer: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Moeda
                </label>
                <select
                  value={paymentSettings.currency}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="EUR">Euro (EUR)</option>
                  <option value="USD">Dólar (USD)</option>
                  <option value="BRL">Real (BRL)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Taxa de IVA (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={paymentSettings.taxRate}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, taxRate: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Próximo Número de Fatura
                </label>
                <input
                  type="number"
                  min="1"
                  value={paymentSettings.nextInvoiceNumber}
                  onChange={(e) => setPaymentSettings(prev => ({ ...prev, nextInvoiceNumber: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Configuração em Desenvolvimento
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Esta seção estará disponível em breve
            </p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Configurações de Administrador
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Configure e personalize a plataforma
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowPasswords(!showPasswords)}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
          <Button onClick={handleSaveSettings} carregando={loading}>
            <Save className="w-4 h-4 mr-2" />
            Salvar Todas
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Menu de Navegação */}
        <div className="xl:col-span-1">
          <Card className="p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mr-3" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Conteúdo da Aba */}
        <div className="xl:col-span-3">
          <Card className="p-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderTabContent()}
            </motion.div>
          </Card>
        </div>
      </div>
    </div>
  );
};