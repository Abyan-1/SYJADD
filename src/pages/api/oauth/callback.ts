// Step 2 of the Decap CMS GitHub login: exchange the code for a token and
// hand it to the CMS window using Decap's postMessage handshake.
import type { APIRoute } from 'astro';

export const prerender = false;

function page(status: 'success' | 'error', payload: unknown, origin: string) {
  const message = `authorization:github:${status}:${JSON.stringify(payload)}`;
  const html = `<!doctype html><html><body><p>Signing you in…</p><script>
  (function () {
    var target = ${JSON.stringify(origin)};
    function receive(e) {
      if (e.origin !== target) return;
      window.opener.postMessage(${JSON.stringify(message)}, target);
      window.removeEventListener('message', receive);
    }
    window.addEventListener('message', receive);
    window.opener && window.opener.postMessage('authorizing:github', target);
  })();
  </script></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}

export const GET: APIRoute = async ({ url, cookies }) => {
  const origin = url.origin;
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const expected = cookies.get('decap_oauth_state')?.value;
  cookies.delete('decap_oauth_state', { path: '/api/oauth' });

  if (!code || !state || state !== expected) {
    return page('error', { message: 'Invalid login state. Please try again.' }, origin);
  }

  const clientId = import.meta.env.OAUTH_GITHUB_CLIENT_ID ?? process.env.OAUTH_GITHUB_CLIENT_ID;
  const clientSecret = import.meta.env.OAUTH_GITHUB_CLIENT_SECRET ?? process.env.OAUTH_GITHUB_CLIENT_SECRET;
  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code }),
    });
    const body = (await res.json()) as { access_token?: string; error_description?: string };
    if (!body.access_token) throw new Error(body.error_description ?? 'No access token returned');
    return page('success', { token: body.access_token, provider: 'github' }, origin);
  } catch (err) {
    return page('error', { message: (err as Error).message }, origin);
  }
};
