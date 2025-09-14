
import { ANALYTICS_EVENTS } from './constants';

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    fbq?: (...args: any[]) => void;
  }
}

export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  try {
    // Google Analytics 4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, {
        ...properties,
        timestamp: new Date().toISOString()
      });
    }

    // Meta Pixel
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'CustomEvent', {
        eventName,
        ...properties
      });
    }

    // Send to our internal analytics
    fetch('/api/analytics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        eventType: eventName,
        eventData: JSON.stringify(properties || {}),
        page: typeof window !== 'undefined' ? window.location.pathname : undefined,
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      })
    }).catch(console.error);

  } catch (error) {
    console.error('Analytics tracking error:', error);
  }
};

// Convenience functions for common events
export const analytics = {
  trackBookConsultation: (source?: string) => 
    trackEvent(ANALYTICS_EVENTS.CTA_BOOK_CONSULT_CLICK, { source }),
  
  trackLeadMagnetSubmit: (email: string, source?: string) => 
    trackEvent(ANALYTICS_EVENTS.LEADMAGNET_SUBMIT, { email, source }),
  
  trackPricingSelect: (plan: string, price: number) =>
    trackEvent(ANALYTICS_EVENTS.PRICING_SELECT, { plan, price }),
  
  trackContactSubmit: (formType: string) =>
    trackEvent(ANALYTICS_EVENTS.CONTACT_SUBMIT, { formType }),
    
  trackServiceView: (serviceName: string) =>
    trackEvent(ANALYTICS_EVENTS.SERVICE_VIEW, { serviceName }),
    
  trackCaseStudyView: (caseStudyId: string) =>
    trackEvent(ANALYTICS_EVENTS.CASE_STUDY_VIEW, { caseStudyId })
};
