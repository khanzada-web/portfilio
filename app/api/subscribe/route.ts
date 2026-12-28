import { NextRequest, NextResponse } from 'next/server';
import { isValidEmail } from '@/app/lib/validation';

const PROVIDER_TIMEOUT_MS = 10_000;
const MAX_LOGGED_CHARS = 500;

/** Reads the newsletter settings, or returns null after logging which variable is wrong (never its value). */
function readConfig(): { apiUrl: string; siteKey: string } | null {
  const apiUrl = process.env.CRM_NEWSLETTER_API_URL?.trim() ?? '';
  const siteKey = process.env.CRM_NEWSLETTER_API_KEY?.trim() ?? '';

  const problems: string[] = [];
  if (!URL.canParse(apiUrl) || new URL(apiUrl).protocol !== 'https:') problems.push('CRM_NEWSLETTER_API_URL must be an https URL');
  if (!siteKey.startsWith('sub_')) problems.push('CRM_NEWSLETTER_API_KEY must be a "sub_" key');
  if (problems.length > 0) {
    console.error('Newsletter subscribe is not configured:', problems.join('; '));
    return null;
  }
  return { apiUrl, siteKey };
}

/** Provider text that is safe to log: no email address, no key, capped length. */
function redact(text: string, siteKey: string): string {
  return text.replaceAll(siteKey, '[key]').replace(/[^\s@"'<>]+(?:@|%40)[^\s@"'<>]+/gi, '[email]').slice(0, MAX_LOGGED_CHARS);
}

export async function POST(request: NextRequest) {
  const rawBody = await request.json().catch(() => null);
  const email = typeof rawBody?.email === 'string' ? rawBody.email.trim().toLowerCase() : '';
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'A valid email address is required' }, { status: 400 });
  }

  const config = readConfig();
  if (!config) {
    return NextResponse.json({ error: 'Subscriptions are temporarily unavailable' }, { status: 503 });
  }

  try {
    const response = await fetch(config.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // The CRM reads the key from `siteKey` in the body; it ignores an Authorization header.
      body: JSON.stringify({
        email,
        siteKey: config.siteKey,
        source: 'portfolio-website',
        page: request.headers.get('referer') || undefined,
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error('Newsletter provider refused the request:', response.status, redact(await response.text(), config.siteKey));
      return NextResponse.json({ error: 'Subscription failed, please try again' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const reason = error instanceof Error ? `${error.name}: ${error.message}` : 'unknown error';
    console.error('Newsletter provider could not be reached:', redact(reason, config.siteKey));
    return NextResponse.json({ error: 'Subscription failed, please try again' }, { status: 502 });
  }
}
