import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useAutenticacao } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Bell, CreditCard, Shield, Globe, Smartphone, Eye, EyeOff, Save, TriangleAlert as AlertTriangle, Download, Crown, Plus, Trash2, UserCheck, Users } from 'lucide-react';
import { X } from 'lucide-react';
import { SecurityDashboard } from '../../components/security/SecurityDashboard';
import toast from 'react-hot-toast';

const SecurityWrapper = ({ children }: { children: React.ReactNode; dataType?: string }) => (
  <div>{children}</div>
);

export const SettingsPage: React.FC = () => {
  const { usuario } = useAutenticacao();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Estados do formulário
  const [profileData, setProfileData] = useState({
    nome: usuario?.nome || '',
    email: usuario?.email || '',
    bio: '',
    website: '',
    telefone: ''
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailSales: true,
    emailMarketing: false,
    pushSales: true,
    pushMarketing: false,
    smsNotifications: false
  });

  const [paymentSettings, setPaymentSettings] = useState({
    paypalEmail: '',
    bankAccount: '',
    taxId: '',
    autoWithdraw: false,
    minimumWithdraw: 50
  });

  const [documentData, setDocumentData] = useState({
    bi: '',
    iban: '',
    morada: {
      rua: '',
      cidade: '',
      codigoPostal: '',
      pais: 'Portugal'
    },
    documentoBI: null as File | null,
    comprovateMorada: null as File | null,
    status: 'pendente' as 'pendente' | 'aprovado' | 'rejeitado'
  });

  // Estado para gestão de admins (apenas para proprietário)
  const [adminEmails, setAdminEmails] = useState<string[]>([
    'admin@avyra.com',
    'suporte@avyra.com'
  ]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [adminEmailErrors, setAdminEmailErrors] = useState<Record<string, string>>({});
  const tabs = [
    { id: 'profile', name: 'Perfil', icon: User },
    { id: 'security', name: 'Segurança', icon: Lock },
    { id: 'security-audit', name: 'Auditoria de Segurança', icon: Shield },
    { id: 'notifications', name: 'Notificações', icon: Bell },
    { id: 'payment', name: 'Pagamentos', icon: CreditCard },
    { id: 'privacy', name: 'Privacidade', icon: Shield },
    ...(usuario?.papel === 'super-admin' && usuario?.is_owner ? [
      { id: 'admin-management', name: 'Gestão de Admins', icon: Crown }
    ] : [])
  ];

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // Simular salvamento
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Perfil atualizado com sucesso!');
    } catch (error) {
      toast.error('Erro ao atualizar perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('As senhas não coincidem');
      return;
    }
    
    setLoading(true);
    try {
      // Simular mudança de senha
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Senha alterada com sucesso!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error('Erro ao alterar senha');
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentUpload = (field: 'documentoBI' | 'comprovateMorada', file: File) => {
    setDocumentData({...documentData, [field]: file});
    toast.success(`${field === 'documentoBI' ? 'Documento de identidade' : 'Comprovativo de morada'} carregado!`);
  };

  const handleSubmitDocuments = async () => {
    setLoading(true);
    try {
      // Simular envio de documentos
      await new Promise(resolve => setTimeout(resolve, 2000));
      setDocumentData({...documentData, status: 'pendente'});
      toast.success('Documentos enviados para validação!');
    } catch (error) {
      toast.error('Erro ao enviar documentos');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'aprovado':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'rejeitado':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'aprovado':
        return 'Aprovado';
      case 'rejeitado':
        return 'Rejeitado';
      default:
        return 'Pendente';
    }
  };

  const ProfileTabContent = ({ profileData, setProfileData, handleSaveProfile, loading, userRole }: {
    profileData: any;
    setProfileData: any;
    handleSaveProfile: any;
    loading: boolean;
    userRole: string;
  }) => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Informações Pessoais
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            rotulo="Nome Completo"
            value={profileData.nome}
            onChange={(e) => setProfileData({...profileData, nome: e.target.value})}
            placeholder="Seu nome completo"
          />
          <Input
            rotulo="Email"
            type="email"
            value={profileData.email}
            onChange={(e) => setProfileData({...profileData, email: e.target.value})}
            placeholder="seu@email.com"
          />
        </div>
        
        <Input
          rotulo="Bio"
          value={profileData.bio}
          onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
          placeholder="Conte um pouco sobre você..."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            rotulo="Website"
            value={profileData.website}
            onChange={(e) => setProfileData({...profileData, website: e.target.value})}
            placeholder="https://seusite.com"
          />
          <Input
            rotulo="Telefone"
            value={profileData.telefone}
            onChange={(e) => setProfileData({...profileData, telefone: e.target.value})}
            placeholder="+351 123 456 789"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSaveProfile} carregando={loading}>
          <Save className="w-4 h-4 mr-2" />
          Salvar Alterações
        </Button>
      </div>

      {/* Seção de Validação de Documentos - Apenas para Produtores e Afiliados */}
      {(userRole === 'produtor' || userRole === 'afiliado') && (
        <>
          <hr className="border-gray-200 dark:border-gray-700" />
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Validação de Documentos
              </h3>
              <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(documentData.status)}`}>
                {getStatusText(documentData.status)}
              </span>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                    Verificação de Identidade Necessária
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Para receber pagamentos, precisamos validar sua identidade. 
                    Todos os documentos são tratados com máxima confidencialidade.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Documento de Identidade */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                  Documento de Identidade
                </h4>
                <div className="space-y-1 mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Número do BI/CC
                  </label>
                  <input
                    type="text"
                    value={documentData.bi}
                    onChange={(e) => setDocumentData({...documentData, bi: e.target.value})}
                    placeholder="12345678 9 ZZ0"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
                  />
                </div>
                
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('documentoBI', file);
                    }}
                    className="hidden"
                    id="bi-upload"
                  />
                  <label htmlFor="bi-upload" className="cursor-pointer">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Download className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {documentData.documentoBI ? documentData.documentoBI.name : 'Carregar Documento de Identidade'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      PNG, JPG ou PDF até 5MB
                    </p>
                  </label>
                </div>
              </div>

              {/* IBAN */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                  Informações Bancárias
                </h4>
                <div className="space-y-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    IBAN
                  </label>
                  <input
                    type="text"
                    value={documentData.iban}
                    onChange={(e) => setDocumentData({...documentData, iban: e.target.value})}
                    placeholder="PT50 0000 0000 0000 0000 0000 0"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Morada */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                  Morada
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Rua e Número
                    </label>
                    <input
                      type="text"
                      value={documentData.morada.rua}
                      onChange={(e) => setDocumentData({
                        ...documentData, 
                        morada: {...documentData.morada, rua: e.target.value}
                      })}
                      placeholder="Rua das Flores, 123"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Cidade
                    </label>
                    <input
                      type="text"
                      value={documentData.morada.cidade}
                      onChange={(e) => setDocumentData({
                        ...documentData, 
                        morada: {...documentData.morada, cidade: e.target.value}
                      })}
                      placeholder="Lisboa"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Código Postal
                    </label>
                    <input
                      type="text"
                      value={documentData.morada.codigoPostal}
                      onChange={(e) => setDocumentData({
                        ...documentData, 
                        morada: {...documentData.morada, codigoPostal: e.target.value}
                      })}
                      placeholder="1000-001"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors duration-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      País
                    </label>
                    <select
                      value={documentData.morada.pais}
                      onChange={(e) => setDocumentData({
                        ...documentData, 
                        morada: {...documentData.morada, pais: e.target.value}
                      })}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    >
                      <option value="Portugal">Portugal</option>
                      <option value="Brasil">Brasil</option>
                      <option value="Espanha">Espanha</option>
                      <option value="França">França</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                {/* Upload de Comprovativo de Morada */}
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleDocumentUpload('comprovateMorada', file);
                    }}
                    className="hidden"
                    id="morada-upload"
                  />
                  <label htmlFor="morada-upload" className="cursor-pointer">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Download className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {documentData.comprovateMorada ? documentData.comprovateMorada.name : 'Carregar Comprovativo de Morada'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Conta de luz, água ou gás (PNG, JPG ou PDF até 5MB)
                    </p>
                  </label>
                </div>
              </div>

              {/* Status da Validação */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-3">
                  Status da Validação
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Documento de Identidade</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(documentData.status)}`}>
                      {documentData.documentoBI ? getStatusText(documentData.status) : 'Não enviado'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Comprovativo de Morada</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(documentData.status)}`}>
                      {documentData.comprovateMorada ? getStatusText(documentData.status) : 'Não enviado'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Informações Bancárias</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(documentData.iban ? 'pendente' : 'pendente')}`}>
                      {documentData.iban ? 'Preenchido' : 'Pendente'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Botão de Envio */}
              <div className="flex justify-center">
                <button
                  onClick={handleSubmitDocuments}
                  disabled={loading || !documentData.bi || !documentData.iban || !documentData.documentoBI || !documentData.comprovateMorada}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Enviando para Validação...
                    </>
                  ) : (
                    <>
                      <Shield className="w-4 h-4 mr-2" />
                      Enviar para Validação
                    </>
                  )}
                </button>
              </div>

              {/* Informações Importantes */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <h5 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                  ⚠️ Informações Importantes
                </h5>
                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                  <li>• A validação pode levar até 48 horas úteis</li>
                  <li>• Certifique-se de que todos os documentos estão legíveis</li>
                  <li>• Os documentos devem estar atualizados e válidos</li>
                  <li>• Manteremos seus dados seguros e confidenciais</li>
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <SecurityWrapper dataType="own_profile">
          <ProfileTabContent 
            profileData={profileData}
            setProfileData={setProfileData}
            handleSaveProfile={handleSaveProfile}
            loading={loading}
            userRole={usuario?.papel || 'comprador'}
          />
          </SecurityWrapper>
        );

      case 'security':
        return (
          <SecurityWrapper dataType="own_security">
          <div className="space-y-6">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                <span className="text-sm text-yellow-800 dark:text-yellow-200">
                  Mantenha sua conta segura usando uma senha forte e única.
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <Input
                rotulo="Senha Atual"
                type={showPassword ? 'text' : 'password'}
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                placeholder="Digite sua senha atual"
              />
              
              <div className="relative">
                <Input
                  rotulo="Nova Senha"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  placeholder="Digite sua nova senha"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              
              <Input
                rotulo="Confirmar Nova Senha"
                type={showPassword ? 'text' : 'password'}
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                placeholder="Confirme sua nova senha"
              />
            </div>

            <div className="flex justify-end">
              <Button onClick={handleChangePassword} carregando={loading}>
                <Lock className="w-4 h-4 mr-2" />
                Alterar Senha
              </Button>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Autenticação de Dois Fatores
              </h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">2FA não configurado</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Adicione uma camada extra de segurança à sua conta
                  </p>
                </div>
                <Button variante="contorno">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Configurar
                </Button>
              </div>
            </div>
          </div>
          </SecurityWrapper>
        );

      case 'security-audit':
        return (
          <SecurityWrapper dataType="security_audit">
            <SecurityDashboard />
          </SecurityWrapper>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Notificações por Email
              </h3>
              <div className="space-y-4">
                {(usuario?.papel === 'produtor' || usuario?.papel === 'afiliado') && (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Vendas e Transações</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Receba notificações sobre novas vendas e pagamentos
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.emailSales}
                        onChange={(e) => setNotificationSettings({...notificationSettings, emailSales: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Compras e Downloads</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Receba confirmações de compras e links de download
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={true}
                      onChange={() => {}}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Marketing e Promoções</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Receba dicas, novidades e ofertas especiais
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notificationSettings.emailMarketing}
                      onChange={(e) => setNotificationSettings({...notificationSettings, emailMarketing: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Notificações Push
              </h3>
              <div className="space-y-4">
                {(usuario?.papel === 'produtor' || usuario?.papel === 'afiliado') && (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Vendas Instantâneas</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Notificações em tempo real sobre vendas
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notificationSettings.pushSales}
                        onChange={(e) => setNotificationSettings({...notificationSettings, pushSales: e.target.checked})}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Novos Produtos</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Notificações sobre novos produtos disponíveis
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={true}
                      onChange={() => {}}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        );

      case 'payment':
        // Apenas mostrar aba de pagamento para produtores e afiliados
        if (usuario?.papel !== 'produtor' && usuario?.papel !== 'afiliado') {
          return (
            <div className="text-center py-12">
              <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Configurações de Pagamento
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Esta seção é exclusiva para produtores e afiliados que recebem pagamentos
              </p>
            </div>
          );
        }
        
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Informações de Pagamento
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  rotulo="Email PayPal"
                  type="email"
                  value={paymentSettings.paypalEmail}
                  onChange={(e) => setPaymentSettings({...paymentSettings, paypalEmail: e.target.value})}
                  placeholder="seu@paypal.com"
                />
                <Input
                  rotulo="Conta Bancária (IBAN)"
                  value={paymentSettings.bankAccount}
                  onChange={(e) => setPaymentSettings({...paymentSettings, bankAccount: e.target.value})}
                  placeholder="PT50 0000 0000 0000 0000 0000 0"
                />
              </div>
              
              <Input
                rotulo="NIF/NIPC"
                value={paymentSettings.taxId}
                onChange={(e) => setPaymentSettings({...paymentSettings, taxId: e.target.value})}
                placeholder="123456789"
              />
            </div>

            <hr className="border-gray-200 dark:border-gray-700" />

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Configurações de Saque
              </h3>
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Saque Automático</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Transferir automaticamente quando atingir o valor mínimo
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={paymentSettings.autoWithdraw}
                    onChange={(e) => setPaymentSettings({...paymentSettings, autoWithdraw: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <Input
                rotulo="Valor Mínimo para Saque (€)"
                type="number"
                value={paymentSettings.minimumWithdraw}
                onChange={(e) => setPaymentSettings({...paymentSettings, minimumWithdraw: Number(e.target.value)})}
                placeholder="50"
              />
            </div>
          </div>
        );

      case 'admin-management':
        return (
          <SecurityWrapper dataType="admin_management">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Gestão de Administradores
              </h3>
              
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">
                      Área Crítica - Apenas Proprietário
                    </p>
                    <p className="text-sm text-red-700 dark:text-red-300">
                      Adicionar ou remover administradores afeta a segurança de toda a plataforma.
                    </p>
                  </div>
                </div>
              </div>

              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  👑 Administradores Ativos
                </h4>
                
                <div className="space-y-3 mb-6">
                  {adminEmails.map((email, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
                          <Crown className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{email}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {index === 0 ? 'Administrador Principal' : 'Administrador'}
                          </p>
                        </div>
                      </div>
                      
                      {index > 0 && (
                        <Button
                          size="sm"
                          variante="perigo"
                          onClick={() => removeAdminEmail(email)}
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Remover
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h5 className="font-medium text-gray-900 dark:text-white mb-4">
                    Adicionar Novo Administrador
                  </h5>
                  
                  <div className="flex space-x-3">
                    <div className="flex-1">
                      <input
                        type="email"
                        value={newAdminEmail}
                        onChange={(e) => {
                          setNewAdminEmail(e.target.value);
                          if (adminEmailErrors.email) {
                            setAdminEmailErrors({});
                          }
                        }}
                        placeholder="novo.admin@email.com"
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                          adminEmailErrors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                      {adminEmailErrors.email && (
                        <p className="text-sm text-red-600 dark:text-red-400 mt-1">{adminEmailErrors.email}</p>
                      )}
                    </div>
                    <Button
                      onClick={addAdminEmail}
                      disabled={!newAdminEmail.trim()}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Adicionar
                    </Button>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <h5 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                    ⚠️ Importante
                  </h5>
                  <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                    <li>• Administradores têm acesso total à plataforma</li>
                    <li>• Podem gerenciar usuários, produtos e configurações</li>
                    <li>• Apenas adicione pessoas de extrema confiança</li>
                    <li>• Você pode remover administradores a qualquer momento</li>
                  </ul>
                </div>
              </Card>
            </div>
          </SecurityWrapper>
        );

      default:
        return null;
    }
  };

  // Funções para gestão de admins
  const addAdminEmail = () => {
    const email = newAdminEmail.trim().toLowerCase();
    
    // Validações
    if (!email) {
      setAdminEmailErrors({ email: 'Email é obrigatório' });
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setAdminEmailErrors({ email: 'Email inválido' });
      return;
    }
    
    if (adminEmails.includes(email)) {
      setAdminEmailErrors({ email: 'Este email já é administrador' });
      return;
    }
    
    // Adicionar email
    const newEmails = [...adminEmails, email];
    setAdminEmails(newEmails);
    localStorage.setItem('admin_emails', JSON.stringify(newEmails));
    setNewAdminEmail('');
    setAdminEmailErrors({});
    
    toast.success(`${email} adicionado como administrador!`);
  };

  const removeAdminEmail = (emailToRemove: string) => {
    if (window.confirm(`Tem certeza que deseja remover ${emailToRemove} como administrador?`)) {
      const newEmails = adminEmails.filter(email => email !== emailToRemove);
      setAdminEmails(newEmails);
      localStorage.setItem('admin_emails', JSON.stringify(newEmails));
      toast.success(`${emailToRemove} removido como administrador!`);
    }
  };

  // Carregar emails de admin do localStorage
  React.useEffect(() => {
    const savedAdminEmails = localStorage.getItem('admin_emails');
    if (savedAdminEmails) {
      try {
        const emails = JSON.parse(savedAdminEmails);
        if (Array.isArray(emails)) {
          setAdminEmails(emails);
        }
      } catch (error) {
        console.error('Erro ao carregar emails de admin:', error);
      }
    }
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Configurações
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
          Gerencie suas preferências e configurações da conta
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {/* Menu de Navegação */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="grid grid-cols-2 lg:grid-cols-1 gap-2 lg:space-y-2">
              {tabs.map((tab) => {
                // Ocultar aba de pagamento para compradores
                if (tab.id === 'payment' && usuario?.papel === 'comprador') {
                  return null;
                }
                
                return (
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
                );
              })}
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
          </Card>
        </div>
      </div>
    </div>
  );
};