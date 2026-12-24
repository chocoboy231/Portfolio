// Prints /resume to public/denber-de-vega-resume.pdf with Chrome or Edge (Windows).
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { preview } from 'astro';

const browser = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if (!browser) throw new Error('Chrome or Edge was not found.');
const out = resolve('public/denber-de-vega-resume.pdf');
const profile = mkdtempSync(join(tmpdir(), 'resume-'));
const started = Date.now();
const server = await preview({ server: { port: 4399 }, logLevel: 'error' });
try {
  await new Promise((ok, fail) => execFile(browser, ['--headless=new', '--disable-gpu', `--user-data-dir=${profile}`, '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${out}`, `http://localhost:${server.port}/resume`], (e) => (e ? fail(e) : ok())));
  if (!existsSync(out) || statSync(out).mtimeMs < started) throw new Error('The PDF was not written.');
  console.log('Wrote', out);
} finally {
  await server.stop();
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
