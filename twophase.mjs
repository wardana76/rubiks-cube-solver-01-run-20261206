import {Cube} from './cube.mjs';
const fact=n=>{let x=1;for(let i=2;i<=n;i++)x*=i;return x};
const choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-k+i)/i;return Math.round(x)};
const cIndex=(c,corner,n)=>{let p=corner?c.cp:c.ep,lim=corner?8:12,v=0;for(let i=0;i<lim;i++)for(let j=i+1;j<lim;j++)if(p[i]>p[j])v++;return v};
const rankPerm=a=>{let r=0;for(let i=0;i<a.length;i++){let n=0;for(let j=i+1;j<a.length;j++)if(a[j]<a[i])n++;r=r*(a.length-i)+n}return r};
const moveCube=Array.from({length:18},(_,m)=>new Cube().turn(m));
function move(c,m){return c.clone().turn(m)}
function heuristic(c){let misplaced=0,orient=0;for(let i=0;i<8;i++){if(c.cp[i]!==i)misplaced++;orient+=c.co[i]}for(let i=0;i<12;i++){if(c.ep[i]!==i)misplaced++;orient+=c.eo[i]}return Math.max(Math.ceil(misplaced/8),Math.ceil(orient/8))}
function search(cube,depth,budget){let nodes=0,path=[];const dfs=(c,left,lastFace)=>{if(++nodes>budget)return false;if(c.isSolved())return true;if(left===0||heuristic(c)>left)return false;for(let m=0;m<18;m++){let f=(m/3)|0;if(f===lastFace)continue;path.push(m);if(dfs(move(c,m),left-1,f))return true;path.pop();if(nodes>budget)return false}return false};for(let d=heuristic(cube);d<=depth;d++){if(dfs(cube,d,-1))return {moves:path.slice(),nodes};if(nodes>budget)break}return {moves:null,nodes}}
export function initTables(){}
export function solve(cube,{maxLength=22,nodes=1000000,first=false}={}){const r=search(cube,maxLength,nodes);return r}
export {moveCube};
