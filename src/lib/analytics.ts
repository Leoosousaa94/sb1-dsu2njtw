// Google Analytics 4 Integration
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

export const GA_TRACKING_ID = import.meta.env.VITE_GOOGLE_ANALYTICS_ID;

// Inicializar Google Analytics
export const initGA = () => {
  if (!GA_TRACKING_ID || typeof window === 'undefined') return;

  // Carregar script do Google Analytics
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script);

  // Configurar gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  
  window.gtag('js', new Date());
  window.gtag('config', GA_TRACKING_ID, {
    page_title: document.title,
    page_location: window.location.href,
  });
};

// Rastrear eventos personalizados
export const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', eventName, {
    event_category: parameters.category || 'engagement',
    event_label: parameters.label,
    value: parameters.value,
    ...parameters
  });
};

// Eventos específicos do marketplace
export const trackPurchase = (transactionId: string, value: number, items: any[]) => {
  trackEvent('purchase', {
    transaction_id: transactionId,
    value: value,
    currency: 'EUR',
    items: items.map(item => ({
      item_id: item.product.id,
      item_name: item.product.titulo,
      category: item.product.categoria,
      quantity: item.quantity,
      price: item.product.preco
    }))
  });
};

export const trackSubscription = (planId: string, value: number) => {
  trackEvent('subscribe', {
    category: 'subscription',
    label: planId,
    value: value,
    currency: 'EUR'
  });
};

export const trackProductView = (productId: string, productName: string, category: string) => {
  trackEvent('view_item', {
    currency: 'EUR',
    item_id: productId,
    item_name: productName,
    item_category: category
  });
};

export const trackAffiliateClick = (affiliateCode: string, productId: string) => {
  trackEvent('affiliate_click', {
    category: 'affiliate',
    label: affiliateCode,
    custom_parameters: {
      affiliate_code: affiliateCode,
      product_id: productId
    }
  });
};

export const trackSignUp = (method: string, userRole: string) => {
  trackEvent('sign_up', {
    method: method,
    custom_parameters: {
      user_role: userRole
    }
  });
};

export const trackLogin = (method: string) => {
  trackEvent('login', {
    method: method
  });
};

// Rastrear páginas (para SPA)
export const trackPageView = (pagePath: string, pageTitle: string) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('config', GA_TRACKING_ID, {
    page_path: pagePath,
    page_title: pageTitle,
  });
};

// Configurar Enhanced Ecommerce
export const trackAddToCart = (item: any) => {
  trackEvent('add_to_cart', {
    currency: 'EUR',
    value: item.product.preco,
    items: [{
      item_id: item.product.id,
      item_name: item.product.titulo,
      category: item.product.categoria,
      quantity: 1,
      price: item.product.preco
    }]
  });
};

export const trackRemoveFromCart = (item: any) => {
  trackEvent('remove_from_cart', {
    currency: 'EUR',
    value: item.product.preco,
    items: [{
      item_id: item.product.id,
      item_name: item.product.titulo,
      category: item.product.categoria,
      quantity: 1,
      price: item.product.preco
    }]
  });
};

export const trackBeginCheckout = (items: any[], value: number) => {
  trackEvent('begin_checkout', {
    currency: 'EUR',
    value: value,
    items: items.map(item => ({
      item_id: item.product.id,
      item_name: item.product.titulo,
      category: item.product.categoria,
      quantity: item.quantity,
      price: item.product.preco
    }))
  });
};

// Configurações de privacidade (GDPR)
export const setAnalyticsConsent = (granted: boolean) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied'
  });
};

// Configurar User ID para rastreamento cross-device
export const setUserId = (userId: string) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('config', GA_TRACKING_ID, {
    user_id: userId
  });
};

// Configurar propriedades personalizadas do usuário
export const setUserProperties = (properties: Record<string, any>) => {
  if (!GA_TRACKING_ID || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('set', {
    user_properties: properties
  });
};