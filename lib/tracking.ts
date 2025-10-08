// Funções auxiliares para tracking de eventos

declare global {
  interface Window {
    fbq?: any
    gtag?: any
  }
}

// Meta Pixel Events
export const trackMetaEvent = (eventName: string, params?: any) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, params)
  }
}

// Google Analytics Events
export const trackGAEvent = (eventName: string, params?: any) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params)
  }
}

// Eventos de Conversão Comuns
export const trackLeadSubmission = (formName: string) => {
  // Meta Pixel
  trackMetaEvent('Lead', {
    content_name: formName,
    currency: 'BRL',
  })

  // Google Analytics
  trackGAEvent('generate_lead', {
    form_name: formName,
  })
}

export const trackSimulatorStart = () => {
  trackMetaEvent('InitiateCheckout', {
    content_name: 'Solar Simulator',
  })

  trackGAEvent('begin_checkout', {
    checkout_option: 'solar_simulator',
  })
}

export const trackSimulatorComplete = (value: number) => {
  trackMetaEvent('CompleteRegistration', {
    value: value,
    currency: 'BRL',
  })

  trackGAEvent('sign_up', {
    method: 'solar_simulator',
    value: value,
  })
}

export const trackWhatsAppClick = (source: string) => {
  trackMetaEvent('Contact', {
    content_name: `WhatsApp - ${source}`,
  })

  trackGAEvent('click_whatsapp', {
    source: source,
  })
}

export const trackProductView = (productName: string, price: number) => {
  trackMetaEvent('ViewContent', {
    content_name: productName,
    value: price,
    currency: 'BRL',
  })

  trackGAEvent('view_item', {
    items: [{
      item_name: productName,
      price: price,
      currency: 'BRL',
    }],
  })
}

export const trackProductInterest = (productName: string, price: number) => {
  trackMetaEvent('AddToCart', {
    content_name: productName,
    value: price,
    currency: 'BRL',
  })

  trackGAEvent('add_to_cart', {
    items: [{
      item_name: productName,
      price: price,
      currency: 'BRL',
    }],
  })
}

