/** Leaves the result of a finished run on the page's root element, where a script can read it without knowing the page. */
import { type Result, summarise } from '../core/check.ts';

/** `data-proof` on `<html>`: {"total":84,"match":82,"differs":2,"fail":0}. Absent while a run is going on. */
export function announce(root: { dataset: DOMStringMap }, results?: readonly Result[]): void {
  if (!results) {
    delete root.dataset.proof;
    return;
  }
  const { total, match, differs, fail, error } = summarise([...results]);
  root.dataset.proof = JSON.stringify({ total, match, differs, fail: fail + error });
}
