import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Product } from '../../types';
import { motion } from 'framer-motion';
import { Download, Play, FileText, Star, Calendar, Search, ListFilter as Filter, Eye, Share2, CircleCheck as CheckCircle, Package, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

interface Purchase {
  id: string;
  product: Product;
  amount: number;
  status: 'completed' | 'pending' | 'refunded';
  affiliate_code?: string;
  download_count: number;
  created_at: string;
}

export const LibraryPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Carregar compras do localStorage
    const savedPurchases = localStorage.getItem('purchases');
    if (savedPurchases) {
      try {
        const parsedPurchases = JSON.parse(savedPurchases);
        setPurchases(parsedPurchases.map((p: any) => ({
          ...p,
          download_count: p.download_count || 0
        })));
      } catch (error) {
        console.error('Erro ao carregar biblioteca:', error);
      }
    }
    setLoading(false);

    // Verificar se veio de uma compra bem-sucedida
    const state = location.state as { purchaseSuccess?: boolean; products?: Product[] };
    if (state?.purchaseSuccess) {
      toast.success('Compra realizada com sucesso! Seus produtos estão disponíveis na biblioteca.');
    }
  }, [location.state]);

  const filteredPurchases = purchases.filter(purchase => {
    const matchesSearch = purchase.product.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.product.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || purchase.product.categoria === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(purchases.map(p => p.product.categoria))];

  const handleDownload = (purchase: Purchase) => {
    // Simular download
    toast.loading('Preparando download...', { duration: 2000 });
    
    setTimeout(() => {
      // Incrementar contador de downloads
      setPurchases(prev => prev.map(p => 
        p.id === purchase.id 
          ? { ...p, download_count: p.download_count + 1 }
          : p
      ));
      
      // Atualizar localStorage
      const updatedPurchases = purchases.map(p => 
        p.id === purchase.id 
          ? { ...p, download_count: p.download_count + 1 }
          : p
      );
      localStorage.setItem('purchases', JSON.stringify(updatedPurchases));
      
      toast.success('Download iniciado!');
      
      // Simular download real
      const link = document.createElement('a');
      link.href = purchase.product.file_url;
      link.download = `${purchase.product.titulo}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-700 rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-slate-700 rounded w-1/2 mb-8"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-slate-700 aspect-video rounded-t-xl"></div>
              <div className="bg-slate-800 p-6 rounded-b-xl">
                <div className="h-4 bg-slate-700 rounded mb-2"></div>
                <div className="h-3 bg-slate-700 rounded mb-4"></div>
                <div className="h-8 bg-slate-700 rounded"></div>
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
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2">
          Minha Biblioteca
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Acesse todos os seus produtos digitais comprados
        </p>
      </motion.div>

      {purchases.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-slate-100 mb-2">
            Nenhum produto comprado
          </h3>
          <p className="text-sm sm:text-base text-slate-400 mb-6">
            Explore nosso marketplace e comece a construir sua biblioteca digital
          </p>
          <Button onClick={() => navigate('/produtos')}>
            Explorar Produtos
          </Button>
        </Card>
      ) : (
        <>
          {/* Filtros */}
          <Card className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Pesquisar na biblioteca..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-800 text-slate-100"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-800 text-slate-100"
              >
                <option value="">Todas as Categorias</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <Button variante="contorno">
                <Filter className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Filtros Avançados</span>
                <span className="sm:hidden">Filtros</span>
              </Button>
            </div>
          </Card>

          {/* Grade de Produtos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredPurchases.map((purchase, index) => (
              <motion.div
                key={purchase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={purchase.product.image_url}
                      alt={purchase.product.titulo}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Possuído
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-base sm:text-lg font-semibold text-slate-100 mb-2 line-clamp-2">
                      {purchase.product.titulo}
                    </h3>
                    
                    <p className="text-slate-400 text-xs sm:text-sm mb-4 line-clamp-2">
                      {purchase.product.descricao}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 text-xs sm:text-sm text-slate-400 space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span className="hidden sm:inline">Comprado em {new Date(purchase.created_at).toLocaleDateString()}</span>
                        <span className="sm:hidden">{new Date(purchase.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Download className="w-4 h-4" />
                        <span>{purchase.download_count} downloads</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button
                        className="flex-1 bg-gray-900 hover:bg-gray-800 text-white text-sm"
                        onClick={() => handleDownload(purchase)}
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button variante="fantasma" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variante="fantasma" size="sm">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredPurchases.length === 0 && purchases.length > 0 && (
            <Card className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-2">
                Nenhum produto encontrado
              </h3>
              <p className="text-slate-400">
                Tente ajustar seus critérios de pesquisa
              </p>
            </Card>
          )}
        </>
      )}
    </div>
  );
};