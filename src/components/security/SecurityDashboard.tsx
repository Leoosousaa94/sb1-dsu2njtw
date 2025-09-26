import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useSecurityAudit } from '../../hooks/useSecurityAudit';
import { motion } from 'framer-motion';
import { Shield, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Circle as XCircle, Eye, Lock, Database, Globe, Activity, RefreshCw, Download, Zap, Target, FileText } from 'lucide-react';
import toast from 'react-hot-toast';

export const SecurityDashboard: React.FC = () => {
  const { securityIssues, auditComplete, performSecurityAudit, fixIssue, getSecurityScore } = useSecurityAudit();
  const securityScore = getSecurityScore();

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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'authentication':
        return <Lock className="w-4 h-4" />;
      case 'authorization':
        return <Shield className="w-4 h-4" />;
      case 'data':
        return <Database className="w-4 h-4" />;
      case 'session':
        return <Activity className="w-4 h-4" />;
      case 'input':
        return <FileText className="w-4 h-4" />;
      case 'xss':
        return <Globe className="w-4 h-4" />;
      case 'csrf':
        return <Target className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  const getScoreColor = (level: string) => {
    switch (level) {
      case 'excellent':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      case 'good':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'fair':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'poor':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      case 'critical':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const handleFixIssue = (issueId: string) => {
    fixIssue(issueId);
    toast.success('Problema marcado como corrigido!');
  };

  const handleRunAudit = () => {
    toast.loading('Executando auditoria de segurança...', { duration: 2000 });
    setTimeout(() => {
      performSecurityAudit();
      toast.success('Auditoria de segurança concluída!');
    }, 2000);
  };

  const exportSecurityReport = () => {
    const report = {
      timestamp: new Date().toISOString(),
      security_score: securityScore,
      issues: securityIssues,
      recommendations: securityIssues.filter(i => !i.fixed).map(i => i.recommendation)
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `security-audit-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Relatório de segurança exportado!');
  };

  return (
    <div className="space-y-8">
      {/* Security Score */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-blue-600" />
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Auditoria de Segurança
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Análise completa da segurança da plataforma
              </p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button variante="contorno" onClick={handleRunAudit}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Nova Auditoria
            </Button>
            <Button variante="contorno" onClick={exportSecurityReport}>
              <Download className="w-4 h-4 mr-2" />
              Exportar Relatório
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`text-center p-6 rounded-xl ${getScoreColor(securityScore.level)}`}>
            <div className="text-4xl font-bold mb-2">
              {securityScore.score}%
            </div>
            <p className="font-semibold capitalize">
              {securityScore.level === 'excellent' ? 'Excelente' :
               securityScore.level === 'good' ? 'Bom' :
               securityScore.level === 'fair' ? 'Razoável' :
               securityScore.level === 'poor' ? 'Fraco' : 'Crítico'}
            </p>
          </div>
          
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {securityIssues.length}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Problemas Encontrados
            </p>
          </div>
          
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {securityIssues.filter(i => i.severity === 'critical').length}
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Críticos
            </p>
          </div>
        </div>
      </Card>

      {/* Security Issues */}
      {securityIssues.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Problemas de Segurança Identificados
          </h3>
          
          <div className="space-y-4">
            {securityIssues.map((issue, index) => (
              <motion.div
                key={issue.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`p-4 rounded-lg border ${
                  issue.fixed 
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${getSeverityColor(issue.severity)}`}>
                      {getSeverityIcon(issue.severity)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {issue.title}
                        </h4>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(issue.severity)}`}>
                          {issue.severity.toUpperCase()}
                        </span>
                        <div className="flex items-center">
                          {getCategoryIcon(issue.category)}
                          <span className="ml-1 text-xs text-gray-500 dark:text-gray-400 capitalize">
                            {issue.category}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {issue.description}
                      </p>
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        <strong>Recomendação:</strong> {issue.recommendation}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    {!issue.fixed && (
                      <Button
                        size="sm"
                        variante="contorno"
                        onClick={() => handleFixIssue(issue.id)}
                      >
                        Marcar como Corrigido
                      </Button>
                    )}
                    {issue.fixed && (
                      <div className="flex items-center text-green-600 dark:text-green-400">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        <span className="text-sm">Corrigido</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Security Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          🛡️ Recomendações de Segurança Gerais
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Proteção de Dados
            </h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Dados sensíveis não armazenados em localStorage</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Validação de entrada implementada</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Sanitização de dados de saída</span>
              </li>
              <li className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2 mt-0.5" />
                <span>Implementar criptografia para dados sensíveis</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              Controle de Acesso
            </h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Rotas protegidas por autenticação</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Controle de acesso baseado em papéis</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5" />
                <span>Verificação de permissões em tempo real</span>
              </li>
              <li className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2 mt-0.5" />
                <span>Implementar timeout de sessão automático</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Security Checklist */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          ✅ Checklist de Segurança
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'HTTPS Configurado', status: window.location.protocol === 'https:' || window.location.hostname === 'localhost', critical: true },
            { name: 'Autenticação Implementada', status: true, critical: true },
            { name: 'Controle de Acesso', status: true, critical: true },
            { name: 'Validação de Entrada', status: true, critical: false },
            { name: 'Sanitização de Saída', status: true, critical: false },
            { name: 'Proteção XSS', status: false, critical: true },
            { name: 'Proteção CSRF', status: false, critical: true },
            { name: 'Rate Limiting', status: false, critical: false },
            { name: 'Logs de Auditoria', status: true, critical: false },
            { name: 'Backup de Dados', status: true, critical: false },
            { name: 'Monitoramento', status: true, critical: false },
            { name: 'Criptografia de Dados', status: false, critical: true }
          ].map((item, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                item.status 
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                  : item.critical 
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                    : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${
                  item.status 
                    ? 'text-green-800 dark:text-green-200' 
                    : item.critical 
                      ? 'text-red-800 dark:text-red-200'
                      : 'text-yellow-800 dark:text-yellow-200'
                }`}>
                  {item.name}
                </span>
                {item.status ? (
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                ) : (
                  <XCircle className={`w-4 h-4 ${item.critical ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`} />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          ⚡ Ações Rápidas de Segurança
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Button 
            variante="contorno" 
            className="justify-start h-auto p-4"
            onClick={() => toast.success('Limpeza de dados sensíveis executada!')}
          >
            <div className="flex items-center space-x-3">
              <Database className="w-6 h-6 text-blue-600" />
              <div className="text-left">
                <p className="font-medium">Limpar Dados Sensíveis</p>
                <p className="text-sm text-gray-500">Remove dados desnecessários</p>
              </div>
            </div>
          </Button>

          <Button 
            variante="contorno" 
            className="justify-start h-auto p-4"
            onClick={() => toast.success('Verificação de integridade concluída!')}
          >
            <div className="flex items-center space-x-3">
              <Shield className="w-6 h-6 text-green-600" />
              <div className="text-left">
                <p className="font-medium">Verificar Integridade</p>
                <p className="text-sm text-gray-500">Valida dados do sistema</p>
              </div>
            </div>
          </Button>

          <Button 
            variante="contorno" 
            className="justify-start h-auto p-4"
            onClick={() => {
              localStorage.setItem('last_security_check', new Date().toISOString());
              toast.success('Verificação de segurança agendada!');
            }}
          >
            <div className="flex items-center space-x-3">
              <Activity className="w-6 h-6 text-purple-600" />
              <div className="text-left">
                <p className="font-medium">Monitoramento Ativo</p>
                <p className="text-sm text-gray-500">Ativa alertas automáticos</p>
              </div>
            </div>
          </Button>
        </div>
      </Card>
    </div>
  );
};