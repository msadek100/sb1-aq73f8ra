// Analytics helper functions for Google Analytics 4

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

/**
 * Track page views
 */
export const trackPageView = (pagePath: string, pageTitle?: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('config', 'G-M6FQ4HW4QT', {
      page_path: pagePath,
      page_title: pageTitle || document.title,
      custom_parameter_1: 'aleef_page_view'
    });
  }
};

/**
 * Track custom events
 */
export const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', eventName, {
      ...parameters,
      custom_parameter_1: parameters.custom_parameter_1 || 'aleef_custom_event'
    });
  }
};

/**
 * Track ecommerce events
 */
export const trackPurchaseIntent = (productId: string, productName: string, category: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'add_to_cart', {
      currency: 'EGP',
      value: 0, // Since prices are "Contact for Price"
      items: [{
        item_id: productId,
        item_name: productName,
        item_category: category,
        quantity: 1
      }],
      custom_parameter_1: 'aleef_purchase_intent'
    });
  }
};

/**
 * Track user engagement
 */
export const trackEngagement = (engagementType: string, details: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'engagement', {
      event_category: 'user_engagement',
      event_label: engagementType,
      engagement_details: details,
      custom_parameter_1: 'aleef_user_engagement'
    });
  }
};

/**
 * Track video interactions
 */
export const trackVideoInteraction = (action: 'play' | 'pause' | 'complete', videoTitle: string, progress?: number) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', `video_${action}`, {
      event_category: 'video',
      event_label: videoTitle,
      video_progress: progress,
      custom_parameter_1: 'aleef_video_engagement'
    });
  }
};

/**
 * Track form interactions
 */
export const trackFormInteraction = (formName: string, action: 'start' | 'submit' | 'abandon') => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', `form_${action}`, {
      event_category: 'form_interaction',
      event_label: formName,
      custom_parameter_1: 'aleef_form_engagement'
    });
  }
};

/**
 * Track social media clicks
 */
export const trackSocialClick = (platform: string, location: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'click', {
      event_category: 'social_media',
      event_label: platform,
      click_location: location,
      custom_parameter_1: 'aleef_social_engagement'
    });
  }
};

/**
 * Track navigation events
 */
export const trackNavigation = (destination: string, source: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'navigation', {
      event_category: 'site_navigation',
      event_label: destination,
      navigation_source: source,
      custom_parameter_1: 'aleef_navigation'
    });
  }
};

/**
 * Track search events
 */
export const trackSearch = (searchTerm: string, resultsCount: number) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'search', {
      search_term: searchTerm,
      results_count: resultsCount,
      custom_parameter_1: 'aleef_search'
    });
  }
};

/**
 * Track lead generation events
 */
export const trackLeadGeneration = (leadType: string, value: number = 1) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'generate_lead', {
      event_category: 'lead_generation',
      event_label: leadType,
      value: value,
      custom_parameter_1: 'aleef_lead_conversion'
    });
  }
};

/**
 * Track file downloads
 */
export const trackDownload = (fileName: string, fileType: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'file_download', {
      event_category: 'downloads',
      event_label: fileName,
      file_type: fileType,
      custom_parameter_1: 'aleef_download'
    });
  }
};

/**
 * Track outbound link clicks
 */
export const trackOutboundClick = (url: string, linkText: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'click', {
      event_category: 'outbound_links',
      event_label: url,
      link_text: linkText,
      custom_parameter_1: 'aleef_outbound_click'
    });
  }
};

/**
 * Track scroll depth
 */
export const trackScrollDepth = (percentage: number) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'scroll', {
      event_category: 'engagement',
      event_label: `${percentage}%`,
      scroll_depth: percentage,
      custom_parameter_1: 'aleef_scroll_engagement'
    });
  }
};

/**
 * Track time on page
 */
export const trackTimeOnPage = (timeInSeconds: number, pagePath: string) => {
  if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
    window.gtag('event', 'timing_complete', {
      name: 'page_view_time',
      value: timeInSeconds,
      event_category: 'engagement',
      page_path: pagePath,
      custom_parameter_1: 'aleef_time_engagement'
    });
  }
};