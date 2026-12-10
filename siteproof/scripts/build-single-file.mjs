/*
 * Builds dist/siteproof.html: the whole app in one HTML file (styles and
 * scripts inlined), handy for sending the demo to someone by e-mail.
 * Uses only Node's standard library.
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';

let html = readFileSync('index.html', 'utf8');
const inline = (tag, file) => {
  if (!html.includes(tag)) throw new Error(`index.html no longer contains: ${tag}`);
  const body = readFileSync(file, 'utf8').replaceAll('</script', '<\\/script');
  html = html.replace(tag, () => (tag.startsWith('<link') ? `<style>\n${body}</style>` : `<script>\n${body}</script>`));
};

inline('<link rel="stylesheet" href="src/styles.css">', 'src/styles.css');
for (const f of ['store', 'scenes', 'seed', 'ui', 'app']) inline(`<script src="src/${f}.js"></script>`, `src/${f}.js`);
html = html.replace(/\s*<link rel="icon"[^>]*>/, '');

mkdirSync('dist', { recursive: true });
writeFileSync('dist/siteproof.html', html);
console.log(`Built dist/siteproof.html (${Math.round(html.length / 1024)} KB)`);
