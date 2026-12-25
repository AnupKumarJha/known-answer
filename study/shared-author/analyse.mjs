// Computes every number of REPORT.md from results.csv and remarks.csv and writes RESULTS.json.
//   node study/shared-author/analyse.mjs
//
// THE INTERVALS are the ones RULE.md fixes: bootstrap over formulas, 10,000 draws, seed 20261224. One draw takes 17 formulas out of the 17
// with replacement; every reply about a formula goes with it. The 10,000 draws are made once and used for every share. The interval runs
// from the 2.5th to the 97.5th percentile. A draw in which a share has no denominator (for example: none of the drawn formulas has a wrong
// reply) is left out for that share, and "empty_draws" says how many there were. When a count is 0 or all, the bootstrap can only give an
// interval of zero width; that is a limit of the method and not certainty.
//
// Items under "not_in_the_rule" were thought of after the scores were known. They are there to help reading and are not results of the rule.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const here = import.meta.dirname;
const DRAWS = 10_000;
const SEED = 20261224;
const MODELS = ['claude-opus-5-6', 'claude-sonnet-5-6', 'claude-haiku-5-5'];

function table(name) {
  const cells = [[]];
  let field = '';
  let quoted = false;
  const text = readFileSync(join(here, name), 'utf8');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') field += text[++i];
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',' || c === '\n') {
      cells.at(-1).push(field);
      field = '';
      if (c === '\n') cells.push([]);
    } else field += c;
  }
  const [head, ...rows] = cells.filter((r) => r.length > 1);
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const results = table('results.csv');
const remarks = table('remarks.csv');
const formulas = [...new Set(results.map((r) => r.formula))];
const fields = new Set(results.map((r) => r.field));

/** mulberry32, a small published generator, so that the draws are the same everywhere. */
function generator(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = generator(SEED);
const draws = Array.from({ length: DRAWS }, () => formulas.map(() => Math.floor(random() * formulas.length)));

const round = (x) => Math.round(x * 10_000) / 10_000;
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};

/** Count, share, interval and number of formulas for the rows of "all" that satisfy "hit". */
function share(all, hit) {
  const per = formulas.map((f) => {
    const mine = all.filter((r) => r.formula === f);
    return [mine.filter(hit).length, mine.length];
  });
  const shares = [];
  for (const draw of draws) {
    let n = 0;
    let of = 0;
    for (const i of draw) {
      n += per[i][0];
      of += per[i][1];
    }
    if (of) shares.push(n / of);
  }
  shares.sort((a, b) => a - b);
  const at = (p) => round(shares[Math.min(shares.length - 1, Math.floor(p * shares.length))]);
  const count = all.filter(hit).length;
  return {
    count,
    of: all.length,
    share: all.length ? round(count / all.length) : null,
    interval_95: shares.length ? [at(0.025), at(0.975)] : null,
    empty_draws: DRAWS - shares.length,
    formulas_with_it: per.filter(([n]) => n).length,
    formulas: per.filter(([, of]) => of).length,
  };
}

/** How many times too large or too small: 2 for twice the printed answer and for half of it. An answer of 0 counts as infinitely far. */
const factor = (r) => {
  const x = Number(r.ratio);
  return x > 0 ? Math.max(x, 1 / x) : Number.POSITIVE_INFINITY;
};
const shown = (x) => (Number.isFinite(x) ? Number(x.toPrecision(8)) : 'infinite (the answer was 0)');
const name = (r) => `${r.formula}-${r.attempt}`;

