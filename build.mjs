// node build.mjs              -> dist/barkeeper-card.js, English only
// node build.mjs de <folder>  -> <folder>/dist/barkeeper-card-de.js, German only
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const lies = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const lang = process.argv[2] === 'de' ? 'de' : 'en';
const { version } = JSON.parse(lies('package.json')), en = JSON.parse(lies('src/en.json'));
let js = lies('src/barkeeper-card.js');

// Rezepte: nur die Texte der einen Sprache; s = geschüttelt/gerührt/auf Eis, h = heiß (für Stärke und Geschmack)
const rezepte = JSON.parse(lies('src/recipes.json')).map((d) => {
  const t = d.de.toLowerCase(), n = d.ing.map(([x]) => x.toLowerCase());
  const s = /shake|rührglas|kalt rühren/.test(t) ? 2 : /eis\b|\bice\b/.test(t) ? 1 : 0;
  const h = /heiß|erhitz/.test(t) && !/kalte milch|abkühl|kalt stellen|kühlen lassen|ziehen lassen und kalt/.test(t) && !n.some((x) => /ice-cream|^ice( cubes)?$/.test(x)) ? 1 : 0;
  const { de, en: e, ...rest } = d;
  return { ...rest, [lang]: lang === 'de' ? de : e, s, h };
});

if (lang === 'en') {
  // Oberfläche: deutsche Texte im Code durch die englischen ersetzen
  const fehlt = new Set();
  js = js.split('\n').map((z) => z.startsWith('  const ZUTATEN') ? z : z.replace(/'((?:[^'\\]|\\.)*)'/g, (g, t) => {
    if (en.ui[t] !== undefined) return `'${en.ui[t].replace(/'/g, "\\'")}'`;
    const m = /^([a-z][a-z0-9 /]*)\|(\S.*)$/.exec(t);
    if (!m) return g;
    if (en.ui[m[2]] === undefined) { fehlt.add(m[2]); return g; }
    return `'${m[1]}|${en.ui[m[2]]}'`;
  })).join('\n');
  // Zutaten: "englisch|Anzeigename|Schlüssel"
  const namen = new Map();
  js = js.replace(/const ZUTATEN = "(.*?)";/, (_, z) => `const ZUTATEN = ${JSON.stringify(JSON.parse(`"${z}"`).split('\n').map((l) => {
    const [e, de, k] = l.split('|');
    if (!namen.has(de.toLowerCase())) namen.set(de.toLowerCase(), en.zutaten[de] || e[0].toUpperCase() + e.slice(1));
    return [e, namen.get(de.toLowerCase()), k].join('|');
  }).join('\n'))};`).replace("'Eierlikör'", "'Advocaat'").replace("'Marillenschnaps'", "'Apricot schnapps (Marillenschnaps)'");
  if (fehlt.size) throw new Error('Not translated: ' + [...fehlt].join(', '));
}
const setze = { __VERSION__: version, __LANG__: lang, __MENGEN__: JSON.stringify(lang === 'en' ? en.mengen : {}), __GLAS__: JSON.stringify(lang === 'en' ? en.glaeser : JSON.parse(lies('src/de.json')).glaeser), __REZEPTE__: JSON.stringify(rezepte) };
js = js.replace(/__(VERSION|LANG|MENGEN|GLAS|REZEPTE)__/g, (x) => setze[x]).split('\n').filter((z, i) => i < 2 || !/^\s*\/\/ /.test(z)).join('\n');
if (lang === 'en') js = js.replace(/^.*\n.*\n/, '// barkeeper-card: your bottles, matching cocktails, recipes and shopping list for Home Assistant\n// https://github.com/caterashi/barkeeper-card – MIT License\n');
const ziel = join(lang === 'de' ? process.argv[3] || '../barkeeper-card-de' : new URL('.', import.meta.url).pathname, 'dist');
mkdirSync(ziel, { recursive: true });
const datei = join(ziel, lang === 'de' ? 'barkeeper-card-de.js' : 'barkeeper-card.js');
writeFileSync(datei, js);
console.log(datei, version, lang, Buffer.byteLength(js));
