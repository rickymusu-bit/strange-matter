// Rules-only navigation prototype. Positions are heliocentric Galactic coordinates in light years.
export const DICE=[4,5,6,8];
export const CATEGORIES={sol:"Sistema solare",star:"Stella",planet:"Sistema planetario",pulsar:"Pulsar",bh:"Buco nero (confermato o probabile)",snr:"Resto di supernova",ffp:"Pianeta errante",asteroids:"Asteroidi interstellari",void:"Spazio interstellare"};
export const QUESTIONS=[
 {text:"Qual è l'unità di misura dell'energia nel Sistema Internazionale?",options:["Watt","Joule","Newton","Pascal"],answer:1},
 {text:"Quale grandezza si misura in newton?",options:["Massa","Energia","Forza","Potenza"],answer:2},
 {text:"Che cosa misura un anno luce?",options:["Una distanza","Un intervallo di tempo","Una velocità","Una temperatura"],answer:0},
 {text:"Nel vuoto, quale radiazione elettromagnetica si propaga più rapidamente?",options:["Onde radio","Luce visibile","Raggi gamma","Tutte hanno la stessa velocità"],answer:3},
 {text:"Se la massa rimane costante, raddoppiare la forza risultante comporta…",options:["Dimezzare l'accelerazione","Raddoppiare l'accelerazione","Quadruplicare l'accelerazione","Mantenere la stessa accelerazione"],answer:1},
 {text:"Quale grandezza si conserva in un sistema isolato durante un urto?",options:["Energia cinetica, sempre","Velocità di ogni corpo","Quantità di moto totale","Accelerazione di ogni corpo"],answer:2},
 {text:"Una navicella si muove di moto rettilineo uniforme. Qual è la forza risultante?",options:["Zero","Proporzionale alla velocità","Uguale al peso","Infinita"],answer:0},
 {text:"Quale fattore aumenta l'energia cinetica di un corpo, a massa costante?",options:["Ridurre la velocità","Ridurre il volume","Ridurre la temperatura","Aumentare la velocità"],answer:3}
];
const axes=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const sectors=["+X","−X","+Y","−Y","+Z","−Z"];
export const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export function reachable(nodes,position,radius,tolerance){
 return nodes.map(n=>({...n,distance:distance(position,n.position)})).filter(n=>n.distance>0&&Math.abs(n.distance-radius)<=tolerance+1e-8).sort((a,b)=>a.distance-b.distance||a.id.localeCompare(b.id));
}
export function newGame(map){
 const home=map.nodes.find(n=>n.id==="sol");
 if(!home||!(map.parameters.step>0)||!(map.parameters.tolerance>=0))throw Error("Mappa non valida");
 return {nodes:map.nodes.slice(),step:map.parameters.step,tolerance:map.parameters.tolerance,position:home.position.slice(),current:home.id,phase:"roll",turn:1,resources:0,lastVoid:false,face:null,radius:null,options:[],questionIndex:0,question:null,result:null,visited:[home.id]};
}
function radialPoint(pos,radius,axis){return pos.map((v,i)=>v+radius*axis[i]);}
export function roll(state,sides,random=Math.random){
 if(state.phase!=="roll"||!DICE.includes(sides))return state;
 const face=Math.min(sides,Math.max(1,Math.floor(random()*sides)+1)),radius=face*state.step;
 let options=reachable(state.nodes,state.position,radius,state.tolerance).map(n=>({...n,kind:"catalogue"}));
 // Persisted procedural destinations keep their own provenance.
 options=options.map(n=>n.source==="procedural"?{...n,kind:"procedural"}:n);
 if(!options.length){
   // Experimental recovery rule: the first empty shell ends this turn;
   // if the next shell is empty too, offer plausible non-catalogued destinations.
   if(state.lastVoid){
     options=[0,2,4].map((a,i)=>({id:"fallback-"+state.turn+"-"+i,name:i===1?"Campo di asteroidi non catalogato":"Pianeta errante non catalogato",type:i===1?"asteroids":"ffp",position:radialPoint(state.position,radius,axes[a]),distance:radius,source:"procedural",kind:"procedural",detail:"Destinazione immaginaria di ripiego"}));
   }else{
     options=axes.map((axis,i)=>({id:"void-"+state.turn+"-"+i,name:"Settore "+sectors[i],type:"void",position:radialPoint(state.position,radius,axis),distance:radius,source:"simulation",kind:"void"}));
   }
 }
 return {...state,phase:"choose",face,radius,options,result:null};
}
export function choose(state,id){
 if(state.phase!=="choose")return state;
 const target=state.options.find(n=>n.id===id);if(!target)return state;
 if(target.kind==="void")return {...state,position:target.position.slice(),current:null,phase:"roll",turn:state.turn+1,options:[],lastVoid:true,result:"Salto nel vuoto. Turno concluso.",question:null};
 const nodes=state.nodes.some(n=>n.id===id)?state.nodes:[...state.nodes,{id:target.id,name:target.name,type:target.type,position:target.position.slice(),source:target.source,detail:target.detail}];
 return {...state,nodes,position:target.position.slice(),current:id,phase:"quiz",options:[],lastVoid:false,question:QUESTIONS[state.questionIndex%QUESTIONS.length],visited:state.visited.includes(id)?state.visited:[...state.visited,id],result:null};
}
export function answer(state,index){
 if(state.phase!=="quiz"||!Number.isInteger(index)||index<0||index>=state.question.options.length)return state;
 const correct=index===state.question.answer;
 return {...state,phase:"roll",turn:state.turn+1,resources:state.resources+(correct?1:0),questionIndex:state.questionIndex+1,question:null,result:correct?"Identità verificata. Campione acquisito.":"Verifica non superata. Raccolta non autorizzata."};
}
