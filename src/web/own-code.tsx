/** Exercise 5: three commands, with the output they really give. */
import { useState } from 'preact/hooks';
import session from './session.json';
import { inRepository, REPOSITORY } from './shell.tsx';

const FIRST = 'npx github:AnupKumarJha/known-answer';

function Command(props: { args: string; output: string; children: preact.ComponentChildren }) {
  const [copied, setCopied] = useState<boolean>();
  const text = `${FIRST} ${props.args}`;
  return (
    <div class="command">
      <p>{props.children}</p>
      <div class="typed">
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
        <code tabIndex={0}>{text}</code>
        <button
          type="button"
          class="plain"
          aria-label={`Copy the ${props.args} command`}
          onClick={() =>
            navigator.clipboard.writeText(text).then(
              () => setCopied(true),
              () => setCopied(false),
            )
          }
        >
          {copied ? 'Copied' : copied === false ? 'Select it by hand' : 'Copy'}
        </button>
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region has to be reachable by keyboard. */}
      <pre tabIndex={0}>{props.output.trim()}</pre>
    </div>
  );
}

export function OwnCode() {
  return (
    <>
      <p class="about">
        In an empty folder, with Node 22.18 or later. The first command writes a small example: the wind chill
        formula and one published value.
      </p>
      <Command args="init" output={session.init}>
        Start with an example.
      </Command>
      <Command args="run" output={session.run}>
        Compare the code with what was published.
      </Command>
      <Command args="plant" output={session.plant}>
        Plant mistakes, one at a time, and see which would go unnoticed.
      </Command>
      <Command args="next" output={session.next}>
        Ask which published value to look up next.
      </Command>
      <p>
        The one value that the Weather Service prints in its text is at 0 °F, where two of the four numbers in
        the formula are multiplied by zero. No mistake in them can show there.
      </p>
      <p>
        <strong>Python</strong> works the same way: name <code>model.py:function</code> in the list.{' '}
        <strong>Anything else</strong>, such as R, Julia or Fortran, can be checked as a command that prints a
        number; planting mistakes works in JavaScript, TypeScript and Python only.
      </p>
      <p>
        <a href={`${REPOSITORY}#readme`}>The instructions</a>, and{' '}
        <a href={inRepository('skill/known-answer/SKILL.md')}>a page for coding agents</a> that write research
        code.
      </p>
    </>
  );
}
