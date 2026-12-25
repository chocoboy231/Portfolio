/** @typedef {{ number: string, name: string, branch: string, email: string }} Student */

export const branches = ['BSIT', 'BSCS', 'BSCE', 'BSECE'];

/**
 * The rules for adding and editing. An empty list means the student can be saved.
 * @param {Student} student
 * @param {Student[]} others every other student in the list
 */
export function checkStudent(student, others) {
  const errors = [];
  if (!student.number) errors.push('Student number is required.');
  if (!student.name) errors.push('Full name is required.');
  if (!branches.includes(student.branch)) errors.push('Branch is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) errors.push('A valid email is required.');
  const same = (key) => others.some((o) => o[key].toLowerCase() === student[key].toLowerCase());
  if (!errors.length && (same('number') || same('email'))) errors.push('A record with that student number or email already exists.');
  return errors;
}
