// Recorridos ampliados: dos misiones distintas por dificultad y mundo.
// Vocabulario y estructuras basados en el material de Kids Can! Level 1 compartido.
(function(){
const sets=[
{g:0,n:"Hello & Me",e:"👋",levels:{
easy:[["Hello time","quiz",[['👋','hello','Say hello!'],['🙂','hi','Another way to say hello.'],['😊','goodbye','Say goodbye!'],['🌟','My name is Noa','Complete: My name is Noa.']]],["How are you?","quiz",[['🙂','I am fine','How are you?'],['👋','Hello','Greet someone.'],['😊','Goodbye','You are leaving.'],['💬','How are you?','Ask someone how they are.']]]],
normal:[["Build your introduction","phrase",[{prompt:"Di: Me llamo Noa.",answer:"My name is Noa."},{prompt:"Di: ¿Cómo estás?",answer:"How are you?"},{prompt:"Di: Estoy bien.",answer:"I am fine."},{prompt:"Di: Hola.",answer:"Hello."}]],["Choose the right reply","quiz",[['🙂','I am fine','How are you?'],['👋','Goodbye','You are leaving.'],['😊','Hello','You meet someone.'],['💬','How are you?','Ask about someone.']]]],
hard:[["Write the greetings","spell",[['👋','hello'],['🙂','goodbye'],['😊','hi'],['💬','fine']]],["Write the introduction","phrase",[{prompt:"Escribe: Me llamo Noa.",answer:"My name is Noa."},{prompt:"Escribe: Estoy bien.",answer:"I am fine."},{prompt:"Escribe: ¿Cómo estás?",answer:"How are you?"},{prompt:"Escribe: Adiós.",answer:"Goodbye."}]]]}},
{g:1,n:"Numbers",e:"🔢",levels:{
easy:[["Count 1 to 5","quiz",[['1️⃣','one','Number 1'],['2️⃣','two','Number 2'],['3️⃣','three','Number 3'],['4️⃣','four','Number 4'],['5️⃣','five','Number 5']]],["Count 6 to 10","quiz",[['6️⃣','six','Number 6'],['7️⃣','seven','Number 7'],['8️⃣','eight','Number 8'],['9️⃣','nine','Number 9'],['🔟','ten','Number 10']]]],
normal:[["Numbers in order","spell",[['1️⃣','one'],['3️⃣','three'],['5️⃣','five'],['7️⃣','seven'],['9️⃣','nine']]],["More numbers","spell",[['2️⃣','two'],['4️⃣','four'],['6️⃣','six'],['8️⃣','eight'],['🔟','ten']]]],
hard:[["Write numbers 1–5","spell",[['1️⃣','one'],['2️⃣','two'],['3️⃣','three'],['4️⃣','four'],['5️⃣','five']]],["Write numbers 6–10","spell",[['6️⃣','six'],['7️⃣','seven'],['8️⃣','eight'],['9️⃣','nine'],['🔟','ten']]]]}},
{g:2,n:"Colours",e:"🎨",levels:{
easy:[["Meet the colours","quiz",[['🔴','red','What colour?'],['🔵','blue','What colour?'],['🟡','yellow','What colour?'],['🟢','green','What colour?']]],["More colours","quiz",[['🟠','orange','What colour?'],['🟣','purple','What colour?'],['🔴','red','What colour?'],['🔵','blue','What colour?']]]],
normal:[["Colour spelling","spell",[['🔴','red'],['🔵','blue'],['🟡','yellow'],['🟢','green']]],["Mix the colours","quiz",[['🟠','orange','Red + yellow make…'],['🟢','green','Blue + yellow make…'],['🟣','purple','Red + blue make…']]]],
hard:[["Write the colours","spell",[['🟠','orange'],['🟣','purple'],['🟡','yellow'],['🟢','green']]],["Remember the mixtures","spell",[['🟠','orange'],['🟢','green'],['🟣','purple']]]]}},
{g:3,n:"Classroom",e:"🏫",levels:{
easy:[["My classroom things","quiz",[['🖊️','pen','What is it?'],['🧽','rubber','What is it?'],['✏️','pencil','What is it?'],['📏','ruler','What is it?']]],["More classroom things","quiz",[['🖍️','crayon','What is it?'],['💻','computer','What is it?'],['✂️','sharpener','What is it?'],['🖍️','pencil case','What is it?']]]],
normal:[["Classroom spelling","spell",[['🖊️','pen'],['🧽','rubber'],['✏️','pencil'],['📏','ruler'],['🖍️','crayon']]],["Where is it?","phrase",[{prompt:"Responde: Está aquí.",answer:"It's here."},{prompt:"Pregunta: ¿Dónde está mi bolígrafo?",answer:"Where's my pen?"},{prompt:"Di: El sacapuntas está en la papelera.",answer:"The sharpener is in the bin."},{prompt:"Pide un lápiz.",answer:"Can I have a pencil, please?"}]]],
hard:[["Write classroom objects","spell",[['💻','computer'],['✂️','sharpener'],['🖍️','pencil case'],['🪑','desk'],['🚪','cupboard']]],["Furniture and communication","spell",[['📚','shelf'],['🗑️','bin'],['🪑','desk'],['🖊️','pen'],['📏','ruler']]]]}},
{g:4,n:"My Family",e:"👨‍👩‍👧‍👦",levels:{
easy:[["My family","quiz",[['👩','mum','Who is it?'],['👨','dad','Who is it?'],['👦','brother','Who is it?'],['👧','sister','Who is it?']]],["My relatives","quiz",[['👵','grandma','Who is it?'],['👴','grandpa','Who is it?'],['👩','aunt','Who is it?'],['👨','uncle','Who is it?']]]],
normal:[["Describe people","quiz",[['📏','tall','Not short'],['🤏','short','Not tall'],['👶','young','Not old'],['👴','old','Not young']]],["Feelings","quiz",[['😊','happy','How does the person feel?'],['😢','sad','How does the person feel?'],['🤩','excited','How does the person feel?'],['😟','worried','How does the person feel?']]]],
hard:[["Write family words","spell",[['👵','grandma'],['👴','grandpa'],['👩','aunt'],['👨','uncle'],['👧','sister']]],["Write descriptions","spell",[['📏','tall'],['🤏','short'],['👶','young'],['👴','old'],['😊','happy']]]]}},
{g:5,n:"Story & Exam",e:"🏆",levels:{
easy:[["Birthday words","quiz",[['🎂','birthday cake','At a birthday party…'],['💌','birthday cards','What can you receive?'],['🎁','presents','What do you open?'],['🎵','play musical statues','Name a party game.']]],["Sounds and story words","quiz",[['🔴','red','The /r/ sound'],['📏','ruler','The /r/ sound'],['🧽','rubber','The /r/ sound'],['🚀','rocket','The /r/ sound']]]],
normal:[["Party games","spell",[['🎂','birthday cake'],['💌','birthday cards'],['🎁','presents'],['🎵','pass the parcel']]],["Story and classroom review","quiz",[['📏','ruler',"What's missing? Where's my…?"],['🧽','rubber','Classroom object'],['🚀','rocket','Word with the /r/ sound'],['🔴','red','Word with the /r/ sound']]]],
hard:[["Write birthday vocabulary","spell",[['🎂','birthday cake'],['💌','birthday cards'],['🎁','presents'],['🎵','pass the parcel']]],["Mixed exam challenge","spell",[['📏','ruler'],['🧽','rubber'],['👵','grandma'],['👨','uncle'],['😢','sad']]]]}}
];
const ids={easy:"e",normal:"m",hard:"h"};
sets.forEach(w=>Object.keys(w.levels).forEach(level=>w.levels[level].forEach((mission,i)=>{
missions.push({id:"path-w"+w.g+"-"+ids[level]+(i+1),group:w.g,title:mission[0],world:w.e+" "+w.n+" · "+(level==="easy"?"FÁCIL":level==="normal"?"MEDIO":"EXPERTO"),kind:mission[1],items:mission[2]});
})));
window.noaDifficultyPaths=sets.map(w=>({group:w.g,levels:Object.fromEntries(Object.keys(w.levels).map(level=>[level,w.levels[level].map((_,i)=>"path-w"+w.g+"-"+ids[level]+(i+1))]))}));
})();