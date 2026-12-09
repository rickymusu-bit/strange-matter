// Run from this directory: node planet-map-benchmark.mjs
import fs from 'node:fs';
function parseCSV(l){let a=[],v="",q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){v+='"';i++;}else q=!q;}else if(ch===","&&!q){a.push(v);v="";}else v+=ch;}a.push(v);return a;}
function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])}
function planetInput(csv){return [{id:"Sol",xyz:[0,0,0]},...csv.trim().split(/\r?\n/).slice(1).map(parseCSV).filter(a=>a[1]==="planet").map(a=>({id:a[0],xyz:a.slice(2,5).map(Number)}))]}
function makeIndex(objects,delta,maxDie=6){const n=objects.length,a=Array.from({length:n},()=>new Uint8Array(n)),shell=Array.from({length:n},()=>Array.from({length:maxDie},()=>[]));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=dist(objects[i].xyz,objects[j].xyz),k=Math.round(d/1000);if(k>=1&&k<=maxDie&&Math.abs(d-k*1000)<=delta){a[i][j]=a[j][i]=k;shell[i][k-1].push(j);shell[j][k-1].push(i)}}return {a,shell}}
function generate(objects,idx,target,seed){
 const t=Date.now(),random=rng(seed),N=objects.length,{a,shell}=idx,sel=[0],chosen=new Uint8Array(N),degree=Array.from({length:N},()=>new Uint16Array(6));chosen[0]=1;
 const pick=x=>x[Math.floor(random()*x.length)];
 function cost(d,k){return d===0?(k<4?8:5):d>5?2+.35*(d-5):0}
 function add(j){chosen[j]=1;for(const i of sel){const k=a[i][j];if(k){degree[i][k-1]++;degree[j][k-1]++;}}sel.push(j)}
 function candidate(i,k){const pool=shell[i][k].filter(j=>!chosen[j]&&(k<4||sel.some(x=>a[x][j]>0&&a[x][j]<=4)));if(!pool.length)return -1;
  let best=-1,score=-Infinity;const sample=pool.length<=48?pool:[...new Set(Array.from({length:64},()=>pick(pool)))];
  for(const j of sample){const deg=new Uint16Array(6);let v=0;for(const x of sel){const k=a[x][j];if(k){let d=degree[x][k-1];v+=cost(d,k-1)-cost(d+1,k-1);deg[k-1]++}}for(let k=0;k<6;k++)v+=.48*(cost(0,k)-cost(deg[k],k));v+=random()*2;
   if(v>score){best=j;score=v}}
  return best;
 }
 const limit=Math.floor(target*.8);
 for(let head=0;head<sel.length&&sel.length<limit;head++){const i=sel[head];const order=Array.from({length:6},(_,k)=>[random(),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);for(const k of order){if(sel.length>=limit)break;if(degree[i][k]===0){const j=candidate(i,k);if(j>=0)add(j)}}}
 while(sel.length<target){let j=-1;const jobs=[];for(const i of sel)for(let k=0;k<6;k++)jobs.push([degree[i][k]===0?(k<4?0:1):2+degree[i][k],random(),i,k]);jobs.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);for(const [,,i,k] of jobs){j=candidate(i,k);if(j>=0)break}if(j<0)break;add(j)}
 const n=sel.length;
 function connected(ri=-1,repl=-1){const v=new Uint8Array(n),queue=[0];v[0]=1;const get=i=>i===ri?repl:sel[i];for(let h=0;h<queue.length;h++){const i=get(queue[h]);for(let j=0;j<n;j++){if(v[j])continue;const k=a[i][get(j)];if(k>0&&k<=4){v[j]=1;queue.push(j)}}}return queue.length===n}
 function metrics(){let empty4=0,empty6=0,over4=0,over6=0,mean=0,full=0;let shellCounts=Array(6).fill(0);for(const i of sel){let good=true;for(let k=0;k<6;k++){let d=degree[i][k];if(d===0){empty6++;shellCounts[k]++;if(k<4)empty4++;good=false;}if(d>5){over6++;if(k<4)over4++;}mean+=d}full+=+good}
  const hops=new Int16Array(n).fill(-1),q=[0];hops[0]=0;for(let h=0;h<q.length;h++){const i=q[h];for(let j=0;j<n;j++){const k=a[sel[i]][sel[j]];if(hops[j]<0&&k>0&&k<=4){hops[j]=hops[i]+1;q.push(j)}}}
  return {nodes:n,empty4:empty4/(n*4),empty6:empty6/(n*6),over4:over4/(n*4),over6:over6/(n*6),acceptable6:1-(empty6+over6)/(n*6),mean:mean/(n*6),full:full/n,connected4:q.length===n,eligible:sel.filter((j,i)=>hops[i]>=3&&dist(objects[j].xyz,[0,0,0])>=6000).length,maxHops:Math.max(...hops),maxDistance:Math.max(...sel.map(j=>dist(objects[j].xyz,[0,0,0]))),shellEmpty:shellCounts.map(v=>v/n)}
 }
 const before=metrics();let accepted=0,stall=0;let curEmpty4=before.empty4*n*4,curEmpty6=before.empty6*n*6;
 for(let it=0;it<160&&stall<25;it++){
  const empty=[],rank=[];for(let ri=0;ri<n;ri++){const x=sel[ri];for(let k=0;k<6;k++)if(degree[x][k]===0)empty.push([x,k]);if(!ri)continue;let v=0;for(let k=0;k<6;k++)v+=cost(degree[x][k],k);for(const y of sel){const k=a[x][y];if(k){const d=degree[y][k-1];v+=cost(d,k-1)-cost(d-1,k-1)}}rank.push([ri,v+random()*.2])}
  rank.sort((a,b)=>b[1]-a[1]);const remove=new Set(rank.slice(0,7).map(x=>x[0]));while(remove.size<Math.min(n-1,12))remove.add(1+Math.floor(random()*(n-1)));
  const pool=new Set();for(let z=0;z<20&&empty.length;z++){const [x,k]=pick(empty);const p=shell[x][k];if(p.length){const j=pick(p);if(!chosen[j])pool.add(j)}}for(let z=0;z<24;z++){const j=1+Math.floor(random()*(N-1));if(!chosen[j])pool.add(j)}
  let best=null,score=-1e-8;
  for(const j of pool){const nd=new Uint16Array(6);for(const x of sel){const k=a[x][j];if(k)nd[k-1]++}
   for(const ri of remove){const old=sel[ri],out=a[old][j];let change=0,e4=0,e6=0,links4=0;
    for(let k=0;k<6;k++){const x=degree[old][k],y=nd[k]-(out===k+1?1:0);change+=cost(y,k)-cost(x,k);const de=+(y===0)-+(x===0);e6+=de;if(k<4){e4+=de;links4+=y}}
    if(!links4)continue;
    for(const x of sel){if(x===old)continue;const k=a[x][old],l=a[x][j];if(k===l)continue;if(k){const d=degree[x][k-1];change+=cost(d-1,k-1)-cost(d,k-1);e6+=+(d===1);if(k<=4)e4+=+(d===1)}if(l){const d=degree[x][l-1];change+=cost(d+1,l-1)-cost(d,l-1);e6-=+(d===0);if(l<=4)e4-=+(d===0)}}
    if(curEmpty4+e4>before.empty4*n*4+1e-7||curEmpty6+e6>before.empty6*n*6+1e-7)continue;
    if(change<score&&connected(ri,j)){best={ri,j,e4,e6};score=change}
   }
  }
  if(!best){stall++;continue}
  const old=sel[best.ri],j=best.j;for(const x of sel){if(x===old)continue;const k=a[old][x],l=a[j][x];if(k)degree[x][k-1]--;if(l){degree[x][l-1]++;degree[j][l-1]++}}
  degree[old].fill(0);chosen[old]=0;chosen[j]=1;sel[best.ri]=j;curEmpty4+=best.e4;curEmpty6+=best.e6;accepted++;stall=0;
 }
 const after=metrics();if(!after.connected4||Math.abs(after.empty4*n*4-curEmpty4)>1e-6||Math.abs(after.empty6*n*6-curEmpty6)>1e-6)throw Error("graph invariant");
 return {seed,target,before,after,selected:sel,accepted,ms:Date.now()-t}
}
const objects=planetInput(fs.readFileSync(new URL('./multicatalog-input.csv',import.meta.url),'utf8'));
const maps=[];for(const delta of [225,300]){const ix=makeIndex(objects,delta);for(const target of [100,150])for(let s=0;s<5;s++){const m=generate(objects,ix,target,200+s);maps.push({...m,delta,id:'n'+target+'-m'+delta+'-s'+s})}}
fs.writeFileSync('planet-maps.json',JSON.stringify({objects,maps},null,2));
