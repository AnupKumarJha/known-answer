/**
 * Rewrites source text so that every place where a mistake could be planted goes through the switch `$ka`:
 * `0.6215 * tempF` becomes `$ka.b(12,"*",$ka.n(11,0.6215),tempF)`. Everything else is copied through untouched.
 * This is the only file that needs a parser, so nothing else in the library pays for one.
 */
import { parse, parseExpression } from '@babel/parser';
import { FUNCTION_SLIPS, numberMistakes, type Place, type Site } from './mistakes.ts';

/** The part of a syntax node this file uses. Babel's own types are a union of 250 members. */
interface Node {
  type: string;
  start: number;
  end: number;
  [field: string]: unknown;
}

const PRECEDENCE: Record<string, number> = { '**': 3, '*': 2, '/': 2, '%': 2, '+': 1, '-': 1 };
const COMPARE = new Set(['<', '<=', '>', '>=', '===', '!==', '==', '!=']);
const LOOPS = new Set([
  'ForStatement',
  'WhileStatement',
  'DoWhileStatement',
  'ForOfStatement',
  'ForInStatement',
]);
const ANGLE_IN = new Set(['sin', 'cos', 'tan']);
const ANGLE_OUT = new Set(['asin', 'acos', 'atan', 'atan2']);
/** TypeScript syntax that holds a running expression. All other TypeScript syntax disappears when it is compiled. */
const TS_WITH_CODE = new Set([
  'TSAsExpression',
  'TSNonNullExpression',
  'TSSatisfiesExpression',
  'TSTypeAssertion',
  'TSInstantiationExpression',
  'TSParameterProperty',
]);
const COPIED = new Set([
  'ImportDeclaration',
  'ExportAllDeclaration',
  'StringLiteral',
  'DirectiveLiteral',
  'BigIntLiteral',
  'BooleanLiteral',
  'InterpreterDirective',
  'Decorator',
  'ExportSpecifier',
]);
/** Expressions that cannot be written out twice, or moved into a small function, without changing the program. */
const ONCE = new Set([
  'FunctionExpression',
  'ArrowFunctionExpression',
  'ClassExpression',
  'AwaitExpression',
  'YieldExpression',
  'AssignmentExpression',
  'UpdateExpression',
]);
const PAUSES = new Set(['AwaitExpression', 'YieldExpression']);

const isNode = (v: unknown): v is Node => typeof (v as Node | null)?.type === 'string';

/** The nodes directly inside a node, in the order of the source. */
function children(node: Node): Node[] {
  const out: Node[] = [];
  for (const [field, value] of Object.entries(node)) {
    if (field === 'loc' || field === 'extra' || field === 'errors' || field === 'tokens') continue;
    if (field.endsWith('omments')) continue;
    for (const v of Array.isArray(value) ? value : [value]) if (isNode(v)) out.push(v);
  }
  return out.sort((a, b) => a.start - b.start);
}

const holds = (node: Node, types: ReadonlySet<string>): boolean =>
  types.has(node.type) || children(node).some((c) => holds(c, types));

const unwrap = (node: Node): Node =>
  node.type === 'ParenthesizedExpression' ? unwrap(node.expression as Node) : node;

const isText = (node: Node): boolean => ['StringLiteral', 'TemplateLiteral'].includes(unwrap(node).type);

/** `x`, `this.total`, `sums[i]`: a target that can be named twice without running anything twice. */
function isPlainTarget(node: Node): boolean {
  if (node.type === 'Identifier' || node.type === 'ThisExpression') return true;
  if (node.type !== 'MemberExpression' || !isPlainTarget(node.object as Node)) return false;
  const property = node.property as Node;
  return !node.computed || property.type === 'NumericLiteral' || isPlainTarget(property);
}

const isPlainArgument = (node: Node | undefined): node is Node =>
  (node?.type === 'Identifier' || node?.type === 'MemberExpression') && !holds(node, ONCE);

type Plugins = NonNullable<NonNullable<Parameters<typeof parse>[1]>['plugins']>;

