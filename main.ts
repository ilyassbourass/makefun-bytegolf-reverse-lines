import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const file of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, file));
  const rows = readFileSync(path, 'utf8')
    .split('\n')
    .map((row) => Array.from(row).reverse().join(''));
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(path, '.in') + '.out'), rows.join('\n') + (rows.pop() && '\n'));
}