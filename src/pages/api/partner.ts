import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { fail, looksLikeSpam, ok, readForm, requireConsent, validate } from '../../lib/forms';

export const prerender = false;

const TYPES = ['corporate', 'ngo', 'institutional', 'other'] as const;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await readForm(request);
    if (looksLikeSpam(data)) return ok(request, 'Thank you for your interest in partnering with SYJADD.');
    const v = validate(data, {
      organization: { required: true, min: 2, max: 160 },
      contact_name: { required: true, min: 2, max: 120 },
      email: { required: true, email: true, max: 200 },
      type: { required: true, oneOf: TYPES },
      message: { max: 3000 },
    });
    requireConsent(data);

    const { error } = await db().from('partner_requests').insert({ ...v, message: v.message || null, consent_given: true });
    if (error) throw error;
    return ok(request, 'Thank you for your interest in partnering with SYJADD. Our team will be in touch within 5 working days.');
  } catch (err) {
    return fail(request, err);
  }
};
