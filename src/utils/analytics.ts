/**
 * PII-safe Google Analytics 4 & SEO Conversion Tracking Utility.
 * Chỉ kích hoạt khi biến môi trường VITE_GA4_MEASUREMENT_ID được cấu hình thực tế.
 * Tuyệt đối không gửi số điện thoại, email hoặc họ tên khách hàng vào GA4.
 */

export type SeoTrackingEvent =
  | 'click_hotline'
  | 'click_zalo'
  | 'submit_consult_form'
  | 'click_price_list'
  | 'click_masterplan'
  | 'click_legal_docs'
  | 'click_site_tour'
  | 'view_article'
  | 'page_view';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let isInitialized = false;

const SAFE_PARAM_KEYS = new Set([
  'page_path',
  'page_title',
  'event_category',
  'event_label',
  'source_section',
  'article_slug',
  'article_category',
  'interest_type',
]);

export function initAnalytics(): void {
  if (typeof window === 'undefined' || isInitialized) return;
  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim();
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return;
  }

  isInitialized = true;

  if (!document.querySelector(`script[src*="gtag/js?id=${measurementId}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });
}

export function trackSeoEvent(
  eventName: SeoTrackingEvent,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;
  if (!window.gtag) return;

  const sanitizedParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (SAFE_PARAM_KEYS.has(key) && value !== undefined) {
      sanitizedParams[key] = value;
    }
  }

  window.gtag('event', eventName, sanitizedParams);
}

export function trackPageView(pathname: string, pageTitle: string): void {
  trackSeoEvent('page_view', {
    page_path: pathname,
    page_title: pageTitle,
  });
}
