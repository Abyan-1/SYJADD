// Step 1 of the Decap CMS GitHub login: send the staff member to GitHub.
import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ url, cookies, redirect }) => {
  const clientId = import.meta.env.OAUTH_GITHUB_CLIENT_ID ?? process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) return new Response('OAuth is not configured (OAUTH_GITHUB_CLIENT_ID).', { status: 500 });

  const state = crypto.randomUUID();
  cookies.set('decap_oauth_state', state, { httpOnly: true, secure: true, sameSite: 'lax', path: '/api/oauth', maxAge: 600 });

  const gh = new URL('https://github.com/login/oauth/authorize');
  gh.searchParams.set('client_id', clientId);
  gh.searchParams.set('redirect_uri', new URL('/api/oauth/callback', url.origin).toString());
  gh.searchParams.set('scope', url.searchParams.get('scope') ?? 'repo,user');
  gh.searchParams.set('state', state);
  return redirect(gh.toString(), 302);
};
