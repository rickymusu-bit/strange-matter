import assert from 'node:assert/strict';
import {newGame,roll,choose,answer,reachable,distance,QUESTIONS} from './navigation.mjs';
const m={parameters:{step:1000,tolerance:225},nodes:[{id:"sol",name:"Sol",type:"sol",position:[0,0,0]},{id:"a",name:"A",type:"planet",position:[775,0,0]},{id:"b",name:"B",type:"star",position:[0,1225,0]},{id:"outside",name:"C",type:"star",position:[1226,0,0]}]};
assert.deepEqual(reachable(m.nodes,[0,0,0],1000,225).map(x=>x.id),["a","b"]);
let s=newGame(m);
assert.equal(roll(s,7,()=>0),s);
for(const d of [4,5,6,8]){assert.equal(roll(s,d,()=>0).face,1);assert.equal(roll(s,d,()=>0.99999).face,d);}
let a=roll(s,8,()=>0);
assert.equal(a.phase,"choose");assert.equal(a.options.length,2);
assert.equal(choose(a,"outside"),a);
a=choose(a,"a");assert.equal(a.phase,"quiz");assert.equal(a.current,"a");
assert.equal(roll(a,8,()=>0),a);
assert.equal(answer(a,99),a);
let yes=answer(a,QUESTIONS[0].answer),no=answer(a,(QUESTIONS[0].answer+1)%4);
assert.equal(yes.resources,1);assert.equal(no.resources,0);assert.equal(no.turn,2);assert.equal(yes.phase,"roll");
const sparse={parameters:m.parameters,nodes:[m.nodes[0]]};
let v=roll(newGame(sparse),8,()=>0);
assert.ok(v.options.every(o=>o.kind==="void"));
v=choose(v,v.options[0].id);assert.equal(v.lastVoid,true);assert.equal(v.turn,2);assert.equal(v.phase,"roll");assert.equal(distance(v.position,[0,0,0]),1000);
v=roll(v,8,()=>0.999);assert.ok(v.options.every(o=>o.kind==="procedural"));assert.equal(v.options.length,3);
const id=v.options[0].id;v=choose(v,id);assert.equal(v.lastVoid,false);assert.equal(v.phase,"quiz");assert.ok(v.nodes.some(n=>n.id===id&&n.source==="procedural"));assert.equal(v.nodes.length,2);
console.log("Navigation tests passed");

// Regression for the actual catalog-based map used by the prototype.
import {readFileSync} from 'node:fs';
const fixture=JSON.parse(readFileSync(new URL('./map.json',import.meta.url),'utf8'));
assert.equal(fixture.nodes.length,100);
assert.equal(new Set(fixture.nodes.map(n=>n.id)).size,100);
const counts=[0,0,0],adj=new Map();
for(const n of fixture.nodes){const links=[];for(let f=1;f<=8;f++){const a=reachable(fixture.nodes,n.position,f*fixture.parameters.step,fixture.parameters.tolerance);counts[a.length===0?0:a.length<=5?1:2]++;links.push(...a.map(o=>o.id));}adj.set(n.id,links);}
assert.deepEqual(counts,[1,784,15]);
const seen=new Set(['sol']),queue=['sol'];for(let i=0;i<queue.length;i++)for(const next of adj.get(queue[i]))if(!seen.has(next)){seen.add(next);queue.push(next);}
assert.equal(seen.size,fixture.nodes.length);
console.log('Catalog fixture tests passed');
