// Analytics tracking utilities for Moving Pictures website

export const trackEvent = (eventName: string, parameters: Record<string, any> = {}) => {
  // Only track if tracking scripts are properly initialized
  // Google Analytics 4 event tracking
  if (typeof window !== 'undefined' && window.gtag && typeof window.gtag === 'function') {
    try {
      window.gtag('event', eventName, parameters);
    } catch (error) {
      // Silently fail if tracking isn't properly set up
      console.debug('GA tracking not available:', error);
    }
  }

  // Meta Pixel event tracking
  if (typeof window !== 'undefined' && window.fbq && typeof window.fbq === 'function') {
    try {
      window.fbq('track', eventName, parameters);
    } catch (error) {
      // Silently fail if tracking isn't properly set up
      console.debug('Meta Pixel tracking not available:', error);
    }
  }
};

// Predefined tracking events for common actions
export const analytics = {
  // Registration tracking
  startRegistration: () => trackEvent('sign_up_start', {
    event_category: 'registration',
    event_label: 'registration_form_start'
  }),

  completeRegistrationStep: (step: number) => trackEvent('sign_up_progress', {
    event_category: 'registration',
    event_label: 'registration_step_complete',
    step_number: step
  }),

  completeRegistration: (userType: string) => trackEvent('sign_up', {
    event_category: 'registration',
    event_label: 'registration_complete',
    user_type: userType
  }),

  skipRegistration: () => trackEvent('skip_registration', {
    event_category: 'registration',
    event_label: 'registration_skipped',
    user_type: 'guest'
  }),

  guestReturnToRegistration: () => trackEvent('return_to_registration', {
    event_category: 'registration',
    event_label: 'guest_decided_to_register',
    user_type: 'guest_convert'
  }),

  // Contact form interactions
  startContactForm: () => trackEvent('begin_checkout', {
    event_category: 'engagement',
    event_label: 'contact_form_start'
  }),
  
  submitContactForm: (service: string) => trackEvent('purchase', {
    event_category: 'conversion',
    event_label: 'contact_form_submit',
    value: 1,
    currency: 'USD',
    items: [{
      item_name: service,
      item_category: 'service_inquiry'
    }]
  }),

  // Navigation tracking
  viewServices: () => trackEvent('view_item_list', {
    event_category: 'navigation',
    event_label: 'services_page'
  }),

  viewPortfolio: () => trackEvent('view_item_list', {
    event_category: 'navigation', 
    event_label: 'portfolio_page'
  }),

  viewPricing: () => trackEvent('view_item_list', {
    event_category: 'navigation',
    event_label: 'pricing_page'
  }),

  // Service interest tracking
  selectService: (serviceName: string) => trackEvent('select_item', {
    event_category: 'engagement',
    event_label: 'service_selection',
    item_name: serviceName
  }),

  // Pricing interactions
  selectPricingPackage: (packageName: string, price: string) => trackEvent('add_to_cart', {
    event_category: 'engagement',
    event_label: 'pricing_package_select',
    value: parseFloat(price.replace(/[^0-9.-]+/g, "")),
    currency: 'USD',
    items: [{
      item_name: packageName,
      item_category: 'service_package',
      price: parseFloat(price.replace(/[^0-9.-]+/g, ""))
    }]
  }),

  // External link clicks
  clickWhatsApp: () => trackEvent('click', {
    event_category: 'external_link',
    event_label: 'whatsapp_click'
  }),

  clickEmail: () => trackEvent('click', {
    event_category: 'external_link', 
    event_label: 'email_click'
  }),

  clickPhone: () => trackEvent('click', {
    event_category: 'external_link',
    event_label: 'phone_click'
  }),

  // Content engagement
  viewTestimonials: () => trackEvent('scroll', {
    event_category: 'engagement',
    event_label: 'testimonials_viewed'
  }),

  downloadPortfolioItem: (itemName: string) => trackEvent('file_download', {
    event_category: 'engagement',
    event_label: 'portfolio_download',
    file_name: itemName
  })
};

// Page view tracking with enhanced parameters
export const trackPageView = (pageName: string) => {
  const pageData = {
    page_title: document.title,
    page_location: window.location.href,
    page_path: `/${pageName}`,
    content_group1: 'Moving Pictures Website',
    content_group2: pageName
  };

  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-XXXXXXXXXX', pageData);
  }

  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView');
  }
};