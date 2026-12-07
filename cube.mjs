// The 3x3x3 cube of rubiks-cube-solver-01: make.fun's cubie model, ported from cubejs 1.3.2's src/cube.coffee (MIT,
// "Copyright (c) 2013-2017 Petri Lehtinen <petri@digip.org>", "Copyright (c) 2018 Ludovic Fernandez"), the face turns
// only. Pure: it reads nothing but its arguments. The generator, the checker and the kit's solvers share it.
//
// The facelet string (cube.txt) is Kociemba's: 54 letters, the faces in the order U, R, F, D, L, B, nine facelets
// each, read row by row as the face is seen from outside the cube with U up for R, F, L and B, F at the bottom of U's
// picture and F at the top of D's. Each letter names the face whose centre colour the facelet has, so the solved cube
// is UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB. The net, facelet numbers 1 to 9 a face:
//
//              U1 U2 U3
//              U4 U5 U6
//              U7 U8 U9
//    L1 L2 L3  F1 F2 F3  R1 R2 R3  B1 B2 B3
//    L4 L5 L6  F4 F5 F6  R4 R5 R6  B4 B5 B6
//    L7 L8 L9  F7 F8 F9  R7 R8 R9  B7 B8 B9
//              D1 D2 D3
//              D4 D5 D6
//              D7 D8 D9

export const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
export const BASIC = Array.from({ length: 18 }, (_, m) => [((m / 3) | 0), m % 3]);
export const CORNER_FACELET = [
  [8, 9, 20], [6, 18, 38], [0, 36, 47], [2, 45, 11],
  [29, 26, 15], [27, 44, 24], [33, 53, 42], [35, 17, 51],
];
export const EDGE_FACELET = [
  [5, 10], [7, 19], [3, 37], [1, 46], [32, 16], [28, 25],
  [30, 43], [34, 52], [23, 12], [21, 41], [50, 39], [48, 14],
];
export const CORNER_COLOR = [
  ['U','R','F'], ['U','F','L'], ['U','L','B'], ['U','B','R'],
  ['D','F','R'], ['D','L','F'], ['D','B','L'], ['D','R','B'],
];
export const EDGE_COLOR = [
  ['U','R'], ['U','F'], ['U','L'], ['U','B'], ['D','R'], ['D','F'],
  ['D','L'], ['D','B'], ['F','R'], ['F','L'], ['B','L'], ['B','R'],
];
const cornerMul = [
  [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],
  [[4,2],[1,0],[2,0],[0,1],[7,1],[5,0],[6,0],[3,2]],
  [[1,1],[5,2],[2,0],[3,0],[0,2],[4,1],[6,0],[7,0]],
  [[0,0],[1,0],[2,0],[3,0],[5,0],[6,0],[7,0],[4,0]],
  [[0,0],[2,1],[6,2],[3,0],[4,0],[1,2],[5,1],[7,0]],
  [[3,1],[0,2],[2,0],[7,2],[4,0],[5,0],[6,0],[1,1]],
];
const edgeMul = [
  [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0]],
  [[8,0],[1,0],[2,0],[3,0],[11,0],[5,0],[6,0],[7,0],[4,0],[9,0],[10,0],[0,0]],
  [[0,0],[9,1],[2,0],[3,0],[4,0],[8,1],[6,0],[7,0],[1,1],[5,1],[10,0],[11,0]],
  [[0,0],[1,0],[2,0],[3,0],[5,0],[6,0],[7,0],[4,0],[8,0],[9,0],[10,0],[11,0]],
  [[0,0],[1,0],[6,0],[3,0],[4,0],[5,0],[10,0],[7,0],[8,0],[2,0],[9,0],[11,0]],
  [[0,0],[1,0],[2,0],[11,1],[4,0],[5,0],[6,0],[10,1],[8,0],[9,0],[3,1],[7,1]],
];
// ...
