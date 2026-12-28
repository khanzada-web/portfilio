'use client';

import { openConsentSettings } from '@/app/lib/consent';

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={(event) => openConsentSettings(event.currentTarget)} className={className}>
      Cookie settings
    </button>
  );
}
