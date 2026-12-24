/**
 * The small part of Markdown that this repository's own study papers use, turned into HTML while the site is built.
 * Everything is escaped first, so a paper can hold any text. Not a general Markdown reader.
 */

const escaped = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Code, bold, italics and links inside a line. `base` is put before relative addresses. */
function inline(text: string, base: string): string {
  const code: string[] = [];
  return escaped(text)
    .replace(/`([^`]+)`/g, (_, c: string) => `\uE000${code.push(c) - 1}\uE000`)
    .replace(/\\([*_|])/g, (_, c: string) => `&#${c.charCodeAt(0)};`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, to: string) => {
      const href = /^https?:/.test(to) ? to : base + to;
      return `<a href="${href.replace(/"/g, '&quot;')}">${label}</a>`;
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*(\S(?:.*?\S)?)\*(?=[\s.,;:)]|$)/g, '$1<em>$2</em>')
    .replace(/\uE000(\d+)\uE000/g, (_, i: string) => `<code>${code[Number(i)]}</code>`);
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split(/(?<!\\)\|/)
    .map((c) => c.trim());
const NUMBERED = /^\d+\.\s+/;
const BULLET = /^[-*]\s+/;

/** `under` is the level that a top heading gets: 2 makes `#` an h2. */
export function toHtml(markdown: string, { under = 2, base = '' } = {}): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;
  const at = () => lines[i] ?? '';
  const starts = (l: string) => /^(#{1,6} |>|\||```| {4}\S)/.test(l) || BULLET.test(l) || NUMBERED.test(l);
  while (i < lines.length) {
    const line = at();
    if (!line.trim()) {
      i++;
    } else if (line.startsWith('```')) {
      const body: string[] = [];
      for (i++; i < lines.length && !at().startsWith('```'); i++) body.push(at());
      i++;
      out.push(`<pre tabindex="0">${escaped(body.join('\n'))}</pre>`);
    } else if (/^ {4}\S/.test(line)) {
      const body: string[] = [];
      for (; /^ {4}/.test(at()) || (!at().trim() && /^ {4}/.test(lines[i + 1] ?? '')); i++)
        body.push(at().slice(4));
      out.push(`<pre tabindex="0">${escaped(body.join('\n'))}</pre>`);
    } else if (/^#{1,6} /.test(line)) {
      const level = Math.min(6, line.indexOf(' ') - 1 + under);
      out.push(`<h${level}>${inline(line.replace(/^#+ /, ''), base)}</h${level}>`);
      i++;
    } else if (line.startsWith('>')) {
      const body: string[] = [];
      for (; at().startsWith('>'); i++) body.push(at().replace(/^> ?/, ''));
      out.push(`<blockquote>${toHtml(body.join('\n'), { under, base })}</blockquote>`);
    } else if (line.startsWith('|')) {
      const rows: string[][] = [];
      for (; at().startsWith('|'); i++) rows.push(cells(at()));
      const [head = [], , ...body] = rows;
      const row = (r: string[], tag: string) =>
        `<tr>${r.map((c, j) => (tag === 'td' && j === 0 ? `<th scope="row">${inline(c, base)}</th>` : `<${tag}>${inline(c, base)}</${tag}>`)).join('')}</tr>`;
      out.push(
        `<div class="wide" tabindex="0" role="region" aria-label="Table"><table class="ruled"><thead>${row(head, 'th')}</thead><tbody>${body.map((r) => row(r, 'td')).join('')}</tbody></table></div>`,
      );
    } else if (BULLET.test(line) || NUMBERED.test(line)) {
      const mark = BULLET.test(line) ? BULLET : NUMBERED;
      const items: string[] = [];
      for (; at().trim() && (mark.test(at()) || /^\s+\S/.test(at()) || !starts(at())); i++) {
        if (mark.test(at())) items.push(at().replace(mark, ''));
        else items[items.length - 1] += ` ${at().trim()}`;
      }
      const tag = mark === BULLET ? 'ul' : 'ol';
      out.push(`<${tag}>${items.map((t) => `<li>${inline(t, base)}</li>`).join('')}</${tag}>`);
    } else {
      const body = [line];
      for (i++; at().trim() && !starts(at()); i++) body.push(at());
      out.push(`<p>${inline(body.join(' '), base)}</p>`);
    }
  }
  return out.join('\n');
}
