/** Cookie choice, saved in this browser and passed to Google through Consent Mode v2. */
export type ConsentChoice = 'granted' | 'denied';

const STORAGE_KEY = 'cookie-consent';

/** EEA, United Kingdom and Switzerland: nothing is stored there until the visitor accepts. */
const OPT_IN_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

/** The banner asks about analytics only, so advertising stays denied whatever the choice. */
function signals(choice: ConsentChoice) {
  return { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: choice };
}

/**
 * Inline script that sets the consent defaults. It must run before Tag Manager loads, so the
 * layout puts it in the same script, above the loader. A saved choice applies in every region.
 */
export const CONSENT_DEFAULTS_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var saved = null;
  try { saved = localStorage.getItem('${STORAGE_KEY}'); } catch (e) {}
  if (saved === 'granted') return gtag('consent', 'default', ${JSON.stringify(signals('granted'))});
  if (saved === 'denied') return gtag('consent', 'default', ${JSON.stringify(signals('denied'))});
  gtag('consent', 'default', ${JSON.stringify({ ...signals('denied'), region: OPT_IN_REGIONS })});
  gtag('consent', 'default', ${JSON.stringify(signals('granted'))});
})();
`;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const listeners = new Set<() => void>();
/** Used when the browser blocks localStorage, so the banner still closes for this visit. */
let sessionChoice: ConsentChoice | null = null;
let reopenedFrom: HTMLElement | null = null;

function readChoice(): ConsentChoice | null {
  if (sessionChoice) return sessionChoice;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'granted' || saved === 'denied' ? saved : null;
  } catch {
    return null;
  }
}

function deleteGoogleCookies() {
  const names = document.cookie.split('; ').map((cookie) => cookie.split('=')[0]);
  const labels = location.hostname.split('.');
  // Google sets its cookies on the widest domain the browser allows, so try each parent domain.
  const domains = ['', ...labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`)];
  for (const name of names.filter((n) => /^_(ga|gid|gcl)/.test(n))) {
    for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isConsentBannerOpen(): boolean {
  return reopenedFrom !== null || readChoice() === null;
}

export function wasConsentReopened(): boolean {
  return reopenedFrom !== null;
}

export function openConsentSettings(trigger: HTMLElement) {
  reopenedFrom = trigger;
  listeners.forEach((listener) => listener());
}

export function saveConsent(choice: ConsentChoice) {
  sessionChoice = choice;
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage is blocked: the choice still applies to this visit through sessionChoice.
  }
  window.gtag?.('consent', 'update', signals(choice));
  if (choice === 'denied') deleteGoogleCookies();
  const trigger = reopenedFrom;
  reopenedFrom = null;
  listeners.forEach((listener) => listener());
  trigger?.focus();
}
