import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAutenticacao } from '../../contexts/AuthContext';
import { useProdutos } from '../../hooks/useProducts';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { ProductCard } from '../../components/ProductCard';
import { motion } from 'framer-motion';
import { Link, Copy, Eye, TrendingUp, DollarSign, Users, Award, Search, ListFilter as Filter, ExternalLink, Share2, Calendar, Target, ChartBar as BarChart3, RefreshCw, Download, Plus, Settings, CreditCard, Wallet, TrendingDown, Clock, CircleCheck as CheckCircle, UserPlus, Mail, Phone, Globe, X, Save, Trash2, CreditCard as Edit, Package, Star, ShoppingCart, UserCheck } from 'lucide-react';
import toast from 'react-hot-toast';

interface AffiliateLink {
  id: string;
  afiliado_id: string;
  product_id: string;
  product_title: string;
  codigo_unico: string;
  clicks: number;
  conversoes: number;
  comissao_ganha: number;
  commission_rate: number;
  created_at: string;
  last_click?: string;
  status: 'active' | 'paused' | 'expired';
}

export const AffiliatePage: React.FC = () => {
  const { usuario } = useAutenticacao();
  const { produtos } = useProdutos();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(usuario?.papel === 'produtor' ? 'my-affiliates' : 'my-links');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // Dados simulados de links de afiliado
  const [affiliateLinks, setAffiliateLinks] = useState<AffiliateLink[]>([]);
  
  // Dados simulados de afiliados dos produtos do produtor
  const [myProductAffiliates, setMyProductAffiliates] = useState<any[]>([]);

  useEffect(() => {
    if (usuario?.papel === 'afiliado') {
      // Carregar links do localStorage para afiliados
      const savedLinks = localStorage.getItem('affiliate_links');
      if (savedLinks) {
        try {
          const links = JSON.parse(savedLinks);
          setAffiliateLinks(links.filter((link: any) => link.afiliado_id === usuario?.id));
        } catch (error) {
          console.error('Erro ao carregar links:', error);
        }
      }
    } else if (usuario?.papel === 'produtor') {
      // Carregar afiliados dos produtos do produtor
      const savedLinks = localStorage.getItem('affiliate_links');
      if (savedLinks) {
        try {
          const allLinks = JSON.parse(savedLinks);
          const myProducts = produtos.filter(p => p.produtor_id === usuario.id);
          const myProductIds = myProducts.map(p => p.id);
          
          const affiliatesForMyProducts = allLinks
            .filter((link: any) => myProductIds.includes(link.product_id))
            .map((link: any) => ({
              ...link,
              affiliate_name: `Afiliado ${link.codigo_unico.slice(-3)}`,
              affiliate_email: `afiliado${link.codigo_unico.slice(-3).toLowerCase()}@email.com`,
              join_date: link.created_at,
              total_earnings: link.comissao_ganha,
              status: link.clicks > 0 ? 'active' : 'inactive'
            }));
          
          setMyProductAffiliates(affiliatesForMyProducts);
        } catch (error) {
          console.error('Erro ao carregar afiliados:', error);
        }
      }
    }

    // Verificar se veio de uma criação de link bem-sucedida
    const state = location.state as { newAffiliateLink?: any; showCopyModal?: boolean };
    if (state?.newAffiliateLink) {
      toast.success('Link de afiliado criado com sucesso!');
      if (state.showCopyModal) {
        setTimeout(() => {
          copyToClipboard(generateAffiliateUrl(state.newAffiliateLink.codigo_unico, state.newAffiliateLink.product_id));
        }, 1000);
      }
    }
  }, [usuario, location.state]);

  const linkStats = {
    totalLinks: affiliateLinks.length,
    activeLinks: affiliateLinks.filter(l => l.status === 'active').length,
    totalClicks: affiliateLinks.reduce((sum, l) => sum + l.clicks, 0),
    totalConversions: affiliateLinks.reduce((sum, l) => sum + l.conversoes, 0),
    totalCommissions: affiliateLinks.reduce((sum, l) => sum + l.comissao_ganha, 0)
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Link copiado para a área de transferência!');
  };

  const generateAffiliateUrl = (code: string, productId: string) => {
    return `${window.location.origin}/produtos/${productId}?ref=${code}`;
  };

  const handleCreateAffiliateLink = async (productId: string, productTitle: string, commissionRate: number) => {
    setLoading(true);
    try {
      // Verificar se já existe link para este produto
      const existingLink = affiliateLinks.find(link => link.product_id === productId);
      if (existingLink) {
        toast.error('Você já possui um link para este produto!');
        return;
      }

      // Simular criação de link
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const codigoAfiliado = `AFF${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      
      const newLink: AffiliateLink = {
        id: Date.now().toString(),
        afiliado_id: usuario!.id,
        product_id: productId,
        product_title: productTitle,
        codigo_unico: codigoAfiliado,
        clicks: 0,
        conversoes: 0,
        comissao_ganha: 0,
        commission_rate: commissionRate,
        created_at: new Date().toISOString(),
        status: 'active'
      };
      
      // Salvar no localStorage
      const allLinks = JSON.parse(localStorage.getItem('affiliate_links') || '[]');
      allLinks.push(newLink);
      localStorage.setItem('affiliate_links', JSON.stringify(allLinks));
      
      setAffiliateLinks(prev => [...prev, newLink]);
      
      toast.success('Link de afiliado criado com sucesso!');
      
      // Copiar link automaticamente
      setTimeout(() => {
        copyToClipboard(generateAffiliateUrl(codigoAfiliado, productId));
      }, 500);
    } catch (error) {
      toast.error('Erro ao criar link de afiliado');
    } finally {
      setLoading(false);
    }
  };

  const filteredLinks = affiliateLinks.filter(link => {
    const matchesSearch = link.product_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         link.codigo_unico.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || link.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Produtos disponíveis para afiliação (excluindo os que já têm link)
  const availableProducts = produtos.filter(produto => 
    !affiliateLinks.some(link => link.product_id === produto.id)
  );

  const filteredProducts = availableProducts.filter(produto => {
    const matchesSearch = produto.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         produto.descricao.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || produto.categoria === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = [...new Set(produtos.map(p => p.categoria))];

  // Verificar se o usuário tem permissão (afiliado ou produtor)
  if (!usuario || !['afiliado', 'produtor'].includes(usuario.papel)) {
    return (
      <Card className="p-12 text-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Acesso Restrito
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Esta área é exclusiva para afiliados e produtores
        </p>
        <Button onClick={() => navigate('/dashboard')}>
          Voltar ao Painel
        </Button>
      </Card>
    );
  }

  const tabs = usuario?.papel === 'produtor' ? [
    { id: 'my-affiliates', name: 'Meus Afiliados', icon: Users },
    { id: 'affiliate-performance', name: 'Performance dos Afiliados', icon: BarChart3 },
    { id: 'commission-settings', name: 'Configurações de Comissão', icon: Settings }
  ] : [
    { id: 'my-links', name: 'Meus Links', icon: Link },
    { id: 'available-products', name: 'Produtos Disponíveis', icon: Package },
    { id: 'performance', name: 'Performance', icon: BarChart3 }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'my-links':
        return (
          <div className="space-y-6">
            {/* Filtros para Meus Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Pesquisar meus links..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">Todos os Status</option>
                <option value="active">Ativo</option>
                <option value="paused">Pausado</option>
                <option value="expired">Expirado</option>
              </select>

              <Button variante="contorno">
                <Filter className="w-4 h-4 mr-2" />
                Filtros Avançados
              </Button>
            </div>

            {/* Lista de Links */}
            {filteredLinks.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Link className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Nenhum link de afiliado
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Explore produtos disponíveis e crie seus primeiros links de afiliado
                </p>
                <Button onClick={() => setActiveTab('available-products')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Explorar Produtos
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredLinks.map((link, index) => (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                              {link.product_title}
                            </h4>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200">
                              {link.commission_rate}% comissão
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                            <span>Código: <code className="text-purple-600 dark:text-purple-400">{link.codigo_unico}</code></span>
                            <span>•</span>
                            <span>Criado: {new Date(link.created_at).toLocaleDateString()}</span>
                          </div>
                          
                          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-4">
                            <div className="flex items-center justify-between">
                              <code className="text-sm text-gray-700 dark:text-gray-300 break-all flex-1 mr-3">
                                {generateAffiliateUrl(link.codigo_unico, link.product_id)}
                              </code>
                              <Button
                                size="sm"
                                variante="fantasma"
                                onClick={() => copyToClipboard(generateAffiliateUrl(link.codigo_unico, link.product_id))}
                              >
                                <Copy className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="grid grid-cols-4 gap-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                {link.clicks}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Cliques</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                {link.conversoes}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Conversões</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                €{link.comissao_ganha.toFixed(2)}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Comissão</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                                {link.clicks > 0 ? ((link.conversoes / link.clicks) * 100).toFixed(1) : '0.0'}%
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">Taxa Conv.</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2 min-w-[150px]">
                          <Button
                            size="sm"
                            onClick={() => copyToClipboard(generateAffiliateUrl(link.codigo_unico, link.product_id))}
                          >
                            <Copy className="w-4 h-4 mr-2" />
                            Copiar Link
                          </Button>
                          <Button size="sm" variante="contorno">
                            <Share2 className="w-4 h-4 mr-2" />
                            Compartilhar
                          </Button>
                          <Button size="sm" variante="fantasma">
                            <BarChart3 className="w-4 h-4 mr-2" />
                            Análises
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        );

      case 'available-products':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Produtos Disponíveis para Afiliação
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {availableProducts.length} produtos disponíveis
              </p>
            </div>

            {/* Filtros para Produtos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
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
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <Button variante="contorno">
                <Filter className="w-4 h-4 mr-2" />
                Mais Filtros
              </Button>
            </div>

            {/* Grade de Produtos */}
            {filteredProducts.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Nenhum produto disponível
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {availableProducts.length === 0 
                    ? 'Você já possui links para todos os produtos disponíveis'
                    : 'Nenhum produto corresponde aos filtros selecionados'
                  }
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((produto, index) => (
                  <motion.div
                    key={produto.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={produto.image_url}
                          alt={produto.titulo}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute top-3 right-3">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200">
                            {produto.categoria}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                            {produto.titulo}
                          </h3>
                          <div className="flex items-center ml-2">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                              {produto.avaliacao}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                          {produto.descricao}
                        </p>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <Eye className="w-4 h-4 mr-1" />
                              {produto.total_vendas} vendas
                            </div>
                            <div className="flex items-center">
                              <TrendingUp className="w-4 h-4 mr-1" />
                              {produto.taxa_comissao}% comissão
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-bold text-gray-900 dark:text-white">
                              €{produto.preco}
                            </span>
                            <p className="text-sm text-green-600 dark:text-green-400">
                              Comissão: €{(produto.preco * produto.taxa_comissao / 100).toFixed(2)}
                            </p>
                          </div>
                          
                          <Button
                            onClick={() => handleCreateAffiliateLink(produto.id, produto.titulo, produto.taxa_comissao)}
                            carregando={loading}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                          >
                            <UserCheck className="w-4 h-4 mr-2" />
                            Afiliar-se
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        );

      case 'my-affiliates':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Afiliados dos Meus Produtos
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {myProductAffiliates.length} afiliados ativos
              </p>
            </div>

            {/* Filtros */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Pesquisar afiliados..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="all">Todos os Status</option>
                <option value="active">Ativos</option>
                <option value="inactive">Inativos</option>
              </select>

              <Button variante="contorno">
                <Download className="w-4 h-4 mr-2" />
                Exportar Lista
              </Button>
            </div>

            {/* Lista de Afiliados */}
            {myProductAffiliates.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Nenhum afiliado ainda
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Quando alguém se afiliar aos seus produtos, aparecerão aqui
                </p>
                <div className="space-y-3">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    💡 Dicas para atrair afiliados:
                  </p>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Ofereça comissões competitivas (25-35%)</li>
                    <li>• Crie produtos de alta qualidade</li>
                    <li>• Mantenha boas avaliações</li>
                    <li>• Promova seus produtos nas redes sociais</li>
                  </ul>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {myProductAffiliates
                  .filter(affiliate => {
                    const matchesSearch = affiliate.affiliate_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                         affiliate.product_title.toLowerCase().includes(searchTerm.toLowerCase());
                    const matchesStatus = statusFilter === 'all' || affiliate.status === statusFilter;
                    return matchesSearch && matchesStatus;
                  })
                  .map((affiliate, index) => (
                    <motion.div
                      key={affiliate.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {affiliate.affiliate_name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                {affiliate.affiliate_name}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {affiliate.affiliate_email}
                              </p>
                              <p className="text-sm text-purple-600 dark:text-purple-400">
                                Produto: {affiliate.product_title}
                              </p>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="grid grid-cols-3 gap-4 text-center">
                              <div>
                                <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                                  {affiliate.clicks}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Cliques</p>
                              </div>
                              <div>
                                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                                  {affiliate.conversoes}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Vendas</p>
                              </div>
                              <div>
                                <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                                  €{affiliate.total_earnings.toFixed(2)}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Comissão Paga</p>
                              </div>
                            </div>
                            <div className="mt-2 flex space-x-2">
                              <Button size="sm" variante="contorno">
                                <Mail className="w-4 h-4 mr-1" />
                                Contatar
                              </Button>
                              <Button size="sm" variante="fantasma">
                                <BarChart3 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            )}
          </div>
        );

      case 'affiliate-performance':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Performance dos Afiliados
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Total de Afiliados
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {myProductAffiliates.length}
                    </p>
                  </div>
                  <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Vendas por Afiliados
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {myProductAffiliates.reduce((sum, a) => sum + a.conversoes, 0)}
                    </p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Comissões Pagas
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      €{myProductAffiliates.reduce((sum, a) => sum + a.total_earnings, 0).toFixed(2)}
                    </p>
                  </div>
                  <DollarSign className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Taxa Média de Conversão
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {myProductAffiliates.length > 0 
                        ? (myProductAffiliates.reduce((sum, a) => sum + (a.clicks > 0 ? (a.conversoes / a.clicks) * 100 : 0), 0) / myProductAffiliates.length).toFixed(1)
                        : '0.0'
                      }%
                    </p>
                  </div>
                  <Target className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                </div>
              </Card>
            </div>
          </div>
        );

      case 'commission-settings':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Configurações de Comissão
            </h3>
            
            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                Taxas de Comissão por Produto
              </h4>
              
              <div className="space-y-4">
                {produtos
                  .filter(p => p.produtor_id === usuario?.id)
                  .map((produto) => (
                    <div key={produto.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <img
                          src={produto.image_url}
                          alt={produto.titulo}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {produto.titulo}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            €{produto.preco} • {produto.total_vendas} vendas
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                            {produto.taxa_comissao}%
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            €{(produto.preco * produto.taxa_comissao / 100).toFixed(2)} por venda
                          </p>
                        </div>
                        <Button size="sm" variante="contorno">
                          <Edit className="w-4 h-4 mr-1" />
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>

            <Card className="p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                💡 Dicas para Atrair Mais Afiliados
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h5 className="font-medium text-gray-900 dark:text-white">Comissões Competitivas</h5>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Produtos digitais: 30-50%</li>
                    <li>• Cursos online: 25-40%</li>
                    <li>• E-books: 35-60%</li>
                    <li>• Software/SaaS: 20-30%</li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h5 className="font-medium text-gray-900 dark:text-white">Estratégias de Atração</h5>
                  <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                    <li>• Materiais promocionais prontos</li>
                    <li>• Suporte dedicado aos afiliados</li>
                    <li>• Pagamentos pontuais</li>
                    <li>• Programa de bonificações</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'performance':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Minha Performance como Afiliado
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                titulo="Total de Links"
                valor={linkStats.totalLinks.toString()}
                icone={Link}
                tendencia={{ valor: 12, positiva: true }}
                cor="azul"
              />
              
              <StatsCard
                titulo="Links Ativos"
                valor={linkStats.activeLinks.toString()}
                icone={CheckCircle}
                tendencia={{ valor: 8, positiva: true }}
                cor="verde"
              />
              
              <StatsCard
                titulo="Total de Cliques"
                valor={linkStats.totalClicks.toString()}
                icone={Eye}
                tendencia={{ valor: 15, positiva: true }}
                cor="roxo"
              />
              
              <StatsCard
                titulo="Conversões"
                valor={linkStats.totalConversions.toString()}
                icone={TrendingUp}
                tendencia={{ valor: 23, positiva: true }}
                cor="amarelo"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Comissões Ganhas
                </h4>
                <div className="text-center">
                  <p className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                    €{linkStats.totalCommissions.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Total acumulado
                  </p>
                </div>
              </Card>

              <Card className="p-6">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Taxa de Conversão Média
                </h4>
                <div className="text-center">
                  <p className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                    {linkStats.totalClicks > 0 
                      ? ((linkStats.totalConversions / linkStats.totalClicks) * 100).toFixed(1)
                      : '0.0'
                    }%
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Conversões por clique
                  </p>
                </div>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {usuario?.papel === 'produtor' ? 'Gestão de Afiliados' : 'Programa de Afiliados'}
              </h1>
              <p className="text-sm sm:text-base text-slate-400 mt-2">
                {usuario?.papel === 'produtor' 
                  ? 'Gerencie seus afiliados e acompanhe o desempenho das vendas'
                  : 'Promova produtos e ganhe comissões por cada venda realizada'
                }
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
              <Button variante="contorno">
                <RefreshCw className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Atualizar</span>
              </Button>
              {usuario?.papel === 'afiliado' && (
                <Button onClick={() => setActiveTab('available-products')} className="w-full sm:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Link
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Overview para Afiliados */}
        {usuario?.papel === 'afiliado' && (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6 mb-8">
            <StatsCard
              titulo="Meus Links"
              valor={linkStats.totalLinks.toString()}
              icone={Link}
              cor="azul"
            />
            <StatsCard
              titulo="Links Ativos"
              valor={linkStats.activeLinks.toString()}
              icone={CheckCircle}
              cor="verde"
            />
            <StatsCard
              titulo="Total Cliques"
              valor={linkStats.totalClicks.toString()}
              icone={Eye}
              cor="roxo"
            />
            <StatsCard
              titulo="Conversões"
              valor={linkStats.totalConversions.toString()}
              icone={TrendingUp}
              cor="amarelo"
            />
            <StatsCard
              titulo="Comissões"
              valor={`€${linkStats.totalCommissions.toFixed(2)}`}
              icone={DollarSign}
              cor="verde"
            />
          </div>
        )}

        {/* Stats Overview para Produtores */}
        {usuario?.papel === 'produtor' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">
            <StatsCard
              titulo="Total Afiliados"
              valor={myProductAffiliates.length.toString()}
              icone={Users}
              cor="azul"
            />
            <StatsCard
              titulo="Vendas por Afiliados"
              valor={myProductAffiliates.reduce((sum, a) => sum + a.conversoes, 0).toString()}
              icone={TrendingUp}
              cor="verde"
            />
            <StatsCard
              titulo="Comissões Pagas"
              valor={`€${myProductAffiliates.reduce((sum, a) => sum + a.total_earnings, 0).toFixed(2)}`}
              icone={DollarSign}
              cor="roxo"
            />
            <StatsCard
              titulo="Taxa Conversão"
              valor={`${myProductAffiliates.length > 0 
                ? (myProductAffiliates.reduce((sum, a) => sum + (a.clicks > 0 ? (a.conversoes / a.clicks) * 100 : 0), 0) / myProductAffiliates.length).toFixed(1)
                : '0.0'
              }%`}
              icone={Target}
              cor="amarelo"
            />
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-xs sm:text-sm flex items-center space-x-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.name}</span>
                  <span className="sm:hidden">{tab.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {renderTabContent()}
        </motion.div>
      </div>
    </div>
  );
};