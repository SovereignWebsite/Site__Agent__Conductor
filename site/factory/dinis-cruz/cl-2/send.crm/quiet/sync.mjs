// sgit for the CRM vault, with nothing of its output on the screen: it names files. Prints one line of our own.
// Usage: node sync.mjs new <new folder> <server>     makes an empty vault on this machine only: no token, and nothing is sent until save
//        node sync.mjs clone <new folder> <file with the vault key> <server>    node sync.mjs pull|save <folder>
// The vault key goes to sgit through a pipe, so it is in no list of programs. save = commit and push, with a message that says nothing.
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
const say = (w, code = 0) => { process.stdout.write(w + '\n'); process.exit(code); }, SGIT = process.env.SGIT || 'sgit';
const run = (args, o = {}) => spawnSync(SGIT, args, { stdio: ['pipe', 'pipe', 'pipe'], timeout: 100_000, maxBuffer: 1e8, ...o }).status === 0;
const [what, folder, keyFile, server] = process.argv.slice(2);
if (!['new', 'clone', 'pull', 'save'].includes(what) || !folder) say('Usage: node sync.mjs new <new folder> <server> | clone <new folder> <key file> <server> | pull <folder> | save <folder>', 1);
const at = resolve(folder);
if (what === 'new') {
  if (existsSync(at)) say('That folder is there already.', 1);
  if (!/^https:\/\/[a-z0-9.-]+$/.test(keyFile ?? '')) say('The server has to be an https address.', 1);
  say(...(run(['create', '--no-push', '--base-url', keyFile, basename(at)], { cwd: dirname(at) }) && existsSync(join(at, '.sg_vault')) ? ['made here, and not sent'] : ['The vault was not made. What sgit said is not printed.', 1]));
}
if (what === 'clone') {
  if (existsSync(at)) say('That folder is there already.', 1);
  if (!/^https:\/\/[a-z0-9.-]+$/.test(server ?? '')) say('The server has to be an https address.', 1);
  let key; try { key = readFileSync(keyFile, 'utf8').trim(); if (!key) throw 0; } catch { say('There is no vault key in that place.', 1); }
  say(...(run(['clone', '--base-url', server, '-', at], { input: key + '\n' }) && existsSync(join(at, '.sg_vault')) ? ['cloned'] : ['The clone did not work. What sgit said is not printed.', 1]));
}
if (!existsSync(join(at, '.sg_vault'))) say('There is no vault in that place.', 1);
if (what === 'pull') say(...(run(['pull'], { cwd: at }) ? ['pulled'] : ['The pull did not work. What sgit said is not printed.', 1]));
if (!run(['commit', 'update'], { cwd: at })) say('The commit did not work, or nothing was new.', 1);
say(...(run(['push'], { cwd: at }) ? ['saved'] : ['Committed here, but the push did not work.', 1]));
