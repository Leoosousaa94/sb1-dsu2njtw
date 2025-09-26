import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProdutos } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useAutenticacao } from '../contexts/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Share2, Download, Clock, Shield, Users, TrendingUp, Eye, ArrowLeft, UserCheck, Link as LinkIcon, Play, FileText, Award, CircleCheck as CheckCircle, Heart, MessageSquare, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

export const PaginaDetalhesProduto: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { produtos } = useProdutos();
  const { addToCart } = useCart();
  const { usuario } = useAutenticacao();
  const navigate = useNavigate();
  const [quantidade, setQuantidade] = useState(1);
  const [loading, setLoading] = useState(false);

  const produto = produtos.find(p => p.id === id);

  if (!produto) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-12 text-center">
          <h2 className="text-2xl font-bold text-slate-100 mb-4">
            Produto não encontrado
          </h2>
          <p className="text-slate-400 mb-6">
            O produto que você está procurando não existe ou foi removido.
          </p>
          <Link to="/produtos">
            <Button>Voltar aos Produtos</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(produto, quantidade);
    toast.success('Produto adicionado ao carrinho!');
  };

  const handleBuyNow = () => {
    if (!usuario) {
      toast.error('Faça login para comprar');
      navigate('/entrar', { state: { from: `/produtos/${id}` } });
      return;
    }

    // Adicionar ao carrinho e ir direto para checkout
    addToCart(produto, quantidade);
    navigate('/checkout', {
      state: {
        productIds: [produto.id],
        directPurchase: true
      }
    });
  };

  const handleBecomeAffiliate = async () => {
    if (!usuario) {
      toast.error('Faça login para se tornar afiliado');
      navigate('/entrar', { state: { from: `/produtos/${id}` } });
      return;
    }

    if (usuario.papel === 'comprador') {
      toast.error('Apenas produtores e afiliados podem gerar links de afiliado');
      return;
    }

    if (usuario.id === produto.produtor_id) {
      toast.error('Você não pode ser afiliado do seu próprio produto');
      return;
    }

    setLoading(true);
    try {
      // Simular criação de link de afiliado
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Gerar código único
      const codigoAfiliado = `AFF${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
      
      // Salvar link de afiliado no localStorage
      const affiliateLinks = JSON.parse(localStorage.getItem('affiliate_links') || '[]');
      const newLink = {
        id: Date.now().toString(),
        afiliado_id: usuario.id,
        product_id: produto.id,
        codigo_unico: codigoAfiliado,
        clicks: 0,
        conversoes: 0,
        comissao_ganha: 0,
        created_at: new Date().toISOString(),
        product_title: produto.titulo,
        commission_rate: produto.taxa_comissao
      };
      
      affiliateLinks.push(newLink);
      localStorage.setItem('affiliate_links', JSON.stringify(affiliateLinks));
      
      toast.success('Link de afiliado criado com sucesso!');
      
      // Redirecionar para página de afiliados
      navigate('/dashboard/afiliados', {
        state: {
          newAffiliateLink: newLink,
          showCopyModal: true
        }
      });
    } catch (error) {
      toast.error('Erro ao criar link de afiliado');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: produto.titulo,
          text: produto.descricao,
          url: url
        });
      } catch (error) {
        // Fallback para clipboard
        navigator.clipboard.writeText(url);
        toast.success('Link copiado para área de transferência!');
      }
    } else {
      navigator.clipboard.writeText(url);
      toast.success('Link copiado para área de transferência!');
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : 'text-slate-600'
            }`}
          />
        ))}
        <span className="text-sm text-slate-400 ml-2">
          ({produto.total_vendas} avaliações)
        </span>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Navegação */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <Link
          to="/produtos"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar aos Produtos
        </Link>
        
        {/* Breadcrumb */}
        <nav className="text-sm text-slate-400 mb-4">
          <Link to="/" className="hover:text-blue-400">Início</Link>
          <span className="mx-2">›</span>
          <Link to="/produtos" className="hover:text-blue-400">Produtos</Link>
          <span className="mx-2">›</span>
          <span className="text-slate-300">{produto.categoria}</span>
          <span className="mx-2">›</span>
          <span className="text-slate-100">{produto.titulo}</span>
        </nav>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Imagem do Produto */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="overflow-hidden">
            <div className="aspect-video relative overflow-hidden group">
              <img
                src={produto.image_url}
                alt={produto.titulo}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 mobile-image-fix"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                    <Play className="w-5 h-5 mr-2" />
                    Preview
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Galeria de Imagens (simulada) */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video bg-slate-800 rounded-lg border border-slate-700 cursor-pointer hover:border-purple-500 transition-colors">
                <img
                  src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt={`Preview ${i}`}
                  className="w-full h-full object-cover rounded-lg opacity-70 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Informações do Produto */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-900/30 text-blue-300 border border-blue-700">
                {produto.categoria}
              </span>
              {renderStars(produto.avaliacao)}
            </div>
            
            <h1 className="text-3xl font-bold text-slate-100 mb-4">
              {produto.titulo}
            </h1>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              {produto.descricao}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {produto.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-600"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Informações do Produtor */}
          <Card className="p-4 bg-slate-800 border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {produto.produtor.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-medium text-slate-100">
                  {produto.produtor.nome}
                </p>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-slate-400">Produtor Verificado</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-800 rounded-lg border border-slate-700">
              <Eye className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-slate-100">
                {produto.total_vendas}
              </p>
              <p className="text-xs text-slate-400">Vendas</p>
            </div>
            <div className="text-center p-4 bg-slate-800 rounded-lg border border-slate-700">
              <TrendingUp className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-slate-100">
                {produto.taxa_comissao}%
              </p>
              <p className="text-xs text-slate-400">Comissão</p>
            </div>
            <div className="text-center p-4 bg-slate-800 rounded-lg border border-slate-700">
              <Shield className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <p className="text-lg font-bold text-slate-100">
                Seguro
              </p>
              <p className="text-xs text-slate-400">Download</p>
            </div>
          </div>

          {/* Preço e Ações */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-4xl font-bold text-blue-500 mb-1">
                  €{produto.preco.toFixed(2)}
                </p>
                <p className="text-sm text-slate-400">
                  Compra única • Acesso vitalício
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button variante="fantasma" size="sm" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-1" />
                  Partilhar
                </Button>
                <Button variante="fantasma" size="sm">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Controle de Quantidade */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-sm font-medium text-slate-300">Quantidade:</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setQuantidade(Math.max(1, quantidade - 1))}
                  className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                >
                  <span className="text-slate-300">-</span>
                </button>
                <span className="w-12 text-center text-slate-100 font-medium">
                  {quantidade}
                </span>
                <button
                  onClick={() => setQuantidade(quantidade + 1)}
                  className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
                >
                  <span className="text-slate-300">+</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {/* Botão Comprar Agora */}
              <Button 
                className="w-full" 
                size="lg"
                onClick={handleBuyNow}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Comprar Agora - €{(produto.preco * quantidade).toFixed(2)}
              </Button>
              
              {/* Botão Adicionar ao Carrinho */}
              <Button 
                variante="contorno" 
                className="w-full border-slate-600 text-slate-300 hover:bg-slate-800" 
                size="lg"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Adicionar ao Carrinho
              </Button>
              
              {/* Botão Tornar-se Afiliado */}
              {usuario && usuario.id !== produto.produtor_id && ['produtor', 'afiliado'].includes(usuario.papel) && (
                <Button 
                  variante="secundario" 
                  className="w-full" 
                  size="lg"
                  onClick={handleBecomeAffiliate}
                  carregando={loading}
                >
                  <UserCheck className="w-5 h-5 mr-2" />
                  {loading ? 'Criando Link...' : `Tornar-se Afiliado (${produto.taxa_comissao}%)`}
                </Button>
              )}

              {/* Mensagem para compradores */}
              {usuario && usuario.papel === 'comprador' && (
                <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
                  <p className="text-sm text-blue-300 text-center">
                    💡 Quer ganhar comissões? 
                    <Link to="/registrar" className="text-blue-400 hover:text-blue-300 ml-1">
                      Crie uma conta de afiliado
                    </Link>
                  </p>
                </div>
              )}
            </div>

            {/* Garantias */}
            <div className="mt-6 space-y-3 text-sm text-slate-400">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-green-400" />
                <span>Garantia de reembolso de 30 dias</span>
              </div>
              <div className="flex items-center space-x-2">
                <Download className="w-4 h-4 text-green-400" />
                <span>Acesso imediato após pagamento</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-green-400" />
                <span>Suporte técnico incluído</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Atualizações gratuitas vitalícias</span>
              </div>
            </div>
          </Card>

          {/* Informações de Comissão para Afiliados */}
          {usuario && ['produtor', 'afiliado'].includes(usuario.papel) && usuario.id !== produto.produtor_id && (
            <Card className="p-4 bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-700">
              <h4 className="font-semibold text-green-200 mb-2 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2" />
                Oportunidade de Afiliação
              </h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-green-300">Comissão por venda:</p>
                  <p className="text-xl font-bold text-green-400">
                    €{(produto.preco * produto.taxa_comissao / 100).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-green-300">Taxa de comissão:</p>
                  <p className="text-xl font-bold text-green-400">
                    {produto.taxa_comissao}%
                  </p>
                </div>
              </div>
              <p className="text-xs text-green-300 mt-2">
                Ganhe comissões promovendo este produto para sua audiência
              </p>
            </Card>
          )}
        </motion.div>
      </div>

      {/* Seção de Detalhes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* O que está incluído */}
        <div className="lg:col-span-2">
          <Card className="p-8 bg-slate-800 border-slate-700">
            <h2 className="text-2xl font-bold text-slate-100 mb-6">
              O que está Incluído
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Conteúdo completo em vídeo HD',
                'Materiais de apoio em PDF',
                'Exercícios práticos',
                'Acesso à comunidade exclusiva',
                'Certificado de conclusão',
                'Suporte direto com o autor',
                'Atualizações gratuitas',
                'Acesso vitalício'
              ].map((recurso, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-green-900/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-slate-300">{recurso}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Informações Adicionais */}
        <div className="space-y-6">
          {/* Sobre o Autor */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">
              Sobre o Autor
            </h3>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {produto.produtor.nome.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-semibold text-slate-100">
                  {produto.produtor.nome}
                </p>
                <p className="text-sm text-slate-400">
                  Especialista em {produto.categoria}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-4">
              Profissional com mais de 10 anos de experiência na área, já ajudou milhares de pessoas a alcançar seus objetivos.
            </p>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-lg font-bold text-slate-100">{produto.total_vendas}</p>
                <p className="text-xs text-slate-400">Estudantes</p>
              </div>
              <div>
                <p className="text-lg font-bold text-slate-100">{produto.avaliacao}</p>
                <p className="text-xs text-slate-400">Avaliação</p>
              </div>
            </div>
          </Card>

          {/* Especificações */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">
              Especificações
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Formato:</span>
                <span className="text-slate-200">Digital (Download)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tamanho:</span>
                <span className="text-slate-200">~2.5 GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Idioma:</span>
                <span className="text-slate-200">Português</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duração:</span>
                <span className="text-slate-200">8+ horas</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Nível:</span>
                <span className="text-slate-200">Iniciante a Avançado</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Última atualização:</span>
                <span className="text-slate-200">
                  {new Date(produto.updated_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          </Card>

          {/* FAQ Rápido */}
          <Card className="p-6 bg-slate-800 border-slate-700">
            <h3 className="text-lg font-semibold text-slate-100 mb-4">
              Perguntas Frequentes
            </h3>
            <div className="space-y-3">
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer text-sm font-medium text-slate-200 hover:text-purple-400">
                  Como acesso o produto após a compra?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-sm text-slate-400">
                  Após o pagamento, você receberá um email com o link de download e acesso à sua biblioteca pessoal.
                </p>
              </details>
              
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer text-sm font-medium text-slate-200 hover:text-purple-400">
                  Posso pedir reembolso?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-sm text-slate-400">
                  Sim! Oferecemos garantia de reembolso total em até 30 dias após a compra.
                </p>
              </details>
              
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer text-sm font-medium text-slate-200 hover:text-purple-400">
                  O produto tem atualizações?
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-sm text-slate-400">
                  Sim! Todas as atualizações futuras são gratuitas e você será notificado por email.
                </p>
              </details>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Avaliações */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16"
      >
        <Card className="p-8 bg-slate-800 border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-100">
              Avaliações dos Clientes
            </h2>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-yellow-400">{produto.avaliacao}</p>
                <div className="flex justify-center">
                  {renderStars(produto.avaliacao)}
                </div>
                <p className="text-sm text-slate-400">{produto.total_vendas} avaliações</p>
              </div>
            </div>
          </div>

          {/* Distribuição de Estrelas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <div key={stars} className="flex items-center space-x-3">
                  <span className="text-sm text-slate-400 w-8">{stars}★</span>
                  <div className="flex-1 bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{
                        width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-slate-400 w-8">
                    {stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1}%
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-slate-100">Avaliação Recente</h4>
              <div className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(5)}
                  <span className="text-sm text-slate-400">João Silva</span>
                </div>
                <p className="text-sm text-slate-300">
                  "Excelente produto! Conteúdo muito bem estruturado e didático. 
                  Recomendo para quem quer aprender de verdade."
                </p>
                <p className="text-xs text-slate-500 mt-2">Há 2 dias</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button variante="contorno">
              <MessageSquare className="w-4 h-4 mr-2" />
              Ver Todas as Avaliações
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Produtos Relacionados */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16"
      >
        <h2 className="text-2xl font-bold text-slate-100 mb-6">
          Produtos Relacionados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {produtos
            .filter(p => p.categoria === produto.categoria && p.id !== produto.id)
            .slice(0, 4)
            .map((produtoRelacionado) => (
              <Link key={produtoRelacionado.id} to={`/produtos/${produtoRelacionado.id}`}>
                <Card className="overflow-hidden hover:scale-105 transition-transform duration-300 bg-slate-800 border-slate-700">
                  <div className="aspect-video">
                    <img
                      src={produtoRelacionado.image_url}
                      alt={produtoRelacionado.titulo}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-100 mb-2 line-clamp-2">
                      {produtoRelacionado.titulo}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-purple-400">
                        €{produtoRelacionado.preco.toFixed(2)}
                      </span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-slate-400 ml-1">
                          {produtoRelacionado.avaliacao}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
        </div>
      </motion.div>
    </div>
  );
};