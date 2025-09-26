import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, AssinaturaUsuario } from '../types';

interface AuthContextType {
  usuario: User | null;
  assinatura: AssinaturaUsuario | null;
  entrar: (email: string, senha: string) => Promise<void>;
  registrar: (email: string, senha: string, nome: string, papel: User['papel']) => Promise<void>;
  sair: () => void;
  carregando: boolean;
  atualizarAssinatura: (assinatura: AssinaturaUsuario) => void;
  securityLevel: 'low' | 'medium' | 'high';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAutenticacao = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAutenticacao deve ser usado dentro de um AuthProvider');
  }
  return context;
};

export const ProvedorAutenticacao: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<User | null>(null);
  const [assinatura, setAssinatura] = useState<AssinaturaUsuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [securityLevel, setSecurityLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar autenticação armazenada
    const initializeAuth = async () => {
    // Atualizar timestamp de atividade
    localStorage.setItem('last_activity', Date.now().toString());
    
    const usuarioArmazenado = localStorage.getItem('usuario');
    const assinaturaArmazenada = localStorage.getItem('assinatura');
    if (usuarioArmazenado) {
      setUsuario(JSON.parse(usuarioArmazenado));
    }
    if (assinaturaArmazenada) {
      setAssinatura(JSON.parse(assinaturaArmazenada));
      if (usuarioArmazenado) {
        try {
          const user = JSON.parse(usuarioArmazenado);
          
          // Aceitar qualquer estrutura de dados em desenvolvimento
          setUsuario(user);
          setSecurityLevel(user.papel === 'super-admin' ? 'high' : 'medium');
        } catch (error) {
          console.error('Erro ao carregar dados do usuário:', error);
          localStorage.removeItem('usuario');
        }
      }
    }
      if (assinaturaArmazenada) {
        try {
          const subscription = JSON.parse(assinaturaArmazenada);
          if (subscription.id && subscription.plano) {
            setAssinatura(subscription);
          }
        } catch (error) {
          console.error('Erro ao carregar assinatura:', error);
          localStorage.removeItem('assinatura');
        }
      }
      
    setCarregando(false);
    };
    
    initializeAuth();
  }, []);

  const entrar = async (email: string, senha: string) => {
    const cleanEmail = email.toLowerCase().trim();
    
    // Atualizar timestamp de atividade
    localStorage.setItem('last_activity', Date.now().toString());
    
    setCarregando(true);
    try {
      // Simular delay de autenticação
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Determinar papel baseado no email
      let papel: User['papel'] = 'comprador';
      let is_owner = false;
      
      // Email especial do dono da empresa
      if (cleanEmail === 'dono@avyra.com' || cleanEmail === 'owner@avyra.com') {
        papel = 'super-admin';
        is_owner = true;
        setSecurityLevel('high');
      } else if (cleanEmail.includes('admin') || cleanEmail === 'admin@teste.com' || cleanEmail === 'admin@avyra.com') {
        papel = 'admin';
        setSecurityLevel('high');
      } else if (cleanEmail.includes('afiliado') || cleanEmail === 'afiliado@teste.com') {
        papel = 'afiliado';
      } else if (cleanEmail.includes('produtor') || cleanEmail === 'produtor@teste.com') {
        papel = 'produtor';
      }
      
      const usuarioSimulado: User = {
        id: Date.now().toString(),
        email: cleanEmail,
        nome: cleanEmail.split('@')[0].charAt(0).toUpperCase() + cleanEmail.split('@')[0].slice(1),
        papel,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        is_owner,
        permissions: is_owner ? ['all'] : []
      };
      
      setUsuario(usuarioSimulado);
      localStorage.setItem('usuario', JSON.stringify(usuarioSimulado));
      
      // Definir plano gratuito por padrão
      const assinaturaGratuita: AssinaturaUsuario = {
        id: '1',
        usuario_id: usuarioSimulado.id,
        plano_id: 'gratuito',
        plano: {
          id: 'gratuito',
          nome: 'Plano Gratuito',
          preco: 0,
          taxaComissao: 9,
          descricao: 'Comece gratuitamente',
          recursos: ['Taxa de 9% por venda', 'Suporte básico', 'Painel básico']
        },
        status: 'ativo',
        data_inicio: new Date().toISOString(),
        created_at: new Date().toISOString()
      };
      
      setAssinatura(assinaturaGratuita);
      localStorage.setItem('assinatura', JSON.stringify(assinaturaGratuita));
      
    } finally {
      setCarregando(false);
    }
  };

  const registrar = async (email: string, senha: string, nome: string, papel: User['papel']) => {
    const cleanEmail = email.toLowerCase().trim();
    const cleanNome = nome.trim();
    
    setCarregando(true);
    try {
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const novoUsuario: User = {
        id: Date.now().toString(),
        email: cleanEmail,
        nome: cleanNome,
        papel,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      setUsuario(novoUsuario);
      localStorage.setItem('usuario', JSON.stringify(novoUsuario));
      
      // Definir plano gratuito por padrão
      const assinaturaGratuita: AssinaturaUsuario = {
        id: Date.now().toString(),
        usuario_id: novoUsuario.id,
        plano_id: 'gratuito',
        plano: {
          id: 'gratuito',
          nome: 'Plano Gratuito',
          preco: 0,
          taxaComissao: 9,
          descricao: 'Comece gratuitamente',
          recursos: ['Taxa de 9% por venda', 'Suporte básico', 'Painel básico']
        },
        status: 'ativo',
        data_inicio: new Date().toISOString(),
        created_at: new Date().toISOString()
      };
      
      setAssinatura(assinaturaGratuita);
      localStorage.setItem('assinatura', JSON.stringify(assinaturaGratuita));
      
    } catch (error) {
      console.error('Erro no registro:', error);
      throw new Error('Falha ao criar conta. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  const sair = () => {
    // Limpeza simples de dados
    localStorage.removeItem('usuario');
    localStorage.removeItem('assinatura');
    localStorage.removeItem('last_activity');
    localStorage.removeItem('admin_emails');
    
    setUsuario(null);
    setAssinatura(null);
    setSecurityLevel('low');
    
    // Redirecionar para home sem reload forçado
    navigate('/');
  };

  const atualizarAssinatura = (novaAssinatura: AssinaturaUsuario) => {
    setAssinatura(novaAssinatura);
    localStorage.setItem('assinatura', JSON.stringify(novaAssinatura));
  };

  return (
    <AuthContext.Provider value={{ 
      usuario, 
      assinatura, 
      entrar, 
      registrar, 
      sair, 
      carregando, 
      atualizarAssinatura,
      securityLevel 
    }}>
      {children}
    </AuthContext.Provider>
  );
};