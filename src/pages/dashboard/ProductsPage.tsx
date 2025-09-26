import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProdutos } from '../../hooks/useProducts';
import { useAutenticacao } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ProductCard } from '../../components/ProductCard';
import { CreateProductModal } from '../../components/dashboard/CreateProductModal';
import { EditProductModal } from '../../components/dashboard/EditProductModal';
import { Product } from '../../types';
import { motion } from 'framer-motion';
import { Plus, Search, ListFilter as Filter, CreditCard as Edit, Trash2, Eye, ChartBar as BarChart3, Download, Upload, Package } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProductsPage: React.FC = () => {
  const { produtos, carregando, setProdutos } = useProdutos();
  const { usuario } = useAutenticacao();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const categorias = ['Marketing', 'Programação', 'Saúde', 'Design', 'Negócios', 'Educação'];

  // Filtrar produtos do usuário atual
  const meusProdutos = produtos.filter(produto => produto.produtor_id === usuario?.id);

  const produtosFiltrados = meusProdutos.filter(produto => {
    const matchesSearch = produto.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         produto.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || produto.categoria === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleCreateProduct = (novoProduto: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
    const produto: Product = {
      ...novoProduto,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setProdutos(prev => [...prev, produto]);
    setShowCreateModal(false);
    toast.success('Produto criado com sucesso!');
  };

  const handleEditProduct = (produtoEditado: Product) => {
    setProdutos(prev => prev.map(p => 
      p.id === produtoEditado.id 
        ? { ...produtoEditado, updated_at: new Date().toISOString() }
        : p
    ));
    setEditingProduct(null);
    toast.success('Produto atualizado com sucesso!');
  };

  const handleDeleteProduct = (productId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      setProdutos(prev => prev.filter(p => p.id !== productId));
      toast.success('Produto excluído com sucesso!');
    }
  };

  const handleBulkDelete = () => {
    if (selectedProducts.length === 0) return;
    
    if (window.confirm(`Tem certeza que deseja excluir ${selectedProducts.length} produto(s)?`)) {
      setProdutos(prev => prev.filter(p => !selectedProducts.includes(p.id)));
      setSelectedProducts([]);
      toast.success(`${selectedProducts.length} produto(s) excluído(s) com sucesso!`);
    }
  };

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const selectAllProducts = () => {
    if (selectedProducts.length === produtosFiltrados.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(produtosFiltrados.map(p => p.id));
    }
  };

  if (carregando) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-300 dark:bg-gray-700 aspect-video rounded-t-xl"></div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-b-xl">
                <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded mb-4"></div>
                <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Meus Produtos
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Gerencie seus produtos digitais e acompanhe o desempenho
          </p>
        </div>
        
        <Button onClick={() => setShowCreateModal(true)} className="w-full sm:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Novo Produto
        </Button>
      </motion.div>

      {/* Estatísticas Rápidas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Total de Produtos
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {meusProdutos.length}
              </p>
            </div>
            <div className="p-2 sm:p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
              <Package className="w-4 h-4 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Receita Total
              </p>
              <p className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                €{meusProdutos.reduce((sum, p) => sum + (p.preco * p.total_vendas), 0).toFixed(2)}
              </p>
            </div>
            <div className="p-2 sm:p-3 rounded-lg bg-green-100 dark:bg-green-900/20">
              <BarChart3 className="w-4 h-4 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Total de Vendas
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {meusProdutos.reduce((sum, p) => sum + p.total_vendas, 0)}
              </p>
            </div>
            <div className="p-2 sm:p-3 rounded-lg bg-purple-100 dark:bg-purple-900/20">
              <Eye className="w-4 h-4 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Avaliação Média
              </p>
              <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {meusProdutos.length > 0 
                  ? (meusProdutos.reduce((sum, p) => sum + p.avaliacao, 0) / meusProdutos.length).toFixed(1)
                  : '0.0'
                }
              </p>
            </div>
            <div className="p-2 sm:p-3 rounded-lg bg-yellow-100 dark:bg-yellow-900/20">
              <BarChart3 className="w-4 h-4 sm:w-6 sm:h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filtros e Ações */}
      <Card className="p-6">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Pesquisar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">Todas as Categorias</option>
              {categorias.map(categoria => (
                <option key={categoria} value={categoria}>{categoria}</option>
              ))}
            </select>
          </div>

          {selectedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedProducts.length} selecionado(s)
              </span>
              <Button variante="perigo" size="sm" onClick={handleBulkDelete} className="flex-1 sm:flex-none">
                <Trash2 className="w-4 h-4 mr-1" />
                <span className="hidden sm:inline">Excluir</span>
              </Button>
            </div>
          )}
        </div>

        {meusProdutos.length > 0 && (
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              checked={selectedProducts.length === produtosFiltrados.length && produtosFiltrados.length > 0}
              onChange={selectAllProducts}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              Selecionar todos
            </label>
          </div>
        )}
      </Card>

      {/* Lista de Produtos */}
      {meusProdutos.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Nenhum produto cadastrado
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Comece criando seu primeiro produto digital para vender na plataforma
          </p>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Criar Primeiro Produto
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produtosFiltrados.map((produto, index) => (
            <motion.div
              key={produto.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute top-3 left-3 z-10">
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(produto.id)}
                  onChange={() => toggleProductSelection(produto.id)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </div>
              
              <Card className="overflow-hidden">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={produto.image_url}
                    alt={produto.titulo}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200">
                      {produto.categoria}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {produto.titulo}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {produto.descricao}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      €{produto.preco}
                    </span>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {produto.total_vendas} vendas
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variante="contorno"
                      onClick={() => setEditingProduct(produto)}
                      className="flex-1"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variante="fantasma"
                      onClick={() => handleDeleteProduct(produto.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variante="fantasma"
                    >
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modais */}
      {showCreateModal && (
        <CreateProductModal
          onClose={() => setShowCreateModal(false)}
          onSave={handleCreateProduct}
          categorias={categorias}
        />
      )}

      {editingProduct && (
        <EditProductModal
          produto={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleEditProduct}
          categorias={categorias}
        />
      )}
    </div>
  );
};