function pluginsFor(file: string): Plugins {
  const extra: Plugins = ['decorators', 'decoratorAutoAccessors'];
  if (/\.[cm]?jsx?$/.test(file)) return ['jsx', ...extra];
  return file.endsWith('x') ? ['typescript', 'jsx', ...extra] : ['typescript', ...extra];
}

/** A pair of brackets that can be left out, waiting for the whole sum it stands in to be written. */
interface LooseBrackets {
  id: number;
  without: string;
}

class Rewriter {
  readonly sites: Site[] = [];
  private readonly source: string;
  private readonly file: string;
  private readonly firstSite: number;
  private readonly lineStarts: number[];
  private readonly plugins: Plugins;
  /** Brackets found so far in the sum being written, and that sum. */
  private sum: { node: Node; found: LooseBrackets[] } | undefined;

  constructor(source: string, file: string, firstSite: number) {
    this.source = source;
    this.file = file;
    this.firstSite = firstSite;
    this.plugins = pluginsFor(file);
    this.lineStarts = [0];
    for (let i = source.indexOf('\n'); i >= 0; i = source.indexOf('\n', i + 1)) this.lineStarts.push(i + 1);
  }

  run(): string {
    let program: Node;
    try {
      const options = { sourceType: 'unambiguous', createParenthesizedExpressions: true } as const;
      program = parse(this.source, { ...options, plugins: this.plugins }).program as unknown as Node;
    } catch (e) {
      throw new SyntaxError(`${this.file} could not be read: ${(e as Error).message}`);
    }
    return this.source.slice(0, program.start) + this.around(program) + this.source.slice(program.end);
  }

  private raw(node: Node): string {
    return this.source.slice(node.start, node.end);
  }

