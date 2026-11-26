#!/usr/bin/env node
// Blocks a commit if a staged file looks like it contains a secret
// (Supabase service key, GitHub token, private key, filled-in .env, ...).
// Runs automatically as a git pre-commit hook (installed by `npm install`),
// or manually with `npm run check:secrets` (scans every tracked file).
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const all = process.argv.includes('--all');
const files = execSync(all ? 'git ls-files' : 'git diff --cached --name-only --diff-filter=ACM', { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .filter((f) => existsSync(f) && !f.startsWith('node_modules/') && !/\.(png|jpe?g|webp|avif|gif|pdf|ico|woff2?)$/i.test(f));

const BLOCKED_NAMES = [/(^|\/)\.env($|\.(?!example$))/, /\.pem$/, /\.key$/, /id_(rsa|ed25519)/, /service-account.*\.json$/, /credentials.*\.json$/];

const PATTERNS = [
  { name: 'JWT / Supabase key', re: /eyJ[A-Za-z0-9_-]{20,}\.eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/ },
  { name: 'Supabase secret key', re: /sb_secret_[A-Za-z0-9_-]{20,}/ },
  { name: 'GitHub token', re: /\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/ },
  { name: 'Stripe secret key', re: /\b(sk|rk)_live_[A-Za-z0-9]{20,}\b/ },
  { name: 'Private key', re: /-----BEGIN (RSA |EC |OPENSSH |)PRIVATE KEY-----/ },
  { name: 'Vercel token', re: /\bvercel_[A-Za-z0-9]{24,}\b/i },
  { name: 'Filled secret variable', re: /^(SUPABASE_SERVICE_ROLE_KEY|OAUTH_GITHUB_CLIENT_SECRET|[A-Z_]*SECRET[A-Z_]*)\s*=\s*\S{8,}/m },
];

const problems = [];
for (const f of files) {
  if (BLOCKED_NAMES.some((re) => re.test(f))) {
    problems.push(`${f}: this kind of file must never be committed`);
    continue;
  }
  let text;
  try {
    text = readFileSync(f, 'utf8');
  } catch {
    continue;
  }
  for (const p of PATTERNS) if (p.re.test(text)) problems.push(`${f}: looks like it contains a ${p.name}`);
}

if (problems.length) {
  console.error('\n✖ Possible secrets found — commit blocked:\n');
  for (const p of problems) console.error('  - ' + p);
  console.error('\nMove the value to .env (local) or Vercel Environment Variables, then try again.\n');
  process.exit(1);
}
console.log(`✓ No secrets found in ${files.length} file(s).`);
