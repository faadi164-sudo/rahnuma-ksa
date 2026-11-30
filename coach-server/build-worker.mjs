// Builds coach-server/worker.js from worker.template.js and coach-brain.md.
// Run after editing either file: node coach-server/build-worker.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('.', import.meta.url);
const brain = readFileSync(new URL('coach-brain.md', dir), 'utf8');
const prompt = brain.split('BEGIN PROMPT\n')[1].split('\nEND PROMPT')[0];
const tpl = readFileSync(new URL('worker.template.js', dir), 'utf8');
const out = tpl.replace('__PROMPT__', JSON.stringify(prompt))
  .replace('// GENERATED FILE CONTENT: worker.js is built', '// GENERATED FILE: this worker.js is built');
writeFileSync(new URL('worker.js', dir), out);
console.log('wrote coach-server/worker.js');
