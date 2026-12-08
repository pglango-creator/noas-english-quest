(function(){
const originalRender=render;
const cats=[
{id:0,n:"Hello & Me",e:"👋",d:"Saludos y presentaciones"},
{id:1,n:"Numbers",e:"🔢",d:"Números del 1 al 10"},
{id:2,n:"Colours",e:"🎨",d:"Colores y mezclas"},
{id:3,n:"Classroom",e:"🏫",d:"Objetos, muebles y ubicación"},
{id:4,n:"My Family",e:"👨‍👩‍👧‍👦",d:"Familia, descripciones y emociones"},
{id:5,n:"Story & Exam",e:"🏆",d:"Historias, sonidos, cumpleaños y repaso"}];
const curated={
0:["hello1","hello2"],1:["numbers1","numbers2"],2:["colours2","mixcolours","m21"],
3:["m30","m313","m312","exam-u1-phrases"],
4:["m42","m43","m418","m419","m420"],
5:["exam-u1-story","exam-u1-r-sound","exam-u2-birthday","m57","m511","exam-final-mixed"]};
let activeGroup=null,activeList=[],activePos=0,phraseBuild=[],missingPosition=0,missingWord="";

window.saveGameState=function(){
const state={mi,q,answers,selected,pairsFound,memDeck,memOpen,memFound,wordSelected,wordFound,sentenceChosen,wordGridData,difficulty,activeGroup,activeList,activePos};
localStorage.setItem(SAVE_KEY,JSON.stringify(state));
const b=$("resumeBtn");if(b)b.classList.remove("hidden");
};
window.resumeGame=function(){
try{
const raw=localStorage.getItem(SAVE_KEY);if(!raw){start();return;}
const state=JSON.parse(raw);
if(!restoreGameState()){start();return;}
activeGroup=Number.isInteger(state.activeGroup)?state.activeGroup:null;
activeList=Array.isArray(state.activeList)?state.activeList:[];
activePos=Number(state.activePos)||0;
$("home").classList.add("hidden");$("report").classList.add("hidden");$("game").classList.remove("hidden");
loadMission(true);
}catch(e){start();}
};
function drawCats(){
const el=$("levelMap");if(!el)return;
el.innerHTML=cats.map(c=>{
const path=window.noaDifficultyPaths?.find(x=>x.group===c.id)?.levels?.[difficulty];
const ids=path||curated[c.id];
const list=ids.map(id=>missions.find(m=>m.id===id)).filter(Boolean);
const done=list.filter(m=>completedMissions.includes(m.id)).length;
return '<button class="levelcard '+(done===list.length?'done':'')+'" style="text-align:left;cursor:pointer" onclick="startCategory('+c.id+')"><span style="font-size:22px">'+c.e+'</span> <b>'+c.n+'</b><small>'+c.d+'</small><small>'+(difficulty==='easy'?'🌱 Fácil':difficulty==='normal'?'⭐ Medio':'🏆 Experto')+' · '+done+'/'+list.length+' misiones</small></button>';
}).join("");
}
window.updateLevelMap=drawCats;
window.setDifficulty=function(level){
difficulty=level;localStorage.setItem("noaDifficulty",level);updateDifficultyUI();drawCats();
const note=$("difficultyNote");
if(note)note.textContent=level==="easy"?"Fácil: reconocer y elegir":level==="normal"?"Medio: completar y relacionar":"Experta: recordar y escribir sin pistas";
};
window.startCategory=function(group){
activeGroup=group;const path=window.noaDifficultyPaths?.find(x=>x.group===group)?.levels?.[difficulty];const ids=path||curated[group];activeList=ids.map(id=>missions.findIndex(m=>m.id===id)).filter(i=>i>=0);activePos=0;
if(!activeList.length)return;
mi=activeList[0];clearSavedGame();$("home").classList.add("hidden");$("report").classList.add("hidden");$("game").classList.remove("hidden");loadMission();
};
window.start=function(){
$("home").classList.remove("hidden");$("game").classList.add("hidden");$("report").classList.add("hidden");activeGroup=null;activeList=[];drawCats();updateStats();
};
window.nextMission=function(){
activePos++;
if(activePos>=activeList.length){
$("game").classList.add("hidden");$("home").classList.remove("hidden");clearSavedGame();
$("report").classList.remove("hidden");
$("report").innerHTML='<div class="confetti">🌈🎉</div><div class="title">¡Has terminado '+cats[activeGroup].n+'!</div><p>Misiones completadas: '+activeList.filter(i=>completedMissions.includes(missions[i].id)).length+' de '+activeList.length+'</p><button class="btn green" onclick="start()">Volver a las categorías</button>';
drawCats();return;
}
mi=activeList[activePos];loadMission();
};
function data(m,it){
if(m.kind==="phrase"||m.kind==="sentence")return {emoji:"📝",answer:it.answer,prompt:it.prompt||"Construye la frase en inglés"};
if(Array.isArray(it))return {emoji:it[0]||"⭐",answer:it[1],prompt:it[2]||"Elige la respuesta correcta"};
return {emoji:"⭐",answer:it.answer||"",prompt:it.prompt||it.question||"Escribe la respuesta"};
}
function norm(s){return normAnswer(s).replace(/[’']/g,"'");}
function answersPool(m){return [...new Set(m.items.map(it=>data(m,it).answer).filter(Boolean))];}
// Safely encode JS string arguments inside double-quoted HTML attributes.
function htmlArg(value){return JSON.stringify(String(value)).replace(/"/g,"&quot;");}
function options(correct,pool,count){
const others=[...new Set(pool.map(String).filter(x=>norm(x)!==norm(correct)))].sort(()=>Math.random()-.5);
return [correct,...others.slice(0,count-1)].sort(()=>Math.random()-.5);
}
function advance(given,correct){
answers.push({given:String(given),correct:String(correct)});
if(norm(given)===norm(correct))celebrate();
q++;if(q>=missions[mi].items.length)showCorrections();else render();
}
window.curriculumChoice=function(v){advance(v,data(missions[mi],missions[mi].items[q]).answer);};
window.curriculumText=function(){
const x=$("curriculumAnswer");if(!x||!x.value.trim()){alert("Escribe tu respuesta primero.");return;}
advance(x.value.trim(),data(missions[mi],missions[mi].items[q]).answer);
};
window.curriculumLetter=function(v){const answer=String(data(missions[mi],missions[mi].items[q]).answer);const built=answer.slice(0,missingPosition)+v+answer.slice(missingPosition+1);advance(built,answer);};
window.curriculumBuild=function(w){phraseBuild.push(w);const x=$("phraseBuilt");if(x)x.textContent=phraseBuild.join(" ");};
window.curriculumCheckBuild=function(){
const correct=data(missions[mi],missions[mi].items[q]).answer;
const given=phraseBuild.join(" ");phraseBuild=[];advance(given,correct);
};
window.render=function(){
const m=missions[mi],stage=$("stage");
if(!m.items||!["quiz","colour","final","spell","phrase","sentence","odd"].includes(m.kind)){originalRender();return;}
progress();saveGameState();
const it=data(m,m.items[q]),pool=answersPool(m);
const badge=difficulty==="easy"?"FÁCIL · Reconoce":difficulty==="normal"?"MEDIO · Completa":"EXPERTA · Recuerda sin pistas";
let html='<div class="gamebadge">'+badge+'</div><div class="bigemoji">'+it.emoji+'</div><div class="prompt">'+it.prompt+'</div>';
if(m.kind==="phrase"||m.kind==="sentence"){
if(difficulty==="easy"){
phraseBuild=[];
const words=it.answer.replace(/[.!?]/g,"").split(/\s+/).sort(()=>Math.random()-.5);
html+='<p class="sub">Toca las palabras en el orden correcto.</p><div class="choices">'+words.map(w=>'<button class="choice" onclick="curriculumBuild('+htmlArg(w)+')">'+w+'</button>').join("")+'</div><div class="result"><b>Tu frase:</b><p id="phraseBuilt"></p></div><button class="btn green" style="width:100%" onclick="curriculumCheckBuild()">Comprobar frase</button>';
}else if(difficulty==="normal"){
html+='<p class="sub">Elige la frase que expresa exactamente lo que pide el ejercicio.</p><div class="choices">'+options(it.answer,pool,4).map(o=>'<button class="choice" onclick="curriculumChoice('+htmlArg(o)+')">'+o+'</button>').join("")+'</div>';
}else{
html+='<p class="sub">Escribe la frase completa de memoria.</p><input id="curriculumAnswer" type="text" autocomplete="off" placeholder="Write the sentence..."><button class="btn green" style="width:100%;margin-top:12px" onclick="curriculumText()">Comprobar</button>';
}
}else if(m.kind==="spell"){
if(difficulty==="easy"){
html+='<p class="sub">Reconoce la palabra correcta.</p><div class="choices">'+options(it.answer,pool,3).map(o=>'<button class="choice" onclick="curriculumChoice('+htmlArg(o)+')">'+o+'</button>').join("")+'</div>';
}else if(difficulty==="normal"){
const word=String(it.answer),pos=Math.max(0,Math.floor(word.length/2)),masked=word.slice(0,pos)+"_"+word.slice(pos+1);missingPosition=pos;missingWord=word;
const letters=[word[pos],...([...new Set(["a","e","i","o","u","r","s","t"].filter(x=>x!==word[pos]))].sort(()=>Math.random()-.5).slice(0,3))].sort(()=>Math.random()-.5);
html+='<p class="sub">Completa la letra que falta.</p><div class="result" style="text-align:center;font-size:30px;font-weight:900;letter-spacing:5px">'+masked.toUpperCase()+'</div><div class="choices">'+letters.map(x=>'<button class="choice" onclick="curriculumLetter('+htmlArg(x)+')">'+x.toUpperCase()+'</button>').join("")+'</div>';
}else{
html+='<p class="sub">Escribe la palabra entera sin ver el modelo.</p><input id="curriculumAnswer" type="text" autocomplete="off" placeholder="Write the word..."><button class="btn green" style="width:100%;margin-top:12px" onclick="curriculumText()">Comprobar</button>';
}
}else if(difficulty==="hard"){
html+='<p class="sub">Reto experto: escribe la respuesta de memoria.</p><input id="curriculumAnswer" type="text" autocomplete="off" placeholder="Write in English..."><button class="btn green" style="width:100%;margin-top:12px" onclick="curriculumText()">Comprobar</button>';
}else{
const count=difficulty==="easy"?2:4;
html+='<p class="sub">'+(difficulty==="easy"?"Elige entre dos respuestas.":"Ahora tienes cuatro opciones: fíjate bien.")+'</p><div class="choices">'+options(it.answer,pool,count).map(o=>'<button class="choice" onclick="curriculumChoice('+htmlArg(o)+')">'+o+'</button>').join("")+'</div>';
}
html+='<p class="sub">Pregunta '+(q+1)+' de '+m.items.length+'</p><div class="btnrow"><button class="btn alt" onclick="speak('+htmlArg(it.answer)+')">🔊 Escuchar modelo</button></div>';
stage.innerHTML=html;
};
document.addEventListener("DOMContentLoaded",()=>{
const note=document.createElement("p");note.id="difficultyNote";note.className="sub";note.textContent="Fácil: reconocer y elegir";
const diff=document.querySelector(".difficulty");if(diff)diff.insertAdjacentElement("afterend",note);
drawCats();updateDifficultyUI();
});
drawCats();
})();