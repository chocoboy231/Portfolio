/** @typedef {[day: number, period: number]} Spot */

/** @returns {string[]} */
const cells = ([d, p], length) => Array.from({ length }, (_, i) => `${d},${p + i}`);

/** Every [day, period] where a block of this length fits without touching a taken cell.
 * @returns {Spot[]} */
function freeSpots(length, taken, days, periods) {
  /** @type {Spot[]} */
  const free = [];
  for (let d = 0; d < days; d++)
    for (let p = 0; p + length <= periods; p++)
      if (cells([d, p], length).every((c) => !taken.has(c))) free.push([d, p]);
  return free;
}

/**
 * Give each block a random [day, period] so that none overlap.
 * Pass lengths longest first, so the small blocks fill what is left.
 * @param {number[]} lengths
 * @param {number} days
 * @param {number} periods
 * @returns {Spot[]}
 */
export function place(lengths, days, periods) {
  const taken = new Set();
  return lengths.map((length) => {
    const free = freeSpots(length, taken, days, periods);
    if (!free.length) throw new Error('No free spot left in the timetable');
    const spot = free[Math.floor(Math.random() * free.length)];
    cells(spot, length).forEach((c) => taken.add(c));
    return spot;
  });
}

/**
 * Put one block on a spot. Only the blocks in its way move, each to the nearest free spot.
 * Lengths are longest first, as in place(). Returns null if something would have nowhere to go.
 * @param {Spot[]} spots
 * @param {number[]} lengths
 * @param {number} moving
 * @param {Spot} target
 * @param {number} days
 * @param {number} periods
 * @returns {Spot[] | null}
 */
export function drop(spots, lengths, moving, target, days, periods) {
  const next = [...spots];
  next[moving] = target;
  const taken = new Set(cells(target, lengths[moving]));
  const others = spots.map((_, i) => i).filter((i) => i !== moving);
  const inTheWay = others.filter((i) => cells(spots[i], lengths[i]).some((c) => taken.has(c)));
  for (const i of others) if (!inTheWay.includes(i)) cells(spots[i], lengths[i]).forEach((c) => taken.add(c));
  for (const i of inTheWay) {
    const distance = ([d, p]) => Math.abs(d - spots[i][0]) + Math.abs(p - spots[i][1]);
    const [nearest] = freeSpots(lengths[i], taken, days, periods).sort((a, b) => distance(a) - distance(b));
    if (!nearest) return null;
    next[i] = nearest;
    cells(nearest, lengths[i]).forEach((c) => taken.add(c));
  }
  return next;
}
