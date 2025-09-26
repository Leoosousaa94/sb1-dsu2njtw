import { useState, useEffect } from 'react';
import { PlanoAssinatura } from '../types';

export const usePlanos = () => {
  const [planos, setPlanos] = useState<PlanoAssinatura[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const buscarPlanos = async () => {
      setCarregando(true);
      try {
        // Dados simulados dos planos
        const planosDisponiveis: PlanoAssinatura[] = [
          {
            id: 'gratuito',
            nome: 'Plano Gratuito',
            preco: 0,
            taxaComissao: 9,
            descricao: 'Perfeito para começar',
            recursos: [
              'Taxa de 9% por venda',
              'Painel básico de vendas',
              'Suporte por email',
              'Até 10 produtos',
              'Relatórios básicos',
              'Gestão básica de afiliados'
            ]
          },
          {
            id: 'premium',
            nome: 'Plano Premium',
            preco: 30,
            taxaComissao: 4,
            descricao: 'Para vendedores sérios',
            recursos: [
              'Taxa reduzida de 4% por venda',
              'Produtos ilimitados',
              'Painel avançado com análises',
              'Suporte prioritário',
              'Relatórios detalhados',
              'Ferramentas de marketing',
              'API personalizada',
              'Gestão avançada de afiliados',
              'Links de afiliado ilimitados',
              'Análises detalhadas de afiliação'
            ],
            popular: true
          }
        ];
        
        setPlanos(planosDisponiveis);
      } finally {
        setCarregando(false);
      }
    };

    buscarPlanos();
  }, []);

  return { planos, carregando };
};