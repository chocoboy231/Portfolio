/** @typedef {[day: number, period: number]} Slot */

/**
 * Move every class that isn't kept to a random free slot that breaks no rule.
 * @param {Slot[]} current
 * @param {{ days: number, periods: number, keep: (i: number) => boolean, breaks: (i: number, slot: Slot) => boolean }} rules
 * @returns {Slot[]}
 */
export function reschedule(current, { days, periods, keep, breaks }) {
  const taken = new Set(current.filter((_, i) => keep(i)).map(String));
  /** @type {Slot[]} */
  const all = Array.from({ length: days * periods }, (_, i) => [Math.floor(i / periods), i % periods]);
  const next = [...current];
  const options = (i) => all.filter((s) => !taken.has(String(s)) && !breaks(i, s));
  // Fewest options first, so a restricted class isn't left without a slot
  const order = current.map((_, i) => i).filter((i) => !keep(i)).sort((a, b) => options(a).length - options(b).length);
  for (const i of order) {
    const free = options(i);
    if (!free.length) throw new Error('No free slot left');
    next[i] = free[Math.floor(Math.random() * free.length)];
    taken.add(String(next[i]));
  }
  return next;
}
