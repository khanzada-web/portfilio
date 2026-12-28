/**
 * Events the site hands to Tag Manager. A tag in the container turns each one into a GA4 event:
 * contact_form_success -> generate_lead, contact_form_invalid -> form_validation_error,
 * newsletter_success -> sign_up. Never add a name, email address or message text.
 */
type AnalyticsEvent =
  | {
      event: 'contact_form_success';
      form_name: 'contact';
      link_location: string;
      project_type: string;
      budget_range: string;
      project_timeline: string;
    }
  | { event: 'contact_form_invalid'; form_name: 'contact'; field_name: string }
  | { event: 'newsletter_success'; method: 'newsletter' };

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Queues an event. It also works before Tag Manager has loaded, which then reads the queue. */
export function trackEvent(event: AnalyticsEvent) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(event);
}
