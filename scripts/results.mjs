import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { majorityProb } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.ps.map(p=>({ p, n1: p, n13: majorityProb(13, p), n51: majorityProb(51, p) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['p,n1_pct,n13_pct,n51_pct', ...rows.map(r=>`${r.p},${(r.n1*100).toFixed(1)},${(r.n13*100).toFixed(1)},${(r.n51*100).toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Condorcet Jury Competence Cliff', '',
  `At **p = 65% individual accuracy**, a 13-person panel hits **${(majorityProb(13,0.65)*100).toFixed(1)}%** (and 51 hits **${(majorityProb(51,0.65)*100).toFixed(1)}%**). Flip to **p = 35%**, and 13 voters collapse to **${(majorityProb(13,0.35)*100).toFixed(1)}%** — wisdom of crowds becomes amplification of bias.`, '',
  '## What This Calculation Cannot Say',
  '- Correlated errors (shared misinformation or courtroom framing) shrink effective independent jury size drastically.',
  '- Real criminal trials often require unanimity rather than simple majority, changing error asymmetry.', ''
].join('\n'));
console.log('Wrote Condorcet jury results');
