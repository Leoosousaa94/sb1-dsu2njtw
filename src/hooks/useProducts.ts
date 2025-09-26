import { useState, useEffect } from 'react';
import { Product } from '../types';

export const useProdutos = () => {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // Carregar produtos do localStorage ou dados simulados
    const buscarProdutos = async () => {
      setCarregando(true);
      try {
        // Tentar carregar produtos salvos
        const produtosSalvos = localStorage.getItem('produtos');
        if (produtosSalvos) {
          setProdutos(JSON.parse(produtosSalvos));
          setCarregando(false);
          return;
        }

        const produtosSimulados: Product[] = [
          {
            id: '1',
            titulo: 'Curso Completo de Marketing Digital',
            descricao: 'Domine o marketing digital com nosso curso abrangente cobrindo SEO, redes sociais, email marketing e muito mais.',
            preco: 99.99,
            categoria: 'Marketing',
            tags: ['marketing-digital', 'seo', 'redes-sociais'],
            image_url: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
            file_url: 'https://example.com/course.zip',
            produtor_id: '2',
            produtor: {
              id: '2',
              nome: 'Especialista em Marketing',
              email: 'expert@example.com',
              papel: 'produtor',
              created_at: '2024-01-01',
              updated_at: '2024-01-01'
            },
            taxa_comissao: 30,
            total_vendas: 156,
            avaliacao: 4.8,
            created_at: '2024-01-01',
            updated_at: '2024-01-01'
          },
          {
            id: '2',
            titulo: 'E-book Domínio do JavaScript',
            descricao: 'Aprenda JavaScript do iniciante ao avançado com exemplos práticos e projetos.',
            preco: 49.99,
            categoria: 'Programação',
            tags: ['javascript', 'programacao', 'desenvolvimento-web'],
            image_url: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
            file_url: 'https://example.com/ebook.pdf',
            produtor_id: '3',
            produtor: {
              id: '3',
              nome: 'Mestre do Código',
              email: 'coder@example.com',
              papel: 'produtor',
              created_at: '2024-01-01',
              updated_at: '2024-01-01'
            },
            taxa_comissao: 25,
            total_vendas: 89,
            avaliacao: 4.6,
            created_at: '2024-01-01',
            updated_at: '2024-01-01'
          },
          {
            id: '3',
            titulo: 'Guia de Fitness e Nutrição',
            descricao: 'Guia completo de fitness e nutrição com planos de treino e estratégias de preparação de refeições.',
            preco: 79.99,
            categoria: 'Saúde',
            tags: ['fitness', 'nutricao', 'saude'],
            image_url: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg?auto=compress&cs=tinysrgb&w=800',
            file_url: 'https://example.com/fitness-guide.pdf',
            produtor_id: '4',
            produtor: {
              id: '4',
              nome: 'Treinador de Fitness',
              email: 'coach@example.com',
              papel: 'produtor',
              created_at: '2024-01-01',
              updated_at: '2024-01-01'
            },
            taxa_comissao: 35,
            total_vendas: 203,
            avaliacao: 4.9,
            created_at: '2024-01-01',
            updated_at: '2024-01-01'
          }
        ];
        
        setProdutos(produtosSimulados);
        localStorage.setItem('produtos', JSON.stringify(produtosSimulados));
        
        // Criar alguns links de afiliado de exemplo para demonstração
        const linksExemplo = [
          {
            id: 'aff_1',
            afiliado_id: 'current_user',
            product_id: '1',
            codigo_unico: 'AFF123ABC',
            clicks: 45,
            conversoes: 3,
            comissao_ganha: 89.97,
            created_at: '2024-01-15T10:30:00Z',
            product_title: 'Curso Completo de Marketing Digital',
            commission_rate: 30
          },
          {
            id: 'aff_2',
            afiliado_id: 'current_user',
            product_id: '2',
            codigo_unico: 'AFF456DEF',
            clicks: 23,
            conversoes: 1,
            comissao_ganha: 12.48,
            created_at: '2024-01-18T14:20:00Z',
            product_title: 'E-book Domínio do JavaScript',
            commission_rate: 25
          }
        ];
        
        // Salvar links de exemplo se não existirem
        const existingLinks = localStorage.getItem('affiliate_links');
        if (!existingLinks) {
          localStorage.setItem('affiliate_links', JSON.stringify(linksExemplo));
        }
      } finally {
        setCarregando(false);
      }
    };

    buscarProdutos();
  }, []);

  // Salvar produtos no localStorage sempre que houver mudanças
  useEffect(() => {
    if (produtos.length > 0) {
      localStorage.setItem('produtos', JSON.stringify(produtos));
    }
  }, [produtos]);

  return { produtos, carregando, setProdutos };
};