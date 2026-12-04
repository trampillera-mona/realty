import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert.match(html, /<title>LUXIMMO — Spatial Property Intelligence<\/title>/);
assert.match(html, /id="map"/);
assert.match(html, /OpenStreetMap/);
assert.match(html, /Nominatim/);
assert.match(html, /UNVERIFIED/);
assert.match(html, /Not connected/);
assert.doesNotMatch(html, /Math\.random\s*\(/, 'Randomized fake live metrics are not allowed');
assert.doesNotMatch(html, /Ingested .* verified residences/i, 'Simulated successful ingestion is not allowed');

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());
assert.ok(scripts.length, 'Expected inline application script');
for (const [index, source] of scripts.entries()) new Script(source, { filename: `inline-script-${index + 1}.js` });

console.log('LUXIMMO static integrity checks passed.');
