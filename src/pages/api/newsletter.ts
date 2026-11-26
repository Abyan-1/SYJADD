import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { fail, looksLikeSpam, ok, readForm, validate } from '../../lib/forms';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await readForm(request);
    const message = 'Thank you for joining SYJADD’s community updates.';
    if (looksLikeSpam(data)) return ok(request, message);
    const { email } = validate(data, { email: { required: true, email: true, max: 200 } });

    // Re-subscribing an existing address is not an error: we tell the visitor
    // the same thing either way, so the form cannot be used to test addresses.
    const { error } = await db()
      .from('newsletter_subscribers')
      .insert({ email: email.toLowerCase(), source: data.source || 'website' });
    if (error && error.code !== '23505') throw error; // 23505 = unique violation
    if (error?.code === '23505') {
      await db()
        .from('newsletter_subscribers')
        .update({ unsubscribed_at: null })
        .eq('email', email.toLowerCase());
    }
    return ok(request, message);
  } catch (err) {
    return fail(request, err);
  }
};
