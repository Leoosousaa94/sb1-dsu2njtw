import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Eye,
  Edit,
  Trash2,
  Upload,
  Download,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Tag,
  Folder,
  Star,
  Flag,
  RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ContentItem {
  id: string;
  title: string;
  type: 'product' | 'image' | 'video' | 'document' | 'audio';
  category: string;
  author: string;
  author_id: string;
  status: 'published' | 'pending' | 'rejected' | 'draft';
  file_size: string;
  downloads: number;
  reports: number;
  created_at: string;
  updated_at: string;
  thumbnail?: string;
  description?: string;
}

export const ContentManagementPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  // Dados simulados de conteúdo
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'Curso Completo de Marketing Digital',
      type: 'product',
      category: 'Marketing',
      author: 'João Silva',
      author_id: 'user_1',
      status: 'published',
      file_size: '2.5 GB',
      downloads: 156,
      reports: 0,
      created_at: '2024-01-15T10:30:00Z',
      updated_at: '2024-01-15T10:30:00Z',
      thumbnail: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Curso completo sobre estratégias de marketing digital'
    },
    {
      id: '2',
      title: 'E-book JavaScript Avançado',
      type: 'document',
      category: 'Programação',
      author: 'Maria Santos',
      author_id: 'user_2',
      status: 'pending',
      file_size: '15 MB',
      downloads: 0,
      reports: 1,
      created_at: '2024-01-20T14:15:00Z',
      updated_at: '2024-01-20T14:15:00Z',
      thumbnail: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Guia avançado de JavaScript com exemplos práticos'
    },
    {
      id: '3',
      title: 'Vídeo Tutorial Photoshop',
      type: 'video',
      category: 'Design',
      author: 'Pedro Costa',
      author_id: 'user_3',
      status: 'published',
      file_size: '1.8 GB',
      downloads: 89,
      reports: 0,
      created_at: '2024-01-18T09:20:00Z',
      updated_at: '2024-01-18T09:20:00Z',
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Tutorial completo de Photoshop para iniciantes'
    },
    {
      id: '4',
      title: 'Podcast sobre Empreendedorismo',
      type: 'audio',
      category: 'Negócios',
      author: 'Ana Oliveira',
      author_id: 'user_4',
      status: 'rejected',
      file_size: '45 MB',
      downloads: 0,
      reports: 3,
      created_at: '2024-01-12T16:45:00Z',
      updated_at: '2024-01-19T11:30:00Z',
      description: 'Série de podcasts sobre estratégias de negócio'
    }
  ]);

  const contentStats = {
    totalContent: contentItems.length,
    publishedContent: contentItems.filter(item => item.status === 'published').length,
    pendingContent: contentItems.filter(item => item.status === 'pending').length,
    reportedContent: contentItems.filter(item => item.reports > 0).length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'rejected':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      case 'draft':
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Publicado';
      case 'pending':
        return 'Pendente';
      case 'rejected':
        return 'Rejeitado';
      case 'draft':
        return 'Rascunho';
      default:
        return status;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'product':
        return <FileText className="w-4 h-4" />;
      case 'image':
        return <Image className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'audio':
        return <Music className="w-4 h-4" />;
      case 'document':
        return <Archive className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const filteredContent = contentItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesType && matchesStatus && matchesCategory;
  });

  const handleApproveContent = (itemId: string) => {
    setContentItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, status: 'published', updated_at: new Date().toISOString() }
        : item
    ));
    toast.success('Conteúdo aprovado e publicado!');
  };

  const handleRejectContent = (itemId: string) => {
    const reason = prompt('Motivo da rejeição:');
    if (reason) {
      setContentItems(prev => prev.map(item => 
        item.id === itemId 
          ? { ...item, status: 'rejected', updated_at: new Date().toISOString() }
          : item
      ));
      toast.success('Conteúdo rejeitado!');
    }
  };

  const handleDeleteContent = (itemId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este conteúdo?')) {
      setContentItems(prev => prev.filter(item => item.id !== itemId));
      toast.success('Conteúdo excluído!');
    }
  };

  const handleBulkAction = (action: 'approve' | 'reject' | 'delete') => {
    if (selectedItems.length === 0) return;

    const confirmMessage = {
      approve: `Aprovar ${selectedItems.length} item(s)?`,
      reject: `Rejeitar ${selectedItems.length} item(s)?`,
      delete: `Excluir ${selectedItems.length} item(s)? Esta ação não pode ser desfeita.`
    };

    if (window.confirm(confirmMessage[action])) {
      if (action === 'delete') {
        setContentItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
      } else {
        const newStatus = action === 'approve' ? 'published' : 'rejected';
        setContentItems(prev => prev.map(item => 
          selectedItems.includes(item.id) 
            ? { ...item, status: newStatus as ContentItem['status'], updated_at: new Date().toISOString() }
            : item
        ));
      }
      setSelectedItems([]);
      toast.success(`${selectedItems.length} item(s) ${action === 'delete' ? 'excluído(s)' : action === 'approve' ? 'aprovado(s)' : 'rejeitado(s)'} com sucesso!`);
    }
  };

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const selectAllItems = () => {
    if (selectedItems.length === filteredContent.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredContent.map(item => item.id));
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Gestão de Conteúdo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Modere e gerencie todo o conteúdo da plataforma
          </p>
        </div>
        
        <div className="flex space-x-2">
          <Button variante="contorno">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
          <Button variante="contorno">
            <Download className="w-4 h-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Total de Conteúdo"
          valor={contentStats.totalContent.toString()}
          icone={FileText}
          cor="azul"
        />
        <StatsCard
          titulo="Conteúdo Publicado"
          valor={contentStats.publishedContent.toString()}
          icone={CheckCircle}
          cor="verde"
        />
        <StatsCard
          titulo="Aguardando Aprovação"
          valor={contentStats.pendingContent.toString()}
          icone={Clock}
          cor="amarelo"
        />
        <StatsCard
          titulo="Conteúdo Reportado"
          valor={contentStats.reportedContent.toString()}
          icone={Flag}
          cor="vermelho"
        />
      </div>

      {/* Filtros */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Pesquisar conteúdo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">Todos os Tipos</option>
              <option value="product">Produtos</option>
              <option value="video">Vídeos</option>
              <option value="document">Documentos</option>
              <option value="audio">Áudio</option>
              <option value="image">Imagens</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">Todos os Status</option>
              <option value="published">Publicado</option>
              <option value="pending">Pendente</option>
              <option value="rejected">Rejeitado</option>
              <option value="draft">Rascunho</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">Todas as Categorias</option>
              <option value="Marketing">Marketing</option>
              <option value="Programação">Programação</option>
              <option value="Design">Design</option>
              <option value="Negócios">Negócios</option>
              <option value="Saúde">Saúde</option>
            </select>
          </div>

          {selectedItems.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedItems.length} selecionado(s)
              </span>
              <Button variante="contorno" size="sm" onClick={() => handleBulkAction('approve')}>
                <CheckCircle className="w-4 h-4 mr-1" />
                Aprovar
              </Button>
              <Button variante="contorno" size="sm" onClick={() => handleBulkAction('reject')}>
                <XCircle className="w-4 h-4 mr-1" />
                Rejeitar
              </Button>
              <Button variante="perigo" size="sm" onClick={() => handleBulkAction('delete')}>
                <Trash2 className="w-4 h-4 mr-1" />
                Excluir
              </Button>
            </div>
          )}
        </div>

        {contentItems.length > 0 && (
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              checked={selectedItems.length === filteredContent.length && filteredContent.length > 0}
              onChange={selectAllItems}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              Selecionar todos
            </label>
          </div>
        )}
      </Card>

      {/* Lista de Conteúdo */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectedItems.length === filteredContent.length && filteredContent.length > 0}
                    onChange={selectAllItems}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Conteúdo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Autor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Estatísticas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredContent.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => toggleItemSelection(item.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {item.thumbnail && (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-12 h-12 object-cover rounded-lg mr-4"
                        />
                      )}
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.title}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {item.file_size} • {item.category}
                        </div>
                        {item.reports > 0 && (
                          <div className="flex items-center mt-1">
                            <Flag className="w-3 h-3 text-red-500 mr-1" />
                            <span className="text-xs text-red-600 dark:text-red-400">
                              {item.reports} denúncia(s)
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getTypeIcon(item.type)}
                      <span className="ml-2 text-sm text-gray-900 dark:text-white capitalize">
                        {item.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {item.author}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                      {getStatusText(item.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-white">
                      {item.downloads} downloads
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(item.created_at).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Button size="sm" variante="fantasma">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {item.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variante="contorno"
                            onClick={() => handleApproveContent(item.id)}
                          >
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </Button>
                          <Button
                            size="sm"
                            variante="contorno"
                            onClick={() => handleRejectContent(item.id)}
                          >
                            <XCircle className="w-4 h-4 text-red-600" />
                          </Button>
                        </>
                      )}
                      <Button
                        size="sm"
                        variante="fantasma"
                        onClick={() => handleDeleteContent(item.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Resumo de Atividade */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📊 Atividade Recente
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                <span className="text-sm text-gray-900 dark:text-white">
                  3 produtos aprovados hoje
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-3" />
                <span className="text-sm text-gray-900 dark:text-white">
                  5 itens aguardando revisão
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="flex items-center">
                <Flag className="w-5 h-5 text-red-600 dark:text-red-400 mr-3" />
                <span className="text-sm text-gray-900 dark:text-white">
                  2 denúncias recebidas
                </span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📈 Métricas de Qualidade
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Taxa de Aprovação</span>
              <span className="font-semibold text-green-600 dark:text-green-400">92%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Tempo Médio de Revisão</span>
              <span className="font-semibold text-gray-900 dark:text-white">2.5 horas</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Conteúdo com Denúncias</span>
              <span className="font-semibold text-red-600 dark:text-red-400">1.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Avaliação Média</span>
              <span className="font-semibold text-yellow-600 dark:text-yellow-400">4.7/5</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};