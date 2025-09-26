import { useEffect } from 'react';
import { useAutenticacao } from '../contexts/AuthContext';

export const useDataSecurity = () => {
  const { usuario, sair } = useAutenticacao();

  useEffect(() => {
    // Prevenir acesso via console do navegador
    const originalConsole = { ...console };
    
    // Sobrescrever métodos do console em produção
    if (process.env.NODE_ENV === 'production') {
      console.log = () => {};
      console.warn = () => {};
      console.error = () => {};
      console.info = () => {};
      console.debug = () => {};
    }

    // Detectar tentativas de manipulação
    const detectManipulation = () => {
      // Verificar se alguém está tentando acessar dados sensíveis
      const sensitiveKeys = ['usuario', 'assinatura', 'produtos'];
      
      sensitiveKeys.forEach(key => {
        const originalGetItem = localStorage.getItem;
        const originalSetItem = localStorage.setItem;
        
        // Monitorar acessos ao localStorage
        localStorage.getItem = function(k: string) {
          if (k === key && !usuario) {
            console.warn('Tentativa de acesso não autorizado detectada');
            return null;
          }
          return originalGetItem.call(this, k);
        };

        localStorage.setItem = function(k: string, value: string) {
          if (k === key) {
            try {
              const data = JSON.parse(value);
              // Verificar se está tentando elevar privilégios
              if (k === 'usuario' && data.papel && usuario) {
                if (data.papel !== usuario.papel || data.is_owner !== usuario.is_owner) {
                  console.warn('Tentativa de escalação de privilégios detectada');
                  sair();
                  return;
                }
              }
            } catch {
              // Dados inválidos
              return;
            }
          }
          return originalSetItem.call(this, k, value);
        };
      });
    };

    detectManipulation();

    // Detectar ferramentas de desenvolvedor
    let devtools = false;
    const threshold = 160;

    const detectDevTools = () => {
      if (window.outerHeight - window.innerHeight > threshold || 
          window.outerWidth - window.innerWidth > threshold) {
        if (!devtools) {
          devtools = true;
          console.warn('Ferramentas de desenvolvedor detectadas');
          // Em produção, poderia fazer logout ou mostrar aviso
        }
      } else {
        devtools = false;
      }
    };

    const interval = setInterval(detectDevTools, 500);

    // Prevenir clique direito em produção
    const handleContextMenu = (e: MouseEvent) => {
      if (process.env.NODE_ENV === 'production') {
        e.preventDefault();
      }
    };

    // Prevenir atalhos de teclado perigosos
    const handleKeyDown = (e: KeyboardEvent) => {
      if (process.env.NODE_ENV === 'production') {
        // Prevenir F12, Ctrl+Shift+I, Ctrl+U, etc.
        if (e.key === 'F12' || 
            (e.ctrlKey && e.shiftKey && e.key === 'I') ||
            (e.ctrlKey && e.key === 'u') ||
            (e.ctrlKey && e.shiftKey && e.key === 'C')) {
          e.preventDefault();
        }
      }
      
      // Detectar manipulação de emails de admin
      if (e.key === 'admin_emails' && usuario?.is_owner) {
        try {
          const newEmails = e.newValue ? JSON.parse(e.newValue) : [];
          if (!Array.isArray(newEmails)) {
            localStorage.removeItem('admin_emails');
            console.warn('Dados de admin_emails corrompidos - removidos');
          }
        } catch {
          localStorage.removeItem('admin_emails');
          console.warn('Dados de admin_emails inválidos - removidos');
        }
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      
      // Restaurar console original
      Object.assign(console, originalConsole);
    };
  }, [usuario, sair]);

  // Função para sanitizar dados antes de exibir
  const sanitizeData = (data: any) => {
    if (!data) return data;
    
    // Remover campos sensíveis antes de exibir
    const sensitiveFields = ['password', 'token', 'secret', 'key'];
    const sanitized = { ...data };
    
    Object.keys(sanitized).forEach(key => {
      if (sensitiveFields.some(field => key.toLowerCase().includes(field))) {
        sanitized[key] = '***HIDDEN***';
      }
    });
    
    return sanitized;
  };

  // Função para verificar se dados são seguros para exibir
  const isSafeToDisplay = (userRole: string, dataType: string) => {
    const permissions = {
      'comprador': ['own_purchases', 'own_profile'],
      'afiliado': ['own_links', 'own_commissions', 'own_profile'],
      'produtor': ['own_products', 'own_sales', 'own_affiliates', 'own_profile'],
      'admin': ['all_users', 'all_products', 'all_sales', 'platform_stats'],
      'super-admin': ['everything']
    };

    const userPermissions = permissions[userRole as keyof typeof permissions] || [];
    
    return userPermissions.includes(dataType) || userPermissions.includes('everything');
  };

  return {
    sanitizeData,
    isSafeToDisplay
  };
};