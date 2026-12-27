import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const filePath = resolve(join(INPUT, name));
  const lines = readFileSync(filePath, 'utf8')
    .split('\n')
    .map((line) => Array.from(line).reverse().join(''));
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(filePath, '.in') + '.out'), lines.join('\n') + (lines.pop() && '\n'));
}