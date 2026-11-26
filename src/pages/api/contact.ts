import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { fail, looksLikeSpam, ok, readForm, requireConsent, validate } from '../../lib/forms';

export const prerender = false;

const TOPICS = ['general', 'donation', 'volunteer', 'partnership', 'media'] as const;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await readForm(request);
    if (looksLikeSpam(data)) return ok(request, 'Thank you. Your message has been sent.');
    const v = validate(data, {
      full_name: { required: true, min: 2, max: 120 },
      email: { required: true, email: true, max: 200 },
      topic: { required: true, oneOf: TOPICS },
      message: { required: true, min: 5, max: 5000 },
    });
    requireConsent(data);

    const { error } = await db().from('contact_messages').insert({ ...v, consent_given: true });
    if (error) throw error;
    return ok(request, 'Thank you. Your message has been sent, and our team will reply within 3 working days.');
  } catch (err) {
    return fail(request, err);
  }
};
