// Noa's English Quest — recorrido definitivo de repaso.
// Contenido limitado a Kids Can! Level 1, Units 1–2.
// Solo se incluyen palabras y estructuras cotejadas con el material compartido.
(function(){
const sets=[
{g:0,n:"Hello & Introductions",e:"👋",d:"Saludos y presentación",levels:{
easy:[
["Hello and goodbye","quiz",[['👋','Hello','Saluda.'],['🙂','Hi','Otra forma de saludar.'],['👋','Goodbye','Despídete.']]],
["Meet someone","quiz",[['💬','Nice to meet you','Conoces a alguien.'],['🙂','Hello','Saluda.'],['👋','Goodbye','Te despides.']]]
],
normal:[
["Choose the greeting","quiz",[['👋','Hello','Saluda al llegar.'],['🙂','Goodbye','Despídete.'],['💬','Nice to meet you','Responde al conocer a alguien.']]],
["Complete your introduction","phrase",[{prompt:"Di: Me llamo… (usa tu nombre).",answer:"My name is Noa."},{prompt:"Di: Encantada de conocerte.",answer:"Nice to meet you."}]]
],
hard:[
["Write the greetings","spell",[['👋','Hello'],['🙂','Goodbye'],['💬','Nice to meet you']]],
["Write your introduction","phrase",[{prompt:"Escribe: Me llamo Noa.",answer:"My name is Noa."},{prompt:"Escribe: Encantada de conocerte.",answer:"Nice to meet you."}]]
]}},
{g:1,n:"Classroom Objects",e:"✏️",d:"Objetos del aula",levels:{
easy:[
["Find the classroom objects","quiz",[['🖊️','pen','What is it?'],['🧽','rubber','What is it?'],['🖍️','pencil case','What is it?'],['✏️','pencil','What is it?']]],
["More classroom objects","quiz",[['💻','computer','What is it?'],['🖍️','crayon','What is it?'],['📏','ruler','What is it?'],['✂️','sharpener','What is it?']]]
],
normal:[
["Classroom spelling","spell",[['🖊️','pen'],['🧽','rubber'],['🖍️','pencil case'],['✏️','pencil'],['💻','computer'],['🖍️','crayon'],['📏','ruler'],['✂️','sharpener']]],
["Choose the object","quiz",[['🖊️','pen','Objeto para escribir.'],['🧽','rubber','Objeto para borrar.'],['📏','ruler','Objeto para medir.'],['✂️','sharpener','Objeto para sacar punta.']]]
],
hard:[
["Write the classroom words","spell",[['🖊️','pen'],['🧽','rubber'],['🖍️','pencil case'],['✏️','pencil'],['💻','computer'],['🖍️','crayon'],['📏','ruler'],['✂️','sharpener']]],
["Mixed classroom spelling","spell",[['📏','ruler'],['🖍️','crayon'],['💻','computer'],['✂️','sharpener'],['🧽','rubber']]]
]}},
{g:2,n:"In the Classroom",e:"🏫",d:"Muebles, lugares y dónde están las cosas",levels:{
easy:[
["Classroom furniture","quiz",[['🪑','desk','What is it?'],['🚪','cupboard','What is it?'],['📚','shelf','What is it?'],['🗑️','bin','What is it?']]],
["Where is the object?","quiz",[['🗑️','in the bin','The sharpener is…'],['📍',"It's here.","Where's my pen? —"],['🪑','desk','Classroom furniture.']]]
],
normal:[
["Write the furniture words","spell",[['🪑','desk'],['🚪','cupboard'],['📚','shelf'],['🗑️','bin']]],
["Classroom questions","phrase",[{prompt:"Pregunta: ¿Dónde está mi bolígrafo?",answer:"Where's my pen?"},{prompt:"Responde: Está aquí.",answer:"It's here."},{prompt:"Pregunta: ¿Dónde está el sacapuntas?",answer:"Where's the sharpener?"},{prompt:"Responde: El sacapuntas está en la papelera.",answer:"The sharpener is in the bin."}]]
],
hard:[
["Spell the classroom furniture","spell",[['🪑','desk'],['🚪','cupboard'],['📚','shelf'],['🗑️','bin']]],
["Write the classroom sentences","phrase",[{prompt:"Escribe: ¿Dónde está mi bolígrafo?",answer:"Where's my pen?"},{prompt:"Escribe: Está aquí.",answer:"It's here."},{prompt:"Escribe: El sacapuntas está en la papelera.",answer:"The sharpener is in the bin."}]]
]}},
{g:3,n:"Colours",e:"🎨",d:"Colores primarios y mezclas",levels:{
easy:[
["Primary colours","quiz",[['🔴','red','What colour?'],['🟡','yellow','What colour?'],['🔵','blue','What colour?']]],
["Secondary colours","quiz",[['🟠','orange','Red + yellow make…'],['🟢','green','Blue + yellow make…'],['🟣','purple','Red + blue make…']]]
],
normal:[
["Write the colours","spell",[['🔴','red'],['🟡','yellow'],['🔵','blue'],['🟠','orange'],['🟢','green'],['🟣','purple']]],
["Remember the colour mixtures","quiz",[['🟠','orange','Red + yellow make…'],['🟢','green','Blue + yellow make…'],['🟣','purple','Red + blue make…']]]
],
hard:[
["Spell all six colours","spell",[['🔴','red'],['🟡','yellow'],['🔵','blue'],['🟠','orange'],['🟢','green'],['🟣','purple']]],
["Write the colour results","phrase",[{prompt:"Escribe el resultado: red + yellow.",answer:"orange"},{prompt:"Escribe el resultado: blue + yellow.",answer:"green"},{prompt:"Escribe el resultado: red + blue.",answer:"purple"}]]
]}},
{g:4,n:"My Family",e:"👨‍👩‍👧‍👦",d:"Familia, descripciones y emociones",levels:{
easy:[
["Family members","quiz",[['👩','mum','Who is it?'],['👨','dad','Who is it?'],['👦','brother','Who is it?'],['👧','sister','Who is it?']]],
["More family members","quiz",[['👵','grandma','Who is it?'],['👴','grandpa','Who is it?'],['👩','aunt','Who is it?'],['👨','uncle','Who is it?']]]
],
normal:[
["Describe your family","quiz",[['📏','tall','Not short.'],['🤏','short','Not tall.'],['👴','old','Not young.'],['🧒','young','Not old.']]],
["Family questions","phrase",[{prompt:"Pregunta: ¿Es esta tu hermana?",answer:"Is this your sister?"},{prompt:"Pregunta: ¿Es este tu hermano?",answer:"Is this your brother?"},{prompt:"Responde: Este es mi hermano.",answer:"This is my brother."},{prompt:"Responde: Sí, lo es.",answer:"Yes, it is."}]]
],
hard:[
["Write the family words","spell",[['👩','mum'],['👨','dad'],['👦','brother'],['👧','sister'],['👵','grandma'],['👴','grandpa'],['👩','aunt'],['👨','uncle']]],
["Write descriptions and feelings","spell",[['📏','tall'],['🤏','short'],['👴','old'],['🧒','young'],['😊','happy'],['😢','sad'],['🤩','excited'],['😟','worried']]]
]}},
{g:5,n:"Birthdays & Unit Review",e:"🎂",d:"Cumpleaños, juegos, historias y repaso",levels:{
easy:[
["Birthday words","quiz",[['🎂','birthday cake','At a birthday party…'],['💌','birthday cards','What can you receive?'],['🎁','presents','What do you get?']]],
["Birthday games","quiz",[['🎵','musical statues','A party game.'],['🎁','pass the parcel','A party game with a parcel.'],['🎂','birthday cake','Birthday food.']]]
],
normal:[
["Write birthday vocabulary","spell",[['🎂','birthday cake'],['💌','birthday cards'],['🎁','presents'],['🎵','musical statues'],['🎁','pass the parcel']]],
["Mixed Units 1–2","quiz",[['🧽','rubber','Classroom object.'],['🗑️','bin','Classroom furniture.'],['👵','grandma','Family member.'],['😢','sad','Feeling.'],['🎂','birthday cake','Birthday word.']]]
],
hard:[
["Spell the birthday words","spell",[['🎂','birthday cake'],['💌','birthday cards'],['🎁','presents'],['🎵','musical statues'],['🎁','pass the parcel']]],
["Final exam challenge","spell",[['📏','ruler'],['🗑️','bin'],['👵','grandma'],['👨','uncle'],['🤩','excited'],['🎂','birthday cake']]]
]}}
];
const ids={easy:"e",normal:"m",hard:"h"};
sets.forEach(w=>Object.keys(w.levels).forEach(level=>w.levels[level].forEach((mission,i)=>{
missions.push({id:"path-w"+w.g+"-"+ids[level]+(i+1),group:w.g,title:mission[0],world:w.e+" "+w.n+" · "+(level==="easy"?"FÁCIL":level==="normal"?"MEDIO":"EXPERTO"),kind:mission[1],items:mission[2]});
})));
window.noaDifficultyPaths=sets.map(w=>({group:w.g,levels:Object.fromEntries(Object.keys(w.levels).map(level=>[level,w.levels[level].map((_,i)=>"path-w"+w.g+"-"+ids[level]+(i+1))]))}));
})();
