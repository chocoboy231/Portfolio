/**
 * Give each block a random [day, period] so that none overlap.
 * Pass lengths longest first, so the small blocks fill what is left.
 * @param {number[]} lengths
 * @param {number} days
 * @param {number} periods
 * @returns {[number, number][]}
 */
export function place(lengths, days, periods) {
  const taken = new Set();
  return lengths.map((length) => {
    const cells = (d, p) => Array.from({ length }, (_, i) => `${d},${p + i}`);
    const free = [];
    for (let d = 0; d < days; d++)
      for (let p = 0; p + length <= periods; p++)
        if (cells(d, p).every((c) => !taken.has(c))) free.push([d, p]);
    if (!free.length) throw new Error('No free spot left in the timetable');
    const spot = free[Math.floor(Math.random() * free.length)];
    cells(...spot).forEach((c) => taken.add(c));
    return spot;
  });
}
