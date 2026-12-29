// Copyright (c) 2026 Johannes Thorén. All rights reserved.
// Licensed under the LGJT License v1.1. See LICENSE in the project root.
// Bygger dist/<version>/: en fil utan @import, vanlig och minifierad. Kör: npm run build
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const banner = `/*! lgjt-ui ${version} | (c) 2026 Johannes Thorén | LGJT License v1.1, see LICENSE */`;

for (const [file, extra] of [['lgjt.css', []], ['lgjt.min.css', ['--minify']]]) {
  execFileSync('npx', ['--yes', 'esbuild@0.25.0', 'lgjt.css', '--bundle', '--legal-comments=none',
    `--banner:css=${banner}`, `--outfile=dist/${version}/${file}`, ...extra], { stdio: 'inherit' });
}
