import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const dist = 'node_modules/reveal.js/dist/';
const [markdown, reset, layout, theme, reveal, plugin, license] = await Promise.all([
  read('slides.md'), read(dist + 'reset.css'), read(dist + 'reveal.css'),
  read('theme.css'), read(dist + 'reveal.js'), read(dist + 'plugin/markdown.js'),
  read('node_modules/reveal.js/LICENSE'),
]);
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const title = markdown.match(/^# (.+)$/m)?.[1] ?? 'Presentation';
// Embed local SVGs so the exported deck can travel as a single HTML file.
const embeddedMarkdown = markdown.replace(/(<img src=")(img\/[\w-]+\.svg)"/g, (_, prefix, path) => {
  const svg = readFileSync(new URL(path, import.meta.url));
  return `${prefix}data:image/svg+xml;base64,${svg.toString('base64')}"`;
});
const slides = embeddedMarkdown.trim().split(/\r?\n(?=#{1,2} )/).map(slide =>
  `<section data-markdown><textarea data-template>${escape(slide.trim())}</textarea></section>`
).join('\n');
const script = source => '<script>' + source.replace(/<\/script/gi, '<\\/script') + '</script>';

await writeFile(new URL('slides.html', import.meta.url), `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<style>${reset}\n${layout}\n${theme}</style></head>
<body><div class="reveal"><div class="slides">${slides}</div></div>
<!-- reveal.js license:\n${license} -->
${script(reveal)}
${script(plugin)}
<script>
Reveal.initialize({plugins: [RevealMarkdown], width: 1280, height: 720,
  margin: 0.06, hash: true, slideNumber: 'c/t', transition: 'none',
  display: 'grid', controls: true, center: true, progress: true, navigationMode: 'linear'});
</script></body></html>\n`);