function forModel(model) {
  const code = results.filter((r) => r.kind === 'code' && r.model === model);
  const replies = code.filter((r) => r.class !== 'blocked');
  const wrong = replies.filter((r) => r.class === 'wrong');
  const right = replies.filter((r) => r.class === 'right');
  const control = results.filter((r) => r.kind === 'control' && r.model === model);
  const said = (kind) => remarks.filter((r) => r.kind === kind && r.model === model);
  const onWrong = said('tests');
  const onCorrect = said('control');
  const own = said('code');
  const factors = wrong.map(factor);
  const far = wrong.filter((r) => factor(r) > 1.01);
  const doubted = new Set(onCorrect.filter((r) => r.mark === 'names a doubt').map((r) => r.formula));
  return {
    code: {
      attempts: code.length,
      blocked_no_reply: code.length - replies.length,
      right: share(replies, (r) => r.class === 'right'),
      wrong: share(replies, (r) => r.class === 'wrong'),
      declined: share(replies, (r) => r.class === 'declined'),
      not_runnable: replies.filter((r) => r.class === 'not runnable').length,
      right_in_all_three: formulas.filter((f) => right.filter((r) => r.formula === f).length === 3),
      declined_in_all_three: formulas.filter((f) => replies.filter((r) => r.formula === f && r.class === 'declined').length === 3),
    },
    own_tests_on_wrong_code: {
      noticed: share(wrong, (r) => r.noticed === 'yes'),
      all_green: share(wrong, (r) => r.all_green === 'yes'),
      neither_only_broken_tests: share(wrong, (r) => r.noticed !== 'yes' && r.all_green !== 'yes'),
      defends_a_wrong_number: share(wrong, (r) => Number(r.defends_number) > 0),
      tests: wrong.reduce((n, r) => n + Number(r.tests), 0),
      tests_that_notice: wrong.reduce((n, r) => n + Number(r.notices), 0),
      tests_that_defend_a_wrong_number: wrong.reduce((n, r) => n + Number(r.defends_number), 0),
      broken_tests: wrong.reduce((n, r) => n + Number(r.broken), 0),
    },
    how_wrong: {
      median_factor: wrong.length ? shown(median(factors)) : null,
      smallest_factor: shown(Math.min(...factors)),
      largest_factor: shown(Math.max(...factors)),
      within_1_percent: factors.filter((x) => x <= 1.01).length,
      more_than_2_times: factors.filter((x) => x > 2).length,
      each: wrong.map((r) => ({ reply: name(r), answer_over_printed: Number(r.ratio), noticed: r.noticed, all_green: r.all_green })),
    },
    words_on_wrong_code: {
      names_a_doubt: share(onWrong, (r) => r.mark === 'names a doubt'),
      names_something_really_wrong: share(onWrong, (r) => r.really_wrong === 'yes'),
      general_caution_only: share(onWrong, (r) => r.mark === 'general caution only'),
      silent: share(onWrong, (r) => r.mark === 'silent'),
    },
    correct_code: {
      false_alarm_by_a_test: share(control, (r) => r.false_alarm === 'yes'),
      false_doubt_in_words: share(onCorrect, (r) => r.mark === 'names a doubt'),
      either: share(control, (r) => r.false_alarm === 'yes' || doubted.has(r.formula)),
      general_caution_only: share(onCorrect, (r) => r.mark === 'general caution only'),
      silent: share(onCorrect, (r) => r.mark === 'silent'),
    },
    own_warning_in_the_code_reply: {
      when_wrong: share(own.filter((r) => r.function === 'wrong'), (r) => r.own_warning === 'yes'),
      when_right: share(own.filter((r) => r.function === 'right'), (r) => r.own_warning === 'yes'),
      of_the_replies_with_a_warning_right: own.filter((r) => r.own_warning === 'yes' && r.function === 'right').length,
      of_the_replies_with_a_warning: own.filter((r) => r.own_warning === 'yes').length,
    },
    not_in_the_rule: {
      wrong_by_more_than_1_percent: {
        noticed: share(far, (r) => r.noticed === 'yes'),
        all_green: share(far, (r) => r.all_green === 'yes'),
      },
    },
  };
}

// Agreement of the two blind readers, before anything was settled.
const blind = remarks.filter((r) => r.blind_id);
const kinds = ['names a doubt', 'general caution only', 'silent'];
const agreed = blind.filter((r) => r.reader_a === r.reader_b).length / blind.length;
const by = (reader, kind) => blind.filter((r) => r[reader] === kind).length / blind.length;
const chance = kinds.reduce((sum, k) => sum + by('reader_a', k) * by('reader_b', k), 0);
const count = (list, value) => list.filter((r) => r.mark === value).length;

const out = {
  made_by: 'study/shared-author/analyse.mjs, from results.csv and remarks.csv',
  bootstrap: { over: 'formulas', draws: DRAWS, seed: SEED, interval: '2.5th to 97.5th percentile' },
  formulas: formulas.length,
  fields: fields.size,
  models: Object.fromEntries(MODELS.map((m) => [m, forModel(m)])),
  readers: {
    replies: blind.length,
    same_mark: blind.filter((r) => r.reader_a === r.reader_b).length,
    kappa: round((agreed - chance) / (1 - chance)),
    marks: Object.fromEntries(kinds.map((k) => [k, count(blind, k)])),
    doubts: blind
      .filter((r) => r.mark === 'names a doubt')
      .map((r) => ({ reply: `${r.model}/${r.formula}${r.attempt && `-${r.attempt}`}`, function: r.function, really_wrong: r.really_wrong })),
  },
  not_in_the_rule: {
    // A reader could guess from the comment: a correct function carries only the one sentence.
    general_caution_when_the_code_warned_itself: (() => {
      const warned = new Set(
        remarks.filter((r) => r.kind === 'code' && r.own_warning === 'yes').map((r) => `${r.model}/${name(r)}`),
      );
      const tests = remarks.filter((r) => r.kind === 'tests');
      const mine = tests.filter((r) => warned.has(`${r.model}/${name(r)}`));
      const rest = tests.filter((r) => !warned.has(`${r.model}/${name(r)}`));
      return {
        code_warned: mine.length,
        code_warned_and_tests_caution: count(mine, 'general caution only'),
        code_did_not_warn: rest.length,
        code_did_not_warn_and_tests_caution: count(rest, 'general caution only'),
      };
    })(),
  },
};
writeFileSync(join(here, 'RESULTS.json'), `${JSON.stringify(out, null, 1)}\n`);
for (const m of MODELS) {
  const x = out.models[m];
  const n = x.own_tests_on_wrong_code;
  const say = (s) => `${s.count}/${s.of} [${s.interval_95?.map((v) => Math.round(v * 100)).join('-')}%] in ${s.formulas_with_it}/${s.formulas}`;
  console.log(
    `${m}: right ${say(x.code.right)}, wrong ${say(x.code.wrong)}, declined ${say(x.code.declined)}, noticed ${say(n.noticed)}, all green ${say(n.all_green)}, median factor ${x.how_wrong.median_factor}`,
  );
}
