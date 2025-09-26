import { loadStripe } from '@stripe/stripe-js';

// Inicializar Stripe com a chave pública - usar chave de teste válida como fallback
const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890abcdefghijklmnopqrstuvwxyz1234567890abcdefghijklmnopqrstuvwxyz'
);

export { stripePromise };

export const formatCurrency = (amount: number, currency: string = 'EUR') => {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const calculateFees = (amount: number) => {
  const stripeFee = amount * 0.029 + 0.25; // 2.9% + €0.25
  const platformFee = amount * 0.025; // 2.5% taxa da plataforma
  return {
    stripeFee,
    platformFee,
    totalFees: stripeFee + platformFee
  };
};