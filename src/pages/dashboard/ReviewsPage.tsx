import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { StatsCard } from '../../components/dashboard/StatsCard';
import { motion } from 'framer-motion';
import {
  Star,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Filter,
  Search,
  Eye,
  Reply,
  Flag,
  TrendingUp
} from 'lucide-react';

interface Review {
  id: string;
  product_title: string;
  reviewer_name: string;
  reviewer_email: string;
  rating: number;
  title: string;
  comment: string;
  helpful_votes: number;
  total_votes: number;
  status: 'published' | 'pending' | 'hidden';
  created_at: string;
  response?: string;
  response_date?: string;
}

export const ReviewsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [responseText, setResponseText] = useState('');

  // Dados simulados
  const reviews: Review[] = [
    {
      id: '1',
      product_title: 'Curso Completo de Marketing Digital',
      reviewer_name: 'João Silva',
      reviewer_email: 'joao@email.com',
      rating: 5,
      title: 'Excelente curso!',
      comment: 'Conteúdo muito bem estruturado e didático. Aprendi muito sobre marketing digital e já estou aplicando as técnicas no meu negócio.',
      helpful_votes: 12,
      total_votes: 15,
      status: 'published',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      product_title: 'E-book Domínio do JavaScript',
      reviewer_name: 'Ana Costa',
      reviewer_email: 'ana@email.com',
      rating: 4,
      title: 'Muito bom para iniciantes',
      comment: 'Ótimo material para quem está começando. Explicações claras e exemplos práticos.',
      helpful_votes: 8,
      total_votes: 10,
      status: 'published',
      created_at: '2024-01-14T15:45:00Z',
      response: 'Obrigado pelo feedback! Fico feliz que tenha gostado do conteúdo.',
      response_date: '2024-01-15T09:00:00Z'
    },
    {
      id: '3',
      product_title: 'Guia de Fitness e Nutrição',
      reviewer_name: 'Pedro Oliveira',
      reviewer_email: 'pedro@email.com',
      rating: 3,
      title: 'Bom, mas poderia ser melhor',
      comment: 'O conteúdo é bom, mas senti falta de mais exemplos práticos de treinos.',
      helpful_votes: 5,
      total_votes: 8,
      status: 'published',
      created_at: '2024-01-13T09:15:00Z'
    },
    {
      id: '4',
      product_title: 'Curso de Design Gráfico',
      reviewer_name: 'Maria Santos',
      reviewer_email: 'maria@email.com',
      rating: 2,
      title: 'Não atendeu minhas expectativas',
      comment: 'Esperava mais conteúdo avançado. Muito básico para quem já tem experiência.',
      helpful_votes: 3,
      total_votes: 12,
      status: 'pending',
      created_at: '2024-01-12T14:20:00Z'
    }
  ];

  const reviewStats = {
    totalReviews: reviews.length,
    averageRating: reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length,
    pendingReviews: reviews.filter(r => r.status === 'pending').length,
    responseRate: (reviews.filter(r => r.response).length / reviews.length) * 100
  };

  const ratingDistribution = [
    { stars: 5, count: reviews.filter(r => r.rating === 5).length },
    { stars: 4, count: reviews.filter(r => r.rating === 4).length },
    { stars: 3, count: reviews.filter(r => r.rating === 3).length },
    { stars: 2, count: reviews.filter(r => r.rating === 2).length },
    { stars: 1, count: reviews.filter(r => r.rating === 1).length }
  ];

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.product_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.reviewer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.comment.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating = ratingFilter === 'all' || review.rating.toString() === ratingFilter;
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesRating && matchesStatus;
  });

  const renderStars = (rating: number, size: 'sm' | 'md' = 'sm') => {
    const sizeClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${sizeClass} ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'hidden':
        return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published':
        return 'Publicada';
      case 'pending':
        return 'Pendente';
      case 'hidden':
        return 'Oculta';
      default:
        return status;
    }
  };

  const handleResponse = (reviewId: string) => {
    // Simular resposta à avaliação
    console.log(`Respondendo à avaliação ${reviewId}: ${responseText}`);
    setSelectedReview(null);
    setResponseText('');
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Avaliações e Comentários
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Gerencie as avaliações dos seus produtos e interaja com seus clientes
        </p>
      </motion.div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          titulo="Total de Avaliações"
          valor={reviewStats.totalReviews.toString()}
          icone={MessageSquare}
          cor="azul"
        />
        <StatsCard
          titulo="Avaliação Média"
          valor={reviewStats.averageRating.toFixed(1)}
          icone={Star}
          cor="amarelo"
        />
        <StatsCard
          titulo="Pendentes"
          valor={reviewStats.pendingReviews.toString()}
          icone={Eye}
          cor="roxo"
        />
        <StatsCard
          titulo="Taxa de Resposta"
          valor={`${reviewStats.responseRate.toFixed(0)}%`}
          icone={Reply}
          cor="verde"
        />
      </div>

      {/* Distribuição de Avaliações */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Distribuição de Avaliações
        </h3>
        <div className="space-y-3">
          {ratingDistribution.map((item) => (
            <div key={item.stars} className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 w-16">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.stars}
                </span>
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
              </div>
              <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full"
                  style={{
                    width: `${reviewStats.totalReviews > 0 ? (item.count / reviewStats.totalReviews) * 100 : 0}%`
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400 w-8">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Filtros */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Pesquisar avaliações..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todas as Avaliações</option>
            <option value="5">5 Estrelas</option>
            <option value="4">4 Estrelas</option>
            <option value="3">3 Estrelas</option>
            <option value="2">2 Estrelas</option>
            <option value="1">1 Estrela</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="all">Todos os Status</option>
            <option value="published">Publicadas</option>
            <option value="pending">Pendentes</option>
            <option value="hidden">Ocultas</option>
          </select>

          <Button variante="contorno">
            <Filter className="w-4 h-4 mr-2" />
            Mais Filtros
          </Button>
        </div>
      </Card>

      {/* Lista de Avaliações */}
      <div className="space-y-4">
        {filteredReviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {renderStars(review.rating)}
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(review.status)}`}>
                      {getStatusText(review.status)}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {review.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span>{review.reviewer_name}</span>
                    <span>•</span>
                    <span>{review.product_title}</span>
                    <span>•</span>
                    <span>{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button size="sm" variante="fantasma">
                    <Flag className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variante="fantasma"
                    onClick={() => setSelectedReview(review)}
                  >
                    <Reply className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {review.comment}
              </p>

              {review.response && (
                <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 mb-4">
                  <div className="flex items-center mb-2">
                    <Reply className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      Sua resposta - {new Date(review.response_date!).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-blue-700 dark:text-blue-300">
                    {review.response}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{review.helpful_votes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ThumbsDown className="w-4 h-4" />
                    <span>{review.total_votes - review.helpful_votes}</span>
                  </div>
                  <span>
                    {review.helpful_votes > 0 && 
                      `${Math.round((review.helpful_votes / review.total_votes) * 100)}% acharam útil`
                    }
                  </span>
                </div>

                <div className="flex space-x-2">
                  {review.status === 'pending' && (
                    <>
                      <Button size="sm" variante="contorno">
                        Aprovar
                      </Button>
                      <Button size="sm" variante="perigo">
                        Rejeitar
                      </Button>
                    </>
                  )}
                  {review.status === 'published' && (
                    <Button size="sm" variante="fantasma">
                      Ocultar
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal de Resposta */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Responder à Avaliação
            </h3>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-4">
              <div className="flex items-center space-x-2 mb-2">
                {renderStars(selectedReview.rating)}
                <span className="font-medium text-gray-900 dark:text-white">
                  {selectedReview.reviewer_name}
                </span>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                {selectedReview.comment}
              </p>
            </div>

            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Digite sua resposta..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
            />

            <div className="flex justify-end space-x-2 mt-4">
              <Button 
                variante="fantasma" 
                onClick={() => setSelectedReview(null)}
              >
                Cancelar
              </Button>
              <Button onClick={() => handleResponse(selectedReview.id)}>
                Enviar Resposta
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};