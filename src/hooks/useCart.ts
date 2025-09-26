import { useState, useEffect } from 'react';
import { Product } from '../types';

interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  addedAt: string;
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Carregar carrinho do localStorage
    const savedCart = localStorage.getItem('carrinho');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Erro ao carregar carrinho:', error);
        localStorage.removeItem('carrinho');
      }
    }
    setLoading(false);
  }, []);

  // Salvar carrinho no localStorage sempre que houver mudanças
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('carrinho', JSON.stringify(cartItems));
    }
  }, [cartItems, loading]);

  const addToCart = (product: Product, quantity: number = 1) => {
    if (!product || !product.id) {
      console.error('Invalid product data');
      return;
    }
    
    setCartItems(prev => {
      const existingItem = prev.find(item => item.productId === product.id);
      
      if (existingItem) {
        // Se já existe, atualizar quantidade
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Adicionar novo item
        return [...prev, {
          productId: product.id,
          product,
          quantity,
          addedAt: new Date().toISOString()
        }];
      }
    });
    
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev => prev.map(item =>
      item.productId === productId
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('carrinho');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.product.preco * item.quantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount
  };
};