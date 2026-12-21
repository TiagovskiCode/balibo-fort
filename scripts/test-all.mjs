// test-all.mjs — corre as partes independentes em paralelo sobre dist/ já gerado e junta os resultados.
import { spawn } from 'node:child_process';
const jobs = [['test.mjs'], ['check-links.mjs'], ['test-browser.mjs', 'layout'], ['test-browser.mjs', 'ui'], ['test-browser.mjs', 'journeys'], ['test-browser.mjs', 'a11y']];
const run = ([f, ...a]) => new Promise((res) => { let out = ''; const p = spawn(process.execPath, [`scripts/${f}`, ...a]); p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; }); p.on('close', (code) => res({ name: [f, ...a].join(' '), code, out })); });
const rs = await Promise.all(jobs.map(run));
rs.push(await run(['test-browser.mjs', 'intro'])); // mede tempos: corre sozinha, sem outros navegadores a competir
for (const r of rs) console.log(`\n=== ${r.name} ${r.code ? 'FALHOU' : 'ok'} ===\n${process.argv.includes('-v') ? r.out : r.out.split('\n').filter((l) => /✗|passaram|falha|OK|\d+\/\d+/i.test(l)).join('\n')}`);
process.exit(rs.some((r) => r.code) ? 1 : 0);
