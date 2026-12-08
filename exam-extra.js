// Refuerzo urgente basado en las páginas 5–29 de Kids Can! Level 1.
// Se añade al final de las misiones existentes para conservar todo el progreso.
missions.push(
{id:'exam-u1-story',group:5,title:'Sam’s Space Story · Understand the story',world:'📖 UNIT 1 · STORY COMPREHENSION',kind:'quiz',items:[
['🚀','rocket','What do the children travel in?'],
['🌍','globe','What can you see in the classroom?'],
['🚂','train','What do the children play with?'],
['🐿️','squirrel','What animal is Sam?']
]},
{id:'exam-u1-r-sound',group:5,title:'Sam’s Sounds · The letter R',world:'🔤 UNIT 1 · PRONUNCIATION',kind:'spell',items:[
['🔴','red'],['📏','ruler'],['🧽','rubber'],['🚀','rocket']
]},
{id:'exam-u1-classroom',group:5,title:'Classroom Check · Vocabulary and spelling',world:'🏫 UNIT 1 · CLASSROOM WORDS',kind:'spell',items:[
['🖊️','pen'],['🧽','rubber'],['🖍️','pencil case'],['✏️','pencil'],['✂️','sharpener'],['💻','computer'],['🖍️','crayon'],['📏','ruler'],['🪑','desk'],['🚪','cupboard'],['📚','shelf'],['🗑️','bin']
]},
{id:'exam-u1-phrases',group:5,title:'Can I have…? · Classroom English',world:'🗣️ UNIT 1 · COMMUNICATION',kind:'phrase',items:[
{prompt:'Pide una goma: Can I have a rubber, please?',answer:'Can I have a rubber, please?'},
{prompt:'Pide un lápiz: Can I have a pencil, please?',answer:'Can I have a pencil, please?'},
{prompt:'¿Dónde está mi bolígrafo? Where’s my pen?',answer:"Where's my pen?"},
{prompt:'Responde: It’s here.',answer:"It's here."}
]},
{id:'exam-u2-family',group:5,title:'Family and Feelings · Quick review',world:'👨‍👩‍👧‍👦 UNIT 2 · FAMILY & FEELINGS',kind:'quiz',items:[
['👦','brother','How do you say hermano?'],
['👧','sister','How do you say hermana?'],
['👵','grandma','How do you say abuela?'],
['👩','mum','How do you say mamá?'],
['👨','dad','How do you say papá?'],
['👩','aunt','How do you say tía?'],
['👨','uncle','How do you say tío?'],
['😢','sad','How do you say triste?'],
['😊','happy','How do you say feliz?'],
['📏','tall','How do you say alto?'],
['🤏','short','How do you say bajo?'],
['👶','young','How do you say joven?'],
['👴','old','How do you say mayor?']
]},
{id:'exam-u2-birthday',group:5,title:'Birthday Party · Words and actions',world:'🎂 UNIT 2 · BIRTHDAYS',kind:'quiz',items:[
['🎂','birthday cake','What do you have at a birthday party?'],
['💌','birthday cards','What can you get for your birthday?'],
['🎁','presents','What do you open at a birthday party?'],
['🎵','play musical statues','What party game can you play?'],
['🎁','pass the parcel','What party game uses a parcel?']
]},
{id:'exam-final-mixed',group:5,title:'Exam Practice · Mixed challenge',world:'🏆 UNIT 1 + UNIT 2 · EXAM PRACTICE',kind:'quiz',items:[
['🔴','red','What colour is it?'],
['📏','ruler','What is this classroom object?'],
['🧽','rubber','What is this classroom object?'],
['👨','uncle','Who is your mum’s or dad’s brother?'],
['👵','grandma','Who is your mum’s or dad’s mother?'],
['😢','sad','How does the character feel?'],
['📏','tall','Is he tall or short?'],
['🎂','cake','What is this birthday food?'],
['🖍️','crayon','What do you use to colour?'],
['💻','computer','What can you use in the classroom?']
]}
);
updateLevelMap();
