import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProdutos } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { motion } from 'framer-motion';
import { ListFilter as Filter, Search, SlidersHorizontal, Check, Lock } from 'lucide-react';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

export const PaginaProdutos: React.FC = () => {
  const { produtos, carregando } = useProdutos();
  const navigate = useNavigate();
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [categoriaEscolhida, setCategoriaEscolhida] = useState('');
  const [faixaPreco, setFaixaPreco] = useState<[number, number]>([0, 1000]);
  const [ordenarPor, setOrdenarPor] = useState('mais-recente');

  const categorias = ['Marketing', 'Programação', 'Saúde', 'Design', 'Negócios'];

  const produtosFiltrados = produtos.filter(produto => {
    const correspondeAPesquisa = produto.titulo.toLowerCase().includes(termoPesquisa.toLowerCase()) ||
                         produto.descricao.toLowerCase().includes(termoPesquisa.toLowerCase());
    const correspondeACategoria = !categoriaEscolhida || produto.categoria === categoriaEscolhida;
    const correspondeAPreco = produto.preco >= faixaPreco[0] && produto.preco <= faixaPreco[1];
    
    return correspondeAPesquisa && correspondeACategoria && correspondeAPreco;
  });

  const produtosOrdenados = [...produtosFiltrados].sort((a, b) => {
    switch (ordenarPor) {
      case 'preco-baixo':
        return a.preco - b.preco;
      case 'preco-alto':
        return b.preco - a.preco;
      case 'avaliacao':
        return b.avaliacao - a.avaliacao;
      case 'vendas':
        return b.total_vendas - a.total_vendas;
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-4">
          Produtos Digitais
        </h1>
        <p className="text-xl text-slate-400">
          Descubra produtos digitais premium de criadores verificados
        </p>
      </motion.div>

      {/* Filtros */}
      <Card className="p-6 mb-8 bg-white/5 backdrop-blur-xl border border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar produtos..."
              value={termoPesquisa}
              onChange={(e) => setTermoPesquisa(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/5 backdrop-blur-lg text-white placeholder-slate-400"
            />
          </div>

          <select
            value={categoriaEscolhida}
            onChange={(e) => setCategoriaEscolhida(e.target.value)}
            className="px-3 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/5 backdrop-blur-lg text-white"
          >
            <option value="">Todas as Categorias</option>
            {categorias.map(categoria => (
              <option key={categoria} value={categoria}>{categoria}</option>
            ))}
          </select>

          <select
            value={ordenarPor}
            onChange={(e) => setOrdenarPor(e.target.value)}
            className="px-3 py-2 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/5 backdrop-blur-lg text-white"
          >
            <option value="mais-recente">Mais Recentes</option>
            <option value="preco-baixo">Preço: Menor para Maior</option>
            <option value="preco-alto">Preço: Maior para Menor</option>
            <option value="avaliacao">Melhor Avaliados</option>
            <option value="vendas">Mais Vendidos</option>
          </select>

          <Button variante="contorno" className="flex items-center justify-center border-white/20 text-white hover:bg-white/10">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Filtros Avançados</span>
            <span className="sm:hidden">Filtros</span>
          </Button>
        </div>
      </Card>

      {/* Grade de Produtos */}
      {carregando ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {produtosOrdenados.map((produto, index) => (
            <motion.div
              key={produto.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProductCard produto={produto} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {produtosOrdenados.length === 0 && !carregando && (
        <Card className="p-12 text-center bg-white/5 backdrop-blur-xl border border-white/10">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-slate-400">
            Tente ajustar seus critérios de pesquisa ou filtro
          </p>
        </Card>
      )}
      </div>
    </div>
  );
};