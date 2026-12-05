// tests/obsidian.test.ts
// lib/obsidian.ts: a writing piece written in Obsidian's syntax renders as the site's own forms. The fixture pair is
// the contract: tests/fixtures/obsidian/obsidian.md, as the owner writes it in Obsidian, renders byte for byte as
// site.md, the same piece in the forms pages/writing/[...slug].astro styles (a quote and its bold source, an aside
// that opens with an h4, <mark>, headings under the page's h1). The cases after it are the edges the pair leaves out.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { WRITING_DIR } from '../src/lib/obsidian';
import { renderMarkdown } from './helpers/paperChain';

const WRITING = `/site/${WRITING_DIR}/piece.md`;
const fixture = (name: string) => readFileSync(new URL(`./fixtures/obsidian/${name}.md`, import.meta.url), 'utf8');
const render = async (md: string, path = WRITING, plugins = true) =>
  (await renderMarkdown(md, path, { papers: {}, publications: [], frontmatter: {}, plugins })).html;

describe('a writing piece in Obsidian markdown', () => {
  it('renders exactly as the same piece in the site\'s own forms', async () => {
    expect(await render(fixture('obsidian'))).toBe(await render(fixture('site')));
  });

  it('leaves an == that opens or closes on a space, or has no partner, as written', async () => {
    expect(await render('a == b, and c === d.')).toBe('<p>a == b, and c === d.</p>');
    expect(await render('==open, never closed')).toBe('<p>==open, never closed</p>');
    expect(await render('== spaced == and ======')).toBe('<p>== spaced == and ======</p>');
    expect(await render('==x == y== and ==z==')).toBe('<p><mark>x == y</mark> and <mark>z</mark></p>');
  });

  it('never reads == inside code or maths', async () => {
    const html = await render('`a==b==c` and $a==b$ and ==yes==.');
    expect(html.match(/<mark>/g)).toHaveLength(1);
    expect(html).toContain('<code>a==b==c</code>');
  });

  it('moves the headings down only when the file has an h1, so a piece written for the site keeps its own', async () => {
    expect(await render('## Kept\n\n### Kept too')).toBe('<h2>Kept</h2>\n<h3>Kept too</h3>');
    expect(await render('# One\n\n## Two\n\n###### Six')).toBe('<h2>One</h2>\n<h3>Two</h3>\n<h6>Six</h6>');
  });

  it('drops the blogs vault\'s header only where it opens the file; any other [!info] is an aside', async () => {
    const header = '> [!info]\n> **Created:** 05/12/2026 18:00\n> **Tags:** #post';
    expect(await render(`${header}\n\nText.`)).toBe('<p>Text.</p>');
    expect(await render(`Text.\n\n${header}`)).toContain('<h4>Info</h4>');
    expect(await render('> [!info] Read first\n> A note.')).toBe('<blockquote>\n<h4>Read first</h4>\n<p>A note.</p>\n</blockquote>');
  });

  it('turns a nested callout too, and leaves a plain quote a quote', async () => {
    expect(await render('> [!note] Outer\n> > [!tip] Inner\n> > Body.')).toBe(
      '<blockquote>\n<h4>Outer</h4>\n<blockquote>\n<h4>Inner</h4>\n<p>Body.</p>\n</blockquote>\n</blockquote>');
    expect(await render('> Just a quote, [!not] a callout.')).toBe('<blockquote>\n<p>Just a quote, [!not] a callout.</p>\n</blockquote>');
  });

  it('touches no file outside the writing collection', async () => {
    const md = fixture('obsidian');
    for (const path of ['/site/src/content/elsewhere/piece.md', '/site/src/content/writing-notes/piece.md']) {
      expect(await render(md, path)).toBe(await render(md, path, false));
    }
  });
});
