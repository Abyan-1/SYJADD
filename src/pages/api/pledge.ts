import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { FormError, fail, looksLikeSpam, ok, readForm, requireConsent, validate } from '../../lib/forms';

export const prerender = false;

const METHODS = ['bank_transfer', 'mobile_money'] as const;
const PROGRAMS = ['emergency-relief', 'clean-water', 'sanitation-hygiene', 'community-health'] as const;

/** Short, unambiguous reference the donor writes on their transfer. */
function makeReference() {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return 'SYJ-' + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await readForm(request);
    if (looksLikeSpam(data)) return ok(request, 'Thank you for your pledge.');
    const v = validate(data, {
      full_name: { required: true, min: 2, max: 120 },
      email: { required: true, email: true, max: 200 },
      amount: { required: true, max: 12 },
      currency: { required: true, oneOf: ['USD', 'EUR', 'XOF'] },
      frequency: { required: true, oneOf: ['one-time', 'monthly'] },
      method: { required: true, oneOf: METHODS },
      program: { oneOf: PROGRAMS },
    });
    requireConsent(data);

    const amount = Number(v.amount.replace(/[, ]/g, ''));
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000) {
      throw new FormError({ amount: 'Please enter a valid amount.' });
    }

    const reference = makeReference();
    const { error } = await db().from('donation_pledges').insert({
      reference,
      full_name: v.full_name,
      email: v.email,
      amount,
      currency: v.currency,
      frequency: v.frequency,
      method: v.method,
      program: v.program || null,
      consent_given: true,
    });
    if (error) throw error;
    return ok(
      request,
      `Thank you! Please use the reference ${reference} with your transfer so our finance team can match your gift.`,
      { reference },
    );
  } catch (err) {
    return fail(request, err);
  }
};
