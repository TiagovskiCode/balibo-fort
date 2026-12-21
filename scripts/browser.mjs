// browser.mjs — arranca o Microsoft Edge/Chrome já instalado no sistema via playwright-core (sem descarregar browsers).
import { chromium, firefox } from 'playwright-core';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function findBrowser() {
  if (process.env.BROWSER_PATH && existsSync(process.env.BROWSER_PATH)) return process.env.BROWSER_PATH;
  const cands = [];
  for (const base of ['C:/Program Files (x86)/Microsoft/EdgeCore', 'C:/Program Files/Microsoft/EdgeCore']) {
    if (existsSync(base)) for (const v of readdirSync(base)) cands.push(join(base, v, 'msedge.exe'));
  }
  cands.push('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', '/opt/pw-browsers/chromium');
  const found = cands.find(existsSync);
  if (!found) throw new Error('Nenhum Edge/Chrome encontrado. Defina BROWSER_PATH.');
  return found;
}
// BROWSER=firefox usa o Firefox do Playwright instalado só no projeto (.browsers/, ver docs/QA_REPORT.md)
export const launch = () => {
  if (process.env.BROWSER === 'firefox') {
    // definir antes: PLAYWRIGHT_BROWSERS_PATH=./.browsers (o Playwright lê a variável ao importar)
    return firefox.launch({ headless: true });
  }
  return chromium.launch({ executablePath: findBrowser(), headless: true });
};
export const sizes = { desktop: { width: 1440, height: 900 }, tablet: { width: 820, height: 1180 }, mobile: { width: 390, height: 844 } };
