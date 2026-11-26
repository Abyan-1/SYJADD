import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { fail, looksLikeSpam, ok, readForm, requireConsent, validate } from '../../lib/forms';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await readForm(request);
    if (looksLikeSpam(data)) return ok(request, 'Thank you for applying.');
    const v = validate(data, {
      full_name: { required: true, min: 2, max: 120 },
      email: { required: true, email: true, max: 200 },
      country: { required: true, max: 80 },
      skills: { required: true, max: 1000 },
      availability: { required: true, max: 200 },
      message: { max: 3000 },
    });
    requireConsent(data);

    const { error } = await db().from('volunteers').insert({ ...v, message: v.message || null, consent_given: true });
    if (error) throw error;
    return ok(request, 'Thank you for applying to volunteer. We will contact you about an interview within 2 weeks.');
  } catch (err) {
    return fail(request, err);
  }
};
