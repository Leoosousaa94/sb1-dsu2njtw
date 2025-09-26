// Utilitários para otimização mobile
export const isMobile = () => {
  return window.innerWidth < 640;
};

export const isTablet = () => {
  return window.innerWidth >= 640 && window.innerWidth < 1024;
};

export const isDesktop = () => {
  return window.innerWidth >= 1024;
};

// Configurações de animação baseadas no dispositivo
export const getAnimationConfig = () => {
  const mobile = isMobile();
  
  return {
    // Durações otimizadas
    duration: {
      fast: mobile ? 0.2 : 0.3,
      normal: mobile ? 0.4 : 0.6,
      slow: mobile ? 0.6 : 1.0,
      verySlow: mobile ? 0.8 : 1.4
    },
    
    // Delays reduzidos para mobile
    delay: {
      short: mobile ? 0.05 : 0.1,
      medium: mobile ? 0.1 : 0.2,
      long: mobile ? 0.15 : 0.3
    },
    
    // Transformações suavizadas
    transform: {
      scale: mobile ? 1.01 : 1.05,
      translateY: mobile ? 4 : 8,
      hover: mobile ? 1.02 : 1.1
    },
    
    // Easing otimizado
    ease: mobile ? "easeOut" : "easeInOut",
    
    // Configurações de blur
    blur: {
      light: mobile ? 'blur-sm' : 'blur-lg',
      medium: mobile ? 'blur-md' : 'blur-xl',
      heavy: mobile ? 'blur-lg' : 'blur-2xl'
    }
  };
};

// Hook para detectar mudanças de viewport
export const useViewportSize = () => {
  const [viewport, setViewport] = React.useState({
    width: window.innerWidth,
    height: window.innerHeight,
    isMobile: isMobile(),
    isTablet: isTablet(),
    isDesktop: isDesktop()
  });

  React.useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: isMobile(),
        isTablet: isTablet(),
        isDesktop: isDesktop()
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return viewport;
};

// Configurações de performance para mobile
export const getMobilePerformanceConfig = () => {
  return {
    // Reduzir qualidade de gradientes em mobile
    gradientSteps: isMobile() ? 2 : 4,
    
    // Simplificar sombras
    shadowComplexity: isMobile() ? 'simple' : 'complex',
    
    // Reduzir número de elementos animados simultaneamente
    maxConcurrentAnimations: isMobile() ? 3 : 8,
    
    // Usar transform3d para aceleração GPU
    useGPUAcceleration: true,
    
    // Configurações de throttling
    animationThrottle: isMobile() ? 16 : 8, // ms
    
    // Reduzir opacidade de elementos de fundo
    backgroundOpacity: isMobile() ? 0.3 : 0.6
  };
};

// Função para aplicar otimizações baseadas no dispositivo
export const applyMobileOptimizations = () => {
  if (isMobile()) {
    // Reduzir qualidade de animações CSS
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 640px) {
        * {
          animation-fill-mode: both;
          animation-timing-function: ease-out !important;
        }
        
        .animate-pulse {
          animation-duration: 3s !important;
        }
        
        .animate-spin {
          animation-duration: 1.5s !important;
        }
        
        /* Forçar aceleração GPU */
        .animate-float,
        .animate-float-delayed,
        .animate-float-slow {
          transform: translate3d(0, 0, 0);
          will-change: transform, opacity;
        }
        
        /* Reduzir complexidade de gradientes */
        .bg-gradient-to-r,
        .bg-gradient-to-br {
          background-size: 200% 100% !important;
        }
      }
    `;
    document.head.appendChild(style);
  }
};

// Detectar se o dispositivo suporta animações complexas
export const supportsComplexAnimations = () => {
  // Verificar se é um dispositivo de baixa potência
  const connection = (navigator as any).connection;
  const isSlowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
  const isLowEndDevice = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
  
  return !isMobile() && !isSlowConnection && !isLowEndDevice;
};

// Configurar animações baseadas na capacidade do dispositivo
export const getOptimalAnimationSettings = () => {
  const supportsComplex = supportsComplexAnimations();
  const mobile = isMobile();
  
  return {
    enableParallax: supportsComplex && !mobile,
    enableComplexGradients: supportsComplex,
    enableMultipleFloatingElements: supportsComplex,
    maxAnimationDuration: mobile ? 20 : 30,
    preferReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };
};