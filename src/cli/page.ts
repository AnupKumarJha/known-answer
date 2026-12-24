/** `known-answer page`: one HTML file that shows every check and, for JavaScript, runs them again when it is opened. */
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import type { Check } from '../core/check.ts';
import type { DeclaredCheck, JsCall } from '../core/list.ts';
import { count, paragraph, type Report, shown } from '../core/say.ts';
import { version } from '../core/version.ts';
import { buildSwitched } from './bundle.ts';
import { commitOf } from './git.ts';
import type { Opened } from './load.ts';
import { entryFor } from './program.ts';
import { type CheckResult, runList } from './results.ts';

const SCRIPT = fileURLToPath(
  new URL(import.meta.url.endsWith('.ts') ? './page-script.ts' : '../lib/page.js', import.meta.url),
);

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
const safe = (text: unknown) => String(text).replace(/[&<>"']/g, (c) => ESCAPES[c] as string);

const STYLE = `:root{color-scheme:light dark;--ink:#111;--paper:#fff;--line:#bbb;--bad:#b3261e;--link:#0b4f9e}
@media (prefers-color-scheme:dark){:root{--ink:#eee;--paper:#161616;--line:#555;--bad:#ff8a80;--link:#9cc4ff}}
body{max-width:62rem;margin:0 auto;padding:1.5rem 1rem 4rem;font:1.0625rem/1.5 Georgia,'Times New Roman',serif;color:var(--ink);background:var(--paper)}
h1{font-size:1.7rem;line-height:1.2;margin:0 0 .5rem}h2{font-size:1.2rem;margin:2rem 0 .25rem}p{max-width:44rem;margin:.5rem 0}
a{color:var(--link)}button{font:inherit;min-height:44px;padding:.4rem 1rem;color:inherit;background:none;border:1px solid currentColor;cursor:pointer}
.wide{overflow-x:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th,td{text-align:left;vertical-align:top;padding:.4rem .8rem .4rem 0;border-bottom:1px solid var(--line)}
td:nth-child(2),td:nth-child(3){white-space:nowrap}td small{display:block}.fail,.error{color:var(--bad);font-weight:bold}
:focus-visible{outline:3px solid var(--link);outline-offset:2px}`;

const link = ({ title, where, url }: Check['source']) => {
  const name = `${safe(title)}, ${safe(where)}`;
  return /^https?:\/\//i.test(url) ? `<a href="${safe(url)}" rel="noreferrer">${name}</a>` : name;
};

function rowOf(r: CheckResult, i: number): string {
  const answer = r.verdict === 'error' ? r.error : shown(r.actual, r.printed, r.expected);
  const notes = [
    r.tolerance ? `Allowed: ${r.tolerance}${r.unit ? ` ${r.unit}` : ''}, because ${r.toleranceReason}.` : '',
    r.verdict === 'differs' ? `Why it differs: ${r.knownDifference}` : '',
  ].filter(Boolean);
  return `<tr id="row-${i}"><td>${safe(r.claim)}<small>${link(r.source)}</small>${notes.map((n) => `<small>${safe(n)}</small>`).join('')}</td><td>${safe(r.printed ?? r.expected)}</td><td>${safe(answer)}</td><td class="${r.verdict}">${r.verdict}</td></tr>`;
}

/** The part of the list that a browser can run, bundled; or why there is none. */
async function browserScript(opened: Opened): Promise<{ code: string; checks: number } | { whyNot: string }> {
  const { declared, folder, path } = opened;
  const all = declared?.groups.flatMap((g) => g.checks);
  const js = (all ?? []).flatMap((c, i): [number, DeclaredCheck & { run: JsCall }][] =>
    'js' in c.run ? [[i, { ...c, run: c.run }]] : [],
  );
  if (all && js.length === 0)
    return {
      whyNot: `This page cannot run ${all.some((c) => 'python' in c.run) ? 'Python' : 'other programs'}.`,
    };
  const from = JSON.stringify(SCRIPT);
  const entry = all
    ? `import { fromList, start } from ${from};\n${entryFor(js.map(([, c]) => c.run))}start(fromList(${JSON.stringify(js)}, functions));\n`
    : `import { fromGroups, start } from ${from};\nimport { groups } from ${JSON.stringify(path)};\nstart(fromGroups(groups));\n`;
  try {
    const { body } = await buildSwitched({ entry, folder, platform: 'browser' });
    // Inside a page, these two would end or hide the script wherever they stand.
    const code = `(()=>{${body.replace(/<\/(script)/gi, '<\\/$1').replaceAll('<!--', '<\\!--')}})()`;
    return { code, checks: all ? js.length : opened.groups.flatMap((g) => g.checks).length };
  } catch (e) {
    const missing = /Could not resolve "([^"]+)"/.exec((e as Error).message)?.[1];
    return {
      whyNot: missing
        ? `This page cannot run the checks, because the code uses "${missing}", which a browser does not have.`
        : 'This page cannot run the checks: the code could not be prepared for a browser.',
    };
  }
}

const hash = (text: string) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

/** The whole page as text, and one sentence about it for the person who asked for it. */
export async function page(opened: Opened, report?: Report): Promise<{ html: string; summary: string }> {
  const results = await runList(opened);
  const script = await browserScript(opened);
  const live = 'code' in script;
  const n = (v: string) => results.filter((r) => r.verdict === v).length;
  const commit = commitOf(opened.folder);
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const recorded = `Recorded on ${today}${commit ? ` at commit ${commit}` : ''} by known-answer run: ${n('match')} of ${count(results.length, 'published value')} ${n('match') === 1 ? 'matches' : 'match'}${n('differs') ? `, ${n('differs')} ${n('differs') === 1 ? 'differs' : 'differ'} for a stated reason` : ''}${n('fail') + n('error') ? `, ${n('fail') + n('error')} do not agree` : ''}.`;
  const some =
    live && script.checks < results.length
      ? ` ${count(results.length - script.checks, 'check')} of these cannot run in a browser and show the recorded answer.`
      : '';
  let at = 0;
  const groups = opened.groups
    .map((g) => {
      const rows = results.filter((r) => r.group === g.id).map((r) => rowOf(r, at++));
      return `<h2>${safe(g.title)}</h2>${g.about ? `<p>${safe(g.about)}</p>` : ''}<div class="wide"><table><thead><tr><th scope="col">What was published</th><th scope="col">Printed</th><th scope="col">The code says</th><th scope="col">Verdict</th></tr></thead><tbody>${rows.join('\n')}</tbody></table></div>`;
    })
    .join('\n');
  const policy = `default-src 'none'; style-src ${hash(STYLE)}; script-src ${live ? hash(script.code) : "'none'"}; base-uri 'none'; form-action 'none'`;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${safe(policy)}">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Compared with published values</title><style>${STYLE}</style></head>
<body><main><h1>Compared with published values</h1>
<p id="status" role="status">${safe(recorded + some + (live ? '' : ` ${script.whyNot}`))}</p>
<p><button id="again" type="button" hidden>Run the checks again</button></p>
${report ? `<h2>Would these checks notice a mistake?</h2><p>${safe(paragraph(report))}</p>` : ''}
${groups}
<p>Agreement with a source shows that the code repeats it faithfully. It does not show that the source, or the code, is right for another purpose. Made with Known Answer ${version}.</p>
</main>${live ? `<script>${script.code}</script>` : ''}</body></html>
`;
  return {
    html,
    summary: live
      ? `${count(script.checks, 'check')} will run again in the browser of whoever opens it.${some}`
      : script.whyNot,
  };
}
