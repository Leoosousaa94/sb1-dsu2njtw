import { useEffect, useState } from 'react';
import { useAutenticacao } from '../contexts/AuthContext';

interface SecurityIssue {
  id: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'authentication' | 'authorization' | 'data' | 'session' | 'input' | 'xss' | 'csrf';
  title: string;
  description: string;
  recommendation: string;
  fixed: boolean;
}

export const useSecurityAudit = () => {
  const { usuario } = useAutenticacao();
  const [securityIssues, setSecurityIssues] = useState<SecurityIssue[]>([]);
  const [auditComplete, setAuditComplete] = useState(false);

  useEffect(() => {
    performSecurityAudit();
  }, []);

  const performSecurityAudit = () => {
    const issues: SecurityIssue[] = [];

    // 1. Verificar proteção XSS
    if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
      issues.push({
        id: 'csp-missing',
        severity: 'high',
        category: 'xss',
        title: 'Content Security Policy não configurado',
        description: 'CSP ajuda a prevenir ataques XSS',
        recommendation: 'Configurar CSP headers no servidor',
        fixed: false
      });
    }

    // 2. Verificar localStorage security
    try {
      const sensitiveKeys = ['usuario', 'assinatura', 'admin_emails'];
      sensitiveKeys.forEach(key => {
        const data = localStorage.getItem(key);
        if (data) {
          try {
            const parsed = JSON.parse(data);
            if (typeof parsed === 'object' && parsed !== null) {
              // Verificar se há dados sensíveis expostos
              const sensitiveFields = ['password', 'token', 'secret', 'key'];
              const hasSensitiveData = JSON.stringify(parsed).toLowerCase()
                .split('').some((char, index, arr) => {
                  const word = arr.slice(Math.max(0, index - 10), index + 10).join('');
                  return sensitiveFields.some(field => word.includes(field));
                });
              
              if (hasSensitiveData) {
                issues.push({
                  id: `sensitive-data-${key}`,
                  severity: 'medium',
                  category: 'data',
                  title: `Dados sensíveis em localStorage: ${key}`,
                  description: 'Dados sensíveis não devem ser armazenados em localStorage',
                  recommendation: 'Usar sessionStorage ou criptografia',
                  fixed: false
                });
              }
            }
          } catch (e) {
            // Dados corrompidos
            issues.push({
              id: `corrupted-data-${key}`,
              severity: 'low',
              category: 'data',
              title: `Dados corrompidos em localStorage: ${key}`,
              description: 'Dados não podem ser parseados corretamente',
              recommendation: 'Limpar dados corrompidos',
              fixed: false
            });
          }
        }
      });
    } catch (error) {
      console.warn('Erro na auditoria de localStorage:', error);
    }

    // 3. Verificar proteção de rotas
    const currentPath = window.location.pathname;
    if (currentPath.startsWith('/dashboard') && !usuario) {
      issues.push({
        id: 'unprotected-route',
        severity: 'critical',
        category: 'authorization',
        title: 'Rota protegida acessível sem autenticação',
        description: 'Usuário não autenticado pode acessar área restrita',
        recommendation: 'Implementar redirecionamento para login',
        fixed: false
      });
    }

    // 4. Verificar escalação de privilégios
    if (usuario) {
      const storedUser = localStorage.getItem('usuario');
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          if (parsedUser.papel !== usuario.papel || parsedUser.is_owner !== usuario.is_owner) {
            issues.push({
              id: 'privilege-escalation',
              severity: 'critical',
              category: 'authorization',
              title: 'Tentativa de escalação de privilégios detectada',
              description: 'Dados do usuário foram alterados maliciosamente',
              recommendation: 'Fazer logout imediato e investigar',
              fixed: false
            });
          }
        } catch (e) {
          issues.push({
            id: 'user-data-corruption',
            severity: 'high',
            category: 'data',
            title: 'Dados do usuário corrompidos',
            description: 'Dados de autenticação não podem ser verificados',
            recommendation: 'Fazer logout e login novamente',
            fixed: false
          });
        }
      }
    }

    // 5. Verificar inputs não sanitizados
    const inputs = document.querySelectorAll('input, textarea');
    let unsanitizedInputs = 0;
    inputs.forEach(input => {
      if (!input.hasAttribute('maxlength') && input.type === 'text') {
        unsanitizedInputs++;
      }
    });

    if (unsanitizedInputs > 0) {
      issues.push({
        id: 'unsanitized-inputs',
        severity: 'medium',
        category: 'input',
        title: `${unsanitizedInputs} inputs sem limitação de tamanho`,
        description: 'Inputs sem maxlength podem ser explorados',
        recommendation: 'Adicionar validação de tamanho em todos os inputs',
        fixed: false
      });
    }

    // 6. Verificar HTTPS
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      issues.push({
        id: 'no-https',
        severity: 'critical',
        category: 'data',
        title: 'Site não está usando HTTPS',
        description: 'Dados transmitidos sem criptografia',
        recommendation: 'Configurar SSL/TLS certificado',
        fixed: false
      });
    }

    // 7. Verificar session timeout
    const lastActivity = localStorage.getItem('last_activity');
    if (lastActivity) {
      const timeDiff = Date.now() - parseInt(lastActivity);
      const thirtyMinutes = 30 * 60 * 1000;
      
      if (timeDiff > thirtyMinutes && usuario) {
        issues.push({
          id: 'session-timeout',
          severity: 'medium',
          category: 'session',
          title: 'Sessão expirada não detectada',
          description: 'Usuário ainda logado após 30 minutos de inatividade',
          recommendation: 'Implementar logout automático',
          fixed: false
        });
      }
    }

    setSecurityIssues(issues);
    setAuditComplete(true);
  };

  const fixIssue = (issueId: string) => {
    setSecurityIssues(prev => prev.map(issue => 
      issue.id === issueId ? { ...issue, fixed: true } : issue
    ));
  };

  const getSecurityScore = () => {
    const totalIssues = securityIssues.length;
    const fixedIssues = securityIssues.filter(i => i.fixed).length;
    const criticalIssues = securityIssues.filter(i => i.severity === 'critical' && !i.fixed).length;
    
    if (criticalIssues > 0) return { score: 0, level: 'critical' };
    if (totalIssues === 0) return { score: 100, level: 'excellent' };
    
    const score = Math.round((fixedIssues / totalIssues) * 100);
    
    if (score >= 90) return { score, level: 'excellent' };
    if (score >= 70) return { score, level: 'good' };
    if (score >= 50) return { score, level: 'fair' };
    return { score, level: 'poor' };
  };

  return {
    securityIssues,
    auditComplete,
    performSecurityAudit,
    fixIssue,
    getSecurityScore
  };
};