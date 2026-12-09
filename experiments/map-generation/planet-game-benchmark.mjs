import fs from 'node:fs';
function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])}
function unit(a){const n=Math.hypot(...a);return n>1e-10?a.map(v=>v/n):[0,0,0]}
function toward(a,b){return unit(b.map((v,i)=>v-a[i]))}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function randomDir(random){const z=2*random()-1,t=random()*2*Math.PI,s=Math.sqrt(1-z*z);return [s*Math.cos(t),s*Math.sin(t),z]}
function cone(axis,degrees,random){if(Math.hypot(...axis)<1e-10)return randomDir(random);const c=1-(1-Math.cos(degrees*Math.PI/180))*random(),s=Math.sqrt(1-c*c),t=random()*2*Math.PI,u=unit(cross(axis,Math.abs(axis[2])<.9?[0,0,1]:[0,1,0])),v=cross(axis,u);return axis.map((x,i)=>c*x+s*(Math.cos(t)*u[i]+Math.sin(t)*v[i]))}
function hash(seed,values){let h=seed>>>0;for(const x of values){h=Math.imul(h^((x+2147483648)>>>0),16777619)>>>0;}return h}
function prepare(objects,map){
 const n=map.selected.length,ids=map.selected.slice(),idx=new Map(ids.map((j,i)=>[j,i])),adj=Array.from({length:n},()=>Array.from({length:6},()=>[]));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const d=dist(objects[ids[i]].xyz,objects[ids[j]].xyz),k=Math.round(d/1000);if(k>=1&&k<=6&&Math.abs(d-k*1000)<=map.delta){adj[i][k-1].push(ids[j]);adj[j][k-1].push(ids[i])}}
 function hops(sides){const h=new Int16Array(n).fill(-1),q=[0];h[0]=0;for(let i=0;i<q.length;i++){const a=q[i];for(let k=0;k<sides;k++)for(const g of adj[a][k]){const j=idx.get(g);if(h[j]<0){h[j]=h[a]+1;q.push(j)}}}return h}
 function expected(sides){const h=hops(sides),v=Array.from(h,x=>x<0?1e6:x*2);v[0]=0;for(let it=0;it<800;it++){let change=0;for(let i=1;i<n;i++){let sum=0;for(let k=0;k<sides;k++){let a=adj[i][k];if(a.length)sum+=Math.min(...a.map(j=>v[idx.get(j)]));else sum+=v[i];}const next=1+sum/sides;change=Math.max(change,Math.abs(next-v[i]));v[i]=next;}if(change<.0001)break;}return v}
 const h4=hops(4),v4=expected(4),v6=expected(6);
 const eligible=ids.filter((j,i)=>h4[i]>=3&&dist(objects[j].xyz,[0,0,0])>=6000);
 if(!eligible.length||h4.some(x=>x<0))throw Error("map has no eligible target or is disconnected");
 return {map,ids,idx,adj,h4,eligible,v4,v6}
}
const schedules=[{"name":"none","die":999,"scope":999},{"name":"motor-only","die":6,"scope":999},{"name":"detector-only","die":999,"scope":10},{"name":"both","die":6,"scope":10},{"name":"both-early","die":3,"scope":5},{"name":"both-late","die":12,"scope":18}];
function play(objects,g,players,sched,seed,maxRounds=150){
 const random=rng(seed),target=g.eligible[Math.floor(random()*g.eligible.length)],targetPos=objects[target].xyz;
 const agents=Array.from({length:players},(_,i)=>({id:i,node:0,pos:objects[0].xyz,lastVoid:false,visited:new Map([[0,1]])}));
 const order=agents.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 let holder=-1,foundRound=null,foundAction=null,foundBy=null,finishRound=null,finishAction=null,steals=0,voids=0,recoveries=0,actions=0,blocked=false,extra=[];
 function candidates(p,face){const range=face*1000,check=j=>j!==p.node&&Math.abs(dist(p.pos,objects[j].xyz)-range)<=g.map.delta+1e-7;
   if(p.node!==null&&g.idx.has(p.node))return [...g.adj[g.idx.get(p.node)][face-1],...extra.filter(check)];
   return [...g.ids,...extra].filter(check);
 }
 function heading(p,round){if(holder===p.id)return toward(p.pos,objects[0].xyz);if(holder>=0)return toward(p.pos,agents[holder].pos);
   const upgraded=round>sched.scope, angle=upgraded?20:90;
   // Repeated measurement at the same location and detector level returns the same estimate.
   const loc=p.node===null?p.pos.map(x=>Math.round(x*10)):[p.node];
   return cone(toward(p.pos,targetPos),angle,rng(hash(seed,[p.id,upgraded?1:0,...loc])));
 }
 function select(p,options,dir,sides){
  let best=-1,score=-Infinity;
  for(const j of options){
   let s;
   if(holder===p.id){
    if(j===0)return j;
    const i=g.idx.get(j),values=sides===4?g.v4:g.v6;
    // The base and graph are known; no future rolls or opponent moves are known.
    s=i===undefined?-100-dist(objects[j].xyz,objects[0].xyz)/1000:-values[i];
    s+=.001*dot(toward(p.pos,objects[j].xyz),dir);
   }else{
    s=dot(dir,toward(p.pos,objects[j].xyz));
    if(holder<0)s-=.12*Math.min(3,p.visited.get(j)||0);
   }
   s+=random()*.0001;if(s>score){best=j;score=s}
  }return best
 }
 outer:for(let round=1;round<=maxRounds;round++){
  for(const player of order){
   const p=agents[player],sides=round>sched.die?6:4,face=1+Math.floor(random()*sides),dir=heading(p,round);actions++;
   let opts=candidates(p,face);
   if(!opts.length&&p.lastVoid){
    const known=new Set([...g.ids,...extra]),radius=face*1000;
    opts=objects.map((o,j)=>j).filter(j=>!known.has(j)&&Math.abs(dist(p.pos,objects[j].xyz)-radius)<=g.map.delta+1e-7);
    if(!opts.length){blocked=true;break outer;}
    const j=select(p,opts,dir,sides);extra.push(j);opts=[j];recoveries++;
   }
   if(!opts.length){
    const direction=Math.hypot(...dir)>1e-10?dir:randomDir(random);
    p.pos=p.pos.map((v,i)=>v+face*1000*direction[i]);p.node=null;p.lastVoid=true;voids++;continue;
   }
   const j=select(p,opts,dir,sides);p.node=j;p.pos=objects[j].xyz;p.lastVoid=false;p.visited.set(j,(p.visited.get(j)||0)+1);
   if(holder<0&&j===target){holder=player;foundRound=round;foundAction=actions;foundBy=player;}
   else if(holder>=0&&holder!==player&&agents[holder].node===j){holder=player;steals++;}
   if(holder===player&&j===0){finishRound=round;finishAction=actions;break outer;}
  }
 }
 return {target,targetDistance:dist(targetPos,objects[0].xyz),targetHops:g.h4[g.idx.get(target)],foundRound,foundAction,foundBy,finishRound,finishAction,returnRounds:finishRound===null||foundRound===null?null:finishRound-foundRound,returnActions:finishAction===null||foundAction===null?null:finishAction-foundAction,steals,voids,recoveries,blocked,actions,winner:finishRound===null?null:holder,status:finishRound!==null?"complete":blocked?"blocked":"timeout"}
}
function benchmark(input,reps=50){
 const begin=Date.now(),out=[];
 for(let m=0;m<input.maps.length;m++){const g=prepare(input.objects,input.maps[m]);
  for(let players=1;players<=5;players++)for(let seed=0;seed<reps;seed++){
   const s=hash(423820,[m,players,seed]);
   for(const schedule of schedules){const r=play(input.objects,g,players,schedule,s);out.push({map:g.map.id,targetNodes:g.map.target,delta:g.map.delta,players,rep:seed,schedule:schedule.name,...r});}
  }
 }
 return {runs:out,ms:Date.now()-begin}
}
function quant(a,p){if(!a.length)return null;const b=a.slice().sort((x,y)=>x-y),i=(b.length-1)*p,f=Math.floor(i);return b[f]+(b[Math.ceil(i)]-b[f])*(i-f)}
function avg(a){return a.length?a.reduce((s,x)=>s+x,0)/a.length:null}
function summarize(a){
 const done=a.filter(r=>r.status==="complete"),found=a.filter(r=>r.foundRound!==null);
 return {games:a.length,foundPct:found.length/a.length,finishPct:done.length/a.length,blockedPct:a.filter(r=>r.blocked).length/a.length,timeoutPct:a.filter(r=>r.status==="timeout").length/a.length,
  findMean:avg(found.map(r=>r.foundRound)),findMedian:quant(found.map(r=>r.foundRound),.5),findP90:quant(found.map(r=>r.foundRound),.9),
  finishMean:avg(done.map(r=>r.finishRound)),finishMedian:quant(done.map(r=>r.finishRound),.5),finishP90:quant(done.map(r=>r.finishRound),.9),
  returnMean:avg(done.map(r=>r.returnRounds)),returnMedian:quant(done.map(r=>r.returnRounds),.5),finishActionsMean:avg(done.map(r=>r.finishAction)),finishActionsMedian:quant(done.map(r=>r.finishAction),.5),
  finishBy20:a.filter(r=>r.finishRound!==null&&r.finishRound<=20).length/a.length,finishBy30:a.filter(r=>r.finishRound!==null&&r.finishRound<=30).length/a.length,finishBy50:a.filter(r=>r.finishRound!==null&&r.finishRound<=50).length/a.length,finishBy60:a.filter(r=>r.finishRound!==null&&r.finishRound<=60).length/a.length,
  theftPct:found.length?found.filter(r=>r.steals>0).length/found.length:null,stealsMean:avg(found.map(r=>r.steals)),voidPct:a.filter(r=>r.voids>0).length/a.length,recoveryPct:a.filter(r=>r.recoveries>0).length/a.length,
  originalFinderWins:done.length?done.filter(r=>r.winner===r.foundBy).length/done.length:null,targetDistanceMean:avg(a.map(r=>r.targetDistance)),targetHopsMean:avg(a.map(r=>r.targetHops))};
}
const input=JSON.parse(fs.readFileSync(new URL('./planet-maps.json',import.meta.url),'utf8'));
const res=benchmark(input,50);fs.writeFileSync('planet-game-runs.json',JSON.stringify(res));
