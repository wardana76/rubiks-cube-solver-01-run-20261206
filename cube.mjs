// The 3x3x3 cube of rubiks-cube-solver-01: make.fun's cubie model, ported from cubejs 1.3.2's src/cube.coffee (MIT,
// "Copyright (c) 2013-2017 Petri Lehtinen <petri@digip.org>", "Copyright (c) 2018 Ludovic Fernandez"), the face turns
// only. Pure: it reads nothing but its arguments. The generator, the checker and the kit's solvers share it.

export const FACES = 'URFDLB';
const CORNER_FACELET = [[8,9,20],[6,18,38],[0,36,47],[2,45,11],[29,26,15],[27,44,24],[33,53,42],[35,17,51]];
const EDGE_FACELET = [[5,10],[7,19],[3,37],[1,46],[32,16],[28,25],[30,43],[34,52],[23,12],[21,41],[50,39],[48,14]];
const CORNER_COLOR = ['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const EDGE_COLOR = ['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
const cornerMul = [
[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]],[[4,2],[1,0],[2,0],[0,1],[7,1],[5,0],[6,0],[3,2]],[[1,1],[5,2],[2,0],[3,0],[0,2],[4,1],[6,0],[7,0]],[[0,0],[1,0],[2,0],[3,0],[5,0],[6,0],[7,0],[4,0]],[[0,0],[2,1],[6,2],[3,0],[4,0],[1,2],[5,1],[7,0]],[[3,1],[0,2],[2,0],[7,2],[4,0],[5,0],[6,0],[1,1]]];
const edgeMul = [
[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0]],[[8,0],[1,0],[2,0],[3,0],[11,0],[5,0],[6,0],[7,0],[4,0],[9,0],[10,0],[0,0]],[[0,0],[9,1],[2,0],[3,0],[4,0],[8,1],[6,0],[7,0],[1,1],[5,1],[10,0],[11,0]],[[0,0],[1,0],[2,0],[3,0],[5,0],[6,0],[7,0],[4,0],[8,0],[9,0],[10,0],[11,0]],[[0,0],[1,0],[6,0],[3,0],[4,0],[5,0],[10,0],[7,0],[8,0],[2,0],[9,0],[11,0]],[[0,0],[1,0],[2,0],[11,1],[4,0],[5,0],[6,0],[10,1],[8,0],[9,0],[3,1],[7,1]]];
export const BASIC=cornerMul.map((c,f)=>({cp:c.map(x=>x[0]),co:c.map(x=>x[1]),ep:edgeMul[f].map(x=>x[0]),eo:edgeMul[f].map(x=>x[1])}));
export class Cube {
constructor(o){this.cp=o?o.cp.slice():[0,1,2,3,4,5,6,7];this.co=o?o.co.slice():[0,0,0,0,0,0,0,0];this.ep=o?o.ep.slice():[0,1,2,3,4,5,6,7,8,9,10,11];this.eo=o?o.eo.slice():Array(12).fill(0)}
cornerMultiply(m){const cp=[],co=[];for(let to=0;to<8;to++){const from=m.cp[to];cp[to]=this.cp[from];co[to]=(this.co[from]+m.co[to])%3}this.cp=cp;this.co=co;return this}
edgeMultiply(m){const ep=[],eo=[];for(let to=0;to<12;to++){const from=m.ep[to];ep[to]=this.ep[from];eo[to]=(this.eo[from]+m.eo[to])%2}this.ep=ep;this.eo=eo;return this}
turn(m){const face=BASIC[Math.floor(m/3)];for(let k=0;k<=m%3;k++)this.cornerMultiply(face).edgeMultiply(face);return this}
apply(ms){for(const m of ms)this.turn(m);return this}
isSolved(){return this.cp.every((x,i)=>x===i)&&this.co.every(x=>x===0)&&this.ep.every((x,i)=>x===i)&&this.eo.every(x=>x===0)}
toFacelets(){const out=Array(54);for(let i=0;i<6;i++)out[9*i+4]=FACES[i];for(let i=0;i<8;i++)for(let n=0;n<3;n++)out[CORNER_FACELET[i][(n+this.co[i])%3]]=CORNER_COLOR[this.cp[i]][n];for(let i=0;i<12;i++)for(let n=0;n<2;n++)out[EDGE_FACELET[i][(n+this.eo[i])%2]]=EDGE_COLOR[this.ep[i]][n];return out.join('')}
static fromFacelets(s){if(typeof s!=='string'||!/^[URFDLB]{54}$/.test(s))return null;for(let i=0;i<6;i++)if(s[9*i+4]!==FACES[i])return null;const c=new Cube(),seenC=new Set();for(let i=0;i<8;i++){let ori=0;while(ori<3&&s[CORNER_FACELET[i][ori]]!=='U'&&s[CORNER_FACELET[i][ori]]!=='D')ori++;if(ori===3)return null;const a=s[CORNER_FACELET[i][ori]],b=s[CORNER_FACELET[i][(ori+1)%3]],d=s[CORNER_FACELET[i][(ori+2)%3]],j=CORNER_COLOR.findIndex(v=>v[0]===a&&v[1]===b&&v[2]===d);if(j<0||seenC.has(j))return null;seenC.add(j);c.cp[i]=j;c.co[i]=ori}const seenE=new Set();for(let i=0;i<12;i++){const a=s[EDGE_FACELET[i][0]],b=s[EDGE_FACELET[i][1]];let j=EDGE_COLOR.findIndex(v=>v===a+b),o=0;if(j<0){j=EDGE_COLOR.findIndex(v=>v===b+a);o=1}if(j<0||seenE.has(j))return null;seenE.add(j);c.ep[i]=j;c.eo[i]=o}return c.toFacelets()===s?c:null}}
export const moveName=m=>FACES[Math.floor(m/3)]+['','2',"'"][m%3];
