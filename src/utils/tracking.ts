export const trackEvent = (eventName: string, eventData: Record<string, any> = {}) => {
  // GA4
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, eventData);
  }
  
  // Meta Pixel
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName, eventData);
  }
  
  console.log(`Tracking event: ${eventName}`, eventData);
};
