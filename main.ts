import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const name of existsSync(INPUT_DIR) ? readdirSync(INPUT_DIR).sort() : []) {
  const path = resolve(join(INPUT_DIR, name));
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .map((line) => Array.from(line).reverse().join(''));
  const outputPath = join(OUTPUT_DIR, basename(path, '.in') + '.out');
  writeFileSync(outputPath, lines.join('\n') + (lines.pop() && '\n'));
}