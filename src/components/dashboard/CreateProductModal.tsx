import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAutenticacao } from '../../contexts/AuthContext';
import { Product } from '../../types';
import { motion } from 'framer-motion';
import {
  X,
  Upload,
  Image as ImageIcon,
  FileText,
  DollarSign,
  Tag,
  Percent,
  Save
} from 'lucide-react';
import toast from 'react-hot-toast';

interface CreateProductModalProps {
  onClose: () => void;
  onSave: (produto: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => void;
  categorias: string[];
}

export const CreateProductModal: React.FC<CreateProductModalProps> = ({
  onClose,
  onSave,
  categorias
}) => {
  const { usuario } = useAutenticacao();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    preco: '',
    categoria: '',
    tags: '',
    taxa_comissao: '30',
    image_url: '',
    file_url: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [productFile, setProductFile] = useState<File | null>(null);

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.titulo.trim()) newErrors.titulo = 'Título é obrigatório';
      if (!formData.descricao.trim()) newErrors.descricao = 'Descrição é obrigatória';
      if (!formData.categoria) newErrors.categoria = 'Categoria é obrigatória';
    }

    if (step === 2) {
      if (!formData.preco || parseFloat(formData.preco) <= 0) {
        newErrors.preco = 'Preço deve ser maior que zero';
      }
      if (!formData.taxa_comissao || parseFloat(formData.taxa_comissao) < 0 || parseFloat(formData.taxa_comissao) > 50) {
        newErrors.taxa_comissao = 'Taxa de comissão deve estar entre 0% e 50%';
      }
    }

    if (step === 3) {
      if (!imageFile && !formData.image_url) {
        newErrors.image = 'Imagem do produto é obrigatória';
      }
      if (!productFile && !formData.file_url) {
        newErrors.file = 'Arquivo do produto é obrigatório';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    // Simular upload e gerar URL
    const imageUrl = `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo.jpeg?auto=compress&cs=tinysrgb&w=800`;
    setFormData(prev => ({ ...prev, image_url: imageUrl }));
    toast.success('Imagem carregada com sucesso!');
  };

  const handleFileUpload = (file: File) => {
    setProductFile(file);
    // Simular upload e gerar URL
    const fileUrl = `https://storage.avyraapp.com/products/${Date.now()}-${file.name}`;
    setFormData(prev => ({ ...prev, file_url: fileUrl }));
    toast.success('Arquivo carregado com sucesso!');
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setLoading(true);
    try {
      // Simular delay de criação
      await new Promise(resolve => setTimeout(resolve, 1500));

      const novoProduto: Omit<Product, 'id' | 'created_at' | 'updated_at'> = {
        titulo: formData.titulo,
        descricao: formData.descricao,
        preco: parseFloat(formData.preco),
        categoria: formData.categoria,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        image_url: formData.image_url,
        file_url: formData.file_url,
        produtor_id: usuario!.id,
        produtor: usuario!,
        taxa_comissao: parseFloat(formData.taxa_comissao),
        total_vendas: 0,
        avaliacao: 0
      };

      onSave(novoProduto);
    } catch (error) {
      toast.error('Erro ao criar produto');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Informações Básicas
            </h3>
            
            <Input
              rotulo="Título do Produto"
              value={formData.titulo}
              onChange={(e) => setFormData(prev => ({ ...prev, titulo: e.target.value }))}
              placeholder="Ex: Curso Completo de Marketing Digital"
              erro={errors.titulo}
            />

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Descrição
              </label>
              <textarea
                value={formData.descricao}
                onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))}
                placeholder="Descreva detalhadamente o que seu produto oferece..."
                rows={4}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none ${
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
                <option value="">Selecione uma categoria</option>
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
              placeholder="marketing, digital, vendas, estratégia"
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Preços e Comissões
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    placeholder="99.99"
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
                  Taxa de Comissão para Afiliados (%)
                </label>
                <div className="relative">
                  <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.taxa_comissao}
                    onChange={(e) => setFormData(prev => ({ ...prev, taxa_comissao: e.target.value }))}
                    placeholder="30"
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

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                💡 Dica de Preços
              </h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                Produtos entre €29-€99 têm melhor taxa de conversão. Comissões de 25-35% atraem mais afiliados.
              </p>
            </div>

            {formData.preco && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                  Simulação de Ganhos
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Venda Direta</p>
                    <p className="font-semibold text-green-600 dark:text-green-400">
                      €{(parseFloat(formData.preco) * 0.975).toFixed(2)} (taxa 2.5%)
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-400">Venda por Afiliado</p>
                    <p className="font-semibold text-blue-600 dark:text-blue-400">
                      €{(parseFloat(formData.preco) * (1 - parseFloat(formData.taxa_comissao || '0') / 100) * 0.975).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Arquivos e Mídia
            </h3>

            {/* Upload de Imagem */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Imagem do Produto
              </label>
              <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                errors.image 
                  ? 'border-red-300 dark:border-red-600' 
                  : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
              }`}>
                {formData.image_url ? (
                  <div className="space-y-3">
                    <img
                      src={formData.image_url}
                      alt="Preview"
                      className="w-32 h-20 object-cover rounded-lg mx-auto"
                    />
                    <p className="text-sm text-green-600 dark:text-green-400">
                      ✓ Imagem carregada com sucesso
                    </p>
                    <Button
                      size="sm"
                      variante="contorno"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, image_url: '' }));
                        setImageFile(null);
                      }}
                    >
                      Alterar Imagem
                    </Button>
                  </div>
                ) : (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(file);
                      }}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                        <ImageIcon className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        Clique para carregar imagem
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        PNG, JPG até 5MB (recomendado: 800x600px)
                      </p>
                    </label>
                  </>
                )}
              </div>
              {errors.image && (
                <p className="text-sm text-red-600 dark:text-red-400">{errors.image}</p>
              )}
            </div>

            {/* Upload de Arquivo */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Arquivo do Produto
              </label>
              <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                errors.file 
                  ? 'border-red-300 dark:border-red-600' 
                  : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
              }`}>
                {formData.file_url ? (
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto">
                      <FileText className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      ✓ Arquivo carregado: {productFile?.name || 'arquivo.zip'}
                    </p>
                    <Button
                      size="sm"
                      variante="contorno"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, file_url: '' }));
                        setProductFile(null);
                      }}
                    >
                      Alterar Arquivo
                    </Button>
                  </div>
                ) : (
                  <>
                    <input
                      type="file"
                      accept=".pdf,.zip,.rar,.mp4,.mp3,.epub,.mobi"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(file);
                      }}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Upload className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        Clique para carregar arquivo
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        PDF, ZIP, RAR, MP4, MP3, EPUB até 100MB
                      </p>
                    </label>
                  </>
                )}
              </div>
              {errors.file && (
                <p className="text-sm text-red-600 dark:text-red-400">{errors.file}</p>
              )}
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                📋 Checklist de Qualidade
              </h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Arquivo está completo e funcional</li>
                <li>• Imagem é atrativa e representa bem o produto</li>
                <li>• Conteúdo é original e de sua autoria</li>
                <li>• Não viola direitos autorais</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Criar Novo Produto
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Passo {currentStep} de 3
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Indicador de Progresso */}
          <div className="flex items-center mb-8">
            {[1, 2, 3].map((step) => (
              <React.Fragment key={step}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  {step}
                </div>
                {step < 3 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    step < currentStep
                      ? 'bg-blue-600'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {renderStep()}

          <div className="flex justify-between mt-8">
            <Button
              variante="fantasma"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              Anterior
            </Button>

            <div className="flex space-x-2">
              <Button variante="fantasma" onClick={onClose}>
                Cancelar
              </Button>
              
              {currentStep < 3 ? (
                <Button onClick={handleNext}>
                  Próximo
                </Button>
              ) : (
                <Button onClick={handleSubmit} carregando={loading}>
                  <Save className="w-4 h-4 mr-2" />
                  Criar Produto
                </Button>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};