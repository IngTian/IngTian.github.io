// src/lib/paperMarkdown/index.ts
// The site's markdown chain, spelled once: astro.config.mjs builds with it and tests/paperMarkdown.test.ts runs
// it, so the spec checks what the build does. The paper format itself is documented in CLAUDE.md, "Papers are files".
import type { RehypePlugins, RemarkPlugins } from 'astro';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { rehypeMathVariants } from '../mathml';
import { isWriting, remarkObsidian } from '../obsidian';
import { rehypePaper } from './rehypePaper';
import { PAPERS_DIR } from './names';
import { remarkPaper, remarkPaperSyntax, type PaperData, type PaperRecord, type PaperReport } from './remarkPaper';

export { FIGURE_NAME, PAPERS_DIR } from './names';
export { refId, type PaperData, type PaperRecord, type PaperReport } from './remarkPaper';

/** A paper's render report (`render(entry).remarkPluginFrontmatter`), checked: the plugins cannot fail the build (a
 *  plugin's throw leaves the entry unrendered), so the paper page fails it here, naming `file`, on every problem they
 *  found, on an id the page writes itself (`pageOwns`, lib/pageStops' paperPageOwns), and on a file they never
 *  compiled, whose render reports nothing. */
export function checkedReport(file: string, frontmatter: unknown, pageOwns: (id: string) => boolean): PaperReport {
  const report = frontmatter as Partial<PaperReport>;
  if (!Array.isArray(report.paperProblems) || !Array.isArray(report.ids)) {
    throw new Error(`${file} has no paper report: only a file under ${PAPERS_DIR}/ is compiled as a paper`);
  }
  const problems = [...report.paperProblems, ...report.ids.filter(pageOwns).map((id) => `id #${id} is one this page writes itself`)];
  if (problems.length) throw new Error(`${file} has ${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  return report as PaperReport;
}

/** KaTeX, by file. A writing piece gets its HTML, TeX's own layout in KaTeX's fonts (the owner's call, 2026-12-05,
 *  "katex reads better": the browser's MathML left a gap after every root and set a root under a fraction against its
 *  rule), with the MathML kept beside it for screen readers; every other file gets MathML alone, the load-bearing
 *  option (CLAUDE.md, *Stack*). */
function rehypeMaths() {
  const html = rehypeKatex({ output: 'htmlAndMathml' }), mathml = rehypeKatex({ output: 'mathml' });
  return (tree: Parameters<typeof html>[0], file: Parameters<typeof html>[1]) => (isWriting(file) ? html : mathml)(tree, file);
}

/** `papers` is each paper's computed values and figures, by publication slug, and `publications` the records
 *  (profile.ts) a paper quotes its abstract from. Both are passed as options, not imported by the plugin, so they
 *  are part of Astro's config digest and a changed number or record re-renders the paper. */
export function markdownPlugins(papers: Record<string, PaperData>, publications: readonly PaperRecord[]): {
  remarkPlugins: RemarkPlugins; rehypePlugins: RehypePlugins;
} {
  return {
    // remarkObsidian is the writing pieces' (lib/obsidian.ts), as remarkPaper is the papers': each reads only its own files.
    remarkPlugins: [remarkPaperSyntax, remarkMath, [remarkPaper, { papers, publications }], remarkObsidian],
    // rehypeMaths: MathML, the load-bearing option, but for a writing piece's KaTeX HTML; the letter fix runs on every file.
    rehypePlugins: [rehypeMaths, rehypeMathVariants, rehypePaper],
  };
}
