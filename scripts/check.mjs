import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const base = path.resolve('public');
const html = fs.readFileSync(path.join(base, 'invitation.html'), 'utf8');
for (const [i,m] of [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].entries()) {
  new vm.Script(m[1], { filename: `invitation-script-${i}.js` });
}
const paths = [...html.matchAll(/(?:src|href)=["'](\/[^"']+)["']|url\(["']?(\/[^)"']+)["']?\)/g)].map(m=>m[1]||m[2]);
for (const file of paths) assert.ok(fs.existsSync(path.join(base, file)), `Missing local asset: ${file}`);
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate ID');
for (const x of ['data-language="te"','data-language="en"','potti-sreeramulu-regular.otf','kid-srija.webp','kid-saikiran.webp','2026-12-27T12:00:00+05:30','Gopanpally','https://maps.app.goo.gl/w9qmkdycwDjFvJea8']) assert.ok(html.includes(x), x);
assert.ok(html.indexOf('class="kid k-bride"') < html.indexOf('class="kid k-groom"'));
const css=fs.readFileSync(path.join(base,'fonts/original.css'),'utf8');
for(const m of css.matchAll(/url\("([^"]+)"\)/g)) assert.ok(fs.existsSync(path.resolve(base,'fonts',m[1])), `Missing font: ${m[1]}`);
console.log('All inline JavaScript parses; required assets, locale buttons, dates, image order, IDs, and local font files validated.');
