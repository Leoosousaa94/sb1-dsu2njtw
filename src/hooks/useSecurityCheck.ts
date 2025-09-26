import { useEffect } from 'react';
import { useAutenticacao } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const useSecurityCheck = () => {
  const { usuario, sair } = useAutenticacao();
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar integridade da sessão a cada 30 segundos
    const interval = setInterval(() => {
      if (usuario) {
        // Verificar se os dados do usuário ainda são válidos
        const storedUser = localStorage.getItem('usuario');
        if (!storedUser) {
          // Sessão foi comprometida, fazer logout
          sair();
          return;
        }

        try {
          const parsedUser = JSON.parse(storedUser);
          // Verificar se os dados não foram alterados maliciosamente
          if (parsedUser.id !== usuario.id || parsedUser.email !== usuario.email) {
            sair();
            return;
          }
        } catch {
          // Dados corrompidos, fazer logout
          sair();
          return;
        }
      }
    }, 30000); // 30 segundos

    return () => clearInterval(interval);
  }, [usuario, sair]);

  useEffect(() => {
    // Detectar tentativas de manipulação do localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'usuario' && usuario) {
        // Alguém tentou alterar os dados do usuário
        if (!e.newValue) {
          // Dados foram removidos
          sair();
        } else {
          try {
            const newUser = JSON.parse(e.newValue);
            // Verificar se houve alteração não autorizada
            if (newUser.papel !== usuario.papel || newUser.is_owner !== usuario.is_owner) {
              // Tentativa de escalação de privilégios
              sair();
              console.warn('Tentativa de alteração não autorizada detectada');
            }
          } catch {
            // Dados inválidos
            sair();
          }
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [usuario, sair]);

  useEffect(() => {
    // Detectar tentativas de acesso direto via URL
    const currentPath = window.location.pathname;
    
    if (usuario) {
      // Verificar se usuário está tentando acessar área não autorizada
      const unauthorizedPaths = {
        'comprador': ['/dashboard/produtos', '/dashboard/afiliados', '/dashboard/usuarios'],
        'afiliado': ['/dashboard/produtos', '/dashboard/usuarios'],
        'produtor': ['/dashboard/usuarios', '/dashboard/links-afiliado'],
        'admin': ['/dashboard/super-admin', '/dashboard/sistema', '/dashboard/logs', '/dashboard/seguranca', '/dashboard/levantamentos']
      };

      const userUnauthorizedPaths = unauthorizedPaths[usuario.papel as keyof typeof unauthorizedPaths] || [];
      
      if (userUnauthorizedPaths.some(path => currentPath.startsWith(path))) {
        navigate('/dashboard');
      }

      // Verificar acesso a rotas de super-admin
      const superAdminPaths = ['/dashboard/super-admin', '/dashboard/sistema', '/dashboard/logs', '/dashboard/seguranca', '/dashboard/levantamentos'];
      if (superAdminPaths.some(path => currentPath.startsWith(path))) {
        if (usuario.papel !== 'super-admin' || !usuario.is_owner) {
          navigate('/dashboard');
        }
      }
    }
  }, [usuario, navigate]);

  // Função para verificar permissões
  const hasPermission = (requiredRole: string | string[], requireOwner = false) => {
    if (!usuario) return false;
    
    if (requireOwner && !usuario.is_owner) return false;
    
    if (Array.isArray(requiredRole)) {
      return requiredRole.includes(usuario.papel);
    }
    
    return usuario.papel === requiredRole;
  };

  // Função para verificar se é dono
  const isOwner = () => {
    return usuario?.is_owner === true && usuario?.papel === 'super-admin';
  };

  return {
    hasPermission,
    isOwner,
    usuario
  };
};