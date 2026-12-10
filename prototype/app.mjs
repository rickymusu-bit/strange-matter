import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {DICE,CATEGORIES,newGame,roll,choose,answer} from './navigation.mjs';

const $=id=>document.getElementById(id);
const COLORS={sol:0xffe6a3,star:0xffcf84,planet:0x79cfff,pulsar:0xc2a5ff,bh:0xf197b5,snr:0xef925b,ffp:0x73ddbd,asteroids:0xbdb7a5,void:0x8798ba};
const fmt=n=>Math.round(n).toLocaleString('it-IT');
const vec=p=>new THREE.Vector3(...p).multiplyScalar(.001);
const host=$('canvas-host');
let scene,renderer,camera,orbit,map,state,ship,objects,lines,shells,homeView,dice=8,busy=false,flight=null,pointer=null;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pickable=[];
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function button(label,fn,cls=''){const b=node('button',cls,label);b.type='button';b.addEventListener('click',fn);return b}
function disposeGroup(group){
 for(const child of [...group.children]){
  child.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const m=Array.isArray(o.material)?o.material:[o.material];m.forEach(x=>x.dispose())}});
  group.remove(child);
 }
}
function basic(color,opacity=1){return new THREE.MeshBasicMaterial({color,opacity,transparent:opacity<1,depthWrite:opacity===1})}
function mesh(g,m,p){const o=new THREE.Mesh(g,m);if(p)o.position.copy(p);return o}
function marker(n,active){
 const c=COLORS[n.type]||0xc4d1e5,s=active?.18:.105;
 const g=new THREE.Group();g.position.copy(vec(n.position));g.userData.id=n.id;
 const body=mesh(n.type==='star'||n.type==='sol'?new THREE.IcosahedronGeometry(s,1):new THREE.IcosahedronGeometry(s,0),basic(c,active?1:.52));
 g.add(body);
 if(n.type==='planet'||n.type==='ffp'){
  const ring=mesh(new THREE.RingGeometry(s*1.35,s*1.5,24),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide,transparent:true,opacity:active?.85:.35,depthWrite:false}));ring.rotation.x=Math.PI*.42;g.add(ring);
 }else if(n.type==='bh'){
  body.material.color.setHex(0x121624);const ring=mesh(new THREE.TorusGeometry(s*1.18,s*.17,5,22),basic(c,active?1:.6));ring.rotation.x=.8;g.add(ring);
 }else if(n.type==='pulsar'){
  const beam=mesh(new THREE.CylinderGeometry(.013,.013,s*3.2,5),basic(c,active?.9:.45));beam.rotation.z=.38;g.add(beam);
 }else if(n.type==='snr'){
  g.add(mesh(new THREE.IcosahedronGeometry(s*1.6,0),new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:active?.8:.35,depthWrite:false})));
 }
 if(active){const halo=mesh(new THREE.SphereGeometry(s*1.9,12,8),new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.22,depthWrite:false}));g.add(halo);
  const target=mesh(new THREE.SphereGeometry(.35,8,6),new THREE.MeshBasicMaterial({visible:false}));target.userData.target=n.id;g.add(target);pickable.push(target);
 }
 return g;
}
function makeShip(){
 const g=new THREE.Group();
 const hull=mesh(new THREE.ConeGeometry(.20,.62,5),basic(0xe9f9ff));hull.rotation.x=Math.PI/2;g.add(hull);
 const fins=mesh(new THREE.BoxGeometry(.52,.08,.23),basic(0x75e3d1));fins.position.z=-.12;g.add(fins);
 const engine=mesh(new THREE.ConeGeometry(.085,.25,5),basic(0x58b8ff));engine.rotation.x=-Math.PI/2;engine.position.z=-.35;g.add(engine);return g;
}
function makeStars(){
 let seed=7621;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const pts=[];for(let i=0;i<2200;i++){const r=70+rand()*65,u=rand()*2-1,t=rand()*Math.PI*2,k=Math.sqrt(1-u*u);pts.push(r*k*Math.cos(t),r*u,r*k*Math.sin(t));}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.Points(geo,new THREE.PointsMaterial({color:0xb2c3e3,size:.07,transparent:true,opacity:.55,sizeAttenuation:true})));
}
function setup(){
 renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setClearColor(0x080c18);host.append(renderer.domElement);
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(49,1,.05,350);orbit=new OrbitControls(camera,renderer.domElement);orbit.enableDamping=true;orbit.minDistance=.8;orbit.maxDistance=100;orbit.enablePan=true;
 objects=new THREE.Group();lines=new THREE.Group();shells=new THREE.Group();scene.add(objects,lines,shells);makeStars();ship=makeShip();scene.add(ship);
 const positions=map.nodes.map(n=>vec(n.position)),bounds=new THREE.Box3().setFromPoints(positions),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3()).length();homeView={center,distance:Math.max(7,size*1.12)};
 const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};new ResizeObserver(resize).observe(host);resize();
 const ray=new THREE.Raycaster();
 renderer.domElement.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY};});
 renderer.domElement.addEventListener('pointercancel',()=>pointer=null);
 renderer.domElement.addEventListener('pointerup',e=>{if(!pointer)return;const moved=Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y);pointer=null;if(moved>7||busy||state.phase!=='choose')return;const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),camera);const hit=ray.intersectObjects(pickable,false)[0];if(hit)select(hit.object.userData.target);});
 function frame(t){
  if(flight){const a=Math.min(1,(t-flight.start)/flight.duration),e=a*a*(3-2*a);ship.position.lerpVectors(flight.from,flight.to,e);
    if(a>=1){ship.position.copy(flight.to);const end=flight.end;flight=null;end();}}
  orbit.update();renderer.render(scene,camera);requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
function setView(center,distance){orbit.target.copy(center);camera.position.copy(center).add(new THREE.Vector3(1,.72,1.15).normalize().multiplyScalar(distance));orbit.update();}
function focus(){if(busy)return;setView(vec(state.position),Math.max(4,state.phase==='choose'?state.radius*.00265:6));}
function overview(){if(busy)return;setView(homeView.center,homeView.distance);}
function rebuild(){
 disposeGroup(objects);disposeGroup(lines);disposeGroup(shells);pickable.length=0;
 const options=state.phase==='choose'?state.options:[],ids=new Set(options.map(n=>n.id));
 for(const n of state.nodes){if(n.id===state.current)continue;objects.add(marker(n,ids.has(n.id)));}
 for(const n of options)if(!state.nodes.some(a=>a.id===n.id))objects.add(marker(n,true));
 ship.position.copy(vec(state.position));
 if(options.length){
  const origin=vec(state.position);
  for(const n of options){const geo=new THREE.BufferGeometry().setFromPoints([origin,vec(n.position)]);lines.add(new THREE.Line(geo,new THREE.LineBasicMaterial({color:COLORS[n.type]||0x85e3d2,transparent:true,opacity:.55,depthWrite:false})));}
  for(const r of [state.radius-state.tolerance,state.radius+state.tolerance]){
   if(r<=0)continue;const surface=new THREE.SphereGeometry(r*.001,18,12);const geometry=new THREE.WireframeGeometry(surface);surface.dispose();
   const ring=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0x91d9d4,transparent:true,opacity:.095,depthWrite:false}));ring.position.copy(origin);shells.add(ring);
  }
 }
}
function renderUI(){
 const active=state.nodes.find(n=>n.id===state.current);
 $('location').textContent=active?.name||'Vuoto cosmico';$('turn').textContent=state.turn;$('samples').textContent=state.resources;$('jump').textContent=state.face===null?'—':fmt(state.radius)+' al';$('notice').textContent=state.result||'';
 const root=$('controls');root.replaceChildren();
 if(state.phase==='roll'){
  root.append(node('h2','', 'Motore quantistico'),node('p','','Scegli il dado e determina la distanza del prossimo salto.'));
  const d=node('div','dice');for(const n of DICE){const b=button('D'+n,()=>{dice=n;renderUI()});b.setAttribute('aria-pressed',String(dice===n));d.append(b)}root.append(d,button('Lancia il dado',()=>{if(busy)return;state=roll(state,dice);rebuild();renderUI();focus()},'primary'));
 }else if(state.phase==='choose'){
  root.append(node('h2','', 'Scegli la rotta'),node('p','', 'D'+dice+' / risultato '+state.face+' / '+fmt(state.radius)+' ± '+fmt(state.tolerance)+' al'));
  if(state.options[0]?.kind==='void')root.append(node('p','warning','Nessun corpo celeste rilevato. Scegli una direzione nel vuoto.'));
  else if(state.lastVoid&&state.options[0]?.kind==='procedural')root.append(node('p','warning','Segnali non catalogati: destinazioni di recupero sperimentali.'));
  else if(state.options.length>5)root.append(node('p','warning','Guscio con '+state.options.length+' destinazioni: supera il limite desiderato di cinque.'));
  const list=node('div','options');for(const n of state.options){const b=button('',()=>select(n.id),'option');b.disabled=busy;const dot=node('span','dot');dot.style.background='#'+(COLORS[n.type]||0xffffff).toString(16).padStart(6,'0');const info=node('span','info');info.append(node('strong','',n.name),node('small','',CATEGORIES[n.type]||n.type));b.append(dot,info,node('span','dist',fmt(n.distance)+' al'));list.append(b);}root.append(list);
 }else if(state.phase==='quiz'){
  root.append(node('h2','','Verifica scientifica'),node('p','','Computer di bordo: per autorizzare la raccolta, conferma le tue competenze scientifiche.'),node('div','question',state.question.text));
  const options=node('div','answers');state.question.options.forEach((s,i)=>options.append(button(s,()=>{if(busy)return;state=answer(state,i);rebuild();renderUI();})));root.append(options);
 }
 $('restart').disabled=busy;$('focus').disabled=busy;$('overview').disabled=busy;
}
function select(id){
 if(busy||state.phase!=='choose')return;
 const target=state.options.find(n=>n.id===id);if(!target)return;
 const from=vec(state.position),to=vec(target.position),next=choose(state,id);
 if(next===state)return;busy=true;renderUI();$('notice').textContent='Salto quantistico in corso…';const dir=to.clone().sub(from).normalize();ship.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir);
 const finish=()=>{state=next;busy=false;rebuild();renderUI();focus();};
 if(reduced){finish();return}
 flight={from,to,start:performance.now(),duration:850,end:finish};
}
function restart(){if(busy)return;state=newGame(map);ship.quaternion.identity();rebuild();renderUI();focus();}
async function init(){
 try{
  const response=await fetch('./map.json');if(!response.ok)throw Error('Mappa non disponibile');map=await response.json();state=newGame(map);setup();
  for(const type of ['star','planet','pulsar','bh','snr','ffp','asteroids']){const item=node('span');const dot=node('i','dot');dot.style.background='#'+COLORS[type].toString(16).padStart(6,'0');item.append(dot,document.createTextNode(CATEGORIES[type]));$('legend').append(item)}
  $('focus').addEventListener('click',focus);$('overview').addEventListener('click',overview);$('restart').addEventListener('click',restart);
  rebuild();renderUI();overview();$('load-status').hidden=true;
 }catch(error){$('load-status').textContent='Impossibile avviare il prototipo: '+error.message;console.error(error);}
}
init();