  private add(place: Place, start: number, end: number): number {
    let low = 0;
    let high = this.lineStarts.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if ((this.lineStarts[middle] as number) <= start) low = middle;
      else high = middle - 1;
    }
    const id = this.firstSite + this.sites.length;
    const column = start - (this.lineStarts[low] as number) + 1;
    const text = this.source.slice(start, end);
    this.sites.push({ id, file: this.file, line: low + 1, column, start, end, place, text });
    return id;
  }

  /** Copies a node, rewriting only the given nodes inside it (all of them by default). */
  private around(node: Node, inside: Node[] = children(node)): string {
    let out = '';
    let at = node.start;
    for (const child of inside) {
      if (child.start < at) continue; // `{ a }` lists the same node as key and as value
      out += this.source.slice(at, child.start) + this.go(child);
      at = child.end;
    }
    return out + this.source.slice(at, node.end);
  }

  /** Where an operator stands: after its left side, past spaces and comments. */
  private operatorAfter(left: Node, operator: string): number {
    const { source } = this;
    let i = left.end;
    for (;;) {
      if (source.startsWith('/*', i)) i = source.indexOf('*/', i) + 2;
      else if (source.startsWith('//', i)) i = source.indexOf('\n', i);
      else if (source.startsWith(operator, i)) return i;
      else i++;
    }
  }

  private go(node: Node): string {
    // A sum ends where anything other than an arithmetic sign begins.
    if (node.type === 'BinaryExpression' && PRECEDENCE[node.operator as string]) return this.arithmetic(node);
    const outer = this.sum;
    this.sum = undefined;
    const out = this.other(node);
    this.sum = outer;
    return out;
  }

  private other(node: Node): string {
    if (node.type.startsWith('TS'))
      return TS_WITH_CODE.has(node.type)
        ? this.around(node, node.expression ? [node.expression as Node] : undefined)
        : this.raw(node);
    if (COPIED.has(node.type)) return this.raw(node);
    if (LOOPS.has(node.type)) return this.loop(node);
    switch (node.type) {
      case 'Identifier':
        if (node.name === '$ka')
          throw new SyntaxError(`${this.file} already uses the name $ka, which this tool needs for itself.`);
        return this.around(node);
      case 'NumericLiteral':
        if (numberMistakes(this.raw(node)).length === 0) return this.raw(node);
        return `$ka.n(${this.add('number', node.start, node.end)},${this.raw(node)})`;
      case 'ObjectProperty':
        return this.property(node);
      case 'ObjectMethod':
      case 'ClassMethod':
      case 'ClassProperty':
      case 'ClassAccessorProperty':
        return this.around(
          node,
          children(node).filter((c) => c !== node.key || node.computed),
        );
      case 'UnaryExpression':
        if (node.operator !== '-') return this.around(node);
        return `$ka.u(${this.add('minus', node.start, node.start + 1)},${this.go(node.argument as Node)})`;
      case 'BinaryExpression':
        return this.comparison(node);
      case 'AssignmentExpression':
        return this.assignment(node);
      case 'LogicalExpression':
        return this.logic(node);
      case 'ConditionalExpression': {
        const mark = this.operatorAfter(node.test as Node, '?');
        const id = this.add('cases', mark, mark + 1);
        const [test, yes, no] = [node.test, node.consequent, node.alternate].map((n) => this.go(n as Node));
        return `($ka.t(${id},${test})?${yes}:${no})`;
      }
      case 'CallExpression':
        return this.call(node);
      case 'MemberExpression':
      case 'OptionalMemberExpression':
        return this.member(node);
      default:
        return this.around(node);
    }
  }

  private property(node: Node): string {
    const value = node.value as Node;
    if (!node.shorthand) return this.around(node, node.computed ? undefined : [value]);
    // `{ a = 5 }`: only the default is code.
    return value.type === 'AssignmentPattern' ? this.around(node, [value.right as Node]) : this.raw(node);
  }

  private loop(node: Node): string {
    const body = node.body as Node;
    let out = '';
    let at = node.start;
    for (const child of children(node)) {
      out += this.source.slice(at, child.start);
      const inner = this.go(child);
      if (child !== body) out += inner;
      else out += body.type === 'BlockStatement' ? `{$ka.g();${inner.slice(1)}` : `{$ka.g();${inner}}`;
      at = child.end;
    }
    return out + this.source.slice(at, node.end);
  }

  private arithmetic(node: Node): string {
    const left = node.left as Node;
    const right = node.right as Node;
    const operator = node.operator as string;
    const outermost = !this.sum;
    this.sum ??= { node, found: [] };
    const { sum } = this;
    let out: string;
    if (isText(left) || isText(right)) {
      out = this.around(node);
    } else {
      const brackets = this.looseBrackets(node);
      if (brackets) sum.found.push(brackets);
      const at = this.operatorAfter(left, operator);
      const id = this.add('arithmetic', at, at + operator.length);
      out = `$ka.b(${id},"${operator}",${this.go(left)},${this.go(right)})`;
    }
    if (!outermost) return out;
    this.sum = undefined;
    return sum.found.reduce((rest, b) => `($ka.s(${b.id})?(${b.without}):${rest})`, out);
  }

  /**
   * Finds one pair of brackets beside an operator whose loss would change the order of working, and writes the whole
   * sum without it. The whole sum, because in `d - (a + b) * c` the loss also changes what is taken from d.
   */
  private looseBrackets(node: Node): LooseBrackets | undefined {
    const operator = node.operator as string;
    const outer = PRECEDENCE[operator] as number;
    const signInside = (side: Node) => {
      // Doubled brackets are left alone: losing one pair of two changes nothing.
      const inner = side.type === 'ParenthesizedExpression' ? (side.expression as Node) : undefined;
      return inner?.type === 'BinaryExpression' ? (inner.operator as string) : '';
    };
    const [l, r] = [signInside(node.left as Node), signInside(node.right as Node)];
    const matters = (sign: string, equalMatters: boolean) => {
      const inner = PRECEDENCE[sign] ?? 9;
      return outer > inner || (outer === inner && equalMatters);
    };
    let side: Node;
    if (matters(l, operator === '**')) side = node.left as Node;
    else if (matters(r, operator === '-' || operator === '/')) side = node.right as Node;
    else return undefined;

    const whole = (this.sum as { node: Node }).node;
    if (holds(whole, ONCE)) return undefined;
    const { source } = this;
    // Spaces instead of brackets, so that `a -(-b)` does not become `a --b`.
    const without = [
      source.slice(whole.start, side.start),
      source.slice(side.start + 1, side.end - 1),
      source.slice(side.end, whole.end),
    ].join(' ');
    try {
      parseExpression(without, { plugins: this.plugins });
    } catch {
      return undefined;
    }
    return { id: this.add('brackets', side.start, side.end), without };
  }

  private comparison(node: Node): string {
    const left = node.left as Node;
    const right = node.right as Node;
    const operator = node.operator as string;
    if (!COMPARE.has(operator) || isText(left) || isText(right)) return this.around(node);
    const at = this.operatorAfter(left, operator);
    const id = this.add('compare', at, at + operator.length);
    return `$ka.b(${id},"${operator}",${this.go(left)},${this.go(right)})`;
  }

  private assignment(node: Node): string {
    const left = node.left as Node;
    const right = node.right as Node;
    const written = node.operator as string;
    const operator = written.slice(0, -1);
    if (!PRECEDENCE[operator] || !isPlainTarget(left) || isText(right)) return this.around(node);
    const at = this.operatorAfter(left, written);
    const id = this.add('arithmetic', at, at + written.length);
    const target = this.go(left);
    return `${target}=$ka.b(${id},"${operator}",${target},${this.go(right)})`;
  }

  private logic(node: Node): string {
    const operator = node.operator as string;
    if (operator === '??' || holds(node, PAUSES)) return this.around(node);
    const at = this.operatorAfter(node.left as Node, operator);
    const id = this.add('logic', at, at + 2);
    const [left, right] = [node.left, node.right].map((n) => this.go(n as Node));
    return `$ka.l(${id},"${operator}",()=>(${left}),()=>(${right}))`;
  }

  private call(node: Node): string {
    const callee = node.callee as Node;
    const args = node.arguments as Node[];
    const written = () => args.map((a) => this.go(a)).join(',');
    if (
      callee.type === 'MemberExpression' &&
      !callee.computed &&
      this.raw(callee.object as Node) === 'Math'
    ) {
      const name = (callee.property as Node).name as string;
      const { start, end } = callee.property as Node;
      if (FUNCTION_SLIPS[name]) return `$ka.m(${this.add('math', start, end)},"${name}")(${written()})`;
      if (args.length > 0 && !holds(args[0] as Node, new Set(['SpreadElement']))) {
        const callIt = (inside: string) => `Math.${name}(${inside})`;
        if (ANGLE_IN.has(name)) return callIt(`$ka.k(${this.add('angle-in', start, end)},${written()})`);
        if (ANGLE_OUT.has(name)) return `$ka.k(${this.add('angle-out', start, end)},${callIt(written())})`;
      }
    }
    const [a, b] = args;
    if (callee.type !== 'Import' && isPlainArgument(a) && isPlainArgument(b) && this.raw(a) !== this.raw(b)) {
      const id = this.add('arguments', a.start, b.end);
      return `${this.go(callee)}(...$ka.w(${id},[${written()}]))`;
    }
    return this.around(node);
  }

  private member(node: Node): string {
    const object = node.object as Node;
    const property = node.property as Node;
    if (!node.computed) return this.around(node, [object]);
    if (!['Identifier', 'MemberExpression', 'CallExpression'].includes(unwrap(property).type))
      return this.around(node);
    const id = this.add('index', property.start, property.end);
    return `${this.go(object)}${node.optional ? '?.' : ''}[$ka.i(${id},${this.go(property)})]`;
  }
}

/**
 * Rewrites one source file (TypeScript or JavaScript). `code` still holds its type annotations: compile it as you would
 * the original. When several files share one switch, pass the number of places found so far as `firstSite`.
 */
export function instrument(source: string, file: string, firstSite = 0): { code: string; sites: Site[] } {
  const rewriter = new Rewriter(source, file, firstSite);
  const code = rewriter.run();
  return { code, sites: rewriter.sites };
}
