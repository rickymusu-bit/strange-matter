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
     const c=cat[j];let gain=0,overflow=0,own=0;const covered=new Uint16Array(8);
     for(const a of sel){const k2=cache[a][j]-1;if(k2<0)continue;const n=deg[a][k2];gain+=n===0?3:n===1?1.4:n===2?.8:n===3?.5:n===4?.25:0;overflow+=n>=5?1+(n-5)*.25:0;if(!covered[k2])own++;covered[k2]++;}
     const deficit=(quota[c]*Math.max(1,sel.length-1)-hist[c])/Math.max(2,quota[c]*Math.max(1,sel.length-1));
     let novelty=0;if(current.length){const ux=X[j]-X[i],uy=Y[j]-Y[i],uz=Z[j]-Z[i],ul=Math.hypot(ux,uy,uz);let max=-1;for(const a of current){const vx=X[a]-X[i],vy=Y[a]-Y[i],vz=Z[a]-Z[i];max=Math.max(max,(ux*vx+uy*vy+uz*vz)/(ul*Math.hypot(vx,vy,vz)));}novelty=1-max;}
     const ownPenalty=[...covered].reduce((s,n)=>s+Math.max(0,n-5)**1.4,0);
     const excess=Math.max(0,hist[c]+1-Math.ceil(quota[c]*(target-1)));
     const s=1.1*gain/Math.sqrt(sel.length)+.24*own-options.penalty*overflow/Math.sqrt(sel.length)-.10*options.penalty*ownPenalty+options.quotaWeight*deficit-2*excess+.30/(1+lc[c])+.35*novelty+.1*random();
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
   values.sort((a,b)=>a-b);const den=sel.length*8,record={delta,target,seed,method:options.name,nodes:sel.length,coverage:ok/den,two:two/den,threeFive:threeFive/den,aboveFive:above/den,full:full/sel.length,mean:sum/den,median:values[Math.floor(values.length/2)],max,nearFive:values.filter(n=>n>=4&&n<=6).length/den,exactFive:values.filter(n=>n===5).length/den,mae:values.reduce((s,n)=>s+Math.abs(n-5),0)/den,impossible:impossible/den,mixed:mixed/den,ms:Date.now()-begin-(indexMs-startIndex),indexNewMs:indexMs-startIndex,maxDistance:Math.max(...sel.map(j=>dist(0,j))),solChoices:[...deg[0]].join(";")};
   C.forEach((c,j)=>record[c]=hist[j]);per.forEach((v,j)=>record["d"+(j+1)]=v/sel.length);
   all.push(record);
   if(opt&&seed===0&&target===150&&delta===300){examples.nodes=sel.map(j=>({...objects[j],index:j}));examples.edges=[];for(let a=0;a<sel.length;a++)for(let b=a+1;b<sel.length;b++){const k=row(sel[a])[sel[b]];if(k)examples.edges.push({from:objects[sel[a]].id,to:objects[sel[b]].id,dice:k,distance:dist(sel[a],sel[b])});}}
  }
  indexStats.push({delta,rowsBuilt,indexMs});
 }
 return {all,examples,indexStats};
}

const text=fs.readFileSync(process.argv[2]||new URL('./multicatalog-input.csv',import.meta.url),'utf8');
const objects=[{id:'Sol',cat:'sol',xyz:[0,0,0]},...text.trim().split('\n').slice(1).map(l=>{const [id,cat,x,y,z,src,detail]=parseCSV(l);return {id,cat,xyz:[+x,+y,+z],src,detail};})];
const opts=[{"name":"target5-moderate","penalty":1,"quotaWeight":4,"deltas":[225,300],"targets":[100,150],"reps":5},{"name":"target5-strong","penalty":2.5,"quotaWeight":6,"deltas":[225,300],"targets":[100,150],"reps":5}];
const results=opts.map(o=>experiment(objects,o));
fs.writeFileSync('target-five-output.json',JSON.stringify(results,null,2));
