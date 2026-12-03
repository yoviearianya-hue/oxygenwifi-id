import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [, , envFile, cmd, ...args] = process.argv;

if (!envFile || !cmd) {
  console.error('Usage: node scripts/run-env.mjs <envFile> <command> [...args]');
  process.exit(1);
}

const fullEnvPath = path.resolve(process.cwd(), envFile);
const loadedEnv = { ...process.env };

if (fs.existsSync(fullEnvPath)) {
  const lines = fs.readFileSync(fullEnvPath, 'utf-8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    const val = line.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    loadedEnv[key] = val;
  }
}

let executable = cmd;
let finalArgs = args;

if (cmd === 'next') {
  executable = process.execPath;
  const nextCli = path.resolve(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
  finalArgs = [nextCli, ...args];
}

const child = spawn(executable, finalArgs, {
  stdio: 'inherit',
  env: loadedEnv,
  shell: false,
});

child.on('exit', (code) => {
  process.exit(code ?? 0);
});
