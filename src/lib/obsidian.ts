// src/lib/obsidian.ts
// OBSIDIAN MARKDOWN ON /writing. The owner drafts in Obsidian and copies the file over ("i will write in such obsidian
// compliant markdowns"), so a writing piece may be written in Obsidian's syntax and renders as the site's own forms,
// which pages/writing/[...slug].astro styles. A remark plugin over the parsed tree, for files under WRITING_DIR only:
// a paper never sees it. What it turns into what:
//   > [!type] Title …     a callout. `quote` and `cite` become the quote, then its source, the title, as the bold
//                          paragraph after it (untitled, no source). Any other type becomes an aside, a quote whose
//                          first child is an h4 holding the title, or the type's name when untitled. A fold mark
//                          (`[!note]-`, `[!note]+`) is dropped: the page folds nothing.
//   > [!info] … Created:  the blogs vault's post header, when it opens the file: dropped, as the frontmatter replaces it.
//   ==text==               <mark>, inside one paragraph, across bold or maths; an `==` with no partner stays as written.
//   # Heading              every heading one level down, when the file has an h1: the page's own title is its h1.
// Its title is the callout's first line: the parser runs it into the first paragraph of the body, and a display or a
// table after it starts a block of its own. A file with none of these renders exactly as it would without the plugin.
// Not converted yet: embeds (`![[…]]`) and math-notes' end markers (`.qed`), which no piece has used.

/** Where the writing collection lives (content.config.ts loads it from here): a file under it is a writing piece. */
export const WRITING_DIR = 'src/content/writing';

interface Node { type: string; value?: string; depth?: number; children?: Node[]; data?: { hName?: string } }

/** A file under WRITING_DIR is a writing piece. */
export const isWriting = (file: unknown) => ((file as { path?: string }).path ?? '').includes(`/${WRITING_DIR}/`);
const CALLOUT = /^\[!([\w-]+)\][+-]?[ \t]*/;
const text = (value: string): Node => ({ type: 'text', value });
const textOf = (n: Node): string => n.value ?? (n.children ?? []).map(textOf).join('');

export function remarkObsidian() {
  return (tree: unknown, file: unknown) => {
    if (!isWriting(file)) return;
    const root = tree as Node;
    const head = root.children?.[0];
    if (head?.type === 'blockquote' && /^\[!info\]/i.test(textOf(head)) && /\bCreated:/.test(textOf(head))) root.children!.shift();
    if (some(root, (n) => n.type === 'heading' && n.depth === 1)) {
      each(root, (n) => { if (n.type === 'heading') n.depth = Math.min(6, n.depth! + 1); });
    }
    callouts(root);
    highlights(root);
  };
}

function some(n: Node, test: (n: Node) => boolean): boolean {
  return test(n) || (n.children ?? []).some((c) => some(c, test));
}
function each(n: Node, visit: (n: Node) => void): void {
  visit(n);
  for (const c of n.children ?? []) each(c, visit);
}

/** Every callout under `parent`, innermost first, replaced by the site's form of it. */
function callouts(parent: Node): void {
  if (!parent.children) return;
  parent.children = parent.children.flatMap((n) => {
    callouts(n);
    return n.type === 'blockquote' ? callout(n) : [n];
  });
}

/** A blockquote as the site's form of its callout, or as it was if it is no callout. */
function callout(q: Node): Node[] {
  const first = q.children?.[0], lead = first?.children?.[0];
  const m = first?.type === 'paragraph' && lead?.type === 'text' ? CALLOUT.exec(lead.value!) : null;
  if (!m) return [q];
  const kind = m[1].toLowerCase();
  lead!.value = lead!.value!.slice(m[0].length);
  // The title is the first line: the paragraph's inline nodes up to its first line break; the rest opens the body.
  const title: Node[] = [], rest = [...first!.children!];
  while (rest.length) {
    const n = rest.shift()!, at = n.type === 'text' ? n.value!.indexOf('\n') : -1;
    if (at < 0) { title.push(n); continue; }
    title.push(text(n.value!.slice(0, at)));
    if (n.value!.length > at + 1) rest.unshift(text(n.value!.slice(at + 1)));
    break;
  }
  const last = title.at(-1);
  if (last?.type === 'text') last.value = last.value!.trimEnd();
  const label = title.filter((n) => n.type !== 'text' || n.value);
  const body = [...(rest.length ? [{ type: 'paragraph', children: rest }] : []), ...q.children!.slice(1)];
  if (kind === 'quote' || kind === 'cite') {
    q.children = body;
    return label.length ? [q, { type: 'paragraph', children: [{ type: 'strong', children: label }] }] : [q];
  }
  const name = label.length ? label : [text(kind[0].toUpperCase() + kind.slice(1))];
  q.children = [{ type: 'heading', depth: 4, children: name }, ...body];
  return [q];
}

/** A highlight's delimiter, between the text it splits. */
const MARK: Node = { type: '==' };

/** Whether `n` is text that starts (or, `atEnd`, ends) with a space. */
const spaced = (n: Node, atEnd: boolean) => n.type === 'text' && /\s/.test(atEnd ? n.value!.at(-1)! : n.value![0]);

/** Every `==…==` under `parent` as a <mark>, paired left to right among one node's children. As GFM's `~~` (and,
 *  as far as the owner's notes show, Obsidian's `==`): an opening `==` is not followed by a space and a closing one
 *  not preceded by one, so `a == b` in prose stays as written. */
function highlights(parent: Node): void {
  const kids = parent.children;
  if (!kids) return;
  if (kids.some((n) => n.type === 'text' && n.value!.includes('=='))) {
    const tokens = kids.flatMap((n) => n.type !== 'text' ? [n]
      : n.value!.split('==').flatMap((s, i) => [...(i ? [MARK] : []), ...(s ? [text(s)] : [])]));
    const out: Node[] = [];
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i] !== MARK) { out.push(tokens[i]); continue; }
      let close = -1;
      if (i + 1 < tokens.length && tokens[i + 1] !== MARK && !spaced(tokens[i + 1], false)) {
        for (let j = i + 2; j < tokens.length && close < 0; j++) {
          if (tokens[j] === MARK && tokens[j - 1] !== MARK && !spaced(tokens[j - 1], true)) close = j;
        }
      }
      if (close < 0) { out.push(text('==')); continue; }
      out.push({ type: 'mark', data: { hName: 'mark' }, children: tokens.slice(i + 1, close).map((t) => (t === MARK ? text('==') : t)) });
      i = close;
    }
    parent.children = out;
  }
  for (const n of parent.children!) highlights(n);
}
