import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Product } from '../../types';
import { motion } from 'framer-motion';
import {
  X,
  Upload,
  Image as ImageIcon,
  FileText,
  DollarSign,
  Percent,
  Save,
  Eye
} from 'lucide-react';
import toast from 'react-hot-toast';

interface EditProductModalProps {
  produto: Product;
  onClose: () => void;
  onSave: (produto: Product) => void;
  categorias: string[];
}

export const EditProductModal: React.FC<EditProductModalProps> = ({
  produto,
  onClose,
  onSave,
  categorias
}) => {
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    titulo: produto.titulo,
    descricao: produto.descricao,
    preco: produto.preco.toString(),
    categoria: produto.categoria,
    tags: produto.tags.join(', '),
    taxa_comissao: produto.taxa_comissao.toString(),
    image_url: produto.image_url,
    file_url: produto.file_url
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.titulo.trim()) newErrors.titulo = 'Título é obrigatório';
    if (!formData.descricao.trim()) newErrors.descricao = 'Descrição é obrigatória';
    if (!formData.categoria) newErrors.categoria = 'Categoria é obrigatória';
    if (!formData.preco || parseFloat(formData.preco) <= 0) {
      newErrors.preco = 'Preço deve ser maior que zero';
    }
    if (!formData.taxa_comissao || parseFloat(formData.taxa_comissao) < 0 || parseFloat(formData.taxa_comissao) > 50) {
      newErrors.taxa_comissao = 'Taxa de comissão deve estar entre 0% e 50%';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleImageUpload = (file: File) => {
    // Simular upload e gerar URL
    const imageUrl = `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo.jpeg?auto=compress&cs=tinysrgb&w=800`;
    setFormData(prev => ({ ...prev, image_url: imageUrl }));
    toast.success('Imagem atualizada com sucesso!');
  };

  const handleFileUpload = (file: File) => {
    // Simular upload e gerar URL
    const fileUrl = `https://storage.avyraapp.com/products/${Date.now()}-${file.name}`;
    setFormData(prev => ({ ...prev, file_url: fileUrl }));
    toast.success('Arquivo atualizado com sucesso!');
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simular delay de atualização
      await new Promise(resolve => setTimeout(resolve, 1000));

      const produtoAtualizado: Product = {
        ...produto,
        titulo: formData.titulo,
        descricao: formData.descricao,
        preco: parseFloat(formData.preco),
        categoria: formData.categoria,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        taxa_comissao: parseFloat(formData.taxa_comissao),
        image_url: formData.image_url,
        file_url: formData.file_url
      };

      onSave(produtoAtualizado);
    } catch (error) {
      toast.error('Erro ao atualizar produto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Editar Produto
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Atualize as informações do seu produto
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Formulário */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Informações Básicas
                </h3>
                
                <div className="space-y-4">
                  <Input
                    rotulo="Título do Produto"
                    value={formData.titulo}
                    onChange={(e) => setFormData(prev => ({ ...prev, titulo: e.target.value }))}
                    erro={errors.titulo}
                  />

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Descrição
                    </label>
                    <textarea
                      value={formData.descricao}
                      onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))}
                      rows={4}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none ${
                        errors.descricao ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                    />
                    {errors.descricao && (
                      <p className="text-sm text-red-600 dark:text-red-400">{errors.descricao}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Categoria
                    </label>
                    <select
                      value={formData.categoria}
                      onChange={(e) => setFormData(prev => ({ ...prev, categoria: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                        errors.categoria ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                      }`}
                    >
                      {categorias.map(categoria => (
                        <option key={categoria} value={categoria}>{categoria}</option>
                      ))}
                    </select>
                    {errors.categoria && (
                      <p className="text-sm text-red-600 dark:text-red-400">{errors.categoria}</p>
                    )}
                  </div>

                  <Input
                    rotulo="Tags (separadas por vírgula)"
                    value={formData.tags}
                    onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Preços e Comissões
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Preço (€)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.preco}
                        onChange={(e) => setFormData(prev => ({ ...prev, preco: e.target.value }))}
                        className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                          errors.preco ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                    </div>
                    {errors.preco && (
                      <p className="text-sm text-red-600 dark:text-red-400">{errors.preco}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Comissão (%)
                    </label>
                    <div className="relative">
                      <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={formData.taxa_comissao}
                        onChange={(e) => setFormData(prev => ({ ...prev, taxa_comissao: e.target.value }))}
                        className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
                          errors.taxa_comissao ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        }`}
                      />
                    </div>
                    {errors.taxa_comissao && (
                      <p className="text-sm text-red-600 dark:text-red-400">{errors.taxa_comissao}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Preview e Arquivos */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Preview do Produto
                </h3>
                
                <Card className="overflow-hidden">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={formData.image_url}
                      alt={formData.titulo || 'Preview'}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        onClick={() => document.getElementById('edit-image-upload')?.click()}
                      >
                        <ImageIcon className="w-4 h-4 mr-2" />
                        Alterar Imagem
                      </Button>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {formData.titulo || 'Título do produto'}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {formData.descricao || 'Descrição do produto'}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        €{formData.preco || '0.00'}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {formData.taxa_comissao}% comissão
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Arquivos
                </h3>
                
                <div className="space-y-4">
                  {/* Upload de Imagem */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Imagem do Produto
                      </span>
                      <Button size="sm" variante="fantasma">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file);
                      }}
                      className="hidden"
                      id="edit-image-upload"
                    />
                    <label htmlFor="edit-image-upload" className="cursor-pointer">
                      <div className="flex items-center space-x-2 text-blue-600 hover:text-blue-500">
                        <Upload className="w-4 h-4" />
                        <span className="text-sm">Alterar imagem</span>
                      </div>
                    </label>
                  </div>

                  {/* Upload de Arquivo */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Arquivo do Produto
                      </span>
                      <Button size="sm" variante="fantasma">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.zip,.rar,.mp4,.mp3,.epub,.mobi"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file);
                      }}
                      className="hidden"
                      id="edit-file-upload"
                    />
                    <label htmlFor="edit-file-upload" className="cursor-pointer">
                      <div className="flex items-center space-x-2 text-blue-600 hover:text-blue-500">
                        <Upload className="w-4 h-4" />
                        <span className="text-sm">Alterar arquivo</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Estatísticas do Produto */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Estatísticas
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {produto.total_vendas}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Vendas</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {produto.avaliacao.toFixed(1)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Avaliação</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-8">
            <Button variante="fantasma" onClick={onClose}>
              Cancelar
            </Button>
            <Button onClick={handleSubmit} carregando={loading}>
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};