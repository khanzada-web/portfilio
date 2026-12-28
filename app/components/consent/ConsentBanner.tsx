'use client';

import Link from 'next/link';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { isConsentBannerOpen, saveConsent, subscribeToConsent, wasConsentReopened } from '@/app/lib/consent';

const BUTTON = 'btn-ghost h-11 flex-1 px-5 text-xs';

/**
 * Cookie choice, shown until one is made. Pages are static, so the visitor's country is not
 * known here and everyone sees it. Fixed position, so it never shifts the page.
 */
export function ConsentBanner() {
  const open = useSyncExternalStore(subscribeToConsent, isConsentBannerOpen, () => false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open && wasConsentReopened()) ref.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby="consent-title"
      className="font-orbitron fixed inset-x-4 bottom-4 z-[55] rounded-xl border border-white/20 bg-panel p-5 text-white shadow-2xl outline-none sm:right-auto sm:max-w-md"
    >
      <h2 id="consent-title" className="text-base font-bold">
        Cookies on this site
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-white/80">
        Google Analytics cookies help me see which pages are useful. The site works the same if you reject them. See the{' '}
        <Link href="/privacy" className="text-neon underline underline-offset-4">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => saveConsent('denied')} className={BUTTON}>
          Reject
        </button>
        <button type="button" onClick={() => saveConsent('granted')} className={BUTTON}>
          Accept
        </button>
      </div>
    </section>
  );
}
