import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const lines = readFileSync(path, 'utf8').split('\n').map((line) => [...line].reverse().join(''));
  writeFileSync(join(dirname(INPUT), 'output', basename(path, '.in') + '.out'), lines.join('\n') + (lines.pop() && '\n'));
}
