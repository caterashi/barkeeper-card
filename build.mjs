// Setzt Rezepte und Version in die Karte ein: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const lies = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const { version } = JSON.parse(lies('package.json'));
const rezepte = JSON.stringify(JSON.parse(lies('src/recipes.json')));
const js = lies('src/barkeeper-card.js').replace('__VERSION__', () => version).replace('__EN__', () => JSON.stringify(JSON.parse(lies('src/en.json')))).replace('__REZEPTE__', () => rezepte);
mkdirSync(new URL('dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('dist/barkeeper-card.js', import.meta.url), js);
console.log('dist/barkeeper-card.js', version, js.length);
