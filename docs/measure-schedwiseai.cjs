// One teacher loses a whole day: classes moved by update vs by full regeneration.
global.window = global; require(require('path').resolve(process.argv[2]));
const E = window.SchedEngine, from = +process.argv[3], to = +process.argv[4];
const slots = E.buildTimeSlots(), diff = (a, b) => a.filter((g, i) => ['facultyId','roomId','slotId'].some(k => g[k] !== b[i][k])).length;
const out = { sets: 0, classes: 0, affected: 0, moved: 0, regen: 0, badUpdate: 0, skipped: 0 };
const end = Date.now() + 50000;
for (let s = from; s < to && Date.now() < end; s++) {
  const d = E.generateSyntheticData(null, null, null, s), F = d.faculty, R = d.rooms, C = d.sections;
  const base = E.runGA(F, R, C, slots).genes;
  const day = {}; base.forEach(g => { const t = slots.find(x => x.id === g.slotId); const k = g.facultyId + '|' + t.day; day[k] = (day[k] || 0) + 1; });
  const [fid, dd] = Object.entries(day).sort((a, b) => b[1] - a[1])[0][0].split('|');
  const blocked = slots.filter(t => String(t.day) === dd).map(t => t.id);
  const F2 = F.map(f => String(f.id) === fid ? { ...f, unavailableSlotIds: [...(f.unavailableSlotIds || []), ...blocked] } : f);
  const hit = E.findConflictingIndices(F2, R, C, slots, base), n = hit.size ?? hit.length;
  if (!n) { out.skipped++; continue; }
  const u = E.repairSchedule(F2, R, C, slots, base), g = E.runGA(F2, R, C, slots);
  out.sets++; out.classes += C.length; out.affected += n; out.moved += diff(base, u.genes); out.regen += diff(base, g.genes);
  if (!u.feasible) out.badUpdate++;
}
console.log(JSON.stringify(out));
