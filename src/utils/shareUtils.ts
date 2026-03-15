// Utility functions for sharing functionality

export interface ShareMetadata {
  title: string;
  description: string;
  url: string;
  image?: string;
  hashtags?: string[];
  author?: string;
  siteName?: string;
}

/**
 * Generate share data for a product
 */
export const generateProductShareData = (product: {
  name: string;
  description: string;
  image: string;
  category: string;
}): ShareMetadata => {
  const currentUrl = window.location.href;
  
  return {
    title: `${product.name} - Premium Pet Nutrition by Aleef`,
    description: product.description,
    url: currentUrl,
    image: product.image.startsWith('http') ? product.image : `${window.location.origin}${product.image}`,
    hashtags: ['Aleef', 'PetFood', 'PremiumNutrition', product.category.replace(/\s+/g, '')],
    author: 'Aleef Pet Food',
    siteName: 'Aleef - Premium Pet Nutrition'
  };
};

/**
 * Generate share data for a video
 */
export const generateVideoShareData = (video: {
  title: string;
  description: string;
  likes?: string;
}): ShareMetadata => {
  const currentUrl = window.location.href;
  
  return {
    title: `${video.title} - Aleef Pet Stories`,
    description: video.description,
    url: currentUrl,
    hashtags: ['Aleef', 'PetStories', 'HappyPets', 'PetNutrition'],
    author: 'Aleef Pet Food',
    siteName: 'Aleef - Premium Pet Nutrition'
  };
};

/**
 * Generate share data for the main website
 */
export const generateWebsiteShareData = (): ShareMetadata => {
  return {
    title: 'Aleef - Premium Pet Nutrition for Your Beloved Companions',
    description: 'Discover premium pet food made with natural ingredients for optimal health and happiness. Trusted by pet parents for over 30 years.',
    url: window.location.origin,
    image: `${window.location.origin}/aleef-logo.png`,
    hashtags: ['Aleef', 'PetFood', 'PremiumNutrition', 'HealthyPets'],
    author: 'Aleef Pet Food',
    siteName: 'Aleef - Premium Pet Nutrition'
  };
};

/**
 * Update page meta tags for better social sharing
 */
export const updateMetaTags = (metadata: ShareMetadata): void => {
  // Update or create meta tags
  const updateMetaTag = (property: string, content: string) => {
    let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('property', property);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };

  const updateNameMetaTag = (name: string, content: string) => {
    let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', name);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };

  // Open Graph tags
  updateMetaTag('og:title', metadata.title);
  updateMetaTag('og:description', metadata.description);
  updateMetaTag('og:url', metadata.url);
  updateMetaTag('og:type', 'website');
  
  if (metadata.image) {
    updateMetaTag('og:image', metadata.image);
    updateMetaTag('og:image:alt', metadata.title);
  }
  
  if (metadata.siteName) {
    updateMetaTag('og:site_name', metadata.siteName);
  }

  // Twitter Card tags
  updateNameMetaTag('twitter:card', 'summary_large_image');
  updateNameMetaTag('twitter:title', metadata.title);
  updateNameMetaTag('twitter:description', metadata.description);
  
  if (metadata.image) {
    updateNameMetaTag('twitter:image', metadata.image);
  }

  // Standard meta tags
  updateNameMetaTag('description', metadata.description);
  updateNameMetaTag('author', metadata.author || 'Aleef Pet Food');

  // Update page title
  document.title = metadata.title;
};

/**
 * Track sharing events for analytics
 */
export const trackShareEvent = (platform: string, content: string): void => {
  // Google Analytics 4
  if (typeof gtag !== 'undefined') {
    gtag('event', 'share', {
      method: platform,
      content_type: content,
      item_id: window.location.pathname,
      custom_parameter_1: 'aleef_share'
    });
  }

  // Custom analytics
  if (typeof analytics !== 'undefined') {
    analytics.track('Content Shared', {
      platform,
      content,
      url: window.location.href,
      timestamp: new Date().toISOString()
    });
  }

  // Console log for debugging
  console.log(`Share event tracked: ${platform} - ${content}`);
};

/**
 * Check if Web Share API is supported
 */
export const isWebShareSupported = (): boolean => {
  return typeof navigator !== 'undefined' && 'share' in navigator;
};

/**
 * Check if device is mobile
 */
export const isMobileDevice = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/**
 * Generate structured data for better SEO
 */
export const generateStructuredData = (metadata: ShareMetadata) => {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": metadata.title,
    "description": metadata.description,
    "image": metadata.image,
    "url": metadata.url,
    "brand": {
      "@type": "Brand",
      "name": "Aleef"
    },
    "manufacturer": {
      "@type": "Organization",
      "name": "Aleef Pet Food",
      "url": window.location.origin
    }
  };
};