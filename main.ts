import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = join(INPUT, name);
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .map((line) => Array.from(line).reverse().join(''));
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(name, '.in') + '.out'), lines.join('\n') + (lines.pop() && '\n'));
}