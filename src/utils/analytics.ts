/**
 * Google Analytics 4 (GA4) preparation layer.
 *
 * Set VITE_GA_MEASUREMENT_ID in your deployment environment (e.g. G-XXXXXXXXXX)
 * and load gtag.js once approved. Until a real Measurement ID is provided, all
 * tracking calls safely no-op without errors or duplicate events.
 */
export const GA_MEASUREMENT_ID =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_GA_MEASUREMENT_ID) ||
  '';

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: 'config' | 'event' | 'js', target: string | Date, params?: EventParams) => void;
    dataLayer?: unknown[];
  }
}

let lastPageViewPath: string | null = null;

export function trackEvent(eventName: string, params?: EventParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !GA_MEASUREMENT_ID) {
    return;
  }
  window.gtag('event', eventName, params);
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  if (lastPageViewPath === pagePath) return;
  lastPageViewPath = pagePath;
  trackEvent('page_view', {
    page_path: pagePath,
    page_title: pageTitle,
  });
}

export function trackMusicInteraction(action: 'play' | 'pause' | 'select_track', trackTitle: string, source: string): void {
  trackEvent('music_interaction', {
    action,
    track_title: trackTitle,
    source,
  });
}

export function trackStreamingClick(platform: string, url: string, location: string): void {
  trackEvent('streaming_click', {
    platform,
    link_url: url,
    location,
  });
}

export function trackSocialClick(platform: string, url: string, location: string): void {
  trackEvent('social_click', {
    platform,
    link_url: url,
    location,
  });
}

export function trackBookingCtaClick(location: string): void {
  trackEvent('booking_cta_click', {
    location,
  });
}

export function trackBookingSubmit(status: 'success' | 'error'): void {
  trackEvent('booking_enquiry_submit', {
    status,
  });
}

export function trackPressClick(publication: string, title: string, url: string): void {
  trackEvent('press_article_click', {
    publication,
    article_title: title,
    link_url: url,
  });
}

export function trackCollabClick(title: string, url: string): void {
  trackEvent('collaboration_click', {
    collaboration_title: title,
    link_url: url,
  });
}
