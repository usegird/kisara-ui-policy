// Builds KisaraUI from the public source at the version in source.json, with the settings in deployment/.
// Usage: node build.mjs app | gateway
import { execFileSync, execSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const TARGETS = {
  app: { script: 'build', output: 'dist' },
  gateway: { script: 'build:gateway', output: 'dist-gateway' },
};

const root = import.meta.dirname;
const target = TARGETS[process.argv[2]];
if (target === undefined) throw new Error('Usage: node build.mjs app | gateway');

const { repository, tag, commit } = JSON.parse(readFileSync(join(root, 'source.json'), 'utf8'));
if (!/^v\d+\.\d+\.\d+$/.test(tag ?? '')) throw new Error('source.json: tag is not set');
if (!/^[0-9a-f]{40}$/.test(commit ?? '')) throw new Error('source.json: commit is not set');

const source = join(root, '.source');
rmSync(source, { recursive: true, force: true });
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
git('clone', '--quiet', '--depth', '1', '--branch', tag, repository, source);

// A tag can be moved, so check that it still points to the commit that was reviewed.
const actual = git('-C', source, 'rev-parse', 'HEAD');
if (actual !== commit) throw new Error(`${tag} is ${actual}, but source.json expects ${commit}`);

const run = (command) =>
  execSync(command, {
    cwd: source,
    stdio: 'inherit',
    env: { ...process.env, KISARA_DEPLOYMENT: join(root, 'deployment') },
  });
run('pnpm install --frozen-lockfile');
run(`pnpm ${target.script}`);

const output = join(root, target.output);
rmSync(output, { recursive: true, force: true });
cpSync(join(source, target.output), output, { recursive: true });
if (process.argv[2] === 'app') {
  cpSync(join(root, 'deployment/announcements.json'), join(output, 'announcements.json'));
}
console.log(`Built ${tag} (${commit.slice(0, 12)}) into ${target.output}`);
