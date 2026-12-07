import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// A fixed node budget makes output independent of machine speed and wall-clock timing.
const NODES_PER_CUBE = 5_000_000;
initTables();
for (const id of readdirSync(I).filter(x => /^i\d{3}$/.test(x)).sort()) {
  const facelets = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (!cube) throw new Error(`${id}/cube.txt is not a valid cube`);
  const { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE });
  if (!moves) throw new Error(`No solution found for ${id} within fixed search budget`);
  const dir = join(O, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), moves.map(moveName).join(' ') + '\n', 'utf8');
}
