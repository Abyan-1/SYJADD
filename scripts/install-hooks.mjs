// Installs a git pre-commit hook that runs scripts/check-secrets.mjs.
// Runs automatically after `npm install` (the "prepare" script).
import { existsSync, writeFileSync, chmodSync } from 'node:fs';

if (!existsSync('.git/hooks')) process.exit(0); // not a git checkout (e.g. Vercel build)
const hook = '#!/bin/sh\nnode scripts/check-secrets.mjs || exit 1\n';
writeFileSync('.git/hooks/pre-commit', hook);
try {
  chmodSync('.git/hooks/pre-commit', 0o755);
} catch {
  /* Windows: git runs the hook through its own shell */
}
console.log('✓ Secret-scanning pre-commit hook installed.');
