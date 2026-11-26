import settings from '../data/settings.json';

// Shared helpers for the form API routes: parsing, validation, spam checks
// and responses that work both for fetch() (JSON) and for plain HTML form
// posts when JavaScript is unavailable (redirect to a result page).

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MIN_FILL_MS = 2500; // humans take longer than this to fill a form

export class FormError extends Error {
  constructor(public fields: Record<string, string>) {
    super('Validation failed');
  }
}

export class OriginError extends Error {}

/**
 * Blocks cross-site form posts: a browser always sends Origin on POST, and it
 * must match the host the browser asked for (x-forwarded-host on Vercel).
 * Requests without Origin (non-browser clients) still face validation and
 * the spam traps.
 */
function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return;
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new OriginError('Bad origin');
  }
  const hosts = [request.headers.get('x-forwarded-host'), request.headers.get('host'), new URL(request.url).host]
    .flatMap((h) => (h ?? '').split(','))
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (!hosts.includes(originHost.toLowerCase())) throw new OriginError(`Origin ${originHost} not allowed`);
}

export async function readForm(request: Request): Promise<Record<string, string>> {
  assertSameOrigin(request);
  const ct = request.headers.get('content-type') ?? '';
  if (ct.includes('application/json')) {
    const body = (await request.json()) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(body).map(([k, v]) => [k, String(v ?? '')]));
  }
  const fd = await request.formData();
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === 'string') out[k] = v;
  return out;
}

/** Honeypot field `company_website` must be empty; `_ts` must be old enough. */
export function looksLikeSpam(data: Record<string, string>): boolean {
  if (data.company_website) return true;
  const ts = Number(data._ts);
  if (Number.isFinite(ts) && ts > 0 && Date.now() - ts < MIN_FILL_MS) return true;
  return false;
}

type Rule = { required?: boolean; max?: number; min?: number; email?: boolean; oneOf?: readonly string[] };

export function validate<T extends string>(
  data: Record<string, string>,
  rules: Record<T, Rule>,
): Record<T, string> {
  const errors: Record<string, string> = {};
  const clean = {} as Record<T, string>;
  for (const key of Object.keys(rules) as T[]) {
    const r = rules[key];
    const v = (data[key] ?? '').trim();
    if (r.required && !v) errors[key] = 'This field is required.';
    else if (v && r.min && v.length < r.min) errors[key] = `Please enter at least ${r.min} characters.`;
    else if (v && r.max && v.length > r.max) errors[key] = `Please keep this under ${r.max} characters.`;
    else if (v && r.email && !EMAIL_RE.test(v)) errors[key] = 'Please enter a valid email address.';
    else if (v && r.oneOf && !r.oneOf.includes(v)) errors[key] = 'Please choose an option from the list.';
    clean[key] = v;
  }
  if (Object.keys(errors).length) throw new FormError(errors);
  return clean;
}

export function requireConsent(data: Record<string, string>) {
  if (!['on', 'true', '1', 'yes'].includes((data.consent ?? '').toLowerCase())) {
    throw new FormError({ consent: 'Please agree so we can process your details.' });
  }
}

function wantsJson(request: Request) {
  return (request.headers.get('accept') ?? '').includes('application/json');
}

export function ok(request: Request, message: string, extra: Record<string, unknown> = {}) {
  if (wantsJson(request)) return Response.json({ ok: true, message, ...extra });
  const url = new URL('/thank-you', request.url);
  url.searchParams.set('m', message);
  if (typeof extra.reference === 'string') url.searchParams.set('ref', extra.reference);
  return Response.redirect(url, 303);
}

export function fail(request: Request, err: unknown) {
  if (err instanceof FormError) {
    if (wantsJson(request)) return Response.json({ ok: false, errors: err.fields }, { status: 422 });
    const url = new URL('/thank-you', request.url);
    url.searchParams.set('error', Object.values(err.fields)[0] ?? 'Please check the form.');
    return Response.redirect(url, 303);
  }
  if (err instanceof OriginError) {
    console.warn('[form] blocked:', err.message);
    return Response.json({ ok: false, message: 'This form can only be sent from the SYJADD website.' }, { status: 403 });
  }
  console.error('[form]', err);
  const message = `Something went wrong on our side. Please try again, or email ${settings.organization.email}.`;
  if (wantsJson(request)) return Response.json({ ok: false, message }, { status: 500 });
  const url = new URL('/thank-you', request.url);
  url.searchParams.set('error', message);
  return Response.redirect(url, 303);
}
