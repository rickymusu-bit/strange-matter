import fs from 'node:fs';
function parseCSV(l){let a=[],v="",q=false;for(let i=0;i<l.length;i++){const ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){v+='"';i++;}else q=!q;}else if(ch===","&&!q){a.push(v);v="";}else v+=ch;}a.push(v);return a;}
function experiment(objects,options={}) {
 const N=objects.length,C=["star","planet","pulsar","bh","snr"],quota=[.15,.35,.25,.12,.13],cat=objects.map(o=>C.indexOf(o.cat)),X=objects.map(o=>o.xyz[0]),Y=objects.map(o=>o.xyz[1]),Z=objects.map(o=>o.xyz[2]);
 const all=[],examples={},indexStats=[];
 function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
 function dist(i,j){return Math.hypot(X[i]-X[j],Y[i]-Y[j],Z[i]-Z[j]);}
 for(const delta of options.deltas||[150,225,300]){
  const cache=Array(N);let indexMs=0,rowsBuilt=0;
  function row(i){if(cache[i])return cache[i];const t=Date.now(),a=new Uint8Array(N),x=X[i],y=Y[i],z=Z[i];for(let j=0;j<N;j++){if(i===j)continue;const dx=x-X[j],dy=y-Y[j],dz=z-Z[j];const d2=dx*dx+dy*dy+dz*dz;if(d2<(1000-delta)**2||d2>(8000+delta)**2)continue;const d=Math.sqrt(d2),k=Math.round(d/1000);if(k>=1&&k<=8&&Math.abs(d-k*1000)<=delta)a[j]=k;}cache[i]=a;rowsBuilt++;indexMs+=Date.now()-t;return a;}
  for(const target of options.targets||[100,150,250])for(let seed=0;seed<(options.reps||5);seed++)for(const opt of [true]){
   const begin=Date.now(),startIndex=indexMs,random=rng(seed+100),chosen=new Uint8Array(N),sel=[],deg=Array(N),buckets=Array(N),hist=[0,0,0,0,0];
   function add(j){chosen[j]=1;const a=row(j),dd=new Uint16Array(8),b=Array.from({length:8},()=>[]);for(let z=0;z<N;z++){const k=a[z]-1;if(k>=0)b[k].push(z);}for(const i of sel){const k=a[i]-1;if(k>=0){dd[k]++;deg[i][k]++;}}deg[j]=dd;buckets[j]=b;sel.push(j);if(cat[j]>=0)hist[cat[j]]++;}
   add(0);
   function pick(i,k){
    const pool=buckets[i][k];if(!opt){let count=0,j=-1;for(const x of pool)if(!chosen[x]&&random()<1/(++count))j=x;return j;}
    const samples=Array.from({length:5},()=>[]),counts=[0,0,0,0,0];
    for(const j of pool){const c=cat[j];if(chosen[j]||c<0)continue;const n=++counts[c],a=samples[c];if(a.length<8)a.push(j);else{const t=Math.floor(random()*n);if(t<8)a[t]=j;}}
    const current=pool.filter(x=>chosen[x]),lc=new Uint8Array(5);for(const j of current)if(cat[j]>=0)lc[cat[j]]++;
    let best=-1,score=-Infinity;
    for(const list of samples)for(const j of list){
     const c=cat[j];let gain=0,overflow=0,own=0;const covered=new Uint8Array(8);
     for(const a of sel){const k2=cache[a][j]-1;if(k2<0)continue;const n=deg[a][k2];gain+=n===0?1:n===1?.45:n===2?.18:0;overflow+=n>=5?1:0;if(!covered[k2]){covered[k2]=1;own++;}}
     const deficit=(quota[c]*Math.max(1,sel.length-1)-hist[c])/Math.max(2,quota[c]*Math.max(1,sel.length-1));
     let novelty=0;if(current.length){const ux=X[j]-X[i],uy=Y[j]-Y[i],uz=Z[j]-Z[i],ul=Math.hypot(ux,uy,uz);let max=-1;for(const a of current){const vx=X[a]-X[i],vy=Y[a]-Y[i],vz=Z[a]-Z[i];max=Math.max(max,(ux*vx+uy*vy+uz*vz)/(ul*Math.hypot(vx,vy,vz)));}novelty=1-max;}
     const s=1.5*gain/Math.sqrt(sel.length)+.21*own-.32*overflow/Math.sqrt(sel.length)+1.2*deficit+.30/(1+lc[c])+.35*novelty+.1*random();
     if(s>score){score=s;best=j;}
    }return best;
   }
   const limit=opt?Math.floor(target*.8):target;
   for(let pos=0;pos<sel.length&&sel.length<limit;pos++){
    const i=sel[pos],ks=Array.from({length:8},(_,k)=>[random(),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    for(const k of ks){const need=opt?Math.max(0,2-deg[i][k]):2;for(let t=0;t<need&&sel.length<limit;t++){const j=pick(i,k);if(j>=0)add(j);}}
   }
   if(opt)while(sel.length<target){let best=null;for(const i of sel)for(let k=0;k<8;k++){const a=buckets[i][k];if(!a.some(x=>!chosen[x]))continue;const rank=deg[i][k]*100000+a.length+random()*.1;if(!best||rank<best[0])best=[rank,i,k];}if(!best)break;const j=pick(best[1],best[2]);if(j<0)break;add(j);}
   let ok=0,two=0,threeFive=0,above=0,full=0,sum=0,impossible=0,mixed=0,max=0;const per=Array(8).fill(0),values=[];
   for(const i of sel){if([...deg[i]].every(x=>x>0))full++;for(let k=0;k<8;k++){const n=deg[i][k];values.push(n);ok+=+(n>0);two+=+(n>=2);threeFive+=+(n>=3&&n<=5);above+=+(n>5);sum+=n;max=Math.max(max,n);per[k]+=+(n>0);impossible+=+(buckets[i][k].length===0);let cats=0;for(const j of buckets[i][k])if(chosen[j]&&cat[j]>=0)cats|=1<<cat[j];mixed+=+((cats&(cats-1))!==0);}}
   values.sort((a,b)=>a-b);const den=sel.length*8,record={delta,target,seed,method:opt?"balanced":"baseline",nodes:sel.length,coverage:ok/den,two:two/den,threeFive:threeFive/den,aboveFive:above/den,full:full/sel.length,mean:sum/den,median:values[Math.floor(values.length/2)],max,impossible:impossible/den,mixed:mixed/den,ms:Date.now()-begin-(indexMs-startIndex),indexNewMs:indexMs-startIndex,maxDistance:Math.max(...sel.map(j=>dist(0,j))),solChoices:[...deg[0]].join(";")};
   C.forEach((c,j)=>record[c]=hist[j]);per.forEach((v,j)=>record["d"+(j+1)]=v/sel.length);
   record.selected=sel.slice(); all.push(record);
   if(opt&&seed===0&&target===250&&delta===300){examples.nodes=sel.map(j=>({...objects[j],index:j}));examples.edges=[];for(let a=0;a<sel.length;a++)for(let b=a+1;b<sel.length;b++){const k=row(sel[a])[sel[b]];if(k)examples.edges.push({from:objects[sel[a]].id,to:objects[sel[b]].id,dice:k,distance:dist(sel[a],sel[b])});}}
  }
  indexStats.push({delta,rowsBuilt,indexMs});
 }
 return {all,examples,indexStats};
}

function localSearch(objects, initial, delta, seed, maxIter=180){
 const start=Date.now(), C=["star","planet","pulsar","bh","snr"],q=[.15,.35,.25,.12,.13],N=objects.length,n=initial.length;
 const cat=objects.map(o=>C.indexOf(o.cat)),xyz=objects.map(o=>o.xyz);
 let state=initial.slice(),chosen=new Uint8Array(N);
 for(const j of state)chosen[j]=1;
 const rng=(()=>{let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})();
 const byCat=C.map((_,c)=>objects.map((o,i)=>cat[i]===c?i:-1).filter(i=>i>=0));
 function edge(a,b){if(a===b)return 0;const p=xyz[a],r=xyz[b],d=Math.hypot(p[0]-r[0],p[1]-r[1],p[2]-r[2]),k=Math.round(d/1000);return k>=1&&k<=8&&Math.abs(d-k*1000)<=delta?k:0;}
 const rows=new Map();
 function row(a){if(rows.has(a))return rows.get(a);const r=new Uint8Array(N);for(let b=0;b<N;b++)r[b]=edge(a,b);rows.set(a,r);return r;}
 let hist=new Int32Array(5);for(const j of state)if(cat[j]>=0)hist[cat[j]]++;
 const quota=q.map(x=>x*(n-1));
 function categoryLoss(h){return h.reduce((s,v,c)=>s+Math.abs(v-quota[c]),0)}
 function cost(d){return d===0?5:d>5?1+.12*(d-5):0;}
 function graph(){const g=state.map(j=>row(j)),deg=Array.from({length:n},()=>new Uint16Array(8));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const k=g[i][state[j]];if(k){deg[i][k-1]++;deg[j][k-1]++;}}return {g,deg};}
 let {g,deg}=graph();
 function measure(){
  let empty=0,over=0,excess=0,total=0,mixed=0,pairs=0,spread=0,all=0,max=0;
  for(let i=0;i<n;i++){
   let good=true;const local=Array.from({length:8},()=>[]);
   for(let j=0;j<n;j++){const k=g[i][state[j]];if(k)local[k-1].push(j);}
   for(let k=0;k<8;k++){const a=local[k],d=a.length;empty+=+(d===0);over+=+(d>5);excess+=Math.max(0,d-5);total+=d;max=Math.max(max,d);if(d===0)good=false;let set=new Set(a.map(j=>cat[state[j]]).filter(c=>c>=0));mixed+=+(set.size>=2);
     if(d>=2){let s=0;for(let u=0;u<d;u++)for(let v=u+1;v<d;v++){const p=xyz[state[i]],b=xyz[state[a[u]]],c=xyz[state[a[v]]],x=b.map((x,z)=>x-p[z]),y=c.map((x,z)=>x-p[z]);s+=1-x.reduce((t,z,h)=>t+z*y[h],0)/(Math.hypot(...x)*Math.hypot(...y));}spread+=s/(d*(d-1)/2);pairs++;}
   }all+=+good;
  }
  const den=n*8;return {empty,over,acceptable:den-empty-over,emptyPct:empty/den,overPct:over/den,acceptablePct:(den-empty-over)/den,mean:total/den,max,full:all/n,mixed:mixed/den,angularSpread:pairs?spread/pairs:0,categoryLoss:categoryLoss(hist),star:hist[0],planet:hist[1],pulsar:hist[2],bh:hist[3],snr:hist[4],excess};
 }
 const before=measure(),emptyLimit=before.empty;
 let currentEmpty=before.empty,accepted=0,stalls=0,attempted=0;
 function pick(a){return a[Math.floor(rng()*a.length)]}
 function connected(remove,candidate,rel){const seen=new Uint8Array(n),queue=[0];seen[0]=1;for(let head=0;head<queue.length;head++){const i=queue[head];for(let j=0;j<n;j++){if(seen[j]||i===j)continue;const k=i===remove?rel[j]:j===remove?rel[i]:g[i][state[j]];if(k){seen[j]=1;queue.push(j);}}}return queue.length===n;}
 for(let it=0;it<maxIter&&stalls<30;it++){
  attempted++;
  const empty=[],rem=[];
  for(let i=0;i<n;i++){for(let k=0;k<8;k++)if(deg[i][k]===0)empty.push([i,k+1]);if(i===0)continue;let pressure=0;for(let k=0;k<8;k++)pressure+=cost(deg[i][k]);for(let a=0;a<n;a++){const k=g[a][state[i]];if(k){const d=deg[a][k-1];pressure+=cost(d)-cost(d-1);}}const c=cat[state[i]];pressure+=c>=0?Math.max(0,hist[c]-quota[c])*.15:0;rem.push([i,pressure+rng()*.1]);}
  rem.sort((a,b)=>b[1]-a[1]);const removeSet=new Set(rem.slice(0,7).map(a=>a[0]));while(removeSet.size<12)removeSet.add(1+Math.floor(rng()*(n-1)));
  const candidates=new Set();
  for(let z=0;z<12&&empty.length;z++){const [i,k]=pick(empty);let pool=[];const a=g[i];for(let j=1;j<N;j++)if(!chosen[j]&&a[j]===k)pool.push(j);if(pool.length)candidates.add(pick(pool));}
  const deficitOrder=C.map((_,c)=>c).sort((a,b)=>(quota[b]-hist[b])-(quota[a]-hist[a]));
  for(let z=0;z<16;z++){const c=deficitOrder[z%3],p=byCat[c];if(p.length){const j=pick(p);if(!chosen[j])candidates.add(j);}}
  for(let z=0;z<12;z++){const j=1+Math.floor(rng()*(N-1));if(!chosen[j])candidates.add(j);}
  let best=null, bestDelta=-1e-8;
  const oldCatLoss=categoryLoss(hist);
  for(const candidate of candidates){
    const rel=new Uint8Array(n),newDeg=new Uint16Array(8);for(let i=0;i<n;i++){const k=g[i][candidate];rel[i]=k;if(k)newDeg[k-1]++;}
    for(const ri of removeSet){
     const old=state[ri],oldc=cat[old],newc=cat[candidate],out=rel[ri];
     let deltaCost=0,deltaEmpty=0,newConnections=0;
     for(let k=0;k<8;k++){const a=deg[ri][k],b=newDeg[k]-(out===k+1?1:0);deltaCost+=cost(b)-cost(a);deltaEmpty+=+(b===0)-+(a===0);newConnections+=b;}
     if(!newConnections)continue;
     for(let i=0;i<n;i++){if(i===ri)continue;const a=g[i][old],b=rel[i];if(a===b)continue;if(a){let d=deg[i][a-1];deltaCost+=cost(d-1)-cost(d);deltaEmpty+=+(d===1);}if(b){let d=deg[i][b-1];deltaCost+=cost(d+1)-cost(d);deltaEmpty-=+(d===0);}}
     if(currentEmpty+deltaEmpty>emptyLimit)continue;
     let cd=0;if(oldc!==newc){hist[oldc]--;hist[newc]++;cd=categoryLoss(hist)-oldCatLoss;hist[oldc]++;hist[newc]--;}
     const score=deltaCost+1.5*cd;
     if(score<bestDelta&&connected(ri,candidate,rel)){bestDelta=score;best={ri,candidate,deltaEmpty};}
    }
  }
  if(!best){stalls++;continue;}
  const old=state[best.ri];chosen[old]=0;chosen[best.candidate]=1;hist[cat[old]]--;hist[cat[best.candidate]]++;state[best.ri]=best.candidate;currentEmpty+=best.deltaEmpty;({g,deg}=graph());accepted++;stalls=0;
 }
 const after=measure();if(after.empty!==currentEmpty||after.empty>emptyLimit)throw Error("Coverage accounting mismatch");
 return {before,after,selected:state,ms:Date.now()-start,accepted,attempted};
}
const csv=fs.readFileSync(process.argv[2]||new URL('./multicatalog-input.csv',import.meta.url),'utf8');
const objects=[{id:'Sol',cat:'sol',xyz:[0,0,0]},...csv.trim().split('\n').slice(1).map(l=>{const [id,cat,x,y,z,src,detail]=parseCSV(l);return {id,cat,xyz:[+x,+y,+z],src,detail};})];
const initial=experiment(objects,{deltas:[225,300],targets:[100,150],reps:5});
const runs=initial.all.map(r=>({delta:r.delta,target:r.target,seed:r.seed,initMs:r.ms+r.indexNewMs,...localSearch(objects,r.selected,r.delta,1000+r.seed)}));
fs.writeFileSync('local-swap-output.json',JSON.stringify(runs,null,2));
