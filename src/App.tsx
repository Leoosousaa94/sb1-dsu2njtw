import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ProvedorAutenticacao } from './contexts/AuthContext';
import { ProvedorTema } from './contexts/ThemeContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Sidebar } from './components/layout/Sidebar';
import { Menu } from 'lucide-react';
import { HomePage } from './pages/HomePage';
import { PaginaLogin } from './pages/auth/LoginPage';
import { PaginaRegistro } from './pages/auth/RegisterPage';
import { PaginaProdutos } from './pages/ProductsPage';
import { PaginaDetalhesProduto } from './pages/ProductDetailsPage';
import { PaginaPainel } from './pages/dashboard/DashboardPage';
import { PaginaPlanos } from './pages/PlansPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { SubscriptionCheckoutPage } from './pages/SubscriptionCheckoutPage';
import { CartPage } from './pages/CartPage';
import { LibraryPage } from './pages/dashboard/LibraryPage';
import { AffiliatePage } from './pages/dashboard/AffiliatePage';
import { AnalyticsPage } from './pages/dashboard/AnalyticsPage';
import { SettingsPage } from './pages/dashboard/SettingsPage';
import { ReviewsPage } from './pages/dashboard/ReviewsPage';
import { ProductsPage } from './pages/dashboard/ProductsPage';
import { UsersPage } from './pages/dashboard/UsersPage';
import { SuperAdminPage } from './pages/dashboard/SuperAdminPage';
import { SystemPage } from './pages/dashboard/SystemPage';
import { LogsPage } from './pages/dashboard/LogsPage';
import { SecurityPage } from './pages/dashboard/SecurityPage';
import { WithdrawalsPage } from './pages/dashboard/WithdrawalsPage';
import { ContentManagementPage } from './pages/dashboard/ContentManagementPage';
import { ModerationPage } from './pages/dashboard/ModerationPage';
import { ReportsPage } from './pages/dashboard/ReportsPage';
import { SupportPage } from './pages/dashboard/SupportPage';
import { AdminSettingsPage } from './pages/dashboard/AdminSettingsPage';
import { SalesPage } from './pages/dashboard/SalesPage';
import { WithdrawalsUserPage } from './pages/dashboard/WithdrawalsUserPage';
import { useAutenticacao } from './contexts/AuthContext';

// Componente de rota protegida simplificado
const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRoles?: string[]; requireOwner?: boolean }> = ({ 
  children, 
  requiredRoles = [], 
  requireOwner = false 
}) => {
  const { usuario } = useAutenticacao();

  if (!usuario) {
    return <Navigate to="/entrar" replace />;
  }

  if (requireOwner && !usuario.is_owner) {
    return <Navigate to="/dashboard" replace />;
  }

  if (requiredRoles.length > 0 && !requiredRoles.includes(usuario.papel)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

const LayoutApp: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { usuario } = useAutenticacao();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const ehPainel = window.location.pathname.startsWith('/dashboard');
  const ehLogin = window.location.pathname === '/entrar';
  const ehRegistro = window.location.pathname === '/registrar';
  
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <div className="flex relative">
        {usuario && ehPainel && (
          <>
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden fixed top-16 left-4 z-30 p-2 bg-slate-800 rounded-lg shadow-md border border-slate-700"
            >
              <Menu className="w-5 h-5 text-slate-300" />
            </button>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          </>
        )}
        <main className={`flex-1 ${
          usuario && ehPainel 
            ? 'p-3 sm:p-4 lg:p-6' 
            : ''
        }`}>
          {children}
        </main>
      </div>
      {!ehPainel && !ehLogin && !ehRegistro && <Footer />}
    </div>
  );
};

const RotasApp: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/entrar" element={<PaginaLogin />} />
      <Route path="/registrar" element={<PaginaRegistro />} />
      <Route path="/produtos" element={<PaginaProdutos />} />
      <Route path="/produtos/:id" element={<PaginaDetalhesProduto />} />
      <Route path="/planos" element={<PaginaPlanos />} />
      <Route path="/carrinho" element={<CartPage />} />
      <Route path="/checkout" element={
        <ProtectedRoute>
          <CheckoutPage />
        </ProtectedRoute>
      } />
      <Route path="/checkout/assinatura" element={
        <ProtectedRoute>
          <SubscriptionCheckoutPage />
        </ProtectedRoute>
      } />
      
      {/* Rotas Protegidas */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <PaginaPainel />
        </ProtectedRoute>
      } />
      
      {/* Biblioteca */}
      <Route path="/dashboard/biblioteca" element={
        <ProtectedRoute>
          <LibraryPage />
        </ProtectedRoute>
      } />
      
      {/* Rotas de Produtor */}
      <Route path="/dashboard/produtos" element={
        <ProtectedRoute requiredRoles={['produtor']}>
          <ProductsPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/avaliacoes" element={
        <ProtectedRoute requiredRoles={['produtor']}>
          <ReviewsPage />
        </ProtectedRoute>
      } />
      
      {/* Gestão de Afiliados */}
      <Route path="/dashboard/afiliados" element={
        <ProtectedRoute requiredRoles={['produtor', 'afiliado']}>
          <AffiliatePage />
        </ProtectedRoute>
      } />
      
      {/* Rotas de Admin */}
      <Route path="/dashboard/usuarios" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <UsersPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/vendas" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <SalesPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/content-management" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <ContentManagementPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/moderation" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <ModerationPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/reports" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <ReportsPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/support" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <SupportPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/admin-settings" element={
        <ProtectedRoute requiredRoles={['admin', 'super-admin']}>
          <AdminSettingsPage />
        </ProtectedRoute>
      } />
      
      {/* Rotas Exclusivas do Super-Admin/Dono */}
      <Route path="/dashboard/super-admin" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <SuperAdminPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/sistema" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <SystemPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/logs" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <LogsPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/seguranca" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <SecurityPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/levantamentos" element={
        <ProtectedRoute requiredRoles={['super-admin']} requireOwner={true}>
          <WithdrawalsPage />
        </ProtectedRoute>
      } />
      
      {/* Rotas Gerais */}
      <Route path="/dashboard/analises" element={
        <ProtectedRoute requiredRoles={['produtor', 'admin', 'super-admin']}>
          <AnalyticsPage />
        </ProtectedRoute>
      } />
      <Route path="/dashboard/configuracoes" element={
        <ProtectedRoute>
          <SettingsPage />
        </ProtectedRoute>
      } />
      
      {/* Rota de Saques */}
    </Routes>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ProvedorTema>
        <Router>
          <ProvedorAutenticacao>
            <LayoutApp>
              <RotasApp />
            </LayoutApp>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                className: 'bg-white dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 shadow-lg',
              }}
            />
          </ProvedorAutenticacao>
        </Router>
      </ProvedorTema>
    </ErrorBoundary>
  );
}

export default App;