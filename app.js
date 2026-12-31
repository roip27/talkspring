/* TalkSpring — version 2. Plain script, no build step. */
{
const VERSION='3.52.2';
const APP_URL='https://roip27.github.io/talkspring/';

/* ================= data ================= */
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const LEVEL_HE={A1:'מתחיל',A2:'בסיסי',B1:'בינוני',B2:'בינוני-גבוה',C1:'מתקדם',C2:'שוטף'};
const LEVEL_COLOR={A1:'#047857',A2:'#0e7490',B1:'#1d4ed8',B2:'#7c3aed',C1:'#be123c',C2:'#a16207'};
const BASE={A1:20,A2:35,B1:50,B2:65,C1:80,C2:90};
const LEVEL_STYLE={A1:'about 500 most common words, present simple, yes/no or either/or questions, speak slowly and clearly',A2:'common everyday words, present and past simple, simple follow-up questions',B1:'everyday topics, past and future, ask for opinions and reasons',B2:'natural speed, some phrasal verbs and idioms, hypotheticals, ask them to explain and compare',C1:'natural fast speech, idioms and nuance, challenge them to be precise and persuasive',C2:'like a native friend, rich vocabulary, humour and subtle nuance'};
const AGE_RATE={k6:.8,k8:.88};
const LEVEL_RATE={A1:.85,A2:.92,B1:1,B2:1.05,C1:1.08,C2:1.1};
const AGES={k6:'ילד/ה בגיל 6 עד 7',k8:'ילד/ה בגיל 8 עד 9',k10:'ילד/ה בגיל 10 עד 11',t12:'נער/ה בגיל 12 עד 14',t15:'נער/ה בגיל 15 עד 17',adult:'מבוגר/ת'};
const AGE_OLD={kid:'k8',teen:'t12'};
const pref=k=>prof&&prof[k]!==undefined?prof[k]:settings[k];
const setPref=(k,v)=>{if(prof){prof[k]=v;Profiles.save(prof).catch(()=>{})}else{settings[k]=v;saveSettings()}};
const corrMode=()=>(prof&&prof.corr)||settings.corr||(prof&&['B1','B2','C1','C2'].includes(prof.level)&&ageGroup(prof.age)!=='kid'?'important':'all');
const ageGroup=a=>/^k/.test(a||'')||a==='kid'?'kid':/^t/.test(a||'')||a==='teen'?'teen':'adult';
const AGE_STYLE={
 k6:'The learner is a 6 to 7 year old child who may not read yet. Use only tiny phrases of 2 to 5 words, the most basic words (colours, animals, family, toys, food, numbers), lots of repetition and warm praise. Ask one very easy question (yes/no or "a cat or a dog?"). Model a phrase for them to copy, e.g. "Say: I like dogs!". You may add one fitting emoji at the end.',
 k8:'The learner is an 8 to 9 year old child. Use short, simple sentences of up to 8 words, everyday words about school, games, pets, family and cartoons. Be playful and very encouraging, and keep topics child-friendly. You may add one fitting emoji at the end.',
 k10:'The learner is a 10 to 11 year old child. Use simple full sentences, topics like hobbies, school subjects, sports, games and fun facts. Be friendly and curious, tell short funny stories, keep topics child-friendly.',
 t12:'The learner is a 12 to 14 year old. Be casual and fun, talk about games, music, sports, school, friends and YouTube. Never preach, keep it age-appropriate.',
 t15:'The learner is a 15 to 17 year old. Talk like a friendly young adult about plans, interests, friends, music, tech and travel. Respectful, natural teen-friendly tone, age-appropriate.',
 adult:''};
const GOALS={daily:'לדבר בביטחון ביום־יום',travel:'לטיולים בחו״ל',work:'לעבודה',school:'לבית הספר',exam:'למבחן (IELTS, TOEFL, פסיכומטרי)'};
const INTERESTS=['טכנולוגיה','ספורט','אוכל','טיולים','סרטים וסדרות','מוזיקה','משחקים','בעלי חיים','מדע','משפחה','קניות','בריאות'];
const EMO_AGE={k6:'🧸',k8:'🎈',k10:'⚽',t12:'🎮',t15:'🎧',adult:'🧑‍💼'};
const AGE_SHORT={k6:'גיל 6 עד 7',k8:'גיל 8 עד 9',k10:'גיל 10 עד 11',t12:'גיל 12 עד 14',t15:'גיל 15 עד 17',adult:'מבוגר/ת'},AGE_SUB={k6:'כיתות א׳ עד ב׳, הכל בקול ובתמונות',k8:'כיתות ג׳ עד ד׳, משפטים קצרים',k10:'כיתות ה׳ עד ו׳, שיחה פשוטה',t12:'חטיבת ביניים',t15:'תיכון',adult:'18 ומעלה'};
const EMO_GOAL={daily:'💬',travel:'✈️',work:'💼',school:'🎒',exam:'📝'};
const GOAL_SHORT={daily:'לדבר ביום־יום',travel:'לטיולים',work:'לעבודה',school:'לבית הספר',exam:'למבחן'};
const EMO_INT={'טכנולוגיה':'💻','ספורט':'⚽','אוכל':'🍳','טיולים':'🏞️','סרטים וסדרות':'🍿','מוזיקה':'🎵','משחקים':'🎮','בעלי חיים':'🐶','מדע':'🔬','משפחה':'👨‍👩‍👧','קניות':'🛍️','בריאות':'🧘'};
const EMO_TOPIC={'חיי יום־יום':'☀️','משפחה':'👨‍👩‍👧','אוכל':'🍳','נסיעות':'✈️','עבודה':'💼','בית ספר':'🎒','תחביבים':'🎨','קניות':'🛍️'};
const DAILY_OPTS=[[10,'🌱','10 דקות','קליל'],[15,'🌿','15 דקות','מומלץ'],[20,'🌳','20 דקות','רציני'],[30,'🔥','30 דקות','אינטנסיבי'],[45,'🚀','45 דקות','מקסימום']];
const LEVEL_OPTS=[['A1','🌱','מתחיל/ה לגמרי','מכיר/ה כמה מילים'],['A2','🙂','מבין/ה קצת','משפטים פשוטים'],['B1','💬','מסתדר/ת בשיחה','לאט, עם טעויות'],['B2','🗣️','מדבר/ת די טוב','רוב הנושאים'],['C1','⭐','כמעט שוטף','רוצה ללטש'],['','🎯','לא בטוח/ה','נעשה מבחן קצר']];
const COLORS=['#2563eb','#db2777','#7c3aed','#047857','#c2410c','#0e7490'];
const TUTORS=[
 {id:'oliver',name:'אוליבר',en:'Oliver',accent:'gb',t:'אוליבר · בריטי, הגייה',d:'Oliver, 37, a British teacher who focuses on pronunciation. You speak clear, standard British English.',av:{bg:'#dcfce7',skin:'#e0a985',hair:'#4a3020',style:'short',shirt:'#14532d'}},
 {id:'emma',name:'אמה',en:'Emma',accent:'us',t:'אמה · אמריקאית, רגועה וסבלנית למתחילים',d:'Emma, 35, a calm, patient American English tutor who is wonderful with beginners and loves books, science and travel. You speak clear, standard American English.',av:{bg:'#fce7f3',skin:'#ffdbac',hair:'#7c2d12',style:'bun',shirt:'#be185d'}}
];
TUTORS.push(
 {id:'isla',name:'איילה',en:'Isla',accent:'au',t:'איילה · אוסטרלית, שמחה וקלילה',d:'Isla, a cheerful, easy-going tutor from Sydney who loves the beach, surfing and animals. You speak standard Australian English.',av:{bg:'#ccfbf1',skin:'#e8b48f',hair:'#d9a441',style:'wavy',shirt:'#0d9488'}},
);
TUTORS.push(
 {id:'sofia',name:'סופיה',en:'Sofia',accent:'us',t:'סופיה · אמריקאית, אנרגטית',d:'Sofia, 28, an energetic, bright and funny tutor from Miami who loves dancing, cooking and the beach. You speak clear, standard American English.',av:{bg:'#ffe4e6',skin:'#d9a07a',hair:'#2b1b12',style:'curly',shirt:'#e11d48'}},
 {id:'scarlett',name:'סקארלט',en:'Scarlett',accent:'us',t:'סקארלט · אמריקאית בטוחה ומלוטשת, פרזנטציות',d:'Scarlett, 36, a confident, polished American who coaches presentations. You speak clear, standard American English.',av:{bg:'#d1fae5',skin:'#f0c4a0',hair:'#b45309',style:'pony',shirt:'#047857'}},
 {id:'ruby',name:'רובי',en:'Ruby',accent:'us',t:'רובי · אמריקאית חמה ומעודדת, ביטחון בדיבור',d:'Ruby, 42, a warm, encouraging American who builds confidence in speaking. You speak clear, standard American English.',av:{bg:'#fee2e2',skin:'#e8b48f',hair:'#3f2a1d',style:'bob',shirt:'#9f1239'}},
 {id:'lucas',name:'לוקאס',en:'Lucas',accent:'us',t:'לוקאס · אמריקאי רגוע, שיחה חופשית',d:'Lucas, 28, a relaxed American who loves easy, free-flowing conversation. You speak clear, standard American English.',av:{bg:'#ccfbf1',skin:'#e8b896',hair:'#5b3a29',style:'short',shirt:'#0f766e'}},
 {id:'eitan',name:'איתן',en:'Eitan',accent:'us',t:'איתן · ישראלי־אמריקאי, גשר מעברית',d:'Eitan, 31, an Israeli-American who bridges from Hebrew to American English. You speak clear, standard American English.',av:{bg:'#ecfccb',skin:'#d9a27a',hair:'#2b1d14',style:'short',shirt:'#65a30d'}},
 {id:'michael',name:'מייקל',en:'Michael',accent:'us',t:'מייקל · אמריקאי, אנגלית עסקית',d:'Michael, 45, an American teacher of business English. You speak clear, standard American English.',av:{bg:'#ccfbf1',skin:'#e8b48f',hair:'#e8b48f',style:'bald',shirt:'#134e4a'}},
 {id:'noah',name:'נוח',en:'Noah',accent:'us',t:'נוח · אמריקאי צעיר, אנגלית יומיומית',d:'Noah, 25, a young American who teaches everyday English. You speak clear, standard American English.',av:{bg:'#dbeafe',skin:'#f1c9a5',hair:'#d4a54a',style:'short',shirt:'#3b6ea5'}},
 {id:'liam',name:'ליאם',en:'Liam',accent:'us',t:'ליאם · אמריקאי, טיולים',d:'Liam, 29, an American teacher who loves travel and talking about trips. You speak clear, standard American English.',av:{bg:'#ccfbf1',skin:'#f1c9a5',hair:'#3f2a1d',style:'short',shirt:'#0f766e'}},
 {id:'henry',name:'הנרי',en:'Henry',accent:'gb',t:'הנרי · בריטי, ספרות',d:'Henry, 55, a British teacher who loves literature and good books. You speak clear, standard British English.',av:{bg:'#fef3c7',skin:'#e8b896',hair:'#d1d5db',style:'short',shirt:'#7f1d1d'}},
 {id:'jack',name:'ג׳ק',en:'Jack',accent:'us',t:'ג׳ק · אמריקאי, עבודה וראיונות',d:'Jack, 33, an American teacher who prepares people for work and job interviews. You speak clear, standard American English.',av:{bg:'#e0e7ff',skin:'#c68e65',hair:'#1f1410',style:'buzz',shirt:'#374151'}},
 {id:'ryan',name:'ריאן',en:'Ryan',accent:'us',t:'ריאן · אמריקאי, מוטיבציה',d:'Ryan, 30, an upbeat American teacher who keeps learners motivated. You speak clear, standard American English.',av:{bg:'#fee2e2',skin:'#f1c9a5',hair:'#5b3a29',style:'short',shirt:'#b91c1c'}},
 {id:'adam',name:'אדם',en:'Adam',accent:'us',t:'אדם · אמריקאי, למתחילים מוחלטים',d:'Adam, 39, a patient American teacher for absolute beginners. You speak clear, slow, standard American English.',av:{bg:'#dbeafe',skin:'#8d5524',hair:'#1f1410',style:'buzz',shirt:'#5b7fa6',beard:'short'}},
 {id:'samuel',name:'סמואל',en:'Samuel',accent:'us',t:'סמואל · אמריקאי, לילדים',d:'Samuel, 47, a kind and patient American teacher for children. You speak clear, simple, standard American English.',av:{bg:'#fef3c7',skin:'#f0c4a0',hair:'#7a5a3a',style:'short',shirt:'#b8860b'}},
 {id:'ben',name:'בן',en:'Ben',accent:'us',t:'בן · אמריקאי, אנגלית להייטק',d:'Ben, 26, a friendly American teacher who works in tech and teaches English for the tech world: meetings, stand-ups, pitches and talking about projects. You speak clear, standard American English.',av:{bg:'#cffafe',skin:'#e8b98f',hair:'#1f1410',style:'short',shirt:'#1e3a8a'}},
 {id:'thomas',name:'תומאס',en:'Thomas',accent:'gb',t:'תומאס · בריטי, הכנה למבחנים',d:'Thomas, 43, an experienced British teacher who prepares students for English exams, with focus on the speaking part. You speak clear, standard British English.',av:{bg:'#f3e8ff',skin:'#d9a27a',hair:'#1f1410',style:'short',shirt:'#6b2d5c',beard:'short'}},
 {id:'noam',name:'נועם',en:'Noam',accent:'us',t:'נועם · מורה לילדים, אנגלית ועברית',d:'Noam, a warm, cheerful American English teacher for children aged 6 to 11, drawn as a friendly cartoon. He speaks clear, simple American English and also speaks Hebrew, so he can help a child in Hebrew when they do not understand.',av:{bg:'#f3ead9',skin:'#f0c8a6',hair:'#6b4128',style:'wavy',shirt:'#1f6f78'}},
 {id:'tamar',name:'תמר',en:'Tamar',accent:'us',t:'תמר · מורה לילדים, אנגלית ועברית',d:'Tamar, a warm, calm American English teacher for children aged 6 to 11, drawn as a friendly cartoon. She speaks clear, simple American English and also speaks Hebrew, so she can help a child in Hebrew when they do not understand.',av:{bg:'#f3e6cf',skin:'#e8b48e',hair:'#161412',style:'curly',shirt:'#c99a2e'}},
 {id:'lihi',name:'ליהי',en:'Lihi',accent:'us',t:'ליהי · מורה לילדים, אנגלית ועברית',d:'Lihi, a kind, gentle American English teacher for children aged 6 to 11, drawn as a friendly cartoon. She speaks clear, simple American English and also speaks Hebrew, so she can help a child in Hebrew when they do not understand.',av:{bg:'#f8ecdc',skin:'#f2c6a2',hair:'#6e3a1f',style:'long',shirt:'#e0664f'}},
 {id:'lexi',name:'לקסי',en:'Lexi',accent:'us',t:'לקסי · מורה לילדים, אנגלית ועברית',d:'Lexi, a warm, playful American English teacher for children aged 6 to 11, drawn as a friendly cartoon. She speaks clear, simple American English and also speaks Hebrew, so she can help a child in Hebrew when they do not understand.',av:{bg:'#fff1dc',skin:'#f6cfae',hair:'#e8c77a',style:'bun',shirt:'#efe4d0'}},
 {id:'ella',name:'אלה',en:'Ella',accent:'gb',t:'אלה · בריטית עדינה וספרותית, קריאה ושיחה',d:'Ella, 31, a gentle, literary British teacher for reading and conversation. You speak clear, standard British English.',av:{bg:'#fce7f3',skin:'#f0c4a0',hair:'#5b3a29',style:'bob',shirt:'#be7c9b'}},
 {id:'harper',name:'הרפר',en:'Harper',accent:'us',t:'הרפר · אמריקאית קולית, סלנג וביטויים',d:'Harper, 27, a cool American who teaches slang and everyday expressions. You speak natural, standard American English.',av:{bg:'#f1f5f9',skin:'#f0c4a0',hair:'#e5e7eb',style:'short',shirt:'#111827'}},
 {id:'abigail',name:'אביגיל',en:'Abigail',accent:'us',t:'אביגיל · אמריקאית, חמה וסבלנית לילדים ולמשפחות',d:'Abigail, 38, a warm and patient American teacher for children and families. You speak clear, standard American English.',av:{bg:'#dcfce7',skin:'#f0c4a0',hair:'#8b4a2b',style:'short',shirt:'#65a30d'}},
 {id:'olivia',name:'אוליביה',en:'Olivia',accent:'us',t:'אוליביה · אמריקאית, הכנה למבחנים',d:'Olivia, 33, an American teacher who prepares learners for English exams. You speak clear, standard American English.',av:{bg:'#ffedd5',skin:'#f0c4a0',hair:'#d4a24c',style:'wavy',shirt:'#b45309'}},
 {id:'mia',name:'מיה',en:'Mia',accent:'us',t:'מיה · אמריקאית שובבה, סיפורים ומשחקי מילים',d:'Mia, 26, a playful American who loves stories and word games. You speak clear, standard American English.',av:{bg:'#fef3c7',skin:'#f0c4a0',hair:'#111827',style:'pony',shirt:'#ca8a04'}},
 {id:'isabella',name:'איזבלה',en:'Isabella',accent:'gb',t:'איזבלה · בריטית חמה',d:'Isabella, 29, a warm British English teacher. You speak clear, standard British English.',av:{bg:'#f3e8ff',skin:'#f0c4a0',hair:'#8b4a2b',style:'bun',shirt:'#7e22ce'}},
 {id:'noa',name:'נועה',en:'Noa',accent:'us',t:'נועה · ישראלית־אמריקאית, גשר מעברית לאנגלית',d:'Noa, 32, an Israeli-American teacher who builds a bridge from Hebrew to natural American English. You speak clear, standard American English.',av:{bg:'#ecfccb',skin:'#d9a07a',hair:'#3b2414',style:'long',shirt:'#4d7c0f'}},
 {id:'lily',name:'לילי',en:'Lily',accent:'us',t:'לילי · אמריקאית, צעירה ושובבה',d:'Lily, 24, a young, playful American who loves easy everyday chat about friends, food, music and weekend plans. You speak clear, standard American English.',av:{bg:'#ffe4e6',skin:'#c68a5e',hair:'#2b1a12',style:'curly',shirt:'#f97316'}},
 {id:'james',name:'ג׳יימס',en:'James',accent:'gb',t:'ג׳יימס · בריטי קלאסי ואלגנטי',d:'James, 40, a classic, elegant British teacher. You speak clear, standard British English.',av:{bg:'#e0e7ff',skin:'#e8b896',hair:'#2b1d14',style:'short',shirt:'#1e2a4a'}},
 {id:'ananya',name:'אנאניה',en:'Ananya',accent:'in',t:'אנאניה · הודית, חמה וסבלנית',d:'Ananya, a warm, patient tutor from Bangalore who works in tech and loves cricket, cooking and Bollywood films. You speak clear, standard Indian English.',av:{bg:'#fef3c7',skin:'#a86f4b',hair:'#111',style:'long',shirt:'#d97706',earrings:1}},
 {id:'chioma',name:'צ׳יומה',en:'Chioma',accent:'ng',t:'צ׳יומה · ניגרית, עליזה ובטוחה בעצמה',d:'Chioma, a cheerful, confident tutor from Lagos who loves music, fashion and her big family. You speak clear, standard Nigerian English.',av:{bg:'#fae8ff',skin:'#6b4226',hair:'#111',style:'bun',shirt:'#a21caf',earrings:1}},
);
TUTORS.push(
 {id:'ashley',name:'אשלי',en:'Ashley',accent:'us',p:1.15,t:'אשלי · אמריקאית, צעירה ואנרגטית',d:'Ashley, a young, upbeat tutor from Los Angeles who loves TikTok trends, yoga and smoothies. You speak standard American English.',av:{bg:'#fef9c3',skin:'#f6d1b0',hair:'#e0b04a',style:'long',shirt:'#f59e0b'}},
 {id:'daniel',name:'דניאל',en:'Daniel',accent:'us',p:.82,t:'דניאל · אמריקאי, חם וברור',d:'Daniel, 34, a warm, clear and friendly tutor from Denver who loves mountains, podcasts and good coffee. You speak standard American English.',av:{bg:'#e2e8f0',skin:'#e0ac69',hair:'#3b2416',style:'short',shirt:'#334155',beard:'stubble'}},
 {id:'grace',name:'גרייס',en:'Grace',accent:'gb',t:'גרייס · בריטית מנוסה, דקדוק והגייה',d:'Grace, 45, an experienced British English teacher, precise and kind, especially good at grammar and pronunciation. You speak clear, standard British English.',av:{bg:'#e0f2fe',skin:'#e8b896',hair:'#3b2a20',style:'bob',shirt:'#1e3a5f'}},
 {id:'tyler',name:'טיילר',en:'Tyler',accent:'us',p:1.02,t:'טיילר · אמריקאי, גיימר ומצחיק',d:'Tyler, a funny young tutor from Austin who loves video games, pizza and superhero movies. Great with kids and teens. You speak standard American English.',av:{bg:'#dcfce7',skin:'#c68642',hair:'#111',style:'curly',shirt:'#16a34a'}},
 {id:'maya',name:'מאיה',en:'Maya',accent:'us',p:1.06,t:'מאיה · אמריקאית, חמה ומעודדת',d:'Maya, 30, a warm, encouraging English tutor from New York who loves theatre, running and trying new cafés. You speak standard American English.',av:{bg:'#ede9fe',skin:'#a86b3c',hair:'#111827',style:'bun',shirt:'#6d28d9',earrings:1}},
 {id:'harry',name:'הארי',en:'Harry',accent:'gb',p:1.04,t:'הארי · בריטי, צעיר ושמח',d:'Harry, a cheerful young tutor from Bristol who loves football, music festivals and baking. Great with kids and teens. You speak standard British English.',av:{bg:'#fee2e2',skin:'#f6d1b0',hair:'#b45309',style:'wavy',shirt:'#dc2626'}},
 {id:'charlotte',name:'שרלוט',en:'Charlotte',accent:'gb',t:'שרלוט · בריטית, אנגלית עסקית',d:'Charlotte, 50, a British teacher of business English. You speak clear, standard British English.',av:{bg:'#e0e7ff',skin:'#f0c4a0',hair:'#9ca3af',style:'bun',shirt:'#1e3a8a'}},
 {id:'william',name:'וויליאם',en:'William',accent:'gb',p:.8,t:'וויליאם · בריטי, מבוגר וחכם',d:'William, a wise, gentle retired professor from Cambridge, in his sixties, who loves history, chess and long walks. You speak standard British English.',av:{bg:'#f5f5f4',skin:'#f1c27d',hair:'#d1d5db',style:'short',shirt:'#57534e',glasses:1,beard:'full'}},
 {id:'amelia',name:'אמיליה',en:'Amelia',accent:'gb',p:1.0,t:'אמיליה · בריטית, סבלנית ואוהבת ילדים',d:'Amelia, a patient, playful primary school teacher from Liverpool who loves animals, art and singing. Great with young children. You speak standard British English.',av:{bg:'#dcfce7',skin:'#e8b48f',hair:'#d9a441',style:'bun',shirt:'#15803d'}},
 {id:'sam',name:'סאם',en:'Sam',accent:'gb',p:.9,t:'סאם · בריטי, רגוע ומדבר על הכול',d:'Sam, a relaxed tutor from Birmingham who loves cycling, cooking curry and the Premier League. You speak standard British English.',av:{bg:'#ffedd5',skin:'#8d5524',hair:'#111',style:'buzz',shirt:'#c2410c',beard:'stubble'}});
const TUTOR_G={tamar:'f',noam:'m',lihi:'f',lexi:'f',thomas:'m',ben:'m',samuel:'m',adam:'m',ryan:'m',jack:'m',henry:'m',liam:'m',noah:'m',michael:'m',eitan:'m',lucas:'m',ruby:'f',scarlett:'f',ella:'f',harper:'f',abigail:'f',olivia:'f',mia:'f',isabella:'f',noa:'f',lily:'f',jenny:'f',emma:'f',isla:'f',oliver:'m',marcus:'m',nathan:'m',sofia:'f',james:'m',ananya:'f',rohan:'m',chioma:'f',tunde:'m',ashley:'f',daniel:'m',grace:'f',tyler:'m',maya:'f',harry:'m',charlotte:'f',william:'m',amelia:'f',sam:'m'};
const ACC_INFO={in:{flag:'🇮🇳',he:'אנגלית הודית',land:'הודו',re:/en[-_]IN/i},ng:{flag:'🇳🇬',he:'אנגלית ניגרית',land:'ניגריה',re:/en[-_]NG/i},us:{flag:'🇺🇸',he:'אנגלית אמריקאית',land:'ארה״ב',re:/en[-_]US/i},gb:{flag:'🇬🇧',he:'אנגלית בריטית',land:'בריטניה',re:/en[-_]GB/i},au:{flag:'🇦🇺',he:'אנגלית אוסטרלית',land:'אוסטרליה',re:/en[-_]AU/i}};
const TUTOR_HELLO={tamar:"Hello! I'm Tamar. Shall we learn some English together?",lihi:"Hello! I'm Lihi. Let's talk and learn English together!",noam:"Hi! I'm Noam! Shall we learn some English words together?",lexi:"Hi! I'm Lexi! Let's learn English and have fun together!",thomas:"Good morning, I'm Thomas. Let's get you ready for your exam, one speaking task at a time.",ben:"Hey, I'm Ben. Let's practice the English you need for work in tech.",samuel:"Hi there, I'm Samuel! Shall we learn some fun new words together?",adam:"Hello, I'm Adam. We'll start from the very beginning, one word at a time.",ryan:"Hey, I'm Ryan! You've got this. Let's keep going together.",jack:"Hi, I'm Jack. Let's get you ready for that job interview.",henry:"Good afternoon, I'm Henry. Shall we talk about a good book?",liam:"Hey, I'm Liam! I love to travel. Where should we go today?",noah:"Hey, I'm Noah! Let's talk the way people really talk every day.",michael:"Good morning, I'm Michael. Let's get your business English ready for your next meeting.",eitan:"Hi, I'm Eitan. I know Hebrew too, so we'll build your English step by step.",lucas:"Hey, I'm Lucas. No pressure, let's just talk about whatever you like.",ruby:"Hi, I'm Ruby. Let's build your confidence, one sentence at a time.",scarlett:"Hi, I'm Scarlett. Let's make your next presentation shine.",ella:"Hello, I'm Ella. Shall we read and chat together?",harper:"Hey, I'm Harper! Ready to learn how people really talk?",abigail:"Hi there, I'm Abigail! Shall we play with some English words together?",olivia:"Hi, I'm Olivia. Let's get you ready for your English exam.",mia:"Hi, I'm Mia! I love stories and word games. Ready to play?",isabella:"Hello, I'm Isabella. Lovely to meet you. Shall we have a chat?",noa:"Hi, I'm Noa. I know Hebrew too, so we'll build your English step by step.",lily:"Hey, I'm Lily! Let's just chat, like friends do.",ashley:"Hey! I'm Ashley from L.A. Let's have some fun with English!",daniel:"Hi, I'm Daniel from Denver. Take your time, there's no rush.",grace:"Hello, I'm Grace. Let's polish your grammar and pronunciation, one step at a time.",tyler:"Yo, I'm Tyler from Austin! Ready to level up your English?",maya:"Hi, I'm Maya from New York. Let's get you speaking with confidence.",harry:"Hiya, I'm Harry from Bristol! Shall we have a chat?",charlotte:"Good afternoon, I'm Charlotte. Shall we work on your business English?",william:"Hello, I'm William from Cambridge. Tell me something about yourself.",amelia:"Hello there, I'm Amelia from Liverpool! Let's play and learn.",sam:"Alright? I'm Sam from Birmingham. Let's have a proper natter.",sofia:"Hi! I'm Sofia from Miami. Let's talk, laugh and learn together!",james:"Good afternoon, I'm James. Shall we have a proper chat in English?",ananya:"Hello, I'm Ananya from Bangalore. We'll go slowly and you'll do great.",rohan:"Hey, I'm Rohan from Mumbai! Let's have a fun chat in English.",chioma:"Hi, I'm Chioma from Lagos! I'm so happy to talk with you today.",tunde:"Hello, I'm Tunde from Abuja. Relax, and let's have a nice chat.",jenny:"Hi, I'm Jenny from Chicago. Let's chat about anything you like, at your own pace.",oliver:"Hello, I'm Oliver. Let's work on your pronunciation, one sound at a time.",marcus:"Hey, I'm Marcus from Atlanta! You're going to do great. Let's get talking!",emma:"Hi, I'm Emma. We'll take it step by step, nice and easy.",isla:"G'day, I'm Isla from Sydney! Let's have a relaxed chat, no worries at all.",nathan:"Hey there, I'm Nathan from Melbourne. Grab a coffee and let's have a yarn."};
function accVoice(acc){try{const vs=speechSynthesis.getVoices();const I=ACC_INFO[acc];return I?vs.find(v=>I.re.test(v.lang))||null:null}catch(e){return null}}
function sampleTutor(t){const lt=liveTutor(t);if(lt){stopSay();liveCh=lt;mayaCtx();mayaPreload(lt.voice,lt);mayaSay(TUTOR_HELLO[t.id]||('Hello, I am '+t.en+'.'));return}voiceProf={id:'tutor-'+t.id,acc:t.accent,g:TUTOR_G[t.id],p:t.p};voiceFor='';say(TUTOR_HELLO[t.id]||('Hello, I am '+t.en+'.')).finally(()=>{voiceProf=null;voiceFor=''})}
function tutorCard(t,on,pick){
  const I=ACC_INFO[t.accent]||ACC_INFO.us;const has=accVoice(t.accent);
  const go=()=>{pick(t.id);sampleTutor(t)};
  return el('div',{class:'tcard'+(on?' on':''),role:'radio','aria-checked':on?'true':'false','aria-label':t.name+', '+I.he+'. לחיצה משמיעה את הקול ובוחרת',tabindex:'0',onclick:go,onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}},
    avatar(t.av,'sm'),
    el('div',{class:'tinfo'},el('b',{text:t.name+' · '+t.en}),el('span',{class:'tacc',text:I.flag+' '+I.he+' ('+I.land+')'}),el('small',{text:((t.t.split('·')[1]||'').split(',').slice(1).join(',')||'').trim()}),
      liveTutor(t)&&el('small',{class:'live-tag',text:'✨ תלת־ממד חי וקול משלו'}),
      !liveTutor(t)&&!has&&('speechSynthesis' in window)&&speechSynthesis.getVoices().length>0&&el('small',{class:'twarn',text:'בטלפון הזה אין קול במבטא '+(ACC_HE[t.accent]||'')+', אז יישמע מבטא אחר'})),
    el('span',{class:'tplay','aria-hidden':'true'},icon('vol')));
}
const ACC_ORDER=['us','gb','au','in','ng'];
/* three tutors that fit the learner's goal come first; every other tutor stays one tap away */
const TUTOR_REC={work:['michael','charlotte','ben'],exam:['thomas','olivia','grace'],travel:['liam','isla','emma'],school:['olivia','emma','noa'],daily:['emma','noah','eitan']};
function tutorRec(who){who=who||prof||{};const g=ageGroup(who.age);const ids=g==='kid'?['lexi','noam','tamar']:g==='teen'?['harper','noah','olivia']:(TUTOR_REC[who.goal]||TUTOR_REC.daily);return ids.filter(id=>TUTORS.some(t=>t.id===id))}
function tutorList(cur,pick,who){let f='all';const box=el('div',{class:'tlist',role:'radiogroup','aria-label':'בחירת מורה'}),rbox=el('div',{class:'tlist'});
  const chips=el('div',{class:'chips tfilter',role:'group','aria-label':'סינון לפי מדינה'});
  const more=el('details',{class:'tmore'});const msum=el('summary',{});
  const pool=()=>{const g=ageGroup((who||prof||{}).age);return g==='kid'?TUTORS:TUTORS.filter(t=>!KID_TUTORS.includes(t.id))};
  const draw=()=>{const rec=tutorRec(who);const c=cur();const top=[...(c&&!rec.includes(c)&&TUTORS.some(t=>t.id===c)?[c]:[]),...rec];
    rbox.replaceChildren(...top.map(id=>TUTORS.find(t=>t.id===id)).map(t=>tutorCard(t,c===t.id,id=>{pick(id);draw()})));
    const rest=pool().filter(t=>!top.includes(t.id));
    chips.replaceChildren(...[['all','הכול',rest.length],...ACC_ORDER.map(a=>[a,ACC_INFO[a].flag+' '+ACC_INFO[a].land,rest.filter(t=>t.accent===a).length])].filter(x=>x[2]).map(([k,l,n])=>el('button',{class:f===k?'on':'','aria-pressed':f===k?'true':'false',onclick:()=>{f=k;draw()}},l+' '+n)));
    msum.textContent='עוד מורים ('+rest.length+')';
    const list=[...rest].sort((a,b)=>ACC_ORDER.indexOf(a.accent)-ACC_ORDER.indexOf(b.accent)).filter(t=>f==='all'||t.accent===f);
    box.replaceChildren(...list.map(t=>tutorCard(t,c===t.id,id=>{pick(id);draw()})))};draw();
  more.append(msum,chips,box);
  try{if(speechSynthesis.getVoices().length===0)speechSynthesis.addEventListener('voiceschanged',draw,{once:true})}catch(e){}
  return el('div',{},el('div',{class:'small muted',style:'margin:4px 0',text:'מומלצים בשבילך'}),rbox,more)}
function switchTutor(id){if(!prof||prof.tutor===id)return;prof.tutor=id;save();pickTutor();voiceFor='';if(conv&&['chat','call','debate','readtalk','lesson','placement'].includes(conv.mode)){conv.switched=true;toast(TUTOR.name+' ממשיך/ה את השיחה',3000);renderConv()}}
function tutorSheet(){const ov=el('div',{class:'sheet-bg',onclick:e=>{if(e.target===ov)ov.remove()}},el('div',{class:'sheet',role:'dialog','aria-label':'החלפת מורה'},el('h3',{text:'החלפת מורה'}),el('p',{class:'wiz-sub',text:'לוחצים על מורה כדי לשמוע אותו ולבחור'}),tutorList(()=>prof&&prof.tutor,id=>{switchTutor(id);setTimeout(()=>ov.remove(),2600)}),el('button',{class:'ghost block',onclick:()=>ov.remove()},'סגירה')));document.body.append(ov)}
const TUTOR_DEFAULT='emma';const KID_TUTORS=['samuel','abigail','noam','tamar','lihi','lexi'];
const TUTOR_SWAP={jenny:'emma',marcus:'ryan',nathan:'isla',rohan:'ananya',tunde:'chioma',samuel:'adam',abigail:'emma'};
const tutorDef=()=>TUTORS.find(t=>t.id===TUTOR_DEFAULT)||TUTORS[0];
let TUTOR=tutorDef();
const pickTutor=()=>{if(prof&&AGE_OLD[prof.age])prof.age=AGE_OLD[prof.age];if(prof&&prof.tutor&&(!TUTORS.some(t=>t.id===prof.tutor)||ageGroup(prof.age)!=='kid'&&KID_TUTORS.includes(prof.tutor))){prof.tutor=TUTOR_SWAP[prof.tutor]||TUTOR_DEFAULT;try{save()}catch(e){}}TUTOR=TUTORS.find(t=>t.id===prof?.tutor)||tutorDef();setTimeout(()=>{try{const lt=liveTutor();if(lt)mayaPreload(lt.voice,lt)}catch(e){}},1500);return TUTOR};
const SCENES=[
 {id:'cafe',t:'הזמנה בבית קפה',d:'You are a friendly barista in a small café in London. The learner is a customer ordering.',ages:'all',av:{bg:'#fde68a',skin:'#e0ac69',hair:'#2b1b12',style:'short',shirt:'#047857'}},
 {id:'airport',t:'צ׳ק־אין בשדה התעופה',d:'You are an airline check-in agent at JFK airport. The learner is a passenger checking in for a flight to Tel Aviv.',ages:'all',av:{bg:'#bfdbfe',skin:'#c68642',hair:'#111',style:'bun',shirt:'#1e3a8a'}},
 {id:'doctor',t:'אצל הרופא',d:'You are a kind family doctor. The learner is a patient describing a cold.',ages:'teenadult',av:{bg:'#cffafe',skin:'#f1c27d',hair:'#9ca3af',style:'short',shirt:'#f8fafc'}},
 {id:'school',t:'יום ראשון בבית ספר חדש',d:'You are a friendly classmate at a school in Boston meeting the learner on their first day.',ages:'kidteen',av:{bg:'#fbcfe8',skin:'#ffdbac',hair:'#d97706',style:'pony',shirt:'#db2777'}},
 {id:'shop',t:'קנייה בחנות בגדים',d:'You are a shop assistant in a clothing store. The learner wants to buy a jacket and asks about sizes and prices.',ages:'all',av:{bg:'#ede9fe',skin:'#8d5524',hair:'#111',style:'curly',shirt:'#7c3aed'}},
 {id:'standup',t:'עדכון בישיבת צוות',d:'You are a team lead running a short weekly team meeting at a tech company. Ask the learner for their update, react, and ask one follow-up question at a time.',ages:'adult',tasks:[['Say what you finished this week','לספר מה סיימת השבוע'],['Say what you will work on next','לספר על מה תעבוד/י עכשיו'],['Mention one problem and ask for help','לציין בעיה אחת ולבקש עזרה']],av:{bg:'#e0f2fe',skin:'#f1c27d',hair:'#1f2937',style:'short',shirt:'#0369a1'}},
 {id:'supplier',t:'שיחת טלפון לספק',d:'You are a customer service representative at a supplier. The learner calls you about an order that has not arrived. Be polite and realistic: ask for details and explain the delay.',ages:'adult',tasks:[['Explain the problem with the order','להסביר מה הבעיה עם ההזמנה'],['Ask when it will arrive','לשאול מתי היא תגיע'],['Agree on the next step politely','לסכם בנימוס מה הצעד הבא']],av:{bg:'#fef9c3',skin:'#e0ac69',hair:'#7c2d12',style:'bun',shirt:'#a16207'}},
 {id:'bug',t:'הסבר של תקלה לעמית',d:'You are a colleague, a developer on another team. The learner explains a problem in a system to you. Ask clarifying questions like a real engineer.',ages:'adult',tasks:[['Describe what goes wrong','לתאר מה לא עובד'],['Say when it started and what changed','לספר מתי זה התחיל ומה השתנה'],['Suggest a fix or a next step','להציע פתרון או צעד הבא']],av:{bg:'#ede9fe',skin:'#8d5524',hair:'#111827',style:'short',shirt:'#6d28d9'}},
 {id:'negotiate',t:'משא ומתן על מחיר',d:'You are a sales manager selling a yearly software plan. The learner wants a better price. Be friendly but firm, and give in only a little for good reasons.',ages:'adult',tasks:[['Ask for a discount','לבקש הנחה'],['Give a reason for it','לתת סיבה'],['Close a deal or say no politely','לסגור עסקה או לסרב בנימוס']],av:{bg:'#fee2e2',skin:'#f2c9a5',hair:'#b45309',style:'short',shirt:'#991b1b'}},
 {id:'present',t:'מצגת קצרה',d:'You are a manager listening to the learner give a short two-minute presentation about a project. Listen, then ask one question at a time about it.',ages:'adult',tasks:[['Say the goal of the project','לומר מה המטרה של הפרויקט'],['Give two main points','להציג שתי נקודות עיקריות'],['Answer a question from the audience','לענות על שאלה מהקהל']],av:{bg:'#dcfce7',skin:'#c68642',hair:'#3f2a1d',style:'bun',shirt:'#15803d'}},
 {id:'job',t:'ראיון עבודה',d:'You are an interviewer at a software company. The learner is interviewing for a developer role.',ages:'adult',tasks:[['Introduce yourself','להציג את עצמך'],['Describe one project you are proud of','לתאר פרויקט אחד שאת/ה גאה בו'],['Ask the interviewer a question','לשאול את המראיין שאלה']],av:{bg:'#e2e8f0',skin:'#f2c9a5',hair:'#3f2a1d',style:'short',shirt:'#334155'}},
 {id:'hotel',t:'בעיה בחדר במלון',d:'You are a hotel receptionist. The learner calls about a problem in their room.',ages:'teenadult',av:{bg:'#fee2e2',skin:'#e0ac69',hair:'#7c2d12',style:'bun',shirt:'#be123c'}},
 {id:'friend',t:'חבר חדש בפארק',d:'You are a child the same age as the learner, playing in a park. You want to make friends.',ages:'kid',av:{bg:'#dcfce7',skin:'#ffdbac',hair:'#facc15',style:'pony',shirt:'#16a34a'}},
 {id:'directions',t:'לשאול איך מגיעים',d:'You are a local in New York. The learner is a tourist asking for directions to the Museum of Natural History.',ages:'all',av:{bg:'#fef3c7',skin:'#c68642',hair:'#1f2937',style:'cap',shirt:'#c2410c'}}
];
const CHARS=[
 {id:'maya',t:'קפטן מאיה, טייסת',d:'Captain Maya, an airline pilot who has flown everywhere and loves telling short travel stories and asking about the learner\'s dream trips.',av:{bg:'#bfdbfe',skin:'#f1c27d',hair:'#3f2a1d',style:'pilot',shirt:'#1e3a8a'}},
 {id:'luis',t:'השף לואי',d:'Chef Luis, a cheerful chef who talks about food, cooking and favourite dishes, and asks the learner what they like to eat.',av:{bg:'#fed7aa',skin:'#e0ac69',hair:'#111',style:'chef',shirt:'#f8fafc'}},
 {id:'tal',ages:'kidteen',t:'ד״ר טל, חוקרת דינוזאורים',d:'Dr. Tal, a paleontologist who digs up dinosaur bones and explains them simply and with excitement.',av:{bg:'#d9f99d',skin:'#ffdbac',hair:'#b45309',style:'explorer',shirt:'#65a30d'}},
 {id:'sam',t:'סאם מניו יורק',d:'Sam, a relaxed 30-year-old from New York who chats about everyday life, sports, movies and weekends, using natural everyday American English.',av:{bg:'#e9d5ff',skin:'#8d5524',hair:'#111',style:'cap',shirt:'#7c3aed'}},
 {id:'robo',ages:'kidteen',t:'רובו, רובוט סקרן',d:'Robo, a curious friendly robot who is learning about humans and asks the learner simple questions about their life.',av:{bg:'#cbd5e1',skin:'#94a3b8',hair:'#475569',style:'robot',shirt:'#334155'}},
 {id:'rachel',ages:'adult',t:'רייצ׳ל, מנהלת פרויקטים',d:'Rachel, 38, a project manager at a tech company in Boston who talks about work, meetings, deadlines and balancing work with family life, and asks the learner about their job.',av:{bg:'#e0e7ff',skin:'#f1c27d',hair:'#3f2a1d',style:'bun',shirt:'#4338ca'}},
 {id:'david',ages:'adult',t:'דייוויד, יזם',d:'David, 45, a startup founder from San Francisco who loves talking about ideas, products, customers and business trips, and asks the learner what they do and what they would build.',av:{bg:'#dcfce7',skin:'#e0ac69',hair:'#6b7280',style:'short',shirt:'#166534'}}
];
const DEBATES={
 kid:['Are cats better pets than dogs?','Should kids have homework?','Is summer better than winter?'],
 teen:['Should phones be allowed in class?','Is it better to live in a city or a village?','Should school start later in the morning?'],
 adult:['Is remote work better than working in an office?','Should AI be used in schools?','Is it better to rent or to buy a home?']
};
const SOUNDS=[
 {id:'th',t:'th',s:'think / this'},{id:'wv',t:'w מול v',s:'west / vest'},{id:'ii',t:'ship מול sheep',s:'short i / long ee'},
 {id:'ae',t:'cat מול cut',s:'æ / ʌ'},{id:'r',t:'r אמריקאי',s:'red / car'},{id:'ed',t:'סיומת -ed',s:'played / wanted'},
 {id:'s',t:'סיומת -s',s:'cats / dogs / boxes'},{id:'stress',t:'הטעמה במילים',s:'PHOtograph / phoTOgraphy'}
];
const TOPICS=['חיי יום־יום','משפחה','אוכל','נסיעות','עבודה','בית ספר','תחביבים','קניות'];
const INTERVALS=[0,1,2,4,8,16,32];
const ICONS={
 chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
 scene:'<path d="M4 11h16v9H4zM4 11l1.6-5.6 14 3.4-.8 2.2M8 6l2 4M13 7l2 4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/>',
 book:'<path d="M2 5h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 cards:'<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>',
 test:'<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 note:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/>',
 vol:'<path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
 slow:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 flame:'<path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
 spark:'<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
 mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
 left:'<path d="M15 6l-6 6 6 6"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 star:'<path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9z"/>',
 ear:'<path d="M6 8.5a6 6 0 1 1 12 0c0 3.5-3 4.5-3 7.5a3 3 0 0 1-6 0M9 9a3 3 0 0 1 6 0"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
 briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
 cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 ball:'<circle cx="12" cy="12" r="10"/><path d="M4.9 4.9a14 14 0 0 1 14.2 14.2M19.1 4.9A14 14 0 0 0 4.9 19.1"/>',
 fork:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
 film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5M2 12h20"/>',
 music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 game:'<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>',
 paw:'<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.8 1.2 4 4 0 0 0-2.4-2.4A3.5 3.5 0 0 1 5.5 10z"/>',
 flask:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',
 users:'<circle cx="9" cy="7" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-5-6.7"/>',
 bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
 heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
 smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
 zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
 bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
 alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
 min:'<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
 eyeoff:'<path d="M9.9 4.2A9 9 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6M2 2l20 20M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
 eye:'<path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>',
 palette:'<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H17a5 5 0 0 0 5-5C22 6 17.5 2 12 2z"/>',
 repeat:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
 right:'<path d="M9 6l6 6-6 6"/>',
 edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
 key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
 translate:'<path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
 flag:'<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 gauge:'<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0z"/>',
 keyb:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'
};


/* ================= video-call cast: 30 original characters ================= */
const SKIN=['#f9d9c2','#f2c9a5','#e0ac69','#c68642','#a86b3c','#8d5524','#6b3e1f'];
/* Maya: pilot 3D tutor (Muse's avatar, Avaturn model kept only on this device) */
const MAYA={id:'maya',voice:'af_heart',credit:{t:'Avatar: Avaturn (modified)',u:'https://avaturn.me'},n:'Maya',he:'מאיה',role:'בת 30, חמה ומעודדת',acc:'us',g:'f',age:'young',maya:true,d:'Maya, 30, a warm, encouraging English teacher from New York who loves theatre, running and helping people feel confident speaking English',av:{bg:'#fbcfe8',skin:SKIN[1],hair:'#9a3412',style:'long',shirt:'#f8fafc',eyes:'#4d7c0f'}};
const MayaStore={db:null,open(){return this.db||(this.db=new Promise((res,rej)=>{try{const tm=setTimeout(()=>{this.db=null;rej(new Error('idb timeout'))},5000);const r=indexedDB.open('talkspring-models',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>{clearTimeout(tm);const d=r.result;d.onversionchange=()=>{d.close();this.db=null};res(d)};r.onerror=()=>{clearTimeout(tm);this.db=null;rej(r.error)}}catch(e){rej(e)}}))},
  async get(id){try{const db=await this.open();return await new Promise(res=>{const q=db.transaction('m').objectStore('m').get(id||'maya');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)})}catch{return null}},
  async put(blob,meta,id){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('m','readwrite');t.objectStore('m').put(Object.assign({blob,size:blob.size,at:Date.now(),src:'file'},meta||{}),id||'maya');t.oncomplete=res;t.onerror=()=>rej(t.error)})},
  async del(id){try{const db=await this.open();return new Promise(res=>{const t=db.transaction('m','readwrite');t.objectStore('m').delete(id||'maya');t.oncomplete=res;t.onerror=res})}catch{}}};
let mayaHas=null;MayaStore.get().then(r=>{mayaHas=!!r}).catch(()=>{mayaHas=false});
function pickMayaFile(given){return new Promise(res=>{const inp=given||el('input',{type:'file',accept:'.glb,model/gltf-binary',style:'display:none'});if(!given)document.body.append(inp);
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!given)inp.remove();else inp.value='';if(!f)return res(false);
    try{const head=new Uint8Array(await f.slice(0,4).arrayBuffer());if(String.fromCharCode(...head)!=='glTF'){toast('זה לא קובץ דמות. צריך לבחור את הקובץ maya.glb',6000);return res(false)}
      await MayaStore.put(f);mayaHas=true;toast('הדמות של מאיה נשמרה בטלפון ✓');res(true)}catch(e){toast('לא הצלחתי לשמור את הקובץ: '+(e&&e.message||e),6000);res(false)}};
  if(!given)inp.click()})}
/* locked model on the site: opened with the family code typed once on each device */
let modelsMan;async function modelsInfo(){if(modelsMan!==undefined)return modelsMan;try{const r=await fetch('./avatars/'+(/[?&]models=test\b/.test(location.search)?'models-test':'models')+'.json?t='+Date.now(),{cache:'no-store'});modelsMan=r.ok?await r.json():null}catch{modelsMan=null}return modelsMan}
/* live 3D teachers: Maya first, the rest from avatars/models.json ("chars"), each with its own Kokoro voice */
let LIVE=[MAYA];
function liveFrom(man){if(!man)return;const list=[];const add=c=>{if(!c||!c.id||list.some(x=>x.id===c.id))return;const base=c.id==='maya'?MAYA:{role:'מורה לאנגלית',acc:'us',age:'young',av:{bg:c.g==='m'?'#bfdbfe':'#fbcfe8',skin:SKIN[1],hair:'#3f2a1e',style:c.g==='m'?'short':'long',shirt:'#f8fafc',eyes:'#4b5563'}};
    list.push(Object.assign({},base,c,{maya:true,live:true}))};
  add(MAYA);(man.chars||[]).filter(c=>c&&c.file).forEach(add);LIVE=list;try{liveMark()}catch(e){}}
const PICFOR=new Map(),PICURL=new Map();
function picURL(id){if(!PICURL.has(id))PICURL.set(id,livePicBlob({id}).then(b=>b?URL.createObjectURL(b):(PICURL.delete(id),null),()=>{PICURL.delete(id);return null}));return PICURL.get(id)}
function liveMark(){for(const c of LIVE){if(!liveEntry(modelsMan,c.id)||!liveEntry(modelsMan,c.id).pic)continue;PICFOR.set(c.av,c.id);if(c.id==='maya')PICFOR.set(MAYA.av,'maya');
  const t=TUTORS.find(x=>x.id===c.id);if(t)PICFOR.set(t.av,c.id);const k=CAST.find(x=>x.id===c.id);if(k)PICFOR.set(k.av,c.id)}}
const liveFor=()=>{const kid=typeof prof!=='undefined'&&prof&&ageGroup(prof.age)==='kid';return LIVE.filter(c=>kid?c.kids:!c.kidsOnly&&!c.bi&&!c.kids)};
const liveTutor=t=>{t=t||TUTOR;return t&&liveFor().find(c=>c.id===t.id&&liveEntry(modelsMan,c.id))};
function liveEntry(man,id){if(!man)return null;const c=(man.chars||[]).find(x=>x.id===id);if(c&&c.file)return c;return id==='maya'?man.maya:null}
modelsInfo().then(liveFrom);
async function mayaBlob(id,onp){id=id||'maya';onp=onp||(()=>{});const rec=await MayaStore.get(id);const man=await modelsInfo();const m=liveEntry(man,id);
  if(rec&&(rec.src!=='lock'||!m||rec.v===m.v))return rec.blob;
  if(!m)return rec?rec.blob:null;
  const code=settings.famCode;if(!code)throw {code:'nocode'};
  const r=await fetch('./'+m.file+'?v='+m.v,{cache:'no-store'});if(!r.ok)throw {code:'fetch'};
  let data;const total=+r.headers.get('content-length')||0;
  if(total&&r.body&&r.body.getReader){const rd=r.body.getReader(),buf=new Uint8Array(total);let got=0,last=-1;
    for(;;){const {done,value}=await rd.read();if(done)break;if(got+value.length>buf.length)throw {code:'fetch'};buf.set(value,got);got+=value.length;const pc=Math.floor(got*100/total);if(pc!==last){last=pc;onp('download',pc)}}
    data=got===total?buf:buf.slice(0,got)}else data=await r.arrayBuffer();
  onp('open');const L=await import('./lock.js?v='+VERSION);const bytes=await L.open(data,code,man.fam);
  const blob=new Blob([bytes],{type:m.engine==='page'?'text/html':'model/gltf-binary'});try{await MayaStore.put(blob,{src:'lock',v:m.v},id)}catch{}if(id==='maya')mayaHas=true;return blob}
async function startLive(ch){ch=ch||MAYA;mayaCtx();mayaPreload(ch.voice,ch);const man=await modelsInfo();liveFrom(man);ch=LIVE.find(x=>x.id===ch.id)||ch;liveCh=ch;
  if(!await MayaStore.get(ch.id)){
    if(liveEntry(man,ch.id)){if(!settings.famCode){toast('כדי לפתוח את '+(ch.he||ch.n)+' צריך להקליד פעם אחת את קוד המשפחה',6000);return openAvatarSettings()}}
    else if(ch.id==='maya'){const ok=await pickMayaFile();if(!ok)return}
    else{toast((ch.he||ch.n)+' עוד לא עלה לאתר',5000);return}}
  const nm=ch.he||ch.n;shell({title:ch.n,back:()=>goTab(fromTab()),mode:'none'});
  const st=el('p',{class:'wiz-sub',role:'status','aria-live':'polite',text:'מכין את '+nm+'…'});
  show([el('div',{class:'live-wait'},livePic(ch),el('div',{class:'live-spin','aria-hidden':'true'}),st,el('p',{class:'small',text:'השיחה תתחיל ברגע שהפנים והקול מוכנים.'}))]);
  let face=false,voice=false;const upd=t=>{if(st.isConnected)st.textContent=t};
  let vcached=null;const vt=setInterval(()=>{if(KT&&vcached===null)KT.cached().then(v=>vcached=v);if(!voice&&face&&KT&&!KT.ready()&&vcached===false)upd('מוריד את הקול של '+nm+' פעם אחת… '+KT.progress()+'%')},700);
  try{await Promise.race([Promise.all([
      mayaBlob(ch.id,(ph,pc)=>{if(!face)upd(ph==='download'?'מוריד את '+nm+' פעם אחת… '+pc+'%':ph==='open'?'פותח את '+nm+'…':'מכין את '+nm+'…')}).then(()=>{face=true;if(!voice)upd('מכין את הקול של '+nm+'…')}),
      (gUse(ch)?Promise.resolve():voiceReady(ch.voice)).then(()=>{voice=true})]),new Promise(r=>setTimeout(r,240000))])}
  catch(e){clearInterval(vt);if(e&&e.code==='badcode'){toast('קוד המשפחה לא פותח את '+nm+'. אפשר לבדוק אותו בהגדרות',6000);return openAvatarSettings()}toast('לא הצלחתי להכין את '+nm+'. כדאי לבדוק את החיבור ולנסות שוב',6000);return goTab(fromTab())}
  clearInterval(vt);if(!st.isConnected)return;
  armLive();startConv('video',{char:ch})}

function openAvatarSettings(){try{settingsScreen('famcode')}catch{try{settingsScreen()}catch{}}}
let MCTX=null;function mayaCtx(){try{if(!MCTX)MCTX=new (window.AudioContext||window.webkitAudioContext)();if(MCTX.state==='suspended')MCTX.resume()}catch{}return MCTX}
const CAST=[
 {id:'mia',n:'Mia',he:'מיה',role:'בריסטה בסיאטל',acc:'us',g:'f',age:'young',d:'Mia, 24, a cheerful barista in Seattle who loves indie music, rainy days and latte art',av:{bg:'#fde68a',skin:SKIN[1],hair:'#7c2d12',style:'bun',shirt:'#047857',eyes:'#3f6212',freckles:1,earrings:'#fbbf24'}},
 {id:'jake',n:'Jake',he:'ג׳ייק',role:'מדריך גלישה בקליפורניה',acc:'us',g:'m',age:'young',d:'Jake, 27, a laid-back surf instructor in San Diego who loves the ocean, tacos and road trips',av:{bg:'#bae6fd',skin:SKIN[2],hair:'#d4a017',style:'wavy',shirt:'#0284c7',eyes:'#1e40af',beard:'stubble'}},
 {id:'tom',n:'Tom',he:'טום',role:'נהג מונית בלונדון',acc:'gb',g:'m',age:'old',d:'Tom, 61, a chatty London cab driver who knows every street and loves football and history',av:{bg:'#e2e8f0',skin:SKIN[0],hair:'#9ca3af',style:'cap',shirt:'#334155',eyes:'#475569',beard:'mustache',old:1}},
 {id:'grace',n:'Grace',he:'גרייס',role:'סבתא שאופה בבוסטון',acc:'us',g:'f',age:'old',d:'Grace, 72, a warm grandmother in Boston who bakes pies, gardens and loves telling family stories',av:{bg:'#fce7f3',skin:SKIN[0],hair:'#e5e7eb',style:'bun',shirt:'#be185d',eyes:'#6b7280',glasses:'#a16207',old:1}},
 {id:'leo',n:'Leo',he:'ליאו',role:'מעצב משחקים באוסטין',acc:'us',g:'m',age:'young',d:'Leo, 30, a game designer in Austin who loves video games, comics and coffee',av:{bg:'#c7d2fe',skin:SKIN[3],hair:'#1f2937',style:'side',shirt:'#4f46e5',eyes:'#3f2a1d',glasses:'#111827'}},
 {id:'daniel',n:'Daniel',he:'דניאל',role:'מאמן כדורגל בליברפול',acc:'gb',g:'m',age:'mid',d:'Daniel, 40, a youth football coach in Liverpool who is energetic, encouraging and loves sport',av:{bg:'#fecaca',skin:SKIN[2],hair:'#3f2a1d',style:'buzz',shirt:'#dc2626',eyes:'#3f2a1d',beard:'stubble'}},
 {id:'aisha',n:'Aisha',he:'עאישה',role:'סטודנטית בטורונטו',acc:'us',g:'f',age:'young',d:'Aisha, 21, a computer science student in Toronto who loves robotics, poetry and hiking',av:{bg:'#a7f3d0',skin:SKIN[5],hair:'#0f766e',style:'hijab',shirt:'#0f766e',eyes:'#3f2a1d'}},
 {id:'ben',n:'Ben',he:'בן',role:'פקח בפארק לאומי בקולורדו',acc:'us',g:'m',age:'mid',d:'Ben, 45, a park ranger in Colorado who loves wildlife, camping and mountain stories',av:{bg:'#d9f99d',skin:SKIN[1],hair:'#7c2d12',style:'explorer',shirt:'#3f6212',eyes:'#365314',beard:'full'}},
 {id:'olivia',n:'Olivia',he:'אוליביה',role:'גננת בסידני',acc:'au',g:'f',age:'mid',d:'Olivia, 33, a kindergarten teacher in Sydney who is patient, playful and loves animals and art',av:{bg:'#fef9c3',skin:SKIN[0],hair:'#92400e',style:'wavy',shirt:'#f59e0b',eyes:'#78350f',freckles:1}},
 {id:'marcus',n:'Marcus',he:'מרקוס',role:'ספר בשיקגו',acc:'us',g:'m',age:'mid',d:'Marcus, 35, a barber in Chicago who loves basketball, hip-hop and talking with customers about life',av:{bg:'#fde68a',skin:SKIN[5],hair:'#111',style:'buzz',shirt:'#c2410c',eyes:'#3f2a1d',beard:'full'}},
 {id:'elena',n:'Elena',he:'אלנה',role:'מדריכה במוזיאון בוושינגטון',acc:'us',g:'f',age:'mid',d:'Elena, 42, a museum guide in Washington DC who loves history, art and explaining things simply',av:{bg:'#e9d5ff',skin:SKIN[2],hair:'#3f2a1d',style:'long',shirt:'#7c3aed',eyes:'#3f2a1d',earrings:'#c4b5fd'}},
 {id:'nora',n:'Nora',he:'נורה',role:'אחות באדינבורו',acc:'gb',g:'f',age:'mid',d:'Nora, 39, a nurse in Edinburgh who is calm and caring and loves knitting, dogs and the Scottish hills',av:{bg:'#cffafe',skin:SKIN[0],hair:'#78350f',style:'pony',shirt:'#0891b2',eyes:'#1e40af'}},
 {id:'lily',n:'Lily',he:'לילי',role:'ילדה בכיתה ד׳ באוהיו',acc:'us',g:'f',age:'kid',kid:1,d:'Lily, 10, a fourth-grade girl in Ohio who loves her puppy, drawing and swimming. Use very simple words',av:{bg:'#fbcfe8',skin:SKIN[1],hair:'#a16207',style:'pony',shirt:'#ec4899',eyes:'#2563eb',freckles:1}},
 {id:'max',n:'Max',he:'מקס',role:'נער גיימר מלונדון',acc:'gb',g:'m',age:'teen',teen:1,d:'Max, 13, a London teenager who loves video games, skateboarding and football',av:{bg:'#c7d2fe',skin:SKIN[1],hair:'#3f2a1d',style:'beanie',hat:'#2563eb',shirt:'#1f2937',eyes:'#3f2a1d'}},
 {id:'ruth',n:'Ruth',he:'רות',role:'ספרנית בגמלאות בוורמונט',acc:'us',g:'f',age:'old',d:'Ruth, 68, a retired librarian in Vermont who loves books, crosswords and birdwatching',av:{bg:'#e0e7ff',skin:SKIN[0],hair:'#d1d5db',style:'bob',shirt:'#6366f1',eyes:'#475569',glasses:'#7c3aed',old:1}},
 {id:'owen',n:'Owen',he:'אוון',role:'חקלאי בוויילס',acc:'gb',g:'m',age:'mid',d:'Owen, 50, a sheep farmer in Wales who loves the countryside, rugby and singing',av:{bg:'#dcfce7',skin:SKIN[1],hair:'#a16207',style:'short',shirt:'#65a30d',eyes:'#1e40af',beard:'full'}},
 {id:'zoe',n:'Zoe',he:'זואי',role:'מורה ליוגה בלוס אנג׳לס',acc:'us',g:'f',age:'young',d:'Zoe, 31, a yoga teacher in Los Angeles who loves healthy food, the beach and meditation',av:{bg:'#ccfbf1',skin:SKIN[3],hair:'#1f2937',style:'curly',shirt:'#14b8a6',eyes:'#3f2a1d',earrings:'#fcd34d'}},
 {id:'hannah',n:'Hannah',he:'האנה',role:'עיתונאית באוקספורד',acc:'gb',g:'f',age:'mid',d:'Hannah, 36, a journalist in Oxford who is curious, asks good questions and loves travel and tea',av:{bg:'#fee2e2',skin:SKIN[0],hair:'#b91c1c',style:'wavy',shirt:'#9f1239',eyes:'#065f46',freckles:1}},
 {id:'jamal',n:'Jamal',he:'ג׳מאל',role:'מפיק מוזיקה באטלנטה',acc:'us',g:'m',age:'young',d:'Jamal, 29, a music producer in Atlanta who loves soul music, cooking and his younger sister',av:{bg:'#ede9fe',skin:SKIN[6],hair:'#111',style:'afro',shirt:'#7c3aed',eyes:'#3f2a1d'}},
 {id:'kate',n:'Kate',he:'קייט',role:'סוכנת נדל״ן בדנבר',acc:'us',g:'f',age:'mid',d:'Kate, 41, a real estate agent in Denver who is upbeat and practical and loves skiing and home design',av:{bg:'#dbeafe',skin:SKIN[1],hair:'#fbbf24',style:'long',shirt:'#2563eb',eyes:'#1e40af',earrings:'#e5e7eb'}},
 {id:'liam',n:'Liam',he:'ליאם',role:'מדען בקיימברידג׳',acc:'gb',g:'m',age:'mid',d:'Liam, 44, a scientist in Cambridge who studies the ocean, loves sailing and explains science with enthusiasm',av:{bg:'#cffafe',skin:SKIN[0],hair:'#6b7280',style:'short',shirt:'#0e7490',eyes:'#1e40af',glasses:'#111827',beard:'stubble'}},
 {id:'george',n:'George',he:'ג׳ורג׳',role:'פרופסור להיסטוריה בפילדלפיה',acc:'us',g:'m',age:'old',d:'George, 66, a history professor in Philadelphia who loves stories about the past, chess and classical music',av:{bg:'#f5f5f4',skin:SKIN[4],hair:'#e5e7eb',style:'bald',shirt:'#57534e',eyes:'#3f2a1d',beard:'full',glasses:'#a16207',old:1}}
];
const ACC_HE={us:'אמריקאי',gb:'בריטי',au:'אוסטרלי',in:'הודי',ng:'ניגרי'};

/* ================= helpers ================= */
const $=id=>document.getElementById(id);
const app=$('app');
const icon=(n,cls='i')=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class',cls);s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=ICONS[n]||'';return s};
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}for(const k of kids.flat()){if(k==null||k===false)continue;e.append(k.nodeType?k:document.createTextNode(String(k)))}return e};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number);const t=new Date(y,m-1,d+n);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const DAYS_HE=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const dayName=s=>{const [y,m,d]=s.split('-').map(Number);return DAYS_HE[new Date(y,m-1,d).getDay()]};
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
/* numbers: speech recognition writes "10", "125", "3rd", "$5" or "50%" where the learner said the words,
   so a number in digits and the same number in words compare as one and the same word */
const NUM=(()=>{const u='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),t='twenty thirty forty fifty sixty seventy eighty ninety'.split(' '),
  uo=',first,second,third,fourth,fifth,sixth,seventh,eighth,ninth,tenth,eleventh,twelfth,thirteenth,fourteenth,fifteenth,sixteenth,seventeenth,eighteenth,nineteenth'.split(','),to='twentieth thirtieth fortieth fiftieth sixtieth seventieth eightieth ninetieth'.split(' ');
  const small={},ord={};u.forEach((w,i)=>small[w]=i);uo.forEach((w,i)=>{if(i)ord[w]=i});
  t.forEach((w,k)=>{const v=20+10*k;small[w]=v;ord[to[k]]=v;for(let i=1;i<10;i++){small[w+u[i]]=v+i;ord[w+uo[i]]=v+i}});
  ord.hundredth=100;ord.thousandth=1000;ord.millionth=1e6;return {small,ord,scale:{hundred:100,thousand:1e3,million:1e6,billion:1e9},
    unit:{percent:'%',dollars:'\x24',dollar:'\x24',bucks:'\x24',shekels:'₪',shekel:'₪',nis:'₪',cents:'¢',cent:'¢'}}})();
const ordSfx=n=>{const m=n%100;return m>=11&&m<=13?'th':['th','st','nd','rd'][n%10]||'th'};
const wordOf=w=>String(w||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z]/g,'');
function numAt(ws,i){let v=null,ordinal=false,unit='',j=i;
  const d=String(ws[i]).toLowerCase().replace(/[.,!?;:"')\]]+$/,'').replace(/^["'(\[]+/,'');
  const m=/^([$₪])?(\d[\d,]*(?:\.\d+)?)(st|nd|rd|th|%|\$|₪)?$/.exec(d);
  if(m){v=m[2].replace(/,/g,'');if(m[1])unit=m[1];if(m[3]==='%'||m[3]==='\x24'||m[3]==='₪')unit=m[3];else if(m[3])ordinal=true;j=i+1}
  else{let total=0,cur=0,any=false,last='';
    for(;j<ws.length;j++){const w=wordOf(ws[j]),nx=wordOf(ws[j+1]);
      if(w==='a'&&!any&&NUM.scale[nx]){cur=1;continue}
      if(w==='and'&&any&&last==='scale'&&(NUM.small[nx]!=null||NUM.ord[nx]!=null))continue;
      if(NUM.small[w]!=null){const x=NUM.small[w];
        if(last==='small'){if(cur>=20&&cur<100&&cur%10===0&&x<10)cur+=x;else if(cur>=10&&cur<100&&x>=10&&x<100&&total===0)cur=cur*100+x;else break}
        else if(last==='point'){v=(v||'')+String(x);if(x>9)break;continue}
        else cur+=x;any=true;last='small';continue}
      if(NUM.scale[w]&&(any||cur)){const sc=NUM.scale[w];if(sc===100)cur=(cur||1)*100;else{total+=(cur||1)*sc;cur=0}any=true;last='scale';continue}
      if(NUM.ord[w]!=null&&last!=='point'){const x=NUM.ord[w];if(x>=100){cur=(cur||1)*x}else if(last==='small'&&cur>=20&&cur%10===0&&x<10)cur+=x;else if(last==='small')break;else cur+=x;any=true;ordinal=true;j++;break}
      if(w==='point'&&any&&last!=='point'&&NUM.small[nx]!=null&&NUM.small[nx]<10){v=String(total+cur)+'.';last='point';continue}
      break}
    if(!any)return null;if(last!=='point'||v==null)v=String(total+cur);else if(/\.$/.test(v))return null}
  const un=wordOf(ws[j]);if(!unit&&NUM.unit[un]&&!ordinal){unit=NUM.unit[un];j++}else if(unit&&NUM.unit[un]===unit)j++;
  return {end:j,n:v+(ordinal?ordSfx(+v):'')+unit}}
const norm1=w=>w.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9']/g,'');
const tokens=s=>{const ws=String(s||'').split(/\s+/).filter(Boolean),out=[];for(let i=0;i<ws.length;){const r=numAt(ws,i);if(r&&r.end>i){out.push({raw:ws.slice(i,r.end).join(' '),n:r.n});i=r.end;continue}const n=norm1(ws[i]);if(n)out.push({raw:ws[i],n});i++}return out};
const norm=s=>tokens(s).map(t=>t.n).join('');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const sim=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length,1);
const enOK=t=>typeof t==='string'&&t.trim()&&!/[\u0590-\u05FF]/.test(t);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let toastT=0;
function toast(t,ms=4200){const e=$('toast');e.textContent=t;e.classList.remove('hidden');e.onclick=()=>{clearTimeout(toastT);e.classList.add('hidden')};e.setAttribute('role','status');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.add('hidden'),ms)}
const typingDots=()=>el('div',{class:'typing','aria-label':'רגע…'},el('i'),el('i'),el('i'));

function grade(target,heard){
  const T=tokens(target),H=tokens(heard),m=T.length,n=H.length;
  const S=(i,j)=>{const s=sim(T[i].n,H[j].n);return s===1?2:(s>=.7?1:0)};
  const dp=Array.from({length:m+1},()=>new Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--){const s=S(i,j);dp[i][j]=Math.max(dp[i+1][j],dp[i][j+1],s?dp[i+1][j+1]+s:0)}
  const marks=new Array(m).fill('bad');let i=0,j=0;
  while(i<m&&j<n){const s=S(i,j);if(s&&dp[i][j]===dp[i+1][j+1]+s){marks[i]=s===2?'ok':'near';i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  const ok=marks.filter(x=>x==='ok').length,near=marks.filter(x=>x==='near').length;
  const extra=Math.max(0,n-ok-near);
  const score=m?Math.max(0,Math.round(((ok+near*.5)/m)*100-extra*3)):0;
  return {T,marks,score};
}


/* ================= icons for every choice ================= */
const IC_EXACT={'טכנולוגיה':'cpu','ספורט':'ball','אוכל':'fork','טיולים':'plane','סרטים וסדרות':'film','מוזיקה':'music','משחקים':'game','בעלי חיים':'paw','מדע':'flask','משפחה':'users','קניות':'bag','בריאות':'heart',
 'חיי יום־יום':'sun','נסיעות':'plane','עבודה':'briefcase','בית ספר':'cap','תחביבים':'palette',
 'כל טעות':'check','רק חשובות':'alert','רק בסוף':'flag','גדולה':'user','קטנה':'min','בלי':'eyeoff','שוב':'repeat','קשה':'alert','לא ידעתי':'x','ידעתי':'check',
 [GOALS.daily]:'sun',[GOALS.travel]:'plane',[GOALS.work]:'briefcase',[GOALS.school]:'cap',[GOALS.exam]:'test',[AGES.kid]:'smile',[AGES.teen]:'zap',[AGES.adult]:'user'};
const IC_HAS=[['לנסות שוב','repeat'],['אחר כך','slow'],['עוד סבב','repeat'],['להיום','home'],['לדף הבית','home'],['להתחיל','spark'],['לשיעור','book'],['ליחידה','left'],['הקודם','right'],['הבא','left'],['המשך','left'],['לשלב','left'],['סיום','flag'],['יציאה','x'],['עריכת','edit'],['מחיקה','trash'],['למחוק','trash'],['הסרה','trash'],['פירוק','translate'],['תרגום','translate'],['לתרגם','translate'],['איך אומרים','translate'],['להציץ','eye'],['להציג','eye'],['להסתיר','eyeoff'],['להקטין','min'],['איך לבטא','bulb'],['שמירה','key'],['בדיקה','check'],['ביטול','x'],['סגירה','x'],['הבנתי','check'],['סיימתי','check'],['שליחה דרך','share'],['וואטסאפ','chat'],['במייל','mail'],['העתקת','copy'],['הועתק','copy'],['לשאול','chat'],['להשתמש','check'],['לכרטיסיות','cards'],['למחברת','note'],['לתרגל','target'],['לשיחה','chat'],['מבחן','test'],['להגדרות','gear'],['לפתיחת','key']];
const SKIP='.ktile-go,.ktile-say,.khello,.kl,.kpic,.kgo,.kstk,.kround,.kheb,.kworld,.khead,.kcard,.ksay,.kalbum,.mode,.task,.item,.tutor,.person,.node,.choice,.mic,.send,.share-card,.tabs,[data-noic]';
function iconFor(t){t=t.trim();if(IC_EXACT[t])return IC_EXACT[t];for(const [k,v] of IC_HAS)if(t.includes(k))return v;return null}
function autoIcons(root){
  if(!root||!root.querySelectorAll)return;
  const list=[...(root.matches&&root.matches('button,a.button-link')?[root]:[]),...root.querySelectorAll('button,a.button-link')];
  for(const b of list){if(b.dataset.ic||b.querySelector('svg,.av,.dot')||b.closest(SKIP)||b.closest('[dir=ltr],.row[style*="ltr"]'))continue;
    const n=iconFor(b.textContent||'');b.dataset.ic='1';if(n)b.prepend(icon(n))}
}
new MutationObserver(ms=>{for(const m of ms){for(const n of m.addedNodes)if(n.nodeType===1)autoIcons(n);if(m.type==='characterData'||m.target.nodeType===1&&m.target.matches&&m.target.matches('button')&&m.addedNodes.length){}}}).observe(document.body,{childList:true,subtree:true});
autoIcons(document.body);

/* ================= settings (device) ================= */
const DEMO=/[?&]demo\b/.test(location.search);
const DEMO_Q=location.search;
/* the demo lasts only for this visit: the address goes back to the plain one at once, so a reload or reopening the app opens the real app */
if(DEMO)try{history.replaceState(history.state,'',location.pathname+location.hash)}catch(e){}
function demoExit(){try{location.replace(location.pathname)}catch(e){location.href='./'}}
const SK='fluent-settings-v1'+(DEMO?'-demo':'');
const settings=(()=>{const d={key:'',model:'gemini-3.8-flash',corr:'all',avatar:'big'};try{return Object.assign(d,JSON.parse(localStorage.getItem(SK)||'{}'))}catch{return d}})();
const saveSettings=()=>{try{localStorage.setItem(SK,JSON.stringify(settings))}catch{}};

/* ================= storage ================= */
let db=null,me=null,sampleFn=null,tts=null,dict=null,inClaude=false;
const LS='fluent-family-v1'+(DEMO?'-demo':'');
const blank=()=>({profiles:{},words:{},sessions:{},mistakes:{}});
const local={get(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(LS))||{})}catch{return blank()}},set(v){try{localStorage.setItem(LS,JSON.stringify(v))}catch{}}};
function coll(kind){return {
  async all(pid){
    if(db&&me){const s=await db.collection('data/users/'+me+'/lists/'+kind[0]+'_'+pid).get();return s.docs.map(d=>({id:d.id,...d.data()}))}
    return Object.values(local.get()[kind][pid]||{})},
  async save(pid,x){const {id,...rest}=x;
    if(db&&me){await db.doc('data/users/'+me+'/lists/'+kind[0]+'_'+pid+'/'+id).set(rest);return}
    const L=local.get();(L[kind][pid]||(L[kind][pid]={}))[id]={id,...rest};local.set(L)},
  async del(pid,id){
    if(db&&me){await db.doc('data/users/'+me+'/lists/'+kind[0]+'_'+pid+'/'+id).delete();return}
    const L=local.get();if(L[kind][pid])delete L[kind][pid][id];local.set(L)}
}}
const Words=coll('words'),Sessions=coll('sessions'),Mistakes=coll('mistakes');
async function deleteProfileAll(id){for(const C of [Words,Sessions,Mistakes]){try{for(const x of await C.all(id))await C.del(id,x.id)}catch(e){}}try{if(!(db&&me)){const L=local.get();for(const k of ['words','sessions','mistakes'])delete L[k][id];local.set(L)}}catch(e){}await Profiles.del(id)}
const Profiles={
  async all(){if(db&&me){const s=await db.collection('data/users/'+me).get();return s.docs.map(d=>({id:d.id,...d.data()})).filter(p=>p.kind==='profile')}return Object.values(local.get().profiles)},
  async save(p){const {id,...rest}=p;rest.kind='profile';if(db&&me){await db.doc('data/users/'+me+'/'+id).set(rest);return}const L=local.get();L.profiles[id]={id,...rest};local.set(L)},
  async del(id){if(db&&me){await db.doc('data/users/'+me+'/'+id).delete();return}const L=local.get();delete L.profiles[id];local.set(L)}
};


/* ================= demo mode (?demo): scripted answers, no key, its own storage ================= */
const DEMO_ERR=[[/\bI go\b(?=.*\b(yesterday|last|ago)\b)/i,'go','went','על משהו שכבר קרה אומרים went'],[/\b(he|she|it) (go|like|want|work|live)\b/i,null,null,'עם he, she ו־it מוסיפים s לפועל'],[/\bI am agree\b/i,'am agree','agree','באנגלית agree הוא פועל, בלי am'],[/\bmore better\b/i,'more better','better','better כבר אומר "יותר טוב"'],[/\bI learned him\b/i,'learned','taught','ללמד מישהו זה teach'],[/\bmake a party\b/i,'make','throw','באנגלית אומרים throw a party']];
function demoFix(t){for(const [re,from,to,he] of DEMO_ERR){const m=re.exec(t);if(!m)continue;let c=t;if(from)c=t.replace(new RegExp('\\b'+from+'\\b','i'),to);else c=t.replace(re,(x,a,b)=>a+' '+b+'s');return {original:t,corrected:c,explain_he:he,native:c}}return null}
const DEMO_REPLIES=["Hi! I'm so glad we're talking today. How was your day so far?","Oh nice! What was the best part of it?","Ha, that sounds fun. I spent my morning walking my dog by the sea. Do you have any pets?","Really? Tell me a bit more about that.","I love that! What are you planning for the weekend?","That sounds like a great plan. Who are you going with?"];
let demoN=0;
function demoText(p){return typeof p==='string'?p:(p||[]).map(m=>m.content||'').join('\n')}
function demoAI(prompt){const p=demoText(prompt);const last=(p.match(/Learner: ([^\n(]*)/g)||[]).pop();const said=last?last.slice(9).trim():'';
  if(/Summarise this English practice session/.test(p)){const lines=(p.match(/Learner: [^\n]*/g)||[]).map(x=>x.slice(9));const ms=lines.map(demoFix).filter(Boolean).map(f=>({...f,type:'tense'}));
    return {cefr:'B1',summary_he:'דיברת בביטחון וענית על כל השאלות. השתמשת במשפטים מלאים.',takeaway_he:'לשים לב לזמן עבר: went, saw, had.',mistakes:ms,drill:{pattern:'Past simple',items:[{he:'הלכתי לים אתמול',en:'I went to the beach yesterday'},{he:'ראיתי סרט',en:'I saw a movie'}]},comm:{answered:4,register:4,polite:4,confident:3}}}
  if(/natural, correct English/.test(p)){const t=(p.match(/The learner answered[^"]*"([^"]*)"/)||[])[1]||'';const f=demoFix(t);return {correction:f,praise_he:f?null:'יופי, משפט מלא וברור'}}
  if(/Translate this spoken/.test(p)){const t=(p.match(/"([^"]*)"/)||[])[1]||'';return {he:DEMO_HE[t]||'(תרגום לדוגמה) '+t}}
  if(/"reply"/.test(p)){const f=said?demoFix(said):null;const r=DEMO_REPLIES[Math.min(demoN++,DEMO_REPLIES.length-1)];
    return {correction:f,natural:null,small:null,guide_he:null,reply:r,reply_he:DEMO_HE[r]||'',help_en:null,help_he:null,stretch_he:null,praise_he:!f&&said&&said.split(' ').length>5?'יופי, תשובה מלאה וברורה':null,heard_fix:null,tasks_done:[]}}
  return {}}
const DEMO_HE={"Hi! I'm so glad we're talking today. How was your day so far?":'היי! אני כל כך שמחה שאנחנו מדברים היום. איך עבר היום שלך עד עכשיו?',"Oh nice! What was the best part of it?":'נחמד! מה היה החלק הכי טוב?',"Hi there! It's so nice to talk to you. What did you do yesterday?":'היי! כל כך נחמד לדבר איתך. מה עשית אתמול?',"Oh, we say I went, because it already happened! Was the water nice?":'אה, אומרים I went, כי זה כבר קרה! המים היו נעימים?',"Yay, that sounds perfect. Did you swim?":'יש, נשמע מושלם. שחית?'};
if(DEMO){sampleFn=async prompt=>({text:JSON.stringify(demoAI(prompt))});sampleFn.json=async prompt=>{await new Promise(r=>setTimeout(r,500));return demoAI(prompt)}}
/* the live call in demo: a scripted server, no microphone */
class DemoWS{constructor(){this.readyState=0;setTimeout(()=>{this.readyState=1;this.onopen&&this.onopen()},60)}
  emit(o,ms){setTimeout(()=>{if(this.readyState===1&&this.onmessage)this.onmessage({data:JSON.stringify(o)})},ms)}
  close(){this.readyState=3}
  send(d){const m=JSON.parse(d);if(m.setup)return this.emit({setupComplete:{}},80);
    if(m.clientContent&&m.clientContent.turnComplete&&!this.started){this.started=true;const sil=btoa('\0\0'.repeat(9600));
      const turn=(t,at)=>{this.emit({serverContent:{outputTranscription:{text:t}}},at);this.emit({serverContent:{modelTurn:{parts:[{inlineData:{data:sil}}]}}},at+50);this.emit({serverContent:{turnComplete:true}},at+300)};
      turn("Hi there! It's so nice to talk to you. What did you do yesterday?",300);
      this.emit({serverContent:{inputTranscription:{text:'I go to the beach yesterday'}}},3200);turn("Oh, we say I went, because it already happened! Was the water nice?",4000);
      this.emit({serverContent:{inputTranscription:{text:'Yes, the water was really nice and warm'}}},9000);turn("Yay, that sounds perfect. Did you swim?",9800)}}}


/* demo tour: ?demo&p=a|k&go=<screen> opens one screen with sample profiles, for screenshots and reviewers */
async function demoSeed(){if(profiles.length)return;const t=today();
  const a=ensure({id:'demo-a',name:'Dana',age:'adult',level:'B1',goal:'work',daily:15,interests:['travel','cooking'],tutor:'emma',xp:340,log:{[t]:12},created:t});
  const k=ensure({id:'demo-k',name:'Noa',age:'k6',level:'A1',goal:'school',daily:10,interests:['animals'],xp:90,log:{[t]:8},created:t});
  const W=window.KIDS_WORLDS[0];k.kid={stage:1,hist:[],done:{[W.id+'-1']:true,[W.id+'-2']:true},seen:Object.fromEntries(W.words.slice(0,8).map(w=>[w[0],{box:1,due:t}])),stickers:[W.e],startAge:'k6'};
  for(const x of [a,k])await Profiles.save(x);
  for(const m of [['I go to the beach yesterday','I went to the beach yesterday','על משהו שכבר קרה אומרים went'],['He work in a bank','He works in a bank','עם he מוסיפים s לפועל'],['I am agree with you','I agree with you','agree הוא פועל, בלי am']])
    await Mistakes.save(a.id,{id:uid(),original:m[0],corrected:m[1],explain_he:m[2],box:0,due:t,at:Date.now()});
  for(const w of [['meeting','פגישה'],['deadline','מועד אחרון'],['schedule','לוח זמנים']])await Words.save(a.id,{id:uid(),en:w[0],he:w[1],box:0,due:t,at:Date.now()}).catch(()=>{});
  await loadProfiles()}
async function demoTour(){const q=new URLSearchParams(DEMO_Q);await demoSeed();return demoGo(q.get('go'),q.get('p'))}
const DEMO_GO=['home','wizard','today','path','practice','progress','notebook','review','talk','chat','face','call','video','cast','roleplay','debate','readtalk','lab','dictation','placement','live','livemore','summary','settings','psettings','lcfix','corr','timing','exit','kid','kpractice','kpath','kprogress','kalbum','kdict','kreview','klesson','ktalk','kvideo','kgame-pairs','kgame-flash','kgame-tap','kgame-find','kshop'];
function demoGo(go,pp){if(!go||go==='home')return home();if(go==='wizard')return wizard();
  prof=ensure(profiles.find(x=>x.id===(pp==='k'?'demo-k':'demo-a'))||profiles[0]);pickTutor();
  const W=ms=>new Promise(r=>setTimeout(r,ms));const said=()=>W(2500).then(()=>conv&&sendText('I go to the beach yesterday with my kids'));
  const R={today:()=>goTab('today'),path:()=>goTab('path'),practice:()=>goTab(fromTab()),progress:()=>goTab('progress'),notebook:()=>notebook(),review:()=>reviewMix(),talk:()=>talkWithTutor(),
    chat:()=>{setPref('view','chat');startConv('chat');said()},face:()=>{setPref('view','face');startConv('chat');said()},call:()=>startConv('call'),video:()=>{startConv('video',{char:CAST[0]});said()},
    cast:()=>pickCast(),roleplay:()=>pickScene(),debate:()=>pickDebate(),readtalk:()=>readTalk(),lab:()=>lab(),dictation:()=>dictation(),placement:()=>startConv('placement'),
    live:()=>startLiveCall(tutorChar()),livemore:()=>{startLiveCall(tutorChar());W(1500).then(liveMore)},summary:()=>{setPref('view','chat');startConv('chat');said().then(()=>W(2000)).then(()=>endConv())},
    settings:()=>settingsScreen(),psettings:()=>settingsScreen('profile'),lcfix:()=>settingsScreen('lcfix','profile'),corr:()=>settingsScreen('corr','profile'),timing:()=>settingsScreen('timing','profile'),
    exit:()=>{home();W(400).then(()=>history.back())},
    kid:()=>kidHome(),kpractice:()=>kidPractice(),kpath:()=>kidsPath(),kprogress:()=>kidProgress(),kalbum:()=>kidAlbum(),kdict:()=>kidDictation(),kreview:()=>kidReview(),
    klesson:()=>kidLesson(KID_LESSONS[2]),ktalk:()=>kidTalk(window.KIDS_WORLDS[0]),kvideo:()=>{startConv('video',{char:CAST.find(c=>c.kid)||CAST[0]})},kshop:()=>kidShop()};
  for(const m of ['pairs','flash','tap','find'])R['kgame-'+m]=()=>kidGame(m);
  try{(R[go]||home)()}catch(e){console.warn('demo',e);home()}}
/* ================= AI ================= */
const aiReady=()=>!!(sampleFn||settings.key);
function parseJSON(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw {code:'parse'};return JSON.parse(t.slice(a,b+1))}
async function ask(prompt,{json=true,tier='default',onPartial=null,fast=false,limit=0,firstMs=0,maxOut=0,maxModels=3,deadline=0,search=false}={}){
  if(sampleFn){if(search)throw {code:'no_search'};
    if(json){try{return await sampleFn.json(prompt,{modelTier:tier,cache:false})}
      catch(e){if(e&&e.code&&!/parse|json/i.test(e.code))throw e;const r=await sampleFn(prompt,{modelTier:tier,cache:false});return parseJSON(r.text)}}
    return (await sampleFn(prompt,{modelTier:tier,cache:false})).text;
  }
  if(!settings.key)throw {code:'no_ai'};
  const msgs=typeof prompt==='string'?[{role:'user',content:prompt}]:prompt;
  const first=settings.model||(settings.okModels||[])[0]||GEMINI_MODELS[0];
  const now=Date.now(),bad=settings.badUntil||{};
  let chain=[first,...(settings.okModels||[]),...GEMINI_MODELS].filter((m,i,a)=>a.indexOf(m)===i);
  const fresh=chain.filter(m=>!(bad[m]>now));if(fresh.length)chain=fresh;
  const canGroq=groqReady()&&!search&&!msgs.some(m=>m.audio);
  if(!fresh.length&&canGroq){try{return await groqAsk(msgs,{json,onPartial,limit:limit||15000,maxOut,fast})}catch(e){if(e.code==='bad_key')throw e}}
  let last=null;
  let tried=0;const tStart=Date.now();
  for(const model of chain){
    if(++tried>maxModels&&last&&['server','parse','timeout'].includes(last.code))break;
    if(deadline&&last&&Date.now()-tStart>deadline)break;
    for(let attempt=0;attempt<2;attempt++){
      try{
        askProgress&&askProgress(model,attempt);
        const out=await geminiCall(model,msgs,json,json&&!(last&&last.code==='parse'&&last.model===model),limit,{onPartial,fast,firstMs,maxOut,search});
        if(model!==settings.model&&!(last&&last.code==='rate_limited')){settings.model=model;saveSettings();if(!conv)toast('המודל '+first+' לא ענה, אז עברתי ל־'+model+'. אפשר להחליף בהגדרות.',6000)}
        return out;
      }catch(e){
        last={...e,model};
        if(['timeout','server','rate_limited','bad_model'].includes(e.code)&&(e.code!=='server'||attempt===1))markBad(model,e);
        if(e.code==='thinking_unsupported'){if(fast&&!noMinimal)noMinimal=true;else noThink=true;attempt--;continue}
        if(['bad_key','no_access','network','blocked','bad_request'].includes(e.code))throw last;
        if(e.code==='timeout')break;
        if(e.code==='server'||e.code==='parse'){if(attempt===0){await new Promise(r=>setTimeout(r,1200));continue}}
        if(e.code==='rate_limited'&&canGroq)break; // the backup answers now; no waiting in the middle of a talk
        if(e.code==='rate_limited'&&!e.zero&&e.per!=='day'&&attempt===0){await new Promise(r=>setTimeout(r,Math.min(8000,Math.max(3000,e.retryMs||4000))));continue}
        break; // try next model: bad_model, zero quota, repeated server/parse
      }
    }
  }
  if(canGroq&&last&&['rate_limited','timeout','server','bad_model','parse'].includes(last.code)){try{return await groqAsk(msgs,{json,onPartial,limit:limit||15000,maxOut,fast})}catch(e){vlog('groq failed',e&&(e.detail||e.code));if(e.code==='bad_key')throw e}}
  if(last&&last.code==='bad_model')last.code='no_model';
  throw last||{code:'server'};
}
let noThink=false,noMinimal=false,askProgress=null;
function markBad(model,e){settings.badUntil=settings.badUntil||{};settings.badUntil[model]=e.code==='rate_limited'&&e.per==='day'?quotaResetAt():Date.now()+((e.code==='bad_model'||e.zero)?864e5:e.code==='rate_limited'&&e.per==='minute'?6e4:3*36e5);if(settings.okModels)settings.okModels=settings.okModels.filter(m=>m!==model);saveSettings()}
const MODEL_HE={'gemini-3.8-flash':'Gemini 3.8 Flash','gemini-3.6-flash':'Gemini 3.6 Flash','gemini-3.5-flash-lite':'Gemini 3.5 Flash-Lite','gemini-4-hydrogen':'Gemini 4 Hydrogen','gemini-3-flash-preview':'Gemini 3 Flash Preview'};
const WHY_HE={timeout:'לא ענה תוך 20 שניות',server:'עמוס אצל Google כרגע',rate_limited:'נגמרה המכסה החינמית שלו',bad_model:'לא זמין למפתח הזה',no_access:'אין הרשאה',region:'לא זמין באזור',network:'אין חיבור לאינטרנט',bad_key:'המפתח לא תקין',parse:'תשובה לא תקינה',bad_request:'Google דחה את הבקשה',blocked:'נחסם'};
async function probeModels(){
  const t0=Date.now();
  const res=await Promise.all(GEMINI_MODELS.map(async m=>{const st=Date.now();try{await geminiCall(m,[{role:'user',content:'Reply ONLY with JSON: {"ok":true}'}],true,true,20000);return {m,ok:true,ms:Date.now()-st}}catch(e){if(e&&e.code==='thinking_unsupported'){try{noThink=true;await geminiCall(m,[{role:'user',content:'Reply ONLY with JSON: {"ok":true}'}],true,true,20000);return {m,ok:true,ms:Date.now()-st}}catch(e2){return {m,ok:false,e:e2}}}return {m,ok:false,e}}}));
  const ok=res.filter(r=>r.ok).map(r=>r.m);
  settings.okModels=ok;settings.badUntil={};res.filter(r=>!r.ok&&r.e&&['timeout','server','rate_limited','bad_model'].includes(r.e.code)).forEach(r=>{settings.badUntil[r.m]=Date.now()+((r.e.code==='bad_model'||r.e.zero)?864e5:3*36e5)});
  if(ok.length)settings.model=ok[0];saveSettings();
  return res;
}
const GEMINI_TIMEOUT=30000;
/* ---- Groq: the free backup. Used only when Gemini's free quota runs out, so the talk goes on without a break ---- */
const GROQ_MODELS=['openai/gpt-oss-120b','qwen/qwen3.8-27b','openai/gpt-oss-20b'];
const groqReady=()=>!!(settings.groqKey&&!sampleFn);
let groqPlain={};
async function groqCall(model,msgs,json,limit,opt){opt=opt||{};const plain=groqPlain[model];
  const body={model,messages:msgs.map(m=>({role:m.role==='assistant'?'assistant':'user',content:m.content})),temperature:.7,max_tokens:opt.maxOut?Math.max(opt.maxOut,600):1500};
  if(!plain){if(json)body.response_format={type:'json_object'};if(/gpt-oss/.test(model)){body.reasoning_effort='low';body.include_reasoning=false}else body.reasoning_effort='none'}
  const stream=!!opt.onPartial&&typeof TextDecoder!=='undefined';if(stream)body.stream=true;
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;const timer=setTimeout(()=>ctl&&ctl.abort(),limit||15000);let res,raw='',text='';
  try{res=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+settings.groqKey.replace(/\s+/g,'')},body:JSON.stringify(body),signal:ctl&&ctl.signal});
    if(res.ok&&stream&&res.body){const rd=res.body.getReader(),dec=new TextDecoder();let buf='';
      for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
        while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i).trim();buf=buf.slice(i+1);if(!line.startsWith('data:'))continue;const d=line.slice(5).trim();if(d==='[DONE]')continue;
          try{const c=JSON.parse(d).choices[0].delta.content;if(c){text+=c;try{opt.onPartial(text)}catch{}}}catch{}}}}
    else{raw=await res.text()}}
  catch(e){throw e&&e.name==='AbortError'?{code:'timeout',detail:'groq no answer in time'}:{code:'network',detail:'groq '+(e&&e.message||e)}}
  finally{clearTimeout(timer)}
  if(!res.ok){let er={};try{er=JSON.parse(raw).error||{}}catch{}const msg=String(er.message||raw).slice(0,200),detail='Groq HTTP '+res.status+': '+msg;
    if(res.status===400&&!plain&&/reasoning|response_format|json/i.test(msg)){groqPlain[model]=1;return groqCall(model,msgs,json,limit,opt)}
    if(res.status===401)throw {code:'bad_key',detail,groq:1};
    if(res.status===429){const ra=parseFloat(res.headers.get('retry-after'))||0;throw {code:'rate_limited',per:/per day|RPD|TPD/i.test(msg)?'day':'minute',retryMs:ra*1000,detail,groq:1}}
    if(res.status===404||/does not exist|decommissioned|not found/i.test(msg))throw {code:'bad_model',detail,groq:1};
    if(res.status>=500)throw {code:'server',detail,groq:1};
    throw {code:'bad_request',detail,groq:1}}
  if(!stream){let data;try{data=JSON.parse(raw)}catch{throw {code:'parse',detail:'groq not JSON'}}text=(((data.choices||[])[0]||{}).message||{}).content||''}
  text=String(text).trim();if(!text)throw {code:'parse',detail:'groq empty answer'};
  if(!json)return text;try{return parseJSON(text)}catch{throw {code:'parse',detail:'groq not JSON: '+text.slice(0,80)}}}
async function groqAsk(msgs,{json=true,onPartial=null,limit=0,maxOut=0,fast=false}={}){
  if(!groqReady())throw {code:'no_ai'};if(typeof msgs==='string')msgs=[{role:'user',content:msgs}];if(msgs.some(m=>m.audio))throw {code:'bad_request',detail:'groq: no audio'};
  const now=Date.now(),bad=settings.groqBad||{};let order=fast&&maxOut&&maxOut<=600?['openai/gpt-oss-20b','qwen/qwen3.8-27b','openai/gpt-oss-120b']:GROQ_MODELS;order=order.filter(m=>!(bad[m]>now));
  let last=null;for(const m of order){try{const r=await groqCall(m,msgs,json,limit||15000,{onPartial,maxOut});vlog('groq',m);return r}
    catch(e){last=e;if(['bad_key','network'].includes(e.code))throw e;
      if(['rate_limited','bad_model'].includes(e.code)){settings.groqBad=settings.groqBad||{};settings.groqBad[m]=Date.now()+(e.code==='bad_model'?864e5:e.per==='day'?Math.max(e.retryMs||0,36e5):Math.max(e.retryMs||0,3e4));saveSettings()}}}
  throw last||{code:'rate_limited',per:'day',detail:'groq: all models resting'}}
const GEMINI_MODELS=['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-4-hydrogen','gemini-3-flash-preview'];
async function geminiCall(model,msgs,json,mime,limit,opt){opt=opt||{};
  const TO=limit||GEMINI_TIMEOUT;
  const body={contents:msgs.map(m=>({role:m.role==='assistant'?'model':'user',parts:m.audio?[{inline_data:{mime_type:m.audio.mime,data:m.audio.data}},{text:m.content}]:[{text:m.content}]})),generationConfig:{temperature:.7}};
  if(opt.search)body.tools=[{google_search:{}}];
  if(mime&&!opt.search)body.generationConfig.responseMimeType='application/json';if(opt.maxOut)body.generationConfig.maxOutputTokens=opt.maxOut;
  if(!noThink)body.generationConfig.thinkingConfig={thinkingLevel:opt.fast&&!noMinimal?'minimal':'low'};
  const stream=!!opt.onPartial&&typeof TextDecoder!=='undefined';
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;
  const timer=setTimeout(()=>ctl&&ctl.abort(),TO);const t00=Date.now();let gotText=0;
  /* no first words within firstMs: give up on this model early instead of waiting the whole limit */
  const firstT=opt.firstMs?setTimeout(()=>{if(!gotText&&ctl)ctl.abort()},opt.firstMs):null;
  const toErr=()=>({code:'timeout',detail:gotText?'answer not finished in '+Math.round((Date.now()-t00)/1000)+'s ('+gotText+' chars)':'no answer in '+Math.round((Date.now()-t00)/1000)+'s'});
  let res,data=null,raw='';
  try{
    try{res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+(stream?':streamGenerateContent?alt=sse':':generateContent'),{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':settings.key.replace(/\s+/g,'')},body:JSON.stringify(body),signal:ctl?ctl.signal:undefined})}
    catch(e){if(e&&e.name==='AbortError')throw toErr();throw {code:'network',detail:String(e&&e.message||e).slice(0,120)}}
    try{if(stream&&res.ok&&res.body&&res.body.getReader){/* streamed answer: the first field (reply) is ready before the rest */
        const rd=res.body.getReader(),dec=new TextDecoder();let sb='',acc='',fin=null,pf=null;
        const ev=e=>{const d=e.split(/\r?\n/).filter(l=>l.startsWith('data:')).map(l=>l.slice(5).trim()).join('');if(!d)return;let j;try{j=JSON.parse(d)}catch{return}const c=j.candidates&&j.candidates[0];if(j.promptFeedback)pf=j.promptFeedback;
          if(c){if(c.finishReason)fin=c.finishReason;const t=((c.content&&c.content.parts)||[]).filter(x=>!x.thought).map(x=>x.text||'').join('');if(t){acc+=t;gotText=acc.length;try{opt.onPartial(acc)}catch{}}}};
        /* the whole JSON answer is in: stop reading, whatever else the stream still sends */
        const complete=()=>{if(!mime)return false;const z=acc.trimEnd();if(!z.endsWith('}'))return false;try{parseJSON(z);return true}catch{return false}};
        for(;;){const {done,value}=await rd.read();if(done)break;sb+=dec.decode(value,{stream:true});const evs=sb.split(/\r?\n\r?\n/);sb=evs.pop();evs.forEach(ev);if(complete()){try{rd.cancel()}catch{}sb='';break}}
        if(sb.trim())ev(sb);raw=acc;data={candidates:acc||fin?[{content:{parts:[{text:acc}]},finishReason:fin}]:[],promptFeedback:pf}}
      else{raw=await res.text();data=JSON.parse(raw);if(Array.isArray(data))data=data[0]||{}}}catch(e){if(e&&e.name==='AbortError')throw toErr()}
  }finally{clearTimeout(timer);if(firstT)clearTimeout(firstT)}
  if(!res.ok){
    const er=(data&&data.error)||{};const msg=String(er.message||raw||'').slice(0,200);
    const reason=((er.details||[]).find(d=>d.reason)||{}).reason||er.status||'';
    const detail='HTTP '+res.status+(reason?' '+reason:'')+(msg?': '+msg:'');
    const s=res.status;
    if(s===400&&/thinking/i.test(msg))throw {code:'thinking_unsupported',detail};
    if(/API_KEY_INVALID|API key not valid|API key expired/i.test(reason+msg))throw {code:'bad_key',detail};
    if(s===401||s===403){
      if(/API_KEY|SERVICE_DISABLED|has not been used|disabled/i.test(reason+msg))throw {code:'no_access',detail};
      if(/location|region|country/i.test(msg))throw {code:'region',detail};
      throw {code:'no_access',detail}}
    if(s===400&&/location|region|country/i.test(msg))throw {code:'region',detail};
    if(s===404||/not found|is not supported|no longer available/i.test(msg))throw {code:'bad_model',detail};
    if(s===429){const q=quotaKind(er);throw {code:'rate_limited',zero:/limit: 0|limit:0/i.test(msg),per:q.per,retryMs:q.retryMs,detail:detail+(q.id?' ['+q.id+']':'')}}
    if(s>=500)throw {code:'server',detail};
    throw {code:'bad_request',detail};
  }
  const cand=data&&data.candidates&&data.candidates[0];
  if(!cand){const br=data&&data.promptFeedback&&data.promptFeedback.blockReason;throw {code:br?'blocked':'parse',detail:br?'blocked: '+br:'empty answer'}}
  const text=((cand.content&&cand.content.parts)||[]).filter(p=>!p.thought).map(p=>p.text||'').join('').trim();
  if(!text)throw {code:cand.finishReason==='SAFETY'?'blocked':'parse',detail:'finishReason '+(cand.finishReason||'none')};
  if(!json)return text;
  try{return parseJSON(text)}catch{throw {code:'parse',detail:'not JSON: '+text.slice(0,80)}}
}
/* a 429 says which counter ran out (per minute or per day) and when to try again */
function quotaKind(er){let id='',retryMs=0;for(const d of (er&&er.details)||[]){if(d.violations)for(const v of d.violations){if(v.quotaId)id=id||v.quotaId}if(d.retryDelay){const m=/([\d.]+)s/.exec(d.retryDelay);if(m)retryMs=Math.round(parseFloat(m[1])*1000)}}
  const msg=String(er&&er.message||'');const per=/PerDay/i.test(id)||/per day|daily/i.test(msg)?'day':/PerMinute/i.test(id)||/per minute/i.test(msg)?'minute':'';return {id,per,retryMs}}
/* the free daily quota starts again at midnight in California; say when that is here */
function quotaResetAt(){const f=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  let t=Math.ceil(Date.now()/9e5)*9e5;for(let k=0;k<200&&f.format(new Date(t))!=='00:00';k++)t+=9e5;return t}
function quotaReset(){const now=Date.now();const d=new Date(quotaResetAt());
  const hm=d.toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});return (d.toDateString()===new Date(now).toDateString()?'היום ב־':'מחר ב־')+hm}
function quotaHe(e,inSec){const per=e&&e.per;
  if(per==='minute')return 'הגעת למגבלת הבקשות לדקה של המפתח החינמי של Google.'+(inSec?' אני מנסה שוב בעוד '+inSec+' שניות.':' אפשר לנסות שוב בעוד דקה.');
  const day='המכסה היומית החינמית של מפתח ה־Google שלך נגמרה. היא מתחדשת '+quotaReset()+'. עם מפתח בתשלום אין מגבלה יומית כזאת.';
  if(per==='day')return day;
  return 'הגעת למכסה של המפתח החינמי של Google, לדקה או ליום. אם זה חוזר גם אחרי דקה, כנראה זו המכסה היומית, והיא מתחדשת '+quotaReset()+'. עם מפתח בתשלום אין את המגבלה הזאת.'}
/* the free backup teacher: a second key, used only when Gemini's free quota is out */
function groqCard(){const k=el('input',{id:'qKey',type:'password',autocomplete:'off',value:settings.groqKey||'',placeholder:'gsk_…',dir:'ltr'});const o=el('p',{class:'small',id:'qTest'});
  const has=!!settings.groqKey;
  return el('div',{class:'card'},el('h3',{style:'margin:0 0 6px',text:'🛟 מורה גיבוי חינמי (Groq)'}),
    el('p',{class:'small',text:'כשנגמרת המכסה החינמית של Google, המורה ממשיכה לענות דרך Groq, באמצע השיחה ובלי הפסקה. לא חובה.'}),
    el('ol',{class:'clean small',style:'padding-inline-start:20px;margin:0 0 8px'},el('li',{text:'נכנסים ל־Groq ונרשמים בחינם, עם חשבון Google או מייל. לא צריך כרטיס אשראי.'}),el('li',{text:'ב־API Keys לוחצים Create API Key ומעתיקים את המפתח, שמתחיל ב־gsk_.'}),el('li',{text:'מדביקים כאן ולוחצים "שמירה ובדיקה". המפתח נשמר רק במכשיר הזה.'})),
    el('a',{href:'https://console.groq.com/keys',target:'_blank',rel:'noopener',style:'font-weight:700;color:var(--primary)',text:'לפתיחת מפתח ב־Groq'}),
    el('label',{for:'qKey',text:'מפתח Groq'}),k,o,
    el('p',{class:'small muted',text:'כשהגיבוי פועל, הטקסט של השיחה נשלח ל־Groq כדי שיענה.'}),
    el('div',{class:'row'},el('button',{class:'outline',onclick:async()=>{settings.groqKey=k.value.replace(/\s+/g,'');settings.groqBad={};saveSettings();if(!settings.groqKey){o.textContent='הגיבוי כבוי.';o.style.color='';return}
        o.style.color='';o.textContent='בודק…';const t=Date.now();
        try{await groqAsk('Reply ONLY with JSON: {"ok":true}',{fast:true,limit:15000});o.textContent='✅ הגיבוי מחובר. ענה תוך '+((Date.now()-t)/1000).toFixed(1)+' שניות.';o.style.color='var(--ok)'}
        catch(e){o.textContent='❌ '+(e.code==='bad_key'?'Groq לא מכיר את המפתח הזה. כדאי להעתיק אותו שוב, בלי רווחים.':e.code==='network'?'לא הצלחתי להגיע ל־Groq. כדאי לבדוק את החיבור ולנסות שוב.':e.code==='rate_limited'?'המפתח תקין, אבל המכסה של Groq להיום נגמרה.':'Groq לא ענה כרגע. נסו שוב בעוד רגע.');o.style.color='var(--bad)';vlog('groq test',e&&(e.detail||e.code))}}},has?'שמירה ובדיקה':'שמירה ובדיקה'),
      has&&el('button',{class:'ghost',onclick:()=>{settings.groqKey='';saveSettings();k.value='';o.textContent='הגיבוי כבוי.';o.style.color=''}},'להסיר')))}
function errText(e){
  const c=e&&e.code;let t;
  if(c==='no_ai')t='המורה עוד לא מחובר. בהגדרות אפשר להדביק מפתח Gemini חינמי.';
  else if(c==='not_granted')t='לא אושרה גישה למורה. אפשר לאשר בפעם הבאה שנשאלים.';
  else if(c==='rate_limited')t=e.zero?'במפתח הזה אין מכסה חינמית למודלים של Gemini. כדאי לפתוח מפתח חדש ב־Google AI Studio, בפרויקט חדש.':quotaHe(e);
  else if(c==='bad_key')t='Google לא מכיר את המפתח הזה. כדאי להעתיק אותו שוב מ־Google AI Studio, בלי רווחים, ולהדביק בהגדרות.';
  else if(c==='no_access')t='המפתח תקין, אבל אין לו הרשאה להשתמש ב־Gemini. ב־Google AI Studio כדאי ליצור מפתח חדש עם Create API key, בפרויקט חדש.';
  else if(c==='region')t='Google לא מאפשר את Gemini מהמקום שבו המכשיר נמצא כרגע.';
  else if(c==='bad_model'||c==='no_model')t='אף אחד מהמודלים של Gemini לא זמין למפתח הזה כרגע. נסו שוב מאוחר יותר.';
  else if(c==='server')t='השרתים של Google עמוסים כרגע. ניסיתי שוב וגם מודל אחר. נסו שוב בעוד דקה.';
  else if(c==='blocked')t='Google חסם את התשובה הזאת. נסו לנסח אחרת.';
  else if(c==='network')t='אין חיבור לאינטרנט כרגע, או שהדפדפן חסם את הבקשה. נסו שוב.';
  else if(c==='parse')t='המורה ענה בפורמט לא צפוי. נסו שוב.';
  else if(c==='timeout')t='Google לא ענה בזמן, גם אחרי שניסיתי מודל אחר. נסו שוב בעוד רגע.';
  else if(c==='bad_request')t='Google דחה את הבקשה.';
  else t='משהו השתבש בתשובה של המורה. נסו שוב.';
  if(e&&e.detail)t+='\nפרטים: '+(e.model?e.model+' · ':'')+e.detail;
  else if(e&&e.message&&!c)t+='\nפרטים: '+String(e.message).slice(0,120);
  return t}
const learnerCtx=()=>`The learner is a native Hebrew speaker from Israel learning spoken English with a ${{gb:'British',au:'Australian',in:'Indian',ng:'Nigerian',us:'American'}[TUTOR.accent]||'American'} tutor. Age group: ${AGES[prof.age]}. CEFR level about ${prof.level||'A2'}. Goal: ${GOALS[prof.goal||'daily']}. Interests: ${(prof.interests||[]).join(', ')||'general'}.${(prof.facts||[]).length?' Things the learner told you in earlier sessions (use them naturally, do not list them): '+prof.facts.join('; ')+'.':''}`;

/* ================= avatar ================= */
let avN=0;
function shade(hex,pct){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=pct<0?0:255,t=Math.abs(pct)/100;r=Math.round(r+(f-r)*t);g=Math.round(g+(f-g)*t);b=Math.round(b+(f-b)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function avatar(spec,size){
  const a=Object.assign({bg:'#dbeafe',skin:'#f2c9a5',hair:'#5b3a29',style:'short',shirt:'#2563eb',eyes:'#4b3621'},spec||TUTOR.av);
  const id='a'+(++avN);const ns='http://www.w3.org/2000/svg';
  const s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 120 120');s.setAttribute('class','avatar'+(size==='sm'?' sm':size==='xl'?' xl':''));s.setAttribute('aria-hidden','true');
  const H=a.hair,Hd=shade(a.hair,-25),Hl=shade(a.hair,18),S=a.skin,Sd=shade(a.skin,-14),Sdd=shade(a.skin,-28);
  const back={long:`<path d="M24 60c0-26 15-41 36-41s36 15 36 41v40H24z" fill="${H}"/>`,wavy:`<path d="M24 62c0-27 15-42 36-42s36 15 36 42c0 10 4 18-2 30H26c-6-12-2-20-2-30z" fill="${H}"/>`,bun:`<circle cx="60" cy="19" r="11" fill="${H}"/>`,pony:`<path d="M86 44c14 6 16 24 7 38-2-14-6-22-12-27z" fill="${H}"/>`,curly:`<circle cx="33" cy="48" r="13" fill="${H}"/><circle cx="87" cy="48" r="13" fill="${H}"/><circle cx="36" cy="66" r="10" fill="${H}"/><circle cx="84" cy="66" r="10" fill="${H}"/>`,afro:`<circle cx="60" cy="42" r="34" fill="${H}"/>`,bob:`<path d="M27 60c0-25 14-39 33-39s33 14 33 39v14H27z" fill="${H}"/>`,hijab:`<path d="M22 70c0-32 16-50 38-50s38 18 38 50v40H22z" fill="${H}"/>`}[a.style]||'';
  const top={long:`<path d="M31 55c2-18 13-29 29-29s27 11 29 29c-6-9-17-14-29-14s-23 5-29 14z" fill="${H}"/>`,wavy:`<path d="M31 56c2-19 13-30 29-30s27 11 29 30c-4-6-9-10-15-12-2 5-8 8-14 8s-14-3-16-8c-6 2-10 6-13 12z" fill="${H}"/>`,
    short:`<path d="M32 52c1-17 12-27 28-27s27 10 28 27c-3-4-7-7-12-8l-2-6c-4 4-9 6-14 6s-11-2-15-6l-1 6c-5 1-9 4-12 8z" fill="${H}"/>`,
    side:`<path d="M32 52c1-17 12-27 28-27s27 10 28 27c-6-7-15-11-24-11-9 0-14-3-17-8-4 6-9 11-15 19z" fill="${H}"/>`,
    buzz:`<path d="M33 48c2-14 13-22 27-22s25 8 27 22c-8-4-17-6-27-6s-19 2-27 6z" fill="${H}" opacity=".85"/>`,
    bald:`<path d="M35 46c3-10 13-17 25-17s22 7 25 17" fill="none" stroke="${shade(S,25)}" stroke-width="3" opacity=".6"/><path d="M32 56c0-5 1-9 3-12M88 56c0-5-1-9-3-12" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`,
    bun:`<path d="M32 52c1-17 12-27 28-27s27 10 28 27c-7-6-17-9-28-9s-21 3-28 9z" fill="${H}"/>`,
    pony:`<path d="M32 52c1-17 12-27 28-27s27 10 28 27c-7-6-17-9-28-9s-21 3-28 9z" fill="${H}"/>`,
    bob:`<path d="M30 56c1-19 13-30 30-30s29 11 30 30c-3-5-6-8-10-10-5 4-12 6-20 6s-15-2-20-6c-4 2-7 5-10 10z" fill="${H}"/>`,
    curly:`<path d="M33 50c0-15 12-25 27-25s27 10 27 25c-6-5-16-8-27-8s-21 3-27 8z" fill="${H}"/><circle cx="42" cy="30" r="9" fill="${H}"/><circle cx="60" cy="25" r="10" fill="${H}"/><circle cx="78" cy="30" r="9" fill="${H}"/><circle cx="34" cy="40" r="7" fill="${H}"/><circle cx="86" cy="40" r="7" fill="${H}"/>`,
    afro:`<path d="M34 50c0-13 11-21 26-21s26 8 26 21c-7-4-16-6-26-6s-19 2-26 6z" fill="${Hd}"/>`,
    hijab:`<path d="M31 62c0-22 12-36 29-36s29 14 29 36c-2-14-12-25-29-25S33 48 31 62z" fill="${Hl}"/>`,
    cap:`<path d="M32 47c2-14 13-21 28-21s26 7 28 21z" fill="${a.shirt}"/><path d="M58 45h36c0 4-5 6-11 6H58z" fill="${shade(a.shirt,-20)}"/>`,
    beanie:`<path d="M31 50c1-17 13-26 29-26s28 9 29 26z" fill="${a.hat||'#ef4444'}"/><rect x="29" y="44" width="62" height="9" rx="4" fill="${shade(a.hat||'#ef4444',-18)}"/><circle cx="60" cy="22" r="5" fill="${shade(a.hat||'#ef4444',20)}"/>`,
    pilot:`<path d="M30 46c2-15 14-24 30-24s28 9 30 24z" fill="#1e3a8a"/><rect x="30" y="42" width="60" height="7" rx="3" fill="#0f172a"/><circle cx="60" cy="34" r="4" fill="#facc15"/>`,
    chef:`<path d="M38 40c-8 0-10-12-2-15 1-9 13-12 18-5 4-6 16-5 17 3 9-1 12 12 3 17z" fill="#fff" stroke="#e5e7eb"/><rect x="38" y="38" width="44" height="9" rx="3" fill="#fff" stroke="#e5e7eb"/>`,
    explorer:`<ellipse cx="60" cy="42" rx="38" ry="6" fill="#a16207"/><path d="M40 42c0-12 9-20 20-20s20 8 20 20z" fill="#ca8a04"/>`,
    robot:`<rect x="57" y="10" width="6" height="14" rx="3" fill="${H}"/><circle cx="60" cy="10" r="5" fill="#f97316"/>`}[a.style]||'';
  const robot=a.style==='robot';
  const face=robot?`<rect x="30" y="26" width="60" height="62" rx="18" fill="url(#${id}f)"/>`:`<ellipse cx="34" cy="62" rx="5" ry="7" fill="${Sd}"/><ellipse cx="86" cy="62" rx="5" ry="7" fill="${Sd}"/><path d="M60 28c17 0 28 13 28 31 0 20-12 34-28 34S32 79 32 59c0-18 11-31 28-31z" fill="url(#${id}f)"/>`;
  const eyeC=a.eyes;
  const eyes=`<g class="eyes"><ellipse cx="48" cy="60" rx="5.2" ry="5.6" fill="#fff"/><ellipse cx="72" cy="60" rx="5.2" ry="5.6" fill="#fff"/><circle cx="48.6" cy="60.6" r="3.6" fill="${eyeC}"/><circle cx="72.6" cy="60.6" r="3.6" fill="${eyeC}"/><circle cx="48.8" cy="60.8" r="1.8" fill="#111"/><circle cx="72.8" cy="60.8" r="1.8" fill="#111"/><circle cx="50" cy="59" r="1.1" fill="#fff"/><circle cx="74" cy="59" r="1.1" fill="#fff"/><path d="M42.5 58q5.5-5 11 0M66.5 58q5.5-5 11 0" stroke="${Sdd}" stroke-width="1" fill="none" opacity=".5"/></g>`;
  const brows=`<g class="brows"><path d="M41 51q7-4.5 13-.5M66 50.5q6-4 13 .5" stroke="${a.brow||Hd}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
  const nose=robot?'':`<path d="M60 63c-1.5 5-3.5 8-3.5 9.5 0 1.6 2 2.4 3.5 2.4s3.5-.8 3.5-2.4" fill="none" stroke="${Sdd}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`;
  const lip=a.lip||shade(S,-38);
  const mouth=`<g class="mouth"><path class="m-closed" d="M51 80q9 6 18 0" stroke="${lip}" stroke-width="2.6" fill="none" stroke-linecap="round"/><g class="m-open"><path d="M51 79q9 11 18 0q-9 3-18 0z" fill="#7f1d1d"/><path d="M53 79.6q7 2.2 14 0v1.8q-7 1.6-14 0z" fill="#fff"/><path d="M55 85q5 2.5 10 0" stroke="#f87171" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></g>`;
  const extra=[];
  if(a.freckles)extra.push(`<g fill="${Sdd}" opacity=".45"><circle cx="43" cy="69" r=".9"/><circle cx="46" cy="71" r=".9"/><circle cx="40" cy="71" r=".9"/><circle cx="77" cy="69" r=".9"/><circle cx="74" cy="71" r=".9"/><circle cx="80" cy="71" r=".9"/></g>`);
  if(a.old)extra.push(`<path d="M38 64q2 2 4 2M82 64q-2 2-4 2M50 87q10 4 20 0" stroke="${Sdd}" stroke-width="1" fill="none" opacity=".5"/>`);
  if(a.beard==='full')extra.push(`<path d="M33 66c2 18 12 30 27 30s25-12 27-30c-4 8-8 12-13 12-4-4-9-5-14-5s-10 1-14 5c-5 0-9-4-13-12z" fill="${H}"/><path d="M51 80q9 5 18 0" stroke="${lip}" stroke-width="2.4" fill="none"/>`);
  if(a.beard==='stubble')extra.push(`<path d="M36 70c3 14 12 22 24 22s21-8 24-22c-3 6-8 9-12 9-4-2-8-3-12-3s-8 1-12 3c-4 0-9-3-12-9z" fill="${H}" opacity=".28"/>`);
  if(a.beard==='mustache')extra.push(`<path d="M49 76q5-4 11-1q6-3 11 1q-5 2-11 0q-6 2-11 0z" fill="${H}"/>`);
  if(a.glasses)extra.push(`<g fill="none" stroke="${a.glasses}" stroke-width="2"><rect x="39.5" y="53" width="17" height="14" rx="5"/><rect x="63.5" y="53" width="17" height="14" rx="5"/><path d="M56.5 59h7M39.5 58l-6-2M80.5 58l6-2"/></g>`);
  if(a.earrings)extra.push(`<circle cx="33" cy="72" r="2.4" fill="${a.earrings}"/><circle cx="87" cy="72" r="2.4" fill="${a.earrings}"/>`);
  const collar=`<path d="M48 96l12 12 12-12" fill="${shade(a.shirt,25)}"/>`;
  s.innerHTML=`<defs><radialGradient id="${id}b" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${shade(a.bg,40)}"/><stop offset="1" stop-color="${a.bg}"/></radialGradient>
  <radialGradient id="${id}f" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="${shade(S,14)}"/><stop offset=".65" stop-color="${S}"/><stop offset="1" stop-color="${Sd}"/></radialGradient>
  <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(a.shirt,12)}"/><stop offset="1" stop-color="${shade(a.shirt,-15)}"/></linearGradient>
  <clipPath id="${id}c"><circle cx="60" cy="60" r="54"/></clipPath></defs>
  <circle class="halo" cx="60" cy="60" r="57" fill="none" stroke="#22c55e" stroke-width="4"/>
  <circle cx="60" cy="60" r="54" fill="url(#${id}b)"/>
  <g clip-path="url(#${id}c)"><g class="head">
   ${back}
   <path d="M18 122c3-20 20-30 42-30s39 10 42 30z" fill="url(#${id}s)"/>${a.style==='hijab'?'':collar}
   <path d="M51 84h18v12c-3 3-6 4-9 4s-6-1-9-4z" fill="${Sd}"/>
   ${face}
   <ellipse cx="42" cy="73" rx="6" ry="3.6" fill="#fb7185" opacity=".22"/><ellipse cx="78" cy="73" rx="6" ry="3.6" fill="#fb7185" opacity=".22"/>
   ${eyes}${brows}${nose}${mouth}${extra.join('')}
   ${top}
  </g></g>`;
  const pid=PICFOR.get(spec||TUTOR.av);if(pid)picURL(pid).then(u=>{if(u&&s.parentNode){const im=document.createElement('img');im.className=(s.getAttribute('class')||'avatar')+' live-photo';im.alt='';im.src=u;s.replaceWith(im)}}).catch(()=>{});
  return s;
}
let mouthT=0;
let F3=null,f3Live=false,f3Timers=[],f3Bound=false;
function f3Off(){f3Live=false;myLive=false;f3Stop();if(F3)try{F3.destroy()}catch(e){}if(MY){MY=null;F3=null}}
function f3Stop(){f3Timers.forEach(clearTimeout);f3Timers=[]}
function wordMs(w,rate){return (w.replace(/[^a-z']/gi,'').length*62+90)/(rate||1)}
function f3Start(text,rate){f3Bound=false;f3Stop();f3Timers.push(setTimeout(()=>{if(f3Bound||!f3Live)return;let t=0;for(const w of text.split(/\s+/).filter(Boolean)){const ms=wordMs(w,rate);f3Timers.push(setTimeout(()=>F3&&F3.word(w,ms),t));t+=ms+40}},380))}
function f3Boundary(text,e,rate){if(e&&e.name&&e.name!=='word')return;if(!f3Bound){f3Bound=true;f3Stop()}const i=e.charIndex||0;const m=text.slice(i).match(/^[\w'’-]+/);if(m&&F3)F3.word(m[0],wordMs(m[0],rate))}
function look3d(ch){
  if(pref('face3d')==='off'||!ch||ch.g!=='f'||ch.kid||ch.teen||ch.age==='old'||(ch.av&&/hijab/.test(ch.av.style||'')))return null;
  try{const c=document.createElement('canvas');if(!(c.getContext('webgl2')||c.getContext('webgl')))return null}catch(e){return null}
  return {url:'./avatars/woman1.glb',skin:ch.av&&ch.av.skin,hair:ch.av&&ch.av.hair,shirt:ch.av&&(ch.av.shirt||ch.av.bg)};
}
let MY=null,myLive=false;
let liveCh=MAYA,liveMountP=null,liveMountRes=null;
function armLive(){liveMountP=new Promise(r=>liveMountRes=r)}
function mountMaya(slot,ch){ch=ch||MAYA;liveCh=ch;if(!liveMountRes)armLive();const mdone=()=>{const r=liveMountRes;liveMountRes=null;if(r)r()};mayaPreload(ch.voice,ch);const nm=ch.he||ch.n;
  const myConv=conv;const box=el('div',{class:'vc-3d maya3d'});
  slot.classList.add('loading3d');slot.dataset.load='טוען פנים בתלת־ממד…';const fail=m=>{mdone();if(slot.isConnected)slot.classList.remove('loading3d');if(m)toast(m,6000)};
  const onp=(ph,pc)=>{slot.dataset.load=ph==='download'?'מוריד את '+nm+' פעם אחת… '+pc+'%':ph==='open'?'פותח את '+nm+'…':'מכין את '+nm+'…'};
  mayaBlob(ch.id,onp).catch(e=>{fail(e&&e.code==='badcode'?'קוד המשפחה לא פותח את '+nm+'. אפשר לבדוק אותו בהגדרות ← קוד המשפחה':e&&e.code==='nocode'?'צריך להקליד את קוד המשפחה בהגדרות ← קוד המשפחה':'');throw e&&e.code?0:e}).then(blob=>{if(!blob){fail('קובץ הדמות של '+nm+' לא נמצא באתר');throw 0}
    if(/html/.test(blob.type)){onp('prep');/* a page needs to be in the document to start: load it under the drawing, show it when ready */box.style.opacity='0';box.style.position='absolute';box.style.inset='0';slot.append(box);return import('./live3d.js?v='+VERSION).then(m=>{MY=m;return m.mount(box,{blob})}).catch(e=>{box.remove();throw e})}
    const url=URL.createObjectURL(blob);return import('./maya.js?v='+VERSION).then(m=>{MY=m;
      return m.mount(box,{url}).finally(()=>setTimeout(()=>URL.revokeObjectURL(url),5000))})})
   .then(()=>{if(conv!==myConv||!slot.isConnected){mdone();MY.destroy();MY=null;return}
     [...slot.children].forEach(c=>{if(c!==box&&!c.classList.contains('maya-voice')&&!c.classList.contains('vc-cam'))c.remove()});if(box.parentNode!==slot)slot.append(box);box.style.opacity=box.style.position=box.style.inset='';const cr=ch.credit||MAYA.credit;box.append(el('a',{class:'maya-credit',href:cr.u,target:'_blank',rel:'noopener',text:cr.t}));mdone();slot.classList.remove('loading3d');slot.classList.add('is3d');F3=MY;f3Live=true;myLive=true;if(stageAv)stageAv.classList.add('hidden3d')})
   .catch(e=>{if(e)console.warn('Maya',e);fail(e?'הדמות של '+nm+' לא נטענה במכשיר הזה. ממשיכים עם ציור.':'')});
}
function mountFace3d(ch,slot){
  if(ch&&ch.maya&&slot)return mountMaya(slot,ch);
  const look=look3d(ch);if(!look||!slot)return;
  const myConv=conv;const box=el('div',{class:'vc-3d'});
  const fail=()=>{if(slot.isConnected)slot.classList.remove('loading3d')};
  slot.classList.add('loading3d');
  const to=setTimeout(fail,15000);
  import('./face3d.js?v='+VERSION).then(m=>{F3=m;return m.mount(box,look)}).then(()=>{clearTimeout(to);if(conv!==myConv||!slot.isConnected){F3.destroy();return}
    slot.replaceChildren(box,...slot.querySelectorAll(':scope>.vc-cam'));slot.classList.remove('loading3d');slot.classList.add('is3d');f3Live=true;if(stageAv)stageAv.classList.add('hidden3d')}).catch(e=>{clearTimeout(to);console.warn('3D face',e);fail()});
}
function mouthPulse(){if(!stageAv)return;stageAv.classList.add('w');clearTimeout(mouthT);mouthT=setTimeout(()=>stageAv&&stageAv.classList.remove('w'),160)}
let stageAv=null,stageState=null;
function setAv(state){if(F3&&f3Live)F3.state(state);
  if(stageState&&!stageAv)stageState.textContent={speaking:'מדבר…',listening:'מקשיב לך…',thinking:'חושב…'}[state]||'';
  if(!stageAv)return;
  stageAv.classList.remove('speaking','listening','thinking','happy');
  if(state&&state!=='idle')stageAv.classList.add(state);
  if(stageState)stageState.textContent={speaking:'מדבר…',listening:'מקשיב לך…',thinking:'חושב…',happy:'',idle:''}[state]||'';
}

/* ================= voice out ================= */
let voiceWarned=false,enVoice=null;
let voiceFor='',voiceProf=null;
function curAcc(){return (voiceProf&&voiceProf.acc)||TUTOR.accent||'us'}
function curG(){return voiceProf?voiceProf.g:TUTOR_G[TUTOR.id]}
function pickVoice(){try{const acc=curAcc();const loc={gb:'en[-_]GB',au:'en[-_]AU',us:'en[-_]US',in:'en[-_]IN',ng:'en[-_]NG'}[acc]||'en[-_]US';const re=new RegExp(loc,'i');const vs=speechSynthesis.getVoices();const g=curG();
  const byG=v=>!g||(g==='f'?/female|woman|samantha|karen|moira|tessa|fiona|victoria|zira|aria|jenny|libby|natasha/i.test(v.name):/\bmale\b|daniel|alex|fred|george|guy|ryan|william|david|mark/i.test(v.name));
  const cand=vs.filter(v=>re.test(v.lang));const idx=Math.abs([...String((voiceProf&&voiceProf.id)||TUTOR.id)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));enVoice=cand.find(v=>byG(v)&&/google/i.test(v.name))||cand.find(byG)||(cand.length?cand[idx%cand.length]:null)||vs.find(v=>/^en/i.test(v.lang))||null;voiceFor=(voiceProf&&voiceProf.id)||TUTOR.id}catch{}}
function voicePitch(){const v=voiceProf||{g:TUTOR_G[TUTOR.id],p:TUTOR.p};if(v.p)return v.p;return v.kid?1.35:v.teen?1.15:v.age==='old'?(v.g==='f'?1:.85):(v.g==='f'?1.08:.9)}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch{}}
function deviceSay(text,rate){return new Promise((res,rej)=>{
  if(!('speechSynthesis' in window))return rej({code:'none'});
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(voiceFor!==((voiceProf&&voiceProf.id)||TUTOR.id))pickVoice();u.lang={gb:'en-GB',au:'en-AU',us:'en-US',in:'en-IN',ng:'en-NG'}[curAcc()]||'en-US';if(enVoice)u.voice=enVoice;u.rate=rate||1;u.pitch=voicePitch();u.onboundary=e=>{mouthPulse();if(f3Live)f3Boundary(text,e,rate)};
    let started=false;u.onstart=()=>{started=true;ttMark('audio');if(f3Live)f3Start(text,rate)};u.onend=()=>{f3Stop();res()};u.onerror=e=>rej({code:e.error||'error'});
    speechSynthesis.speak(u);setTimeout(()=>{if(!started&&!speechSynthesis.speaking)rej({code:'silent'})},2500)}catch(e){rej({code:'error'})}})}
/* how text is read aloud: abbreviations and symbols in full (the screen keeps them as written) */
const ABBR=[[/\bDr\.?(?=\s+[A-Z])/g,'Doctor'],[/\bDr\.(?=\s|$)/g,'Doctor'],[/\bMrs\.?(?=\s+[A-Z]|\s|$)/g,'Missus'],[/\bMr\.?(?=\s+[A-Z]|\s|$)/g,'Mister'],[/\bMs\.?(?=\s+[A-Z]|\s|$)/g,'Miz'],[/\bMx\.?(?=\s+[A-Z])/g,'Mix'],
 [/\bProf\.?(?=\s+[A-Z])/g,'Professor'],[/\bCapt\.?(?=\s+[A-Z])/g,'Captain'],[/\bGen\.(?=\s+[A-Z])/g,'General'],[/\bSgt\.?(?=\s+[A-Z])/g,'Sergeant'],[/\bLt\.?(?=\s+[A-Z])/g,'Lieutenant'],[/\bGov\.(?=\s+[A-Z])/g,'Governor'],[/\bSen\.(?=\s+[A-Z])/g,'Senator'],[/\bRev\.(?=\s+[A-Z])/g,'Reverend'],
 [/\bSt\.?(?=\s+[A-Z])/g,'Saint'],[/([A-Z][a-z]+\s)St\.?(?=[\s,.!?]|$)/g,'$1Street'],[/\bAve\.(?=[\s,]|$)/g,'Avenue'],[/\bRd\.(?=[\s,]|$)/g,'Road'],[/\bBlvd\.?(?=[\s,]|$)/g,'Boulevard'],[/\bMt\.?(?=\s+[A-Z])/g,'Mount'],[/\bApt\.(?=\s)/g,'Apartment'],
 [/\bJr\.(?=[\s,]|$)/g,'Junior'],[/\bSr\.(?=[\s,]|$)/g,'Senior'],[/\bDept\.(?=[\s,]|$)/g,'Department'],[/\bNo\.(?=\s*\d)/g,'number'],[/\bapprox\.(?=\s)/gi,'approximately'],
 [/\be\.g\.,?/gi,'for example,'],[/\bi\.e\.,?/gi,'that is,'],[/\betc\./gi,'et cetera.'],[/\bvs\.?(?=\s)/gi,'versus'],[/\bw\/(?=\s)/gi,'with'],[/\bU\.S\.(A\.)?/g,m=>m.length>4?'U S A':'U S'],[/\bU\.K\./g,'U K'],
 [/\b(\d{1,2})\s*a\.?m\.?(?=[\s,!?]|$)/gi,'$1 A M'],[/\b(\d{1,2})\s*p\.?m\.?(?=[\s,!?]|$)/gi,'$1 P M'],[/\b(\d{1,2}):00\s*(A M|P M)/g,'$1 $2'],
 [/(\d)\s?km\b/g,'$1 kilometers'],[/(\d)\s?kg\b/g,'$1 kilos'],[/(\d)\s?cm\b/g,'$1 centimeters'],[/(\d)\s?mm\b/g,'$1 millimeters'],[/(\d)\s?ml\b/g,'$1 milliliters'],[/(\d)\s?mph\b/g,'$1 miles per hour'],[/(\d)\s?km\/h\b/g,'$1 kilometers per hour'],
 [/(\d)\s?°\s?C\b/g,'$1 degrees Celsius'],[/(\d)\s?°\s?F\b/g,'$1 degrees Fahrenheit'],[/(\d)\s?°/g,'$1 degrees'],[/\$(\d+(?:\.\d+)?)/g,'$1 dollars'],[/£(\d+(?:\.\d+)?)/g,'$1 pounds'],[/€(\d+(?:\.\d+)?)/g,'$1 euros'],[/₪\s?(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s?₪/g,(m,a,b)=>(a||b)+' shekels'],
 [/\s&\s/g,' and '],[/\bmins?\.?(?=[\s,.!?]|$)/g,m=>m.startsWith('mins')?'minutes':'minute'],[/\bhrs?\.?(?=[\s,.!?]|$)/g,m=>m.startsWith('hrs')?'hours':'hour'],[/\bft\.?(?=[\s,.!?]|$)/g,'feet'],[/\blbs?\.?(?=[\s,.!?]|$)/g,'pounds'],[/\boz\.?(?=[\s,.!?]|$)/g,'ounces']];
function speakable(t){t=String(t||'');for(const [re,to] of ABBR)t=t.replace(re,to);return t.replace(/\s{2,}/g,' ').trim()}
const HE_ABBR=[[/ד["״]ר/g,'דוקטור'],[/פרופ['׳]/g,'פרופסור'],[/גב['׳]/g,'גברת'],[/וכו['׳]/g,'וכולי'],[/לדוג['׳]/g,'לדוגמה'],[/עמ['׳]/g,'עמוד'],[/רח['׳]/g,'רחוב'],[/ת["״]א/g,'תל אביב'],[/ארה["״]ב/g,'ארצות הברית'],[/בע["״]מ/g,'בערבון מוגבל'],[/צה["״]ל/g,'צהל'],[/ש["״]ח/g,'שקלים']];
function speakableHe(t){t=String(t||'');for(const [re,to] of HE_ABBR)t=t.replace(re,to);return t}
async function say(text,rate){
  if(!text)return;rate=rate||prof?.rate||(prof&&(AGE_RATE[prof.age]||LEVEL_RATE[prof.level]))||1;text=speakable(String(text).replace(/\p{Extended_Pictographic}/gu,'')).trim();if(!text)return;
  setAv('speaking');
  try{
    if((myLive&&MY)||(conv&&conv.mode==='video'&&conv.char&&conv.char.maya)){if(!myLive&&liveMountP){setAv('thinking');await Promise.race([liveMountP,new Promise(r=>setTimeout(r,30000))])}await mayaSay(text,rate);return}
    {const lt=voiceProf?(String(voiceProf.id).startsWith('scene-')?liveTutor():liveFor().find(c=>c.id===voiceProf.id&&liveEntry(modelsMan,c.id))):!(conv&&['video','character'].includes(conv.mode))&&liveTutor();if(lt)vlog('live voice',(conv&&conv.mode||'-')+' '+lt.id);if(lt){liveCh=lt;mayaPreload(lt.voice,lt);await voiceGate(lt);await mayaSay(text,rate);return}}
    if(tts){try{await tts.speak(text,{language:'en',voice:'airy',rate});return}catch(e){if(e&&e.code==='busy')return}}
    try{await deviceSay(text,rate)}catch(e){if(!voiceWarned){voiceWarned=true;toast(inClaude?'הקול לא זמין בתוך אפליקציית Claude במכשיר הזה. בגרסת Chrome הקול עובד.':'הקול של המכשיר לא זמין. כדאי לבדוק שהעוצמה פתוחה ושמותקן קול באנגלית.',7000)}}
  }finally{setAv('idle')}
}
const mayaCache=new Map();let GT=null,mayaAIoff=false,KT=null,kokoroOff=false,kokoroNoted=false,kokoroSlow=false;
/* Maya's own voice: Kokoro af_heart, made on the device (WebGPU when the device has it) */
let kokoroStarted=false,kokoroPrimed=new Set(),kokoroP=null;
const warmed=new Set();
/* any practice that speaks with a live teacher's voice waits on a calm overlay until the voice is ready */
async function voiceGate(lt){const v=lt.voice||'af_heart';if(gUse(lt)||kokoroOff||kokoroSlow||settings.mayaVoice==='gemini'||(KT&&KT.ready()&&warmed.has(v)))return;
  const nm=lt.he||lt.n;const st=el('p',{class:'wiz-sub',role:'status','aria-live':'polite',text:'מכין את הקול של '+nm+'…'});
  const ov=el('div',{class:'voice-wait'},el('div',{class:'live-wait'},avatar(lt.av,'sm'),el('div',{class:'live-spin','aria-hidden':'true'}),st,el('p',{class:'small',text:'מתחילים ברגע שהקול מוכן.'})));
  document.body.append(ov);let cached=null;const t=setInterval(()=>{if(KT&&cached===null)KT.cached().then(v=>cached=v);if(KT&&!KT.ready()&&cached===false&&KT.progress()>0)st.textContent='מוריד את הקול של '+nm+' פעם אחת… '+KT.progress()+'%'},700);
  try{await Promise.race([voiceReady(v),new Promise(r=>setTimeout(r,240000))])}finally{clearInterval(t);ov.remove()}}
function voiceReady(voice){mayaPreload(voice);if(!kokoroP||kokoroOff||kokoroSlow)return Promise.resolve();return kokoroP.then(()=>{if(KT&&!kokoroOff&&!kokoroSlow)return KT.warm(voice||'af_heart').then(()=>{warmed.add(voice||'af_heart')}).catch(()=>{})})}
function mayaPreload(voice,ch){voice=voice||'af_heart';if(conv&&conv.mode==='live')return;if(kokoroOff||settings.mayaVoice==='gemini'||gUse(ch))return;
  if(kokoroStarted){if(KT&&!kokoroPrimed.has(voice)){kokoroPrimed.add(voice);KT.load().then(()=>KT.prime(['Hi there.','Try again.','Can you say it?','Perfect!'],{voice})).catch(()=>{})}return}
  kokoroStarted=true;kokoroPrimed.add(voice);kokoroP=import('./ktts.js?v='+VERSION).then(K=>{KT=K;return K.load().then(()=>K.warm(voice)).then(async()=>{
    /* a device that needs more than ~1.5s per short phrase would leave silent gaps: use the fast voice there */
    /* measured twice: the first try can run while the teacher's 3D page is still loading and the phone is busy */
    const ac=mayaCtx()||new (window.AudioContext||window.webkitAudioContext)();let ms=0;
    for(const [i,ph] of ['Sounds good.','Okay, let us begin.'].entries()){if(i)await new Promise(r=>setTimeout(r,5000));const t0=performance.now();await K.speakBuffer(ac,ph,{voice});ms=performance.now()-t0;if(ms<=1500)break}
    window.__mayaVoice={device:K.config().device,phraseMs:Math.round(ms)};vlog('voice ready',K.config().device+' '+Math.round(ms)+'ms');if(ms>1500&&K.config().device!=='webgpu'){kokoroSlow=true;vlog('slow','wasm '+Math.round(ms)+'ms');voiceTag();return}
    K.prime(['Try again.','Can you say it?','Now you try again.','Perfect!','Great job!'],{voice}).catch(()=>{})})}).catch(e=>{console.warn('Kokoro',e);vlog('load error',e&&e.message||e);kokoroStarted=false;kokoroP=null})}
/* a character whose own voice is a Gemini voice (models.json "tts":"gemini"): needs the user's key; the face moves from the real audio */
let gOff=false;const gPre=new Map();
function gUse(ch){return !!(ch&&ch.tts==='gemini'&&settings.key&&!gOff)}
function gStyle(ch,rate,he){const base=he?(ch.gstyle_he||'a warm, friendly teacher speaking Hebrew to a young child, clearly and gently'):(ch.gstyle||'a warm, friendly English teacher speaking clearly at a natural pace');return rate<.9&&!he?base+', slowly':base}
function gChunks(t){const out=[];let cur='';for(const s of String(t).match(/[^.!?…]+[.!?…]+["')\]]*\s*|[^.!?…]+$/g)||[t]){if(cur&&(cur+s).length>140){out.push(cur.trim());cur=s}else cur+=s;if(cur.length>=40){out.push(cur.trim());cur=''}}if(cur.trim())out.push(cur.trim());return out.length?out:[String(t)]}
function gBuf(ctx,text,ch,rate,he){const o={key:settings.key,voice:ch.gv||(ch.g==='m'?'Puck':'Leda'),style:gStyle(ch,rate,he)},k=o.voice+'|'+o.style+'|'+text;
  let p=gPre.get(k);if(p){gPre.delete(k);return p}p=(GT?Promise.resolve(GT):import('./gtts.js?v='+VERSION).then(m=>GT=m)).then(G=>G.speakBuffer(ctx,text,{...o,ms:9000,until:Date.now()+12000})).then(r=>r.buf);p.catch(()=>{});return p}
function gPrefetch(text,he){try{const ch=liveCh;if(!gUse(ch))return;const ctx=mayaCtx();if(!ctx)return;const rate=prof?.rate||(prof&&(AGE_RATE[prof.age]||LEVEL_RATE[prof.level]))||1;
  const t=he?speakableHe(text):speakable(String(text).replace(/\p{Extended_Pictographic}/gu,'')).trim();if(!t)return;const part=gChunks(t)[0];
  const o={voice:ch.gv||(ch.g==='m'?'Puck':'Leda'),style:gStyle(ch,rate,he)},k=o.voice+'|'+o.style+'|'+part;if(gPre.has(k))return;
  const p=gBuf(ctx,part,ch,rate,he);gPre.set(k,p);if(gPre.size>8)gPre.delete(gPre.keys().next().value)}catch(e){}}
async function geminiSay(text,rate,ctx,he){const g=sayGen,ch=liveCh,parts=gChunks(text);let next=gBuf(ctx,parts[0],ch,rate,he);
  for(let i=0;i<parts.length;i++){if(i===0&&g===sayGen)setAv('thinking');const buf=await next;next=i+1<parts.length?gBuf(ctx,parts[i+1],ch,rate,he):null;if(g!==sayGen)return;voiceTag('gemini-own');setAv('speaking');await playLive(parts[i],buf,ctx)}}
/* the Hebrew help line in the character's own Gemini voice; false when it can't, so the caller uses the phone's Hebrew voice */
async function geminiSayHe(text){const ch=liveCh,ctx=mayaCtx();if(!gUse(ch)||!ctx)return false;
  if(ctx.state!=='running')try{await Promise.race([ctx.resume(),new Promise(r=>setTimeout(r,400))])}catch{}if(ctx.state!=='running')return false;
  try{await geminiSay(speakableHe(text),1,ctx,true);return true}catch(e){vlog('gemini he error',e&&(e.code||e.message)||e);if(e&&(e.code===400||e.code===403||e.code===404))gOff=true;return false}}
const kPre=new Map();const kKey=(t,o)=>o.voice+'|'+o.speed.toFixed(3)+'|'+t;
/* start making the first sentence of the teacher's answer as soon as it arrives, while the rest of the answer is still on its way */
function kokoroPrefetch(text){try{if(!KT||!KT.ready()||kokoroOff||kokoroSlow||!liveCh)return;const ctx=mayaCtx();if(!ctx)return;
  const rate=prof?.rate||(prof&&(AGE_RATE[prof.age]||LEVEL_RATE[prof.level]))||1;const t=speakable(String(text).replace(/\p{Extended_Pictographic}/gu,'')).trim();if(!t)return;
  const part=KT.chunks(t)[0],o={speed:(liveCh.speed||.92)*Math.max(.75,Math.min(1.1,rate)),voice:liveCh.voice||'af_heart'},k=kKey(part,o);if(kPre.has(k))return;
  const p=KT.speakBuffer(ctx,part,o);p.catch(()=>{});kPre.set(k,p);if(kPre.size>6)kPre.delete(kPre.keys().next().value)}catch(e){}}
async function kokoroSay(text,rate,ctx){const g=sayGen,t0=performance.now();const parts=KT.chunks(text),speed=(liveCh.speed||.92)*Math.max(.75,Math.min(1.1,rate||1)),voice=liveCh.voice||'af_heart';const k0=kKey(parts[0],{speed,voice});let next=kPre.get(k0)||KT.speakBuffer(ctx,parts[0],{speed,voice});kPre.delete(k0);next.then(()=>{(window.__mayaT=window.__mayaT||[]).push(Math.round(performance.now()-t0))}).catch(()=>{});
  for(let i=0;i<parts.length;i++){const buf=await next;next=i+1<parts.length?KT.speakBuffer(ctx,parts[i+1],{speed,voice}):null;if(next){const nt=parts[i+1];next.then(b=>{if(MY&&MY.prep)MY.prep(nt,b)}).catch(()=>{})}if(g!==sayGen)return;setAv('speaking');await playLive(parts[i],buf,ctx)}}
/* the teacher's own voice plays even when the 3D face could not start on this device */
let plainSrc=null;
/* response timing for the last turns, shown in settings */
let TT=null;const TIMES=[];function ttMark(k){if(TT&&!TT[k])TT[k]=Date.now()}
const secs=ms=>(Math.round(ms/100)/10).toLocaleString('he');
function ttParts(x){const wait=x.wait!=null?x.wait:null,stt=x.stt||0,model=x.reply?x.reply-x.t0:x.done?x.done-x.t0:null,voice=x.audio&&x.reply?Math.max(0,x.audio-(x.speak||x.reply)):null;const total=(wait||0)+stt+(x.audio?x.audio-x.t0:(x.done?x.done-x.t0:0));return {wait,stt:stt||null,model,voice,total}}
function ttTotal(x){return ttParts(x).total}
function playLive(text,buf,ctx){ttMark('audio');if(myLive&&MY)return MY.sayAudio(text,buf,ctx);
  return new Promise(res=>{try{const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);plainSrc=s;s.onended=()=>{if(plainSrc===s)plainSrc=null;res()};s.start()}catch(e){res()}})}
/* a small line under the teacher that says which voice is speaking */
function voiceTag(kind){const slot=$('vcFace');if(!slot)return;let t=slot.querySelector('.maya-voice');if(!t){t=el('div',{class:'maya-voice'});slot.append(t)}
  const nm=liveCh.he||liveCh.n;t.textContent=kind==='gemini-own'?'🔊 הקול של '+nm+' (Gemini)':kind==='kokoro'?'🔊 הקול של '+nm:kind==='gemini'?'🔊 קול זמני: Gemini'+(kokoroSlow?' · המכשיר איטי לקול של '+nm:KT&&!KT.ready()?' · הקול של '+nm+' עוד יורד':''):kind==='device'?'🔊 קול זמני: קול המכשיר':kokoroSlow?'🔊 המכשיר איטי לקול של '+nm:''}
let sayGen=0,kokoroFails=0;
function vlog(ev,why){const e={t:new Date().toISOString().slice(11,19),ev,why:String(why||'').slice(0,160)};(window.__voiceLog=window.__voiceLog||[]).push(e);
  try{const L=JSON.parse(localStorage.getItem('ts-voice-log')||'[]');L.push(e);localStorage.setItem('ts-voice-log',JSON.stringify(L.slice(-40)))}catch{}}
async function mayaSay(text,rate){
  const g=sayGen,ctx=mayaCtx();
  if(ctx&&ctx.state!=='running')try{await Promise.race([ctx.resume(),new Promise(r=>setTimeout(r,400))])}catch{}
  if(gUse(liveCh)&&ctx&&ctx.state==='running'){try{await geminiSay(text,rate,ctx);return}catch(e){vlog('gemini own error',e&&(e.code||e.message)||e);if(e&&(e.code===400||e.code===403||e.code===404)){gOff=true;mayaPreload(liveCh.voice,liveCh);toast('הקול של Gemini לא זמין כרגע, אז '+(liveCh.he||liveCh.n)+' מדבר בקול אחר',6000)}if(g!==sayGen)return}}
  if(kokoroSlow&&!kokoroNoted){kokoroNoted=true;toast('המכשיר הזה איטי מדי לקול של '+(liveCh.he||liveCh.n)+', אז כדי שהשיחה תזרום היא מדברת בקול מהיר יותר',7000)}
  if(KT&&KT.ready()&&!kokoroOff&&!kokoroSlow&&ctx&&ctx.state!=='running')try{await Promise.race([ctx.resume(),new Promise(r=>setTimeout(r,1500))])}catch{}
  if(KT&&KT.ready()&&!kokoroOff&&!kokoroSlow&&ctx&&ctx.state!=='running')vlog('fallback','audio not running: '+ctx.state);
  if(KT&&KT.ready()&&!kokoroOff&&!kokoroSlow&&ctx&&ctx.state==='running'){try{voiceTag('kokoro');await kokoroSay(text,rate,ctx);kokoroFails=0;return}
    catch(e){kokoroFails++;vlog('kokoro error',e&&e.message||e);console.warn('Kokoro say',e);
      if(kokoroFails<3&&g===sayGen){try{await kokoroSay(text,rate,ctx);kokoroFails=0;return}catch(e2){kokoroFails++;vlog('kokoro retry error',e2&&e2.message||e2)}}
      if(kokoroFails>=3){kokoroOff=true;toast('הקול של '+(liveCh.he||liveCh.n)+' נכשל כמה פעמים ברצף בטלפון הזה, אז עד שהאפליקציה תיפתח מחדש הוא מדבר בקול אחר',8000)}}}
  else if(KT&&!kokoroOff&&!kokoroSlow&&!kokoroNoted&&settings.mayaVoice!=='gemini'){kokoroNoted=true;toast('הקול של '+(liveCh.he||liveCh.n)+' עוד יורד למכשיר, פעם אחת. עד אז הקול זמני.',6000)}
  if(settings.key&&ctx&&ctx.state==='running'&&!mayaAIoff){try{GT=GT||await import('./gtts.js?v='+VERSION);const ck=text+'|'+rate;let r=mayaCache.get(ck);
    if(!r){setAv('thinking');r=await GT.speakBuffer(ctx,text,{ms:9000,until:Date.now()+12000,key:settings.key,voice:liveCh.g==='m'?'Charon':'Kore',style:rate<.9?'a warm, patient English teacher speaking slowly and very clearly':'a warm, friendly English teacher speaking clearly at a natural pace'});mayaCache.set(ck,r);if(mayaCache.size>40)mayaCache.delete(mayaCache.keys().next().value)}
    if(g!==sayGen)return;voiceTag('gemini');setAv('speaking');await playLive(text,r.buf,ctx);return}
   catch(e){console.warn('Maya AI voice',e);if(e&&(e.code===400||e.code===403||e.code===404))mayaAIoff=true;if(!voiceWarned){voiceWarned=true;toast('הקול של Gemini לא זמין כרגע, ממשיכים בקול של המכשיר',6000)}}}
  voiceTag('device');if(myLive&&MY)await MY.say(text,{rate:rate*.97,voice:enVoice||undefined});else await deviceSay(text,rate);
}
function stopSay(){sayGen++;try{MY&&MY.stopSay()}catch{}try{plainSrc&&plainSrc.stop()}catch{}plainSrc=null;try{tts&&tts.stop()}catch{}try{speechSynthesis.cancel()}catch{}setAv('idle')}

/* ================= voice in ================= */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,listening=false,finalBuf='',onLive=null,resolver=null;
const canListen=()=>!!(dict||(SR&&!inClaude));
function finish(text){if(text&&conv&&listenT0){conv.speakSec=(conv.speakSec||0)+Math.max(1,Math.min(90,(Date.now()-listenT0-pauseMs())/1000))}listenT0=0;listening=false;$('listen').classList.add('hidden');document.querySelectorAll('.mic').forEach(b=>b.classList.remove('live'));setAv('idle');const r=resolver;resolver=null;r&&r(text)}
function micHelp(reason){
  const box=el('div',{},
    el('h3',{style:'margin-top:0',text:'המיקרופון לא זמין כאן'}),
    el('p',{text:reason==='denied'?'לא ניתן אישור להשתמש במיקרופון. אפשר לאשר בהגדרות האתר בדפדפן (סמל המנעול ליד הכתובת).':inClaude?'בתוך אפליקציית Claude בטלפון אין גישה למיקרופון.':'הדפדפן הזה לא תומך בזיהוי דיבור. ב־Chrome זה עובד.'}),
    el('div',{class:'note'},el('b',{text:'אפשר כבר עכשיו: '}),'ללחוץ על "להקליד במקום" או על תיבת הכתיבה, ולדבר דרך המיקרופון של המקלדת.'),
    inClaude&&el('p',{text:'כדי לדבר ישירות עם המורה, פתחו את גרסת Chrome:'}),
    inClaude&&el('div',{class:'row'},el('a',{href:APP_URL,target:'_blank',rel:'noopener',style:'font-weight:700;color:var(--primary)',text:'פתיחה ב־Chrome'}),el('button',{class:'outline',onclick:async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(APP_URL);b.textContent='הקישור הועתק'}catch{b.textContent=APP_URL}}},'העתקת הקישור')),
    el('div',{class:'row',style:'margin-top:16px'},el('button',{class:'primary',onclick:()=>$('dlg').close()},'הבנתי')));
  $('dlgBody').replaceChildren(box);$('dlg').showModal();
}
let lastHeard=null,gRec=null;
const pauseMs=()=>{const v=prof&&prof.pause;if(v)return v;if(prof&&/^k/.test(prof.age||''))return 2600;if(prof&&['A1','A2'].includes(prof.level))return 2200;return 2000};
let earsOff=0;const useGeminiEars=()=>!(earsOff>Date.now())&&pref('stt')==='gemini'&&!!settings.key&&!sampleFn&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&typeof MediaRecorder!=='undefined';
async function listenGemini(){
  $('liveText').textContent='מקליט… כשמסיימים לדבר זה נעצר לבד';
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){finish(null);micHelp('denied');return}
  const chunks=[];const mime=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].find(m=>{try{return MediaRecorder.isTypeSupported(m)}catch{return false}})||'';
  const r=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);gRec=r;const cap=setTimeout(()=>{try{r.state!=='inactive'&&r.stop()}catch{}},30000);
  r.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  r.onstop=async()=>{clearTimeout(cap);stream.getTracks().forEach(t=>t.stop());if(r.cancelled){gRec=null;return}
    $('liveText').textContent='Gemini כותב את מה שאמרת…';
    try{const blob=new Blob(chunks,{type:(r.mimeType||mime||'audio/webm').split(';')[0]});if(blob.size<1500){gRec=null;finish('');toast('לא שמעתי כלום. נסו שוב, קרוב יותר לטלפון.');return}
      const data=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(',')[1]);fr.onerror=rej;fr.readAsDataURL(blob)});
      const ctx=conv&&typeof lastTutorLine==='function'?lastTutorLine():'';
      const tsx=Date.now();const out=await ask([{role:'user',audio:{mime:blob.type,data},content:`Transcribe exactly what the speaker says in this recording. The speaker is a native Hebrew speaker from Israel practising spoken English${prof&&/^k/.test(prof.age||'')?' (a child)':''}. Keep their grammar mistakes, do not fix or add anything. They may say Israeli names of people, towns or sports teams (for example Maccabi Haifa, Hapoel Tel Aviv, Be'er Sheva, Nahariya) or Hebrew words: write names in their usual English spelling and Hebrew words in Hebrew letters.${ctx?' For context, the tutor just said: "'+ctx.slice(0,200)+'"':''} If there is no speech, return an empty text. Answer ONLY with JSON: {"text":"..."}`}],{fast:true,limit:15000,maxOut:400,maxModels:2,deadline:18000});
      TT={wait:pauseMs(),stt:Date.now()-tsx};gRec=null;const txt=String((out&&out.text)||'').trim();lastHeard={text:txt,alts:[],gemini:true};if(!txt)toast('לא שמעתי כלום. נסו שוב, קרוב יותר לטלפון.');finish(txt)}
    catch(e){gRec=null;if(e&&e.code==='rate_limited'&&SR){earsOff=e.per==='day'?quotaResetAt():Date.now()+6e4;finish(null);toast('המכסה של Google לזיהוי דיבור נגמרה, אז עכשיו הטלפון מזהה את הדיבור. אפשר לדבר שוב.');return}finish(null);toast(errText(e))}};
  r.start();
  // stop by itself after about 1.6 seconds of silence once the learner has spoken
  try{const AC=window.AudioContext||window.webkitAudioContext;const ac=new AC();const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(stream).connect(an);const buf=new Uint8Array(an.fftSize);let spoke=false,quiet=0,floor=null;
    const iv=setInterval(()=>{if(r.state==='inactive'){clearInterval(iv);ac.close().catch(()=>{});return}an.getByteTimeDomainData(buf);let sum=0;for(const v of buf){const x=(v-128)/128;sum+=x*x}const rms=Math.sqrt(sum/buf.length);
      floor=floor===null?rms:rms<floor?rms:floor+(rms-floor)*.01;/* room noise, learned as we go */if(rms>Math.max(.018,floor*3)){spoke=true;quiet=0}else if(spoke){quiet+=100;if(quiet>=pauseMs()){clearInterval(iv);ac.close().catch(()=>{});try{r.stop()}catch{}}}},100)}catch(e){}
}
let listenT0=0;
function listen(live){
  if(listening){stopListening();return null}
  listenT0=Date.now();
  stopSay();finalBuf='';onLive=live;
  const p=new Promise(r=>resolver=r);
  const showSheet=()=>{listening=true;$('liveText').textContent='';$('listen').classList.remove('hidden');document.querySelectorAll('.mic').forEach(b=>b.classList.add('live'));setAv('listening')};
  if(useGeminiEars()){showSheet();listenGemini();return p}
  if(dict){showSheet();dict.start().catch(e=>{finish(null);micHelp(e&&e.code==='not_granted'?'denied':'none')});return p}
  if(SR){
    try{
      const pause=pauseMs(),t0=Date.now(),startWait=prof&&/^k/.test(prof.age||'')?14000:10000;let restarts=0,base='',sess='',lastAt=0,stopAsked=false,gotAny=false,errCode=null,alts=[],silT=0,tick=0;
      const head=document.querySelector('#listen .sheet b');const headTxt='מקשיב… דברו באנגלית';if(head)head.textContent=headTxt;
      const show=t=>{$('liveText').textContent=t;onLive&&onLive(t)};
      const all=()=>(base+' '+sess).trim();
      const arm=ms=>{clearTimeout(silT);clearInterval(tick);if(!lastAt)return;silT=setTimeout(()=>{stopAsked=true;try{rec&&rec.stop()}catch{}},ms||pause);
        tick=setInterval(()=>{const q=Date.now()-lastAt;if(head)head.textContent=q>700?'עדיין מקשיב… אפשר להמשיך ('+Math.max(1,Math.ceil((pause-q)/1000))+')':headTxt},250)};
      const startRec=()=>{
        const r=new SR();rec=r;r.lang='en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=3;
        r.onresult=ev=>{let fin=[],interim='';for(let k=0;k<ev.results.length;k++){const x=ev.results[k];const tx=(x[0].transcript||'').trim();if(!tx)continue;if(x.isFinal){const prev=fin[fin.length-1];if(prev&&tx.toLowerCase().startsWith(prev.toLowerCase()))fin[fin.length-1]=tx;else if(!(prev&&prev.toLowerCase().includes(tx.toLowerCase())))fin.push(tx);for(let a=1;a<x.length;a++)if(x[a]&&x[a].transcript)alts.push(x[a].transcript.trim())}else interim+=(interim?' ':'')+tx}
          sess=(fin.join(' ')+' '+interim).trim();gotAny=true;lastAt=Date.now();show(all());arm(pause)};
        r.onerror=ev=>{errCode=ev.error};
        r.onend=()=>{if(rec===r)rec=null;
          if(errCode==='not-allowed'||errCode==='service-not-allowed'){clearTimeout(silT);clearInterval(tick);finish(null);micHelp(inClaude?'none':'denied');return}
          if(errCode==='audio-capture'){clearTimeout(silT);clearInterval(tick);finish(null);toast('לא נמצא מיקרופון במכשיר.');return}
          if(errCode==='network'){clearTimeout(silT);clearInterval(tick);finish(null);toast('זיהוי הדיבור צריך אינטרנט. נסו שוב.');return}
          if(r.aborted)return;
          // the phone may close the session at a short pause: keep listening until the learner's pause is long enough
          // the phone closes the mic at every short pause: only our own silence timer ends a turn, so reopen it and give the restart time on top
          if(!stopAsked&&gotAny&&restarts<60&&Date.now()-t0<120000&&(!errCode||errCode==='no-speech'||errCode==='aborted')){restarts++;base=all();sess='';errCode=null;arm(Math.max(0,pause-(Date.now()-lastAt))+700);try{startRec();return}catch(e){}}
          // nothing heard yet: the phone often closes the mic in under a second, so keep waiting for the learner to start
          if(!stopAsked&&!gotAny&&restarts<12&&Date.now()-t0<startWait&&(!errCode||errCode==='no-speech'||errCode==='aborted')){restarts++;errCode=null;try{startRec();return}catch(e){}}
          clearTimeout(silT);clearInterval(tick);if(head)head.textContent=headTxt;
          const txt=all();if(txt&&lastAt)TT={wait:Date.now()-lastAt,stt:0};
          if(!txt){finish('');toast('לא שמעתי כלום. נסו שוב, קרוב יותר לטלפון.');return}
          lastHeard={text:txt,alts:[...new Set(alts)].filter(a=>a&&a.toLowerCase()!==txt.toLowerCase()&&!txt.toLowerCase().includes(a.toLowerCase())).slice(0,3)};
          finish(txt)};
        r.start();
      };
      listenStop=()=>{stopAsked=true;clearTimeout(silT);clearInterval(tick);if(head)head.textContent=headTxt;if(rec){try{rec.stop()}catch{finish(all())}}else finish(all())};
      listenAbort=()=>{stopAsked=true;clearTimeout(silT);clearInterval(tick);if(head)head.textContent=headTxt;if(rec){rec.aborted=true;try{rec.abort()}catch{}}rec=null};
      showSheet();startRec();
    }catch(e){finish(null);micHelp('none')}
    return p;
  }
  finish(null);micHelp('none');return p;
}
let listenStop=null,listenAbort=null;
function stopListening(){if(gRec){try{gRec.stop()}catch{}return}if(listenStop&&listening&&!dict){listenStop();return}if(dict&&listening){dict.stop().catch(()=>{});return}if(rec){try{rec.stop()}catch{finish(finalBuf.trim())}}else if(listening)finish(finalBuf.trim())}
function cancelListening(){onLive=null;if(gRec){const g=gRec;gRec=null;g.cancelled=true;try{g.stop()}catch{}resolver=null;finish(null);return}if(dict&&listening){resolver=null;dict.stop().catch(()=>{});finish(null);return}if(rec){resolver=null;if(listenAbort)listenAbort();else{const r=rec;rec=null;try{r.abort()}catch{}}}finish(null)}
function setupDict(){if(!dict)return;
  dict.onPartial(({text})=>{const t=(finalBuf+' '+text).trim();$('liveText').textContent=t;onLive&&onLive(t)});
  dict.onFinal(({text})=>{finalBuf+=(finalBuf?' ':'')+text;$('liveText').textContent=finalBuf;onLive&&onLive(finalBuf)});
  dict.onState(({state})=>{if(state!=='listening'&&listening)finish(finalBuf.trim())});
}
$('stopListen').addEventListener('click',stopListening);
$('cancelListen').addEventListener('click',cancelListening);

/* ================= state + progress model ================= */
let profiles=[],prof=null,conv=null,sessionStart=0,backTo=null,tab='today';
async function loadProfiles(){profiles=await Profiles.all();profiles.sort((a,b)=>(a.created||0)-(b.created||0))}
const save=()=>Profiles.save(prof).catch(()=>{});
function ensure(p){
  if(typeof p.goal==='number'||/^\d+$/.test(String(p.goal||''))){p.daily=p.daily||+p.goal;p.goal='daily'}
  if(!GOALS[p.goal])p.goal='daily';
  p.skills=p.skills||null;p.units=p.units||{};p.log=p.log||{};p.xp=p.xp||0;p.plan=p.plan||{day:'',done:[]};p.interests=p.interests||[];
  if(!p.skills&&p.level){const b=BASE[p.level];p.skills={pron:b,flu:b,gram:b,vocab:b,listen:b}}
  return p;
}
function skill(k,v){if(!prof.skills){const b=BASE[prof.level||'A2'];prof.skills={pron:b,flu:b,gram:b,vocab:b,listen:b}}prof.skills[k]=Math.round(prof.skills[k]*.85+v*.15)}
function addXP(n){prof.xp=(prof.xp||0)+n}
function markDone(id){const t=today();if(prof.plan.day!==t)prof.plan={day:t,done:[]};if(!prof.plan.done.includes(id))prof.plan.done.push(id)}
async function addMinutes(){
  const ms=Date.now()-(sessionStart||Date.now());const mins=ms<20000?0:Math.max(1,Math.round(ms/60000));
  const t=today();
  if(prof.day!==t){prof.streak=prof.day===addDays(t,-1)?(prof.streak||0)+1:1;prof.todayMin=0;prof.day=t}
  prof.todayMin=(prof.todayMin||0)+mins;prof.minutes=(prof.minutes||0)+mins;
  prof.log[t]=(prof.log[t]||0)+mins;
  const keys=Object.keys(prof.log).sort();while(keys.length>40)delete prof.log[keys.shift()];
  await save();sessionStart=Date.now();
}
const allUnits=()=>window.CURRICULUM.flatMap(L=>L.units.map(u=>({...u,level:L.level})));
function nextUnit(){const lv=prof.level||'A1';const units=allUnits();const start=units.findIndex(u=>u.level===lv);return units.slice(Math.max(0,start)).find(u=>!prof.units[u.id])||units.find(u=>!prof.units[u.id])||units[units.length-1]}

/* ================= shell ================= */
function shell({title='TalkSpring',back=null,mode='tabs'}={}){
  camStop();document.body.classList.remove('wiz-on');voiceProf=null;f3Off();document.body.classList.remove('vc-on');
  $('title').textContent=title;backTo=back;
  /* a main tab has no arrow: Back goes to the first tab, and from there asks before leaving */
  const tabRoot=mode==='tabs'&&prof&&back===home;if(tabRoot)backTo=tab==='today'?null:()=>goTab('today');
  $('backBtn').classList.toggle('hidden',!back||tabRoot);
  const w=$('whoBtn');w.classList.toggle('hidden',!prof||mode!=='tabs');
  $('askBtn').classList.toggle('hidden',!prof);
  if(prof){const i=profiles.findIndex(p=>p.id===prof.id);w.replaceChildren(el('span',{class:'av',style:'background:'+(prof.color||COLORS[i%COLORS.length]),text:(prof.name||'?').slice(0,1)}),el('span',{text:prof.name}))}
  $('tabs').classList.toggle('hidden',mode!=='tabs'||!prof);
  $('composer').classList.toggle('hidden',mode!=='composer');
  app.classList.toggle('full',mode==='none');
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  stageAv=null;stageState=null;
}
function show(nodes){app.replaceChildren(...[nodes].flat().filter(Boolean));window.scrollTo(0,0)}
$('backBtn').addEventListener('click',()=>{stopSay();backTo&&backTo()});
/* the phone's back button goes one screen back, and on the first screen asks before leaving the app */
(function(){try{if(!history.state||history.state.ts!=='app'){history.replaceState({ts:'root'},'');history.pushState({ts:'app'},'')}}catch(e){}
  let asking=false;
  window.addEventListener('popstate',()=>{
    const keep=()=>{try{history.pushState({ts:'app'},'')}catch(e){}};
    if(asking){asking=false;return}/* a second back while asking leaves */
    const sheet=document.querySelector('.sheet-bg');const dlg=$('dlg');
    if(sheet){sheet.remove();keep();return}
    if(dlg&&dlg.open){dlg.close();keep();return}
    if(listening&&typeof cancelListening==='function'){cancelListening();keep();return}
    if(backTo){stopSay();const b=backTo;keep();b();return}
    asking=true;
    const ov=el('div',{class:'sheet-bg exit-ask'},el('div',{class:'sheet',role:'dialog','aria-label':'יציאה מהאפליקציה'},el('h3',{text:'לצאת מהאפליקציה?'}),
      el('div',{class:'row',style:'gap:10px;margin-top:12px'},el('button',{class:'primary',onclick:()=>{asking=false;ov.remove();keep()}},'להישאר'),el('button',{class:'outline',onclick:()=>{ov.remove();asking=true;history.back()}},'לצאת'))));
    document.body.append(ov)});
})();
$('whoBtn').addEventListener('click',()=>{if(prof)settingsScreen('profile','who');else home()});
$('setBtn').addEventListener('click',()=>settingsScreen());
$('shareBtn').addEventListener('click',()=>shareApp());
$('askBtn').addEventListener('click',()=>askTutor());
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>goTab(b.dataset.tab)));
/* the tab the learner came from, so Back returns there and not always to practice */
function fromTab(){return ['today','path','practice','progress'].includes(tab)?tab:'practice'}
function goTab(t){tab=t;stopSay();({today:todayTab,path:pathTab,practice:practiceTab,progress:progressTab})[t]()}
const toTab=()=>goTab(tab);
function needAI(){if(aiReady())return false;toast(errText({code:'no_ai'}));if(!inClaude)settingsScreen('key');return true}
const ld=(title,text,back)=>{shell({title,back,mode:'none'});show([el('div',{class:'card row'},typingDots(),el('span',{class:'muted',text}))])};

/* ================= home + onboarding ================= */
function home(){
  prof=null;conv=null;TUTOR=tutorDef();shell();
  const kids=[
    el('section',{style:'display:flex;gap:14px;align-items:center;padding:6px 0'},avatar(TUTOR.av),el('div',{},el('h2',{style:'margin:0',text:'מי מתרגל עכשיו?'}),el('p',{class:'muted',style:'margin:4px 0 0',text:'לכל בן משפחה מסלול, רמה ומילים משלו.'}))),
    el('div',{class:'people'},
      profiles.map((p,i)=>el('button',{class:'person',onclick:()=>openProfile(p.id)},
        el('span',{class:'av',style:'background:'+(p.color||COLORS[i%COLORS.length]),text:(p.name||'?').slice(0,1)}),
        el('b',{text:p.name}),
        el('span',{text:(p.level?p.level+' · '+LEVEL_HE[p.level]:'עוד לא נבחנו')}))),
      el('button',{class:'person add',onclick:()=>editProfile()},el('span',{class:'av',style:'background:var(--surface2);color:var(--ink)',text:'+'}),el('b',{text:'פרופיל חדש'})))
  ];
  if(!aiReady())kids.push(el('div',{class:'warn'},el('b',{text:'המורה עוד לא מחובר. '}),inClaude?'ממתין לחיבור ל־Claude.':'בהגדרות מדביקים פעם אחת מפתח Gemini חינמי, וזה מספיק לכל המשפחה במכשיר הזה.',!inClaude&&el('div',{style:'margin-top:8px'},el('button',{class:'primary',onclick:settingsScreen},'להגדרות'))));
  show(kids);
}
function editProfile(p){wizard(p)}
function wizard(existing){
  const isNew=!existing;
  const p=existing?{...existing,interests:[...(existing.interests||[])]}:{id:uid(),name:'',age:'',level:undefined,goal:'',interests:[],daily:15,rate:1,tutor:TUTOR_DEFAULT,streak:0,minutes:0,created:Date.now(),color:COLORS[profiles.length%COLORS.length]};
  if(!isNew&&p.level===undefined)p.level=null;
  const steps=['name','age','goal','interests','tutor','daily','level'];
  let i=0;
  const render=()=>{
    const st=steps[i];
    shell({title:isNew?'נעים להכיר':'עריכת הפרופיל',back:null,mode:'none'});
    document.body.classList.add('wiz-on');
    const tutor=TUTORS.find(t=>t.id===p.tutor)||tutorDef();
    const head=el('div',{class:'wiz-top'},
      el('button',{class:'ghost sq',type:'button','aria-label':'חזרה',onclick:()=>{if(i===0){document.body.classList.remove('wiz-on');isNew?home():goTab(tab)}else{i--;render()}}},icon('right')),
      el('div',{class:'wiz-bar',role:'progressbar','aria-valuemin':'0','aria-valuemax':String(steps.length),'aria-valuenow':String(i+1)},el('i',{style:'width:'+Math.round((i+1)/steps.length*100)+'%'})),
      el('span',{class:'small muted',text:(i+1)+'/'+steps.length}));
    const mascot=el('div',{class:'wiz-mascot'},avatar(tutor.av));
    const T=(t,sub)=>[el('h2',{class:'wiz-title',text:t}),sub&&el('p',{class:'wiz-sub',text:sub})];
    const next=el('button',{class:'primary block wiz-next',type:'button',onclick:()=>go()},i===steps.length-1?(isNew?'בואו נתחיל':'שמירה'):'המשך');
    const can=()=>({name:()=>!!p.name.trim(),age:()=>!!AGES[p.age],goal:()=>!!GOALS[p.goal],interests:()=>p.interests.length>0,tutor:()=>!!p.tutor,daily:()=>!!p.daily,level:()=>p.level!==undefined})[st]();
    const refresh=()=>{next.disabled=!can()};
    const opts=(items,isOn,onPick,cls='opt-grid')=>{const box=el('div',{class:cls,role:cls==='pills'?'group':'radiogroup'});
      items.forEach(it=>{const b=el('button',{type:'button',class:'opt'+(isOn(it.k)?' on':''),'data-noic':'1','aria-pressed':isOn(it.k)?'true':'false',onclick:()=>{onPick(it.k);[...box.children].forEach((c,j)=>{const on=isOn(items[j].k);c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')});refresh()}},
        it.av?avatar(it.av,'sm'):el('span',{class:'emo',text:it.e}),el('b',{text:it.t}),it.s&&el('small',{text:it.s}));box.append(b)});return box};
    let body=[];
    if(st==='name'){const inp=el('input',{id:'wName',class:'wiz-input',value:p.name,placeholder:'השם שלך','aria-label':'השם שלך',autocomplete:'given-name',oninput:e=>{p.name=e.target.value;refresh()},onkeydown:e=>{if(e.key==='Enter'&&can())go()}});
      body=[...T('היי! איך קוראים לך?','ככה '+tutor.name+' תפנה אליך בשיחות'),inp];setTimeout(()=>inp.focus(),50)}
    if(st==='age')body=[...T('בן או בת כמה?','כדי שהשיחות והנושאים יתאימו לגיל'),opts(Object.keys(AGES).map(k=>({k,e:EMO_AGE[k],t:AGE_SHORT[k],s:AGE_SUB[k]})),k=>p.age===k,k=>{p.age=k},'opt-list')];
    if(st==='goal'){const ag=ageGroup(p.age);const ks=ag==='kid'?['school','daily','travel']:ag==='teen'?['school','exam','daily','travel']:Object.keys(GOALS);if(p.goal&&!ks.includes(p.goal))p.goal='';
      body=[...T('בשביל מה האנגלית?','השיעורים ייבנו סביב המטרה שלך'),opts(ks.map(k=>({k,e:EMO_GOAL[k],t:GOAL_SHORT[k]})),k=>p.goal===k,k=>{p.goal=k})]}
    if(st==='interests'){const cnt=el('p',{class:'wiz-sub'});const upd=()=>{cnt.textContent=p.interests.length?'נבחרו '+p.interests.length+' מתוך 5':'אפשר לבחור עד 5'};upd();
      body=[...T('על מה כיף לך לדבר?'),cnt,opts(INTERESTS.map(k=>({k,e:EMO_INT[k],t:k})),k=>p.interests.includes(k),k=>{if(p.interests.includes(k))p.interests=p.interests.filter(x=>x!==k);else if(p.interests.length<5)p.interests.push(k);else toast('אפשר לבחור עד 5 נושאים');upd()},'pills')]}
    if(st==='tutor')body=[...T('מי ילמד אותך?','לוחצים על מורה כדי לשמוע איך הוא מדבר. אפשר להחליף מורה בכל זמן'),tutorList(()=>p.tutor,k=>{p.tutor=k;const m=mascot.querySelector('svg');if(m)m.replaceWith(avatar(TUTORS.find(t=>t.id===k).av));refresh()},p)];
    if(st==='daily'){const kd=ageGroup(p.age)==='kid';if(kd&&+p.daily>20)p.daily=10;
      body=[...T(kd?'כמה זמן ביום מתאים לילד?':'כמה זמן ביום מתאים לך?',kd?'לילדים מספיקות 10 דקות ביום':'גם 10 דקות ביום עושות הבדל'),opts(DAILY_OPTS.filter(o=>!kd||o[0]<=20).map(([m,e,t,sub])=>({k:m,e,t,s:sub})),k=>+p.daily===k,k=>{p.daily=k},'opt-list')];}
    if(st==='level')body=[...T('איך האנגלית שלך היום?','לא צריך לדייק, אפשר לשנות אחר כך'),opts(LEVEL_OPTS.map(([k,e,t,sub])=>({k,e,t,s:sub})),k=>(p.level===null?'':p.level)===k&&p.level!==undefined,k=>{const nl=k||null;if(nl!==p.level)p.skills=null;p.level=nl})];
    const delBtn=!isNew&&st==='level'&&(()=>{let sure=false;return el('button',{type:'button',class:'ghost small err','data-noic':'1',onclick:async e=>{if(!sure){sure=true;e.currentTarget.textContent='ללחוץ שוב כדי למחוק את הפרופיל';return}await deleteProfileAll(p.id);document.body.classList.remove('wiz-on');await loadProfiles();home()}},'מחיקת הפרופיל')})();
    show([el('div',{class:'wiz'},head,mascot,el('div',{class:'wiz-body'},...body.filter(Boolean)),delBtn,el('div',{class:'wiz-foot'},next))]);
    refresh();
    async function go(){if(!can())return;if(i<steps.length-1){i++;render();return}
      if(!AGES[p.age])p.age='adult';if(!GOALS[p.goal])p.goal='daily';
      ensure(p);
      try{await Profiles.save(p)}catch(err){toast('השמירה נכשלה. נסו שוב.');return}
      document.body.classList.remove('wiz-on');await loadProfiles();openProfile(p.id,isNew&&!p.level)}
  };
  render();
}
function openProfile(id,firstTime){
  prof=profiles.find(p=>p.id===id);if(!prof)return home();ensure(prof);pickTutor();
  conv=null;tab='today';
  if(firstTime){welcomeTest();return}
  todayTab();
}
function welcomeTest(){
  shell({title:'ברוכים הבאים',back:()=>goTab('today'),mode:'none'});
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('h2',{style:'text-align:center',text:'היי '+prof.name+', אני '+TUTOR.name}),el('p',{class:'muted',style:'text-align:center;max-width:420px',text:'נתחיל בשיחה קצרה של שש שאלות, כדי שאדע באיזו רמה לדבר איתך ואיפה להתחיל במסלול.'})),
    el('button',{class:'primary block',onclick:()=>startConv('placement')},'להתחיל את מבחן הרמה'),
    el('button',{class:'ghost block',style:'margin-top:8px',onclick:()=>goTab('today')},'אחר כך')]);
}

/* ================= tab: today ================= */
async function todayTab(){
  if(isKid()&&noRead())return kidHome();
  tab='today';shell({title:'TalkSpring',back:home});
  const [words,mistakes]=await Promise.all([Words.all(prof.id).catch(()=>[]),Mistakes.all(prof.id).catch(()=>[])]);
  const t=today();
  const dueW=words.filter(w=>(w.due||t)<=t).length,dueM=mistakes.filter(m=>(m.due||t)<=t).length;
  const todayMin=prof.day===t?(prof.todayMin||0):0,goalMin=prof.daily||15;
  const pct=Math.min(100,Math.round(todayMin/goalMin*100));
  if(prof.plan.day!==t)prof.plan={day:t,done:[]};
  const done=id=>prof.plan.done.includes(id);
  const u=nextUnit();
  const weakSound=SOUNDS.find(s=>s.id===u.sound)||SOUNDS[new Date().getDate()%SOUNDS.length];
  const kid=isKid(),kn=kid?kidNext():null,kd=kid?kidData():null;
  const tasks=kid?[
    {id:'lesson',e:kn.w.e,c:'c6',t:'שיעור: '+kn.w.he+' '+(kn.k+1),d:'שלב '+kd.stage+': '+KID_STAGE_HE[kd.stage]+(kidDue().length?' · עם חזרה על מילים':''),go:()=>kidLesson(kn)},
    kidDue().length?{id:'review',e:'🔁',c:'c8',t:'משחק חזרה: '+(kidDue().length===1?'מילה אחת':kidDue().length+' מילים'),d:'המילים שלמדנו חוזרות במשחק',go:()=>kidReview()}:null,
    (()=>{const ks=CAST.filter(c=>c.kid||/kid|child/i.test(c.role_en||''));const pool=ks.length?ks:CAST;const c=pool[(Math.floor(Date.now()/864e5)+(prof.name||'').length)%pool.length];return {id:'talk',e:'🎥',c:'c4',t:'שיחת וידאו עם '+c.he,d:c.role,go:()=>startConv('video',{char:c})}})()
  ].filter(Boolean):!prof.level?[{id:'placement',e:'🎯',c:'c9',t:'מבחן רמה',d:'שש שאלות שקובעות איפה להתחיל',go:()=>startConv('placement')}]:[
    levelCard(),
    (dueW+dueM)?{id:'review',e:'🔁',c:'c8',t:'חזרה: '+((dueW+dueM)===1?'פריט אחד':(dueW+dueM)+' פריטים'),d:'מילים וטעויות שמחכות לך היום',go:()=>reviewMix()}:null,
    {id:'lesson',e:'📘',c:'c1',t:'שיעור: '+u.t,d:u.level+' · '+u.grammar,go:()=>startLesson(u)},
    {id:'sound',e:'👂',c:'c7',t:'צליל היום: '+weakSound.t,d:'האזנה, אמירה והסבר איך לבטא',go:()=>lab(weakSound)},
    (()=>{const pool=CAST.filter(c=>!c.kid);const c=pool[(Math.floor(Date.now()/864e5)+(prof.name||'').length)%pool.length];return {id:'talk',e:'🎥',c:'c4',t:'שיחת וידאו עם '+c.he,d:c.role,go:()=>startConv('video',{char:c})}})()
  ].filter(Boolean);
  const nDone=tasks.filter(x=>done(x.id)).length;
  show([resumeCard(),
    el('section',{class:'hero'},
      el('div',{class:'ring',style:'--p:'+pct,role:'img','aria-label':'התקדמות היום '+pct+' אחוז'},el('div',{},el('b',{text:todayMin}),el('span',{class:'small',text:'מתוך '+goalMin}))),
      el('div',{style:'flex:1'},el('p',{class:'muted small',style:'margin:0',text:'דקות היום'}),el('h2',{style:'margin:2px 0',text:'שלום '+prof.name}),el('p',{class:'muted small',style:'margin:0',text:pct>=100?'השלמת את היעד של היום!':'עוד '+Math.max(0,goalMin-todayMin)+' דקות ליעד'})),
      avatar(TUTOR.av,'sm')),
    el('div',{class:'mini-stats'},
      el('span',{class:'mini'},el('span',{class:'e',text:'🎓'}),el('b',{text:prof.level||'?'}),prof.level?LEVEL_HE[prof.level]:'רמה'),
      el('span',{class:'mini'},el('span',{class:'e',text:'🔥'}),el('b',{text:String(prof.streak||0)}),'ימים ברצף'),
      el('span',{class:'mini'},el('span',{class:'e',text:'⭐'}),el('b',{text:String(prof.xp||0)}),'נקודות')),
    el('h3',{class:'sec',text:'התוכנית של היום'},el('span',{class:'count',text:nDone+'/'+tasks.length})),
    el('div',{class:'plan'},tasks.map(x=>el('button',{class:'task'+(done(x.id)?' done':''),onclick:x.go},el('span',{class:'emo-tile '+x.c,text:x.e}),el('span',{style:'flex:1'},el('b',{text:x.t}),el('small',{text:x.d})),el('span',{class:'chk','aria-label':done(x.id)?'בוצע':'לא בוצע'},done(x.id)&&icon('check'))))),
    nDone===tasks.length&&tasks.length>1&&el('div',{class:'note',text:'סיימת את כל התוכנית של היום. כל הכבוד! אפשר להמשיך בתרגול חופשי.'}),
  ]);
}

/* ================= tab: path ================= */
function pathTab(){
  if(isKid())return kidsPath();
  tab='path';shell({title:'המסלול שלי',back:home});
  const nu=prof.level?nextUnit():null;
  const out=[el('p',{class:'muted',style:'margin:0',text:'כל יחידה היא שיעור של חמישה שלבים: ביטויים, שליפה, תבנית, הקשבה ושיחה. אפשר לפתוח כל יחידה, והמומלצת מסומנת.'})];
  for(const L of window.CURRICULUM){
    const nDone=L.units.filter(u=>prof.units[u.id]).length;
    out.push(el('div',{class:'level-banner'},el('span',{class:'lvl-tag',style:'background:'+LEVEL_COLOR[L.level],text:L.level}),el('div',{style:'flex:1'},el('b',{text:L.title}),el('div',{class:'small muted',text:nDone+' מתוך '+L.units.length+' יחידות'}))));
    out.push(el('div',{class:'path'},L.units.map((u,i)=>{
      const st=prof.units[u.id],cur=nu&&nu.id===u.id;
      const lvlIdx=LEVELS.indexOf(L.level),myIdx=LEVELS.indexOf(prof.level||'A1');
      const cls='node'+(st?' done':(lvlIdx<=myIdx?' open':' locked'))+(cur?' cur':'');
      const off=[0,48,72,48,0,-48,-72,-48][i%8];
      return el('button',{class:cls,style:'transform:translateX('+off+'px)',onclick:()=>startLesson({...u,level:L.level}),'aria-label':u.t+(st?', הושלם':'')},
        el('span',{class:'dot'},st?icon('check'):String(i+1)),el('span',{class:'lbl',text:u.t}),el('span',{class:'stars',text:st?'★'.repeat(st.stars||1)+'☆'.repeat(3-(st.stars||1)):(cur?'מומלץ עכשיו':'')}));
    })));
  }
  show(out);
}

/* ================= tab: practice ================= */
function practiceTab(){
  if(isKid())return kidPractice();
  tab='practice';shell({title:'תרגול חופשי',back:home});
  const groups=[
    ['לדבר',[
      {e:'🎥',c:'c4',t:'שיחת וידאו עם דמויות',d:liveFor().length?'✨ '+liveFor().length+' מורים בתלת־ממד':CAST.filter(c=>!c.kid&&!replacedByLive(c)).length+' דמויות לשיחה',go:pickCast},
      {e:'💬',c:'c1',t:'שיחה עם המורה',d:'פנים מול פנים, קול בלבד או צ׳אט',go:talkWithTutor},
      {e:'🎭',c:'c3',t:'משחק תפקידים',d:'קפה, שדה תעופה, רופא',go:pickScene},
      {e:'⚖️',c:'c5',t:'דיון',d:'להביע דעה ולנמק',go:pickDebate}]],
    ['לשפר הגייה',[
      {e:'📖',c:'c6',t:'קריאה בקול',d:'קטע קצר, ציון לכל מילה, ואם רוצים שיחה עליו',go:()=>readTalk()},
      {e:'👂',c:'c7',t:'מעבדת הגייה',d:'צלילים קשים',go:pickSound},
      {e:'✍️',c:'c3',t:'הכתבה',d:'שומעים, כותבים, בודקים איות',go:()=>dictation()}]],
    ['לחזור ולבדוק',[
      {e:'🃏',c:'c8',t:'כרטיסיות',d:'מילים לחזרה',go:()=>cards()},
      {e:'📒',c:'c10',t:'מחברת טעויות',d:'תרגול חוזר',go:()=>notebook()},
      {e:'🎯',c:'c9',t:'מבחן רמה',d:prof.level?'הרמה: '+prof.level:'שש שאלות',go:()=>startConv('placement')}]]
  ];
  show([resumeCard(),...groups.map(([title,ms])=>el('section',{},el('h3',{class:'sec',text:title}),el('div',{class:'grid2'},ms.map(m=>el('button',{class:'mode',onclick:m.go},el('span',{class:'emo-tile '+m.c,text:m.e}),el('b',{text:m.t}),el('span',{text:m.d}))))))]);
}
function talkWithTutor(){picker('שיחה עם '+TUTOR.name,[
    {id:'face',t:'🎥 פנים מול פנים',s:'רואים את המורה ושומעים',ic:'chat',c:'c4'},{id:'call',t:'📞 קול בלבד',s:'כמו שיחת טלפון, בלי לקרוא',ic:'phone',c:'c2'},{id:'chat',t:'💬 צ׳אט',s:'רואים את כל השיחה בכתב',ic:'chat',c:'c1'},{id:'live',t:'🎙️ שיחה חיה, בלי ללחוץ (חדש)',s:'מדברים כמו בשיחה אמיתית, והמורה עונה מיד',ic:'mic',c:'c3'}],
    o=>{if(o.id==='live')return startLiveCall(tutorChar());if(o.id==='call')return startConv('call');setPref('view',o.id==='face'?'face':'chat');startConv('chat')})}
function picker(title,items,onPick,withAv){
  shell({title,back:()=>goTab(fromTab()),mode:'none'});
  show([el('div',{class:'list'},items.map(it=>el('button',{class:'item',onclick:()=>onPick(it)},withAv?avatar(it.av,'sm'):it.ic&&el('span',{class:'ico '+(it.c||'c7')},icon(it.ic)),el('span',{style:'flex:1'},it.t,it.s&&el('small',{class:'ltr',text:it.s})),icon('left'))))]);
}
function pickScene(){const a=prof.age;const adult=ageGroup(a)==='adult';
  const mine=adult?(prof.myScenes||[]).map(x=>({...x,av:SCENE_AV})):[];let list=SCENES.filter(s=>s.ages==='all'||s.ages.includes(ageGroup(a)));if(adult&&prof.goal==='work')list=[...list.filter(s=>s.tasks),...list.filter(s=>!s.tasks)];
  picker('משחק תפקידים',[...(adult?[{id:'custom-new',t:'✍️ תרחיש משלך',s:'מתארים מצב, עם מי מדברים ומה רוצים להשיג',av:SCENE_AV}]:[]),...mine,...list],s=>s.id==='custom-new'?customScene():startConv('roleplay',{scene:s}),true)}
const SCENE_AV={bg:'#fef3c7',skin:'#e0ac69',hair:'#374151',style:'short',shirt:'#b45309'};
function customScene(){shell({title:'תרחיש משלך',back:pickScene,mode:'none'});
  const who=el('input',{placeholder:'למשל: מנהל הצוות שלי, פקיד בבנק',dir:'auto','aria-label':'עם מי מדברים'}),sit=el('textarea',{rows:3,dir:'auto',placeholder:'למשל: אני צריך לבקש יום חופש בשבוע הבא','aria-label':'מה המצב'}),goal=el('input',{dir:'auto',placeholder:'למשל: לקבל אישור ליום חופש','aria-label':'מה רוצים להשיג'});
  const go=()=>{const w=who.value.trim(),st=sit.value.trim(),g=goal.value.trim();if(!w||!st){toast('כותבים עם מי מדברים ומה המצב');return}
    const sc={id:'my-'+uid(),t:'תרחיש משלך: '+w,d:'Play this role in a realistic conversation: '+w+'. The situation, as the learner described it (maybe in Hebrew): '+st+(g?'. What the learner wants to achieve: '+g:'')+'. Stay in role, keep it realistic, and do not make it too easy.',ages:'adult',tasks:g?[[g,g]]:[],custom:true};
    prof.myScenes=[{id:sc.id,t:sc.t,d:sc.d,ages:'adult',tasks:sc.tasks,custom:true},...(prof.myScenes||[])].slice(0,5);save();startConv('roleplay',{scene:sc})};
  show([el('p',{class:'wiz-sub',text:'אפשר לכתוב בעברית. המורה ישחק את הצד השני באנגלית.'}),
    el('label',{class:'field'},el('span',{text:'עם מי מדברים?'}),who),el('label',{class:'field'},el('span',{text:'מה המצב?'}),sit),el('label',{class:'field'},el('span',{text:'מה רוצים להשיג? (לא חובה)'}),goal),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:go},'מתחילים')))])}
function pickDebate(){picker('על מה מתווכחים?',DEBATES[prof.age].map(t=>({t,s:t,ic:'scale',c:'c5'})),d=>startConv('debate',{topic:d.t}))}
function pickSound(){picker('מעבדת הגייה',SOUNDS.map(s=>({...s,s:s.s,ic:'ear',c:'c7'})),s=>lab(s))}

/* ================= tab: progress ================= */
async function progressTab(sub){
  if(isKid()&&!sub)return kidProgress();
  tab='progress';shell({title:'ההתקדמות שלי',back:home});
  const [words,mistakes,sessions]=await Promise.all([Words.all(prof.id).catch(()=>[]),Mistakes.all(prof.id).catch(()=>[]),Sessions.all(prof.id).catch(()=>[])]);
  const sk=prof.skills;
  const names={pron:'הגייה',flu:'שטף',gram:'דקדוק',vocab:'אוצר מילים',listen:'הבנת הנשמע'};
  const t=today();const days=[...Array(7)].map((_,i)=>addDays(t,i-6));
  const max=Math.max(prof.daily||15,...days.map(d=>prof.log[d]||0));
  const unitsDone=Object.keys(prof.units).length;
  const fixed=mistakes.filter(m=>(m.box||0)>=3).length;
  const skillsCard=el('div',{class:'card'},sk?Object.entries(names).map(([k,n])=>el('div',{class:'skill'},el('span',{class:'row',style:'gap:6px;flex-wrap:nowrap'},icon({pron:'mic',flu:'chat',gram:'layers',vocab:'cards',listen:'ear'}[k]),n),el('div',{class:'bar'},el('i',{style:'width:'+sk[k]+'%'})),el('b',{text:sk[k]}),prof.skills0&&el('span',{class:'delta '+(sk[k]-prof.skills0[k]>=0?'up':'down'),text:(sk[k]-prof.skills0[k]>=0?'+':'')+(sk[k]-prof.skills0[k])}))):el('p',{class:'muted',style:'margin:0',text:'המדדים יופיעו אחרי מבחן הרמה.'}),
      sk&&el('p',{class:'small muted',style:'margin:8px 0 0',text:(prof.skills0?'המספר הקטן: השינוי מאז מבחן הרמה הראשון. ':'')+'הערכה של האפליקציה, לא ציון של מבחן מוסמך.'}));
  const backP=()=>progressTab();
  if(sub==='week'){shell({title:'השבוע שלי',back:backP,mode:'none'});show([el('div',{class:'card'},el('div',{class:'week'},days.map(d=>{const m=prof.log[d]||0;return el('div',{},el('span',{text:m||''}),el('i',{class:m>=(prof.daily||15)?'goal':'',style:'height:'+Math.max(3,Math.round(m/max*100))+'%'}),el('span',{text:dayName(d)}))})),el('p',{class:'small muted',style:'margin:8px 0 0',text:'דקות ביום. ירוק: הגעת ליעד של '+(prof.daily||15)+' דקות.'})),
    el('div',{class:'mini-stats'},el('span',{class:'mini'},el('span',{class:'e',text:'📘'}),el('b',{text:String(unitsDone)}),'יחידות'),el('span',{class:'mini'},el('span',{class:'e',text:'🃏'}),el('b',{text:String(words.length)}),'מילים'),el('span',{class:'mini'},el('span',{class:'e',text:'✅'}),el('b',{text:fixed+'/'+mistakes.length}),'טעויות שתוקנו'))]);return}
  if(sub==='history'){shell({title:'פעילות אחרונה',back:backP,mode:'none'});show([sessions.length?el('div',{class:'list'},sessions.sort((a,b)=>b.at-a.at).slice(0,12).map(s=>el('div',{class:'card'},el('b',{text:s.title||''}),s.summary&&el('div',{class:'small',text:s.summary}),s.next&&el('div',{class:'small muted',text:'הצעד הבא: '+s.next})))):el('div',{class:'card'},el('p',{class:'muted',style:'margin:0',text:'עוד אין פעילות. אחרי השיעור הראשון היא תופיע כאן.'}))]);return}
  if(sub==='facts'){shell({title:'מה '+TUTOR.name+' זוכר/ת',back:backP,mode:'none'});show([el('p',{class:'wiz-sub',text:'כדי שהשיחות ימשיכו מאיפה שעצרתם. אפשר למחוק כל פרט.'}),(prof.facts||[]).length?el('div',{class:'card'},el('ul',{class:'clean'},prof.facts.map(f=>el('li',{class:'row',style:'justify-content:space-between'},el('span',{class:'ltr',text:f}),el('button',{class:'ghost small','aria-label':'למחוק',onclick:async e=>{prof.facts=prof.facts.filter(x=>x!==f);await save();e.currentTarget.closest('li').remove()}},'מחיקה'))))):el('div',{class:'card'},el('p',{class:'muted',style:'margin:0',text:'עוד אין פרטים. הם נאספים מהשיחות.'}))]);return}
  const row=(e,t,sub2,go)=>el('button',{class:'item set-row','data-noic':'1',onclick:go},el('span',{class:'emo-tile c1',text:e}),el('span',{style:'flex:1'},t,sub2&&el('small',{text:sub2})),icon('left'));
  show([
    el('section',{class:'hero'},el('div',{class:'ring',style:'--p:'+((LEVELS.indexOf(prof.level||'A1')+1)/6*100)},el('div',{},el('b',{text:prof.level||'?'}))),el('div',{},el('p',{class:'muted small',style:'margin:0',text:'הרמה שלך'}),el('h2',{style:'margin:2px 0',text:prof.level?LEVEL_HE[prof.level]:'עוד לא נבחנו'}),el('p',{class:'muted small',style:'margin:0',text:(prof.minutes||0)+' דקות תרגול בסך הכול'}))),
    el('h3',{class:'sec',text:'הגרף שלך'}),el('div',{class:'card'},levelChart(),el('p',{class:'small muted',style:'margin:6px 0 0',text:'הקו מראה את ממוצע המיומנויות. אחרי כל שיחה בודקים באיזו רמה דיברת, וכשרוב השיחות מעל הרמה, מציעים בדיקה קצרה לעלייה.'})),
    el('h3',{class:'sec',text:'המיומנויות שלך'}),skillsCard,
    el('h3',{class:'sec',text:'הדיבור שלך'}),speakCard(),
    el('div',{class:'list',style:'margin-top:18px'},
      row('📅','השבוע שלי',(days.reduce((a,d)=>a+(prof.log[d]||0),0))+' דקות השבוע',()=>progressTab('week')),
      row('🕘','פעילות אחרונה',sessions.length?sessions.length+' פעילויות':'עוד אין',()=>progressTab('history')),
      row('🧠','מה '+TUTOR.name+' זוכר/ת',(prof.facts||[]).length+' פרטים',()=>progressTab('facts')),
      row('✏️','עריכת הפרופיל','שם, גיל, מטרה, מורה',()=>editProfile(prof)))
  ]);
}

/* ================= speaking item (shared) ================= */
function speakItem({target,onDone,hint}){
  const wrap=el('div',{});
  const result=el('div',{});
  let tries=0,best=0;
  const typed=el('form',{class:'row hidden',style:'margin-top:10px',onsubmit:e=>{e.preventDefault();const v=inp.value.trim();if(v)check(v,true)}});
  const inp=el('input',{dir:'ltr',placeholder:'Type the sentence…','aria-label':'הקלדת המשפט באנגלית',style:'flex:1'});
  typed.append(inp,el('button',{class:'primary',type:'submit'},'בדיקה'));
  const micB=el('button',{class:'mic big-mic','aria-label':'להקליט',onclick:()=>{const p=listen();if(p)p.then(t=>{if(t)check(t,false);else if(t===''){result.replaceChildren(el('div',{class:'result meh'},el('b',{text:'לא שמעתי כלום'}),el('div',{class:'small',text:'לוחצים על המיקרופון, מחכים שהמסך יראה "מקשיב", ואז אומרים את המשפט קרוב לטלפון.'})));requestAnimationFrame(()=>{try{result.scrollIntoView({block:'center',behavior:'smooth'})}catch{}})}else if(t===null&&!canListen())typed.classList.remove('hidden')})}},icon('mic'));
  function check(txt,wasTyped){
    tries++;const g=grade(target,txt);best=Math.max(best,g.score);
    if(!wasTyped)skill('pron',g.score);
    const cls=g.score>=85?'good':g.score>=65?'meh':'bad';
    result.replaceChildren(el('div',{class:'result '+cls},
      el('div',{class:'row',style:'justify-content:space-between'},el('div',{class:'score',style:'font-size:40px',text:g.score}),el('b',{text:g.score>=85?'מצוין!':g.score>=65?'כמעט, עוד פעם':'בואו ננסה שוב לאט'})),
      el('div',{class:'words'},g.T.flatMap((t,k)=>[el('span',{class:'w-'+g.marks[k],text:t.raw}),' '])),
      el('div',{class:'small ltr muted',text:(wasTyped?'Typed: ':'Heard: ')+txt}),
      g.score<85&&el('div',{class:'row',style:'margin-top:8px'},el('button',{class:'outline',onclick:()=>say(target,.8)},icon('slow'),'להקשיב לאט'),el('button',{class:'outline',onclick:e=>tipFor(target,txt,g,e.currentTarget)},'איך לבטא נכון?'))));
    onDone&&onDone(g.score,tries);
    requestAnimationFrame(()=>{try{result.scrollIntoView({block:'center',behavior:'smooth'})}catch{}});
  }
  async function tipFor(target,txt,g,btn){
    btn.disabled=true;const missed=g.T.filter((t,k)=>g.marks[k]!=='ok').map(t=>t.raw.replace(/[^\w'’-]/g,'')).filter(Boolean);
    const box=el('div',{class:'panel'},typingDots());result.append(box);
    try{const r=await ask(`${learnerCtx()} The learner said "${target}" and speech recognition heard "${txt}". Problem words: ${missed.join(', ')||'none'}. In Hebrew, give one short practical tip per word on how to pronounce it (tongue, lips, vowel length, stress, final consonants; mention typical Hebrew-speaker issues). Answer ONLY with JSON: {"tips":[{"word":"...","tip_he":"..."}]}`);
      box.replaceChildren(...(r.tips||[]).map(x=>el('div',{class:'row',style:'margin:4px 0;align-items:flex-start'},el('bdi',{style:'font-weight:700',text:x.word}),el('span',{style:'flex:1',text:x.tip_he}),el('button',{class:'outline',style:'min-height:36px;padding:4px 10px','aria-label':'להשמיע '+x.word,onclick:()=>say(x.word,.8)},icon('vol')))))}
    catch(e){box.replaceChildren(el('span',{class:'err',text:errText(e)}))}
  }
  wrap.append(el('div',{class:'row center',style:'margin-top:14px;gap:16px'},micB),
    el('p',{class:'small muted',style:'text-align:center;margin:6px 0 0',text:hint||'לוחצים על המיקרופון ואומרים באנגלית'}),result,
    el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>{typed.classList.toggle('hidden');inp.focus()}},icon('keyb'),'להקליד במקום')),typed);
  return {node:wrap,best:()=>best,tries:()=>tries};
}

/* ================= lesson player ================= */
async function startLesson(u){
  if(needAI())return;
  sessionStart=Date.now();
  ld(u.t,'מכין את השיעור…',()=>goTab('path'));
  try{
    const r=await ask(`${learnerCtx()}
Create one short speaking lesson for this unit. Level ${u.level}. Topic: ${u.topic}. Grammar focus: ${u.grammar}. Make the examples fit the learner's age and interests. Use natural spoken American English.
Answer ONLY with JSON:
{"intro_he":"2 short sentences in Hebrew: what we learn today and the grammar point explained simply",
"phrases":[{"en":"a short useful phrase or sentence for this topic","he":"Hebrew translation","tip_he":"one short Hebrew note on use or pronunciation"}],
"pattern":{"frame":"a sentence frame with ___ for the slot","he":"Hebrew meaning of the frame","fills":[{"en":"words for the slot","he":"Hebrew"}]},
"listening":[{"en":"a natural sentence on the topic","options_he":["the correct Hebrew meaning","wrong option","wrong option","wrong option"]}],
"questions":["a short question the tutor will ask the learner about the topic"]}
Exactly 4 phrases, 3 fills, 3 listening items (correct option always first), 3 questions.`);
    if(r.pattern&&(!enOK(r.pattern.frame)||!/_{2,}/.test(r.pattern.frame)))r.pattern=null;if(r.pattern)r.pattern.fills=(r.pattern.fills||[]).filter(f=>enOK(f.en));
    const L={u,intro:r.intro_he||'',phrases:(r.phrases||[]).filter(p=>enOK(p.en)).slice(0,4),pattern:r.pattern||null,listening:(r.listening||[]).filter(x=>enOK(x.en)&&(x.options_he||[]).length>=2).slice(0,3).map(x=>({en:x.en,opts:shuffle((x.options_he||[]).map((o,i)=>({t:o,ok:i===0})))})),questions:(r.questions||[]).slice(0,3),scores:[],listenOk:0,listenN:0};
    const t=today();
    L.warm=(await Mistakes.all(prof.id).catch(()=>[])).filter(m=>(m.due||t)<=t&&m.revAt!==t).slice(0,2);
    L.steps=[...(L.warm.length?['warm']:[]),'learn','recall',...(L.pattern&&L.pattern.fills?.length?['pattern']:[]),...(L.listening.length?['listen']:[]),'talk'];
    L.si=0;L.ii=0;
    lessonStep(L);
  }catch(e){shell({title:u.t,back:()=>goTab('path'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:()=>startLesson(u)},'לנסות שוב'))])}
}
const STEP_HE={warm:'חימום: הטעויות מהפעם הקודמת',learn:'ביטויים חדשים',recall:'שליפה מהזיכרון',pattern:'תבנית',listen:'הקשבה',talk:'שיחה עם המורה'};
function lessonStep(L){
  const step=L.steps[L.si];
  shell({title:L.u.t,back:()=>{stopSay();goTab('path')},mode:'none'});
  const bar=el('div',{class:'steps',role:'progressbar','aria-valuenow':L.si+1,'aria-valuemax':L.steps.length},L.steps.map((s,i)=>el('i',{class:i<L.si?'done':i===L.si?'on':''})));
  const head=el('div',{class:'row',style:'justify-content:space-between'},el('b',{class:'row',style:'gap:8px'},icon({warm:'flame',learn:'spark',recall:'bulb',pattern:'layers',listen:'ear',talk:'chat'}[step]),STEP_HE[step]),el('span',{class:'small muted',text:'שלב '+(L.si+1)+' מתוך '+L.steps.length}));
  const next=()=>{L.ii=0;L.si++;if(L.si>=L.steps.length)return lessonDone(L);lessonStep(L)};
  const nextItem=(count)=>{L.ii++;if(L.ii>=count)next();else lessonStep(L)};
  const footer=(label,fn,enabled=true)=>{const b=el('button',{class:'primary block',onclick:fn,disabled:!enabled},label);return {node:el('div',{class:'footer'},el('div',{},b)),btn:b}};
  if(step==='warm'){
    const m=L.warm[L.ii];
    const f=footer('המשך',()=>nextItem(L.warm.length));
    const sp=speakItem({target:m.corrected,hint:'אמרו את המשפט הנכון',onDone:async s=>{if(s>=80){m.box=Math.min(6,(m.box||0)+1);m.due=addDays(today(),INTERVALS[m.box]);await Mistakes.save(prof.id,m).catch(()=>{})}}});
    show([bar,head,el('div',{class:'flash'},el('div',{class:'small muted',text:'בפעם הקודמת אמרת:'}),el('div',{class:'en mistake',style:'font-size:18px;font-weight:500'},el('span',{class:'from',text:m.original})),el('div',{class:'small muted',text:'הדרך הנכונה:'}),el('div',{class:'en',style:'font-size:22px',text:m.corrected}),el('div',{class:'small',text:m.explain_he||''}),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(m.corrected)},icon('vol'),'להשמיע'))),sp.node,f.node]);
    return;
  }
  if(step==='learn'){
    if(L.ii===0&&L.intro)L.introShown=true;
    const p=L.phrases[L.ii];if(!p)return next();
    const f=footer(L.ii<L.phrases.length-1?'הביטוי הבא':'לשלב הבא',()=>nextItem(L.phrases.length));
    const sp=speakItem({target:p.en,hint:'הקשיבו, ואז אמרו את הביטוי',onDone:s=>{L.scores.push(s)}});
    show([bar,head,L.ii===0&&L.intro&&el('div',{class:'note',text:L.intro}),
      el('div',{class:'flash'},el('div',{class:'en',text:p.en}),el('div',{class:'he-big',style:'font-size:19px',text:p.he}),p.tip_he&&el('div',{class:'small muted',text:p.tip_he}),
        el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(p.en)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(p.en,.75)},icon('slow'),'לאט'))),
      sp.node,f.node]);
    setTimeout(()=>say(p.en),300);
    return;
  }
  if(step==='recall'){
    const p=L.phrases[L.ii];if(!p)return next();
    const reveal=el('div',{class:'hidden'},el('div',{class:'en',style:'font-size:22px',text:p.en}));
    const f=footer(L.ii<L.phrases.length-1?'הבא':'לשלב הבא',()=>nextItem(L.phrases.length));
    const sp=speakItem({target:p.en,hint:'איך אומרים את זה באנגלית?',onDone:s=>{L.scores.push(s);reveal.classList.remove('hidden')}});
    show([bar,head,el('div',{class:'flash'},el('div',{class:'small muted',text:'איך אומרים באנגלית:'}),el('div',{class:'he-big',text:p.he}),reveal,el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>{reveal.classList.remove('hidden');say(p.en)}},'להציץ בתשובה'))),sp.node,f.node]);
    return;
  }
  if(step==='pattern'){
    const fl=L.pattern.fills[L.ii];if(!fl)return next();
    const sentence=String(L.pattern.frame).replace(/_{2,}/,fl.en);
    const f=footer(L.ii<L.pattern.fills.length-1?'הבא':'לשלב הבא',()=>nextItem(L.pattern.fills.length));
    const sp=speakItem({target:sentence,hint:'אמרו את המשפט המלא',onDone:s=>L.scores.push(s)});
    show([bar,head,el('div',{class:'flash'},el('div',{class:'en',style:'font-size:20px;font-weight:600',text:L.pattern.frame}),el('div',{class:'small muted',text:L.pattern.he||''}),
      el('div',{class:'row center'},el('span',{class:'small muted',text:'במקום הריק:'}),el('bdi',{style:'font-size:22px;font-weight:800;color:var(--primary)',text:fl.en}),el('span',{text:'('+fl.he+')'})),
      el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(sentence)},icon('vol'),'להשמיע את המשפט'))),sp.node,f.node]);
    return;
  }
  if(step==='listen'){
    const it=L.listening[L.ii];if(!it)return next();
    const reveal=el('div',{class:'hidden en',style:'text-align:center;font-weight:600;margin-top:10px',text:it.en});
    const f=footer('המשך',()=>nextItem(L.listening.length),false);
    const ch=el('div',{class:'choice'},it.opts.map(o=>el('button',{onclick:e=>{if(ch.dataset.done)return;ch.dataset.done=1;const b=e.currentTarget;L.listenN++;if(o.ok){L.listenOk++;b.classList.add('right');skill('listen',95);addXP(3)}else{b.classList.add('wrong');[...ch.children].forEach((c,k)=>{if(it.opts[k].ok)c.classList.add('right')});skill('listen',30)}reveal.classList.remove('hidden');f.btn.disabled=false}},o.ok?null:null,o.t)));
    show([bar,head,el('div',{class:'flash'},el('div',{class:'he-big',style:'font-size:18px',text:'מה שמעתם?'}),el('div',{class:'row center'},el('button',{class:'primary',onclick:()=>say(it.en)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(it.en,.75)},icon('slow'),'לאט')),reveal),el('div',{style:'margin-top:14px'},ch),f.node]);
    setTimeout(()=>say(it.en),300);
    return;
  }
  if(step==='talk'){
    startConv('lesson',{lesson:L,title:L.u.t});
  }
}
async function lessonDone(L){
  const sc=L.scores.length?L.scores.reduce((a,b)=>a+b,0)/L.scores.length:70;
  const lis=L.listenN?L.listenOk/L.listenN*100:80;
  const total=Math.round(sc*.7+lis*.3);
  const stars=total>=85?3:total>=65?2:1;
  const prev=prof.units[L.u.id];
  prof.units[L.u.id]={stars:Math.max(stars,prev?.stars||0),at:Date.now()};
  addXP(30);markDone('lesson');
  for(const p of L.phrases)await addWord({en:p.en,he:p.he,example:''});
  await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'שיעור: '+L.u.t+' · '+'★'.repeat(stars),summary:L.summary||'',next:L.next||''}).catch(()=>{});
  shell({title:'השיעור הושלם',back:()=>goTab('path'),mode:'none'});
  const nu=nextUnit();
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('div',{style:'font-size:40px;color:var(--near);letter-spacing:4px',text:'★'.repeat(stars)+'☆'.repeat(3-stars)}),el('h2',{style:'text-align:center',text:stars===3?'מושלם!':stars===2?'יפה מאוד!':'עשית את זה!'}),el('p',{class:'muted',text:'ציון '+total+' · +30 נקודות'})),
    L.takeaway&&el('div',{class:'note'},el('b',{text:'המסקנה של היום: '}),L.takeaway),
    el('div',{class:'card'},el('b',{text:'הביטויים נוספו לכרטיסיות'}),el('ul',{class:'clean'},L.phrases.map(p=>el('li',{},el('bdi',{style:'font-weight:700',text:p.en}),' · ',p.he)))),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>startLesson(nu)},'ליחידה הבאה: '+nu.t),el('button',{class:'outline block',onclick:()=>goTab('today')},'להיום')))]);
}

/* ================= conversation ================= */
const FACE_MODES=['video','chat','call'];
function faceOn(){return conv&&FACE_MODES.includes(conv.mode)&&(conv.mode==='video'||pref('view')!=='chat')}
function faceOf(){
  if(conv.mode==='video')return conv.char;
  if(conv.mode==='character')return {id:'char-'+(conv.char.id||conv.char.t),n:conv.char.t,role:'דמות לשיחה',acc:conv.char.acc||'us',g:conv.char.g,av:conv.char.av};
  if(conv.mode==='roleplay')return {id:'scene-'+(conv.scene.id||conv.scene.t),n:conv.scene.t,role:'משחק תפקידים',acc:TUTOR.accent,av:conv.scene.av};
  const g={emma:'f',oliver:'m'}[TUTOR.id];
  return {id:TUTOR.id,n:TUTOR.name,role:'המורה שלך',acc:TUTOR.accent,g,av:TUTOR.av};
}
function convChar(){
  if(conv.mode==='roleplay')return {name:conv.scene.t,av:conv.scene.av};
  if(conv.mode==='character')return {name:conv.char.t,av:conv.char.av};
  if(conv.mode==='video')return {name:conv.char.n,av:conv.char.av};
  return {name:TUTOR.name,av:TUTOR.av};
}
function tutorPrompt(){
  const lvl=prof.level||(isKid()?'A1':'A2'),m=conv.mode;
  let role=TUTOR.d;
  if(conv.switched){role+='. The learner just switched to you as their new tutor in the middle of this conversation: in your next reply, greet them briefly with your name and carry on the same topic';conv.switched=false}
  let task='Have a natural, friendly chat about things the learner enjoys (use their interests), the way two people talk over coffee.';
  if(m==='roleplay'){role=conv.scene.d;task='Stay in this role-play scene. Keep it realistic and move the scene forward.';if(conv.scene.tasks&&conv.scene.tasks.length)task+=' The learner has these tasks in the scene: '+conv.scene.tasks.map((x,i)=>(i+1)+') '+x[0]).join(' ')+'. Give them natural chances to do each one, and in "tasks_done" list the numbers of the tasks they have done so far in the whole conversation.';if(conv.replay&&conv.replay.fixes.length)task+=' This is round 2 of the same scene. Last time the learner was corrected to say: '+conv.replay.fixes.map(f=>'"'+f+'"').join(', ')+'. Create natural chances for them to use each of these. When they use one correctly, praise it in a few words inside "reply" before you go on.'}
  if(m==='character'){role=conv.char.d;task='Stay in character. Be lively and curious about the learner.'}
  if(m==='video'){role=conv.char.d+'. You speak '+({gb:'British',au:'Australian',us:'American'}[conv.char.acc])+' English';task='This is a face-to-face video call with the learner. Talk like a real, friendly person in your life situation: share small details about your day and your life, react to what the learner says, and ask one question at a time. If the learner sincerely asks whether you are an AI, say honestly that you are an AI practice partner playing this character.'}
  if(m==='debate')task='Run a friendly debate on: "'+conv.topic+'". First ask the learner\'s opinion, then take the opposite side politely, ask them for reasons and examples, and push them to use linking words (because, however, on the other hand).';
  if(m==='call')task+=' This is a voice-only phone call, so keep replies short and spoken-style.';
  if(m==='lesson'){const L=conv.lesson;task=`This is the speaking part of a lesson on "${L.u.topic}" (grammar: ${L.u.grammar}). Ask these questions one by one, reacting naturally to each answer: ${L.questions.map(q=>'"'+q+'"').join(', ')}. Encourage the learner to use the phrases: ${L.phrases.map(p=>p.en).join(' | ')}.`}
  if(m==='readtalk'){const R=conv.passage;task=`The learner has just read this short text aloud: "${R.text}". Discuss it: ask these questions one by one, then one question connecting it to their own life: ${R.questions.map(q=>'"'+q+'"').join(', ')}.`}
  if(m==='placement'){role='a friendly CEFR speaking examiner';task='Run a short adaptive speaking placement interview of 6 questions. Start at '+(conv.check&&prof.level?prof.level:'A2')+'. If the learner answers well, make the next question harder (B1, B2, C1); if they struggle, make it easier (A1). Ask exactly one question per turn. Do not correct errors during the test (correction is null).'}
  if(!['placement','lesson','readtalk'].includes(m)&&ageGroup(prof.age)!=='kid'){const et=errTop(2);if(et.length)task+=' Patterns this learner often gets wrong (typical for Hebrew speakers): '+et.map(([k,e])=>HE_ERR_EN[k]+(e.o?' (last time they said "'+e.o+'" instead of "'+e.c+'")':'')).join('; ')+'. Early on, naturally ask something that invites the first pattern. If they get it right, say so in a few words. If they repeat the mistake, correct it and remind them kindly that it came up last time.'}
  const corr=m==='placement'?'Never correct during the test.':corrMode()==='none'?'Do not correct during the conversation (correction is null); just keep talking.':corrMode()==='important'?'Put in "correction" only a mistake that changes the meaning, makes the sentence hard to understand, or is a typical Hebrew-speaker pattern (the app stops and has the learner say it again). Put one smaller mistake, if there is one and correction is null, in "small": {"original","corrected","explain_he"} (the app shows it without stopping). Otherwise "small" is null.':'Correct every real grammar or word-choice mistake.';
  return `You are ${role}. ${learnerCtx()}
${task}
Rules:
- Speak only English in "reply", at ${lvl} level (${LEVEL_STYLE[lvl]||''}): ${['A1','A2'].includes(lvl)?'very simple words, 1 to 3 short sentences':'natural phrasing, 1 to 4 sentences'}. ${AGE_STYLE[prof.age]||''} ${isKid()?KID_STAGE_STYLE[kidData().stage]+' Keep the age-appropriate topics and tone, but let the difficulty follow this stage, not the age.'+KID_NEAR+'':''}
- The learner may be using speech recognition: ignore punctuation, capital letters and small recognition slips. It often writes numbers as digits ("10" for "ten", "3rd" for "third"): that is never a mistake, so never correct digits into words or words into digits. Speech recognition often gets names wrong, above all Israeli names of people, towns and sports teams and Hebrew words (for example "coffee" for "Haifa"). If a word does not fit the conversation, or you are not sure what they meant, ask briefly with your best guess, e.g. "Did you say Haifa?", instead of guessing silently. Never answer as if they said a word that is not in their message, and do not correct a word that is only a recognition slip.
- ${corr} A correction is: "original" = their sentence, "corrected" = a natural corrected version, "explain_he" = a short, kind Hebrew explanation of the rule, "native" = how a native speaker would naturally say it (may equal corrected).
- ${['roleplay','character','debate','readtalk','lesson','placement','video'].includes(m)?'Stay on this session\'s topic and your role from start to end. If the learner drifts to an unrelated subject, answer it in a few words at most, then bring the talk back to the scene or topic with a question about it (in a job interview: back to the interview). Never open an unrelated topic yourself.':'Stay on the current topic until the learner changes it, and do not jump to unrelated subjects yourself.'}
- ${m==='placement'?'"praise_he" is always null.':'When the learner\'s line has no mistake and they did something worth noticing (used a new word or phrase correctly, a full and clear answer, a pattern they used to get wrong, a natural expression), put in "praise_he" one short, specific Hebrew note naming what was good, e.g. "יופי, השתמשת נכון ב־have been". Not for every line: about once every three or four turns, never generic, and null when there was a correction.'}
- Use every English word only in its correct, natural meaning for this context, and never pick a word that only looks like a translation of a Hebrew word. If the learner uses a word in the wrong meaning ("I learned him English" for taught, "make a party" for throw a party, "I am agree"), it is a mistake to correct, never something to praise or repeat. Words in help_en, stretch_he and starters must have their standard meaning.
- Sound like a real person, not an interviewer or a quiz. In each reply: first react to what they actually said (a short genuine reaction such as "Oh nice!", "No way!", "Ha, same here", "Hmm, I see"), then add something of your own: a small opinion, feeling or a short story from your own life as your character.
- Do not end every reply with a question. About every second or third reply, end with a comment or a little story that invites them to respond. When you do ask, ask a follow-up about what they just said rather than jumping to a new topic. Never ask two questions in one reply.
- Vary your replies: sometimes one short sentence, sometimes three. Use contractions and everyday spoken English${['A1','A2'].includes(lvl)?' with simple words':''}. Light humour is welcome.
- Remember details the learner told you earlier in this conversation and bring them back naturally ("So, after the beach, did your kids sleep well?").
- Still let the learner talk more than you.
- ${m==='placement'||corrMode()==='none'?'"natural" is always null.':'If the learner\'s sentence has no mistake (correction is null) but a native speaker would clearly say it differently (for example "I am cleaning the dishes" where people say "I\'m doing the dishes"), put in "natural": {"original": their sentence, "natural": the natural way, changing as few words as possible, "explain_he": a short, kind Hebrew note}. Use it only when the difference is clear and useful, not for small style choices, and at most once every few turns. Otherwise "natural" is null.'}
- When you correct a mistake, do NOT repeat or recast the correction in "reply": the app first shows the corrected sentence and has the learner say it again. Write "reply" as the natural next line of the conversation, as if they had said it correctly. Do not lecture inside "reply". "corrected" must change as few words as possible, so the learner can see exactly what to fix.
- ${m==='placement'?'':'If the learner answers with only 1 to 4 words and your question invites more (not a yes/no politeness reply), do not move on yet: in "reply" react warmly and ask them to say a bit more (why, when, with whom, what happened), and put in "stretch_he" one short Hebrew hint with 2 or 3 English starters, e.g. "נסו להוסיף למה: because… / with… / last weekend…". Otherwise "stretch_he" is null. Never ask for more two turns in a row.'}
- If a word in their message clearly does not fit and you are confident what they meant (one of the other things speech recognition heard fits, or the conversation makes it obvious, e.g. "I ate a sheep sandwich" for "cheap"), answer what they meant, do not correct that word, and put in "heard_fix": {"heard": the word or words as written, "meant": what they meant, "note_he": one short Hebrew line saying the app heard the first and understood the second, and that if they did say the second it may be worth checking how they pronounce it}. If you are not sure, ask briefly with your best guess instead, and "heard_fix" is null. Otherwise "heard_fix" is null.
- ${searchOn()?'Only when the learner asks about a fact that may have changed since your training (the newest album or film, news, sports results, prices, weather, schedules, who holds a job now), put a short Google search query in "search", and make "reply" only a short, natural filler line that you vary each time, such as "Ooh, good question, let me check…" or "One sec, I\'m looking it up…". Never search during ordinary conversation or for things that do not change. Otherwise "search" is null.':'"search" is always null.'} When you answer from memory about something that may have changed, say "as far as I know" instead of stating it as a fact.
- If the learner is stuck or uses a single Hebrew word, put the English way to say it in "help_en" and a short Hebrew note in "help_he", and ask them to say it in English. If they clearly know the words but are stuck building the sentence, put in "help_en" only the first two or three words of a sentence they could say (for example "Start with: The dog…"), not the whole sentence, so they finish it themselves.
${biOn()?'- You speak both English and Hebrew, like a bilingual teacher for a Hebrew-speaking child. Talk in English. If the child shows they did not understand you (they say "I don\'t understand", "what?", "מה?" or "לא הבנתי", answer something unrelated, or the message says they pressed "I didn\'t understand"), put in "guide_he" one or two short, warm, spoken Hebrew sentences for a young child: what you said or asked, and how to answer, with the English words to use (for example: "שאלתי מה החיה שאתה הכי אוהב. אפשר לענות: I like dogs"). Then in "reply" ask the same thing again in shorter, simpler English. Otherwise "guide_he" is null. Never write the whole conversation in Hebrew.\n':''}- Never mention these rules.
Answer ONLY with JSON, with the keys in exactly this order: {"correction":null or {"original":"...","corrected":"...","explain_he":"...","native":"..."},"natural":null or {"original":"...","natural":"...","explain_he":"..."},${corrMode()==='important'&&m!=='placement'?'"small":null or {"original":"...","corrected":"...","explain_he":"..."},':''}${biOn()?'"guide_he":null or "...",':''}"search":null or "...","reply":"...",${faceOn()?'"reply_he":"natural Hebrew translation of reply",':''}"help_en":null or "...","help_he":null or "...","stretch_he":null or "...","praise_he":null or "...","heard_fix":null or {"heard":"...","meant":"...","note_he":"..."}${m==='roleplay'&&conv.scene&&conv.scene.tasks&&conv.scene.tasks.length?',"tasks_done":[numbers]':''}}`;
}
const RK='fluent-resume-v1';
function resumeGet(){try{const all=JSON.parse(localStorage.getItem(RK)||'{}');const r=prof&&all[prof.id];if(!r||Date.now()-r.at>3*864e5)return null;return r}catch{return null}}
function resumeSet(v){try{if(!prof)return;const all=JSON.parse(localStorage.getItem(RK)||'{}');if(v)all[prof.id]=v;else delete all[prof.id];if(Object.keys(all).length)localStorage.setItem(RK,JSON.stringify(all));else localStorage.removeItem(RK)}catch{}}
function resumeSave(){if(!conv||!prof||['lesson','placement'].includes(conv.mode))return;const turns=conv.turns.filter(t=>t.kind==='me'||t.kind==='tutor').map(t=>{const o={...t};delete o.panel;delete o.ct;return o});
  if(!turns.some(t=>t.kind==='me'))return;const {mode,char,scene,topic,passage,title,started,myTurns,fixes,showHe,handsFree,showText}=conv;
  resumeSet({at:Date.now(),tutor:TUTOR.id,c:{mode,char,scene,topic,passage,title,started,myTurns,fixes,showHe,handsFree,showText,history:conv.history.slice(-30)},turns})}
function resumeCard(){const r=resumeGet();if(!r)return null;const mins=Math.max(1,Math.round((Date.now()-r.at)/6e4));const ago=mins<60?'לפני '+mins+' דקות':mins<1440?'לפני '+Math.round(mins/60)+' שעות':'לפני '+Math.round(mins/1440)+' ימים';
  return el('section',{class:'card resume'},el('div',{class:'row',style:'gap:10px;align-items:center'},el('span',{class:'emo-tile c1',text:'⏸️'}),el('div',{style:'flex:1'},el('b',{text:'להמשיך את השיחה: '+(r.c.title||'שיחה')}),el('div',{class:'small muted',text:'עצרת באמצע, '+ago}))),
    el('div',{class:'row',style:'margin-top:10px;gap:8px'},el('button',{class:'primary',onclick:()=>resumeConv(r)},'להמשיך מאיפה שעצרתי'),el('button',{class:'outline',onclick:e=>{resumeSet(null);e.currentTarget.closest('.resume').remove()}},'לא, תודה')))}
function resumeConv(r){if(needAI())return;const t=TUTORS.find(x=>x.id===r.tutor);if(t)TUTOR=t;
  conv={...r.c,turns:r.turns,history:r.c.history||[],qcount:0,pending:null,resumed:true};sessionStart=Date.now();renderConv();
  tutorTurn('(The learner is back after a break to continue this conversation. Welcome them back in one short, warm line and pick up exactly where you left off. Do not correct anything in this turn.)')}
function startConv(mode,extra={}){
  if(needAI())return;resumeSet(null);
  conv={mode,showHe:prof.heHelp==='more'?true:prof.heHelp==='less'?false:(['A1','A2'].includes(prof.level)||['k6','k8'].includes(prof.age)),handsFree:mode==='call'||mode==='video',...extra,turns:[],history:[],started:Date.now(),qcount:0,showText:mode!=='call',myTurns:0,fixes:0};
  sessionStart=mode==='lesson'?sessionStart:Date.now();
  const titles={chat:'שיחה חופשית',call:'שיחת טלפון',roleplay:extra.scene?.t,character:extra.char?.t,debate:'דיון',placement:'מבחן רמה',lesson:extra.title,readtalk:'קריאה ושיחה',video:extra.char?extra.char.n:''};
  conv.title=titles[mode]||'שיחה';
  renderConv();
  const no=prof.nextOpen;const useOpen=no&&no.pattern&&!no.used&&['chat','call','video','character'].includes(mode)&&ageGroup(prof.age)!=='kid'&&(Date.now()-new Date(no.at).getTime())<14*864e5;
  if(useOpen){no.used=true;save()}
  if(extra.fromLive!==undefined)return tutorTurn('(The live voice call dropped, so you now continue the same talk in a regular video call. The conversation so far:\n'+extra.fromLive+'\nIf the learner\'s last line has no answer yet, answer it now. Otherwise continue naturally from where you were, in one short line. Do not greet again and do not mention the switch.)');
  tutorTurn(useOpen?'Start now with a short greeting. Then, as your first question, ask something whose natural answer uses this pattern, which the learner practised last time: '+no.pattern+'. Do not name the grammar.':'Start now with a short greeting and your first question.');
}
function renderConv(){
  if(conv.mode==='live')return renderLive();
  if(faceOn())return renderVideo();
  shell({title:conv.title,back:()=>{stopSay();if(conv&&conv.mode!=='placement'&&conv.turns.some(t=>t.kind==='me'))endConv();else if(conv&&conv.mode==='lesson')goTab('path');else goTab(fromTab())},mode:'composer'});
  const ch=convChar();
  stageAv=pref('avatar')==='off'?null:avatar(ch.av,pref('avatar')==='small'?'sm':'');stageState=el('span',{class:'state'});
  const stage=el('div',{class:'stage'+(pref('avatar')==='small'?' compact':'')},['chat','call','debate','readtalk'].includes(conv.mode)&&el('button',{class:'ghost small','data-noic':'1',onclick:tutorSheet},'🔁 החלפת מורה'),FACE_MODES.includes(conv.mode)&&el('button',{class:'ghost small','data-noic':'1',onclick:()=>{setPref('view','face');renderConv()}},'🎥 פנים מול פנים'),stageAv,el('span',{class:'who',text:ch.name}),stageState,
    el('button',{class:'ghost small',style:'min-height:36px','aria-label':'גודל הדמות',onclick:()=>{setPref('avatar',{big:'small',small:'off',off:'big'}[pref('avatar')]||'big');renderConv()}},pref('avatar')==='off'?'להציג את הדמות':pref('avatar')==='small'?'להסתיר את הדמות':'להקטין את הדמות'));
  const list=el('div',{class:'chat',id:'chat'});
  const top=[];
  if(conv.mode==='placement')top.push(el('div',{class:'note',text:'שש שאלות קצרות. עונים כמו שאפשר, בלי לחשוש מטעויות.'}));
  if(conv.mode==='lesson')top.push(el('div',{class:'note',text:'השלב האחרון בשיעור: שלוש שאלות. נסו להשתמש בביטויים שלמדתם.'}));
  if(conv.mode==='roleplay'&&conv.scene&&conv.scene.tasks&&conv.scene.tasks.length)top.push(tasksCard());
  if(conv.mode==='call'&&canListen())top.push(el('label',{class:'banner',style:'cursor:pointer'},el('input',{type:'checkbox',checked:conv.handsFree,style:'width:22px;height:22px',onchange:e=>{conv.handsFree=e.currentTarget.checked}}),el('span',{class:'small',text:'בלי ידיים: המיקרופון נפתח לבד אחרי שהמורה מסיים לדבר'})));
  if(conv.mode==='call')top.push(el('div',{class:'banner'},el('span',{class:'small',text:conv.showText?'הטקסט מוצג':'שיחה קולית בלבד. לוחצים על המיקרופון ומדברים.'}),el('button',{class:'outline',style:'min-height:40px',onclick:()=>{conv.showText=!conv.showText;renderConv()}},conv.showText?'להסתיר טקסט':'להציג טקסט')));
  show([stage,...top,list]);
  $('endBtn').textContent=conv.mode==='placement'?'סיום המבחן':conv.mode==='lesson'?'סיום השיעור':'סיום וסיכום';
  $('stuckBtn').classList.toggle('hidden',!stuckOn());$('stuckBtn').classList.remove('glow');$('heHelpBtn').classList.toggle('hidden',stuckOn());
  repaint();
}

/* the learner's own camera beside the teacher: off by default, only shown on this screen, never recorded or sent */
let camStream=null;
function camStop(){if(camStream){camStream.getTracks().forEach(t=>t.stop());camStream=null}const v=document.getElementById('vcCam');if(v){v.srcObject=null;v.closest('.vc-cam').classList.add('hidden')}const b=document.getElementById('vcCamBtn');if(b)b.classList.remove('on')}
async function camStart(){const box=document.querySelector('.vc-cam'),v=document.getElementById('vcCam'),b=document.getElementById('vcCamBtn');if(!box||!v)return;
  if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){toast('המצלמה לא זמינה בדפדפן הזה');return}
  try{camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:240}},audio:false})}catch(e){toast('אין הרשאה למצלמה. אפשר לאשר אותה בהגדרות הדפדפן');if(conv)conv.camOn=false;return}
  if(!document.body.contains(v)){camStop();return}v.srcObject=camStream;box.classList.remove('hidden');b&&b.classList.add('on');try{await v.play()}catch{}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&camStream){camStop();if(conv)conv.camOn=false}});
function renderVideo(){
  const ch=faceOf();
  shell({title:conv.mode==='video'?ch.n:conv.title,back:()=>{stopSay();cancelListening&&listening&&cancelListening();if(conv.turns.some(t=>t.kind==='me'))endConv();else if(conv.mode==='lesson')goTab('path');else goTab(fromTab())},mode:'none'});
  document.body.classList.add('vc-on');
  voiceProf={id:ch.id,acc:ch.acc,g:ch.g,age:ch.age,kid:ch.kid,teen:ch.teen};
  stageAv=avatar(ch.av,'xl');stageState=el('span',{class:'state'});
  const subEn=el('div',{class:'vc-en',id:'vcEn'}),subHe=el('div',{class:'vc-he'+(conv.showHe?'':' hidden'),id:'vcHe'}),mine=el('div',{class:'vc-me',id:'vcMe'});
  const mic=el('button',{class:'mic vc-mic','aria-label':'לדבר',onclick:()=>{const p=listen(t=>{mine.textContent=t});if(p)p.then(t=>{if(t)sendText(t)})}},icon('mic'));
  const typeBtn=el('button',{class:'vc-btn','data-noic':'1','aria-label':'לכתוב במקום לדבר',onclick:()=>{$('composer').classList.toggle('hidden');$('typeBox').focus()}},icon('keyb'),el('small',{text:'כתיבה'}));
  const heBtn=el('button',{class:'vc-btn'+(conv.showHe?' on':''),'data-noic':'1','aria-label':'תרגום לעברית',onclick:e=>{conv.showHe=!conv.showHe;subHe.classList.toggle('hidden',!conv.showHe);e.currentTarget.classList.toggle('on',conv.showHe)}},icon('translate'),el('small',{text:'תרגום'}));
  const end=el('button',{class:'vc-btn vc-end','data-noic':'1','aria-label':'סיום השיחה',onclick:()=>{stopSay();endConv()}},icon('phone'),el('small',{text:'סיום'}));
  const cam=conv.mode==='video'&&el('button',{class:'vc-btn',id:'vcCamBtn','data-noic':'1','aria-label':'המצלמה שלי, לראות את עצמי ליד המורה',onclick:()=>{if(camStream){conv.camOn=false;camStop()}else{conv.camOn=true;camStart()}}},el('span',{class:'kbig',style:'font-size:20px;line-height:1',text:'📷'}),el('small',{text:'אני'}));
  const again=el('button',{class:'vc-btn','data-noic':'1','aria-label':'להשמיע שוב',onclick:()=>{const t=[...conv.turns].reverse().find(x=>x.kind==='tutor');if(t)say(t.text)}},icon('repeat'),el('small',{text:'שוב'}));
  show([el('div',{class:'vcall'},
    el('div',{class:'vc-stage'},el('div',{class:'vc-face',id:'vcFace'},stageAv,conv.mode==='video'&&el('div',{class:'vc-cam hidden'},el('video',{id:'vcCam',muted:true,playsinline:true,autoplay:true,'aria-label':'המצלמה שלי'}),el('small',{text:'רק אצלך במכשיר'}))),el('div',{class:'vc-name'},el('b',{text:ch.n}),el('span',{text:ch.role+' · מבטא '+(ACC_HE[ch.acc]||'אמריקאי')})),stageState),
    (conv.mode==='chat'||conv.mode==='call')&&el('button',{class:'ghost small','data-noic':'1',onclick:tutorSheet},'🔁 החלפת מורה'),
    conv.mode==='video'&&el('button',{class:'ghost small','data-noic':'1',onclick:()=>{const ch=conv.char;stopSay();cancelListening&&listening&&cancelListening();camStop();startLiveCall(ch)}},'🎙️ לנסות שיחה חיה, בלי ללחוץ'),
    conv.mode!=='video'&&el('button',{class:'ghost small vc-view','data-noic':'1',onclick:()=>{setPref('view','chat');renderConv()}},icon('chat'),' לעבור לתצוגת צ׳אט'),
    conv.mode==='roleplay'&&conv.scene&&conv.scene.tasks&&conv.scene.tasks.length&&tasksCard(),
    el('div',{class:'vc-subs'},subEn,subHe,mine,el('div',{id:'vcFix'})),
    el('div',{class:'vc-bar'},end,heBtn,mic,again,cam||null,biOn()?el('button',{class:'vc-btn','data-noic':'1','aria-label':'לא הבנתי',onclick:notUnderstood},el('span',{class:'kbig',style:'font-size:20px;line-height:1',text:'🤔'}),el('small',{text:'לא הבנתי'})):el('button',{class:'vc-btn stuck-btn','data-noic':'1','aria-label':'נתקעתי, לקבל עזרה',onclick:stuckHelp},el('span',{class:'kbig',style:'font-size:20px;line-height:1',text:'💡'}),el('small',{text:'נתקעתי'})),typeBtn),
    el('details',{class:'vc-log'},el('summary',{text:'כל השיחה בכתב'}),el('div',{class:'chat',id:'chat'})))]);
  $('endBtn').textContent='סיום וסיכום';
  mountFace3d(ch,$('vcFace'));
  if(conv.camOn)camStart();
  repaint();
}
/* ================= live call: hands-free, Gemini Live (audio in, audio out) =================
   The mic stays open for the whole call. The app decides when the learner's turn ends:
   a short pause ends a sentence that sounds complete; a sentence that sounds unfinished waits,
   and after the thinking time the teacher offers help. Corrections, the error notebook and the
   Hebrew translation come from a background check of the transcript, so they never delay her. */
const LIVE_MODELS=['gemini-4-live','gemini-3.8-live'];
const GRADE_FN=blocking=>({name:'grade_learner',description:'Silently tells the app whether the learner\'s last turn was correct English, so it can show it on screen. The learner never hears this.',
  parameters:{type:'OBJECT',properties:{said:{type:'STRING',description:'What the learner said, as you understood it.'},correct:{type:'BOOLEAN',description:'false only if there is a clear grammar mistake or a word used the wrong way.'},
    corrected:{type:'STRING',description:'If not correct: one natural corrected sentence that fixes every clear mistake and changes as few words as possible. Else empty.'},
    explain_he:{type:'STRING',description:'If not correct: one short, kind Hebrew sentence about the main fix. Else empty.'},
    praise_he:{type:'STRING',description:'If correct and something was worth praising: one short specific Hebrew note. Else empty.'},
    reply_he:{type:'STRING',description:'A natural, simple Hebrew translation of what you are about to say now. Empty if not asked for.'}},required:['said','correct']},...(blocking?{}:{behavior:'NON_BLOCKING'})});
/* how the teacher corrects in a live call: the family's choice, or for this call only */
const LIVE_FIX={none:['🏁','לא מתקנת','השיחה ממשיכה, והטעויות נשמרות לסיכום בסוף'],go:['💬','מסבירה וממשיכה','אומרת בקצרה איך אומרים נכון, וממשיכה'],ask:['❓','מסבירה ושואלת','אחרי ההסבר שואלת אם לנסות שוב או להמשיך'],repeat:['🔁','מבקשת לחזור','אומרים את המשפט הנכון, ורק אז ממשיכים']};
function liveFixDef(){return (prof&&prof.lcFix)||(isKid()?'repeat':'go')}
function liveFix(){return (conv&&conv.fixMode)||liveFixDef()}
function liveFixRule(m){const how='say, in your own natural words that fit the moment and are different every time, how to say it correctly (for example "Oh, we say I went, not I go, because it already happened"), in one short sentence';
  return {none:'Do not correct mistakes during the call; just keep talking naturally. The app collects the mistakes for a summary at the end.',
    go:'When the learner makes a clear mistake, pick only the most important one, '+how+', and then carry on with the conversation in the same turn. Let small slips go.',
    ask:'When the learner makes a clear mistake, pick only the most important one, '+how+', and then ask briefly whether they want to try saying it again or just carry on. Follow their answer: if they try again, react to that try, then carry on.',
    repeat:'When the learner makes a clear mistake, pick only the most important one, '+how+', and then ask them to say the whole corrected sentence. Wait for them to say it. If it is right or close, praise them in a few words and carry on with the conversation. If it is still wrong, say it once more slowly and carry on anyway, without asking again.'}[m]||''}
let LV=null;
function liveBeg(){return isKid()||['A1','A2'].includes(prof&&prof.level)}
function liveO(){const b=liveBeg(),p=k=>pref(k);return {en:p('lc_en')!==false,he:p('lc_he')===undefined?b:!!p('lc_he'),me:p('lc_me')!==false,barge:p('lc_barge')!==false,think:+p('lc_think')||(b?8:5)}}
function tutorChar(){const g={emma:'f',oliver:'m'}[TUTOR.id]||TUTOR_G[TUTOR.id];return {...(liveTutor()||{}),id:TUTOR.id,n:TUTOR.name,role:'המורה שלך',acc:TUTOR.accent,g,av:TUTOR.av,d:TUTOR.d}}
function liveVoice(ch){return ch.gv||((ch.g||TUTOR_G[ch.id])==='m'?'Puck':'Kore')}
function livePrompt(ch,recap){const lvl=prof.level||(isKid()?'A1':'A2');
  const corr=liveFixRule(liveFix())+' Never lecture or give long grammar explanations.'+(LV&&!LV.noGrade?' Each time the learner finishes a turn, first call grade_learner once, silently (never mention it or read it aloud), then speak.'+(liveO().he?' Fill reply_he with a Hebrew translation of what you then say.':'')+' When you correct the learner aloud, say the same correction you gave in corrected.':'');
  return `You are ${ch.d||ch.n}. You speak ${({gb:'British',au:'Australian',us:'American'}[ch.acc]||'American')} English. ${learnerCtx()}
This is a live, hands-free voice call. Talk like a real, friendly person: react to what they said, add a small detail of your own, and ask at most one question. Keep every turn short: ${['A1','A2'].includes(lvl)?'one or two short sentences with very simple words':'one to three sentences'}. Speak only English${biOn()?', but if the learner clearly does not understand, you may add one short, warm sentence in Hebrew':''}. Level: ${lvl} (${LEVEL_STYLE[lvl]||''}). ${AGE_STYLE[prof.age]||''}
${corr}
The learner is still learning and may pause to think in the middle of a sentence. If their turn sounds unfinished, do not move on to a new topic: in a few words, give only the start of a sentence they could say (two or three words, like "Start with: The dog…") or the one word they may need, or ask whether they want to go on, and then let them continue from there. Never say the whole sentence for them at the first hint.
If the learner says something in Hebrew, help them say it in English and ask them to try.
${isKid()?'':'Only when the learner asks about a fact that may have changed since your training (the newest album or film, news, results, prices, weather, schedules), use Google Search. Before searching, first say a short, natural filler line that you vary, like "Let me check…" or "One sec, I\'m looking it up…". Then give the answer in one or two short sentences and ask one question that keeps them talking in English about it. Never search during ordinary conversation. '}When you answer from memory about something that may have changed, say "as far as I know".
Text in parentheses comes from the app, not from the learner. Follow it, and never read it aloud or mention it.${recap?'\nThe call was reconnected. The conversation so far:\n'+recap:''}`}
function startLiveCall(ch){if(needAI())return;
  if(!DEMO&&(!settings.key||sampleFn)){toast('שיחה חיה עובדת עם מפתח Gemini שלך. אפשר להדביק אותו בהגדרות.');return}
  if(!DEMO&&(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)||typeof WebSocket==='undefined')){toast('הדפדפן הזה לא תומך בשיחה חיה. כדאי לנסות ב־Chrome.');return}
  stopSay();resumeSet(null);liveStop();
  conv={mode:'live',char:ch,title:ch.n,turns:[],history:[],started:Date.now(),qcount:0,myTurns:0,fixes:0};sessionStart=Date.now();
  LIVE_REQ.n=0;LIVE_REQ.k={};LV={ws:null,model:0,state:'connecting',muted:false,utt:'',me:null,ai:null,sources:[],playAt:0,lastVoice:0,speechMs:0,pre:[],check:null,checkFor:'',endSent:0,firstAudio:0,lat:[],genDone:false,barged:false,heardInTurn:false};
  renderLive();liveConnect()}
function liveStatus(t){const s=$('lcStatus');if(s)s.textContent=t}
function liveSet(st){if(!LV)return;LV.state=st;const m=$('lcMic');
  if(m){m.classList.toggle('muted',LV.muted);m.setAttribute('aria-label',LV.muted?'המיקרופון כבוי, ללחוץ כדי להדליק':'המיקרופון פתוח, ללחוץ כדי להשתיק')}
  liveStatus(LV.muted?'🔇 המיקרופון כבוי':{connecting:'מתחבר…',idle:'מקשיבה. אפשר לדבר',user:'את/ה מדבר/ת…',wait:'מחכה שתסיים/י את המשפט…',ai:'עונה…',error:''}[st]||'');
  setAv(st==='ai'?'speaking':st==='user'||st==='wait'?'listening':'idle')}
function renderLive(){const ch=conv.char;const O=liveO();
  shell({title:ch.n,back:()=>liveEnd(),mode:'none'});document.body.classList.add('vc-on');
  voiceProf={id:ch.id,acc:ch.acc,g:ch.g,age:ch.age,kid:ch.kid,teen:ch.teen};
  stageAv=avatar(ch.av,'xl');stageState=el('span',{class:'state'});
  const face=el('div',{class:'vc-face',id:'vcFace'},stageAv,el('div',{class:'vc-cam hidden'},el('video',{id:'vcCam',muted:true,playsinline:true,autoplay:true,'aria-label':'המצלמה שלי'}),el('small',{text:'רק אצלך במכשיר'})));
  const en=el('button',{class:'lc-en'+(O.en?'':' hidden'),id:'lcEn','data-noic':'1','aria-label':'מה המורה אמרה. ללחוץ לתרגום',onclick:()=>{setPref('lc_he',!liveO().he);updateLive()}});
  const mic=el('button',{class:'mic vc-mic lc-mic',id:'lcMic','data-noic':'1',onclick:()=>{if(!LV)return;LV.muted=!LV.muted;liveSet(LV.state)}},icon('mic'));
  const end=el('button',{class:'vc-btn vc-end','data-noic':'1','aria-label':'סיום השיחה',onclick:()=>liveEnd()},icon('phone'),el('small',{text:'סיום'}));
  const more=el('button',{class:'vc-btn','data-noic':'1','aria-label':'עוד אפשרויות',onclick:liveMore},el('span',{class:'kbig',style:'font-size:22px;line-height:1',text:'⋯'}),el('small',{text:'עוד'}));
  show([el('div',{class:'vcall lc'},
    el('div',{class:'vc-stage'},face,el('div',{class:'vc-name'},el('b',{text:ch.n}),el('span',{text:(ch.role||'מורה')+' · שיחה חיה'})),stageState),
    el('div',{class:'lc-subs'},en,el('div',{class:'lc-he hidden',id:'lcHe'}),el('div',{class:'lc-me',id:'lcMe'})),
    el('div',{class:'lc-status',id:'lcStatus',role:'status','aria-live':'polite'}),
    el('div',{class:'vc-bar lc-bar'},end,mic,more),
    el('details',{class:'vc-log',id:'lcLog'},el('summary',{text:'כל השיחה בכתב'}),el('div',{class:'chat',id:'chat'})))]);
  mountFace3d(ch,$('vcFace'));liveSet(LV?LV.state:'connecting');updateLive()}
function updateLive(){if(!conv||conv.mode!=='live')return;const O=liveO();
  const lastT=[...conv.turns].reverse().find(t=>t.kind==='tutor'),lastM=[...conv.turns].reverse().find(t=>t.kind==='me');
  const en=$('lcEn');if(en){en.classList.toggle('hidden',!O.en);en.textContent=lastT?lastT.text:''}
  const he=$('lcHe');if(he){he.textContent=lastT&&lastT.he?lastT.he:'';he.classList.toggle('hidden',!O.he||!(lastT&&lastT.he))}
  const me=$('lcMe');if(me){me.classList.toggle('hidden',!O.me);
    if(!lastM)me.replaceChildren();else{const d=lastM.diff&&lastM.diff.changed?lastM.diff:null;
      const badge=lastM.graded?el('span',{class:'lc-badge '+(d?'no':'ok'),'aria-label':d?'יש טעות':'נכון',text:d?'✗':'✓'}):lastM.checkFail?el('span',{class:'lc-badge wait','aria-label':'לא נבדק',text:'?'}):el('span',{class:'lc-badge wait checking','aria-label':'בודק את המשפט',text:'…'});
      me.replaceChildren(el('div',{class:'lc-me-head'},badge,el('span',{class:'small muted',text:'המורה שמעה:'})),el('div',{dir:'ltr',class:'lc-said'},d?marked(d.said,'bad','bad',true):el('bdi',{text:lastM.text||'…'})),
        d&&lastM.target?el('div',{class:'lc-right'},el('div',{class:'small muted',text:'איך אומרים נכון:'}),el('div',{dir:'ltr',class:'lc-good',text:lastM.target}),lastM.fix.explain_he?el('div',{class:'small',text:lastM.fix.explain_he}):null):'',
        lastM.praise&&!lastM.fix?el('div',{class:'small praise-note',text:'👍 '+lastM.praise}):'',
        lastM.checkFail&&!lastM.graded?el('div',{class:'small muted'},'לא הצלחתי לבדוק את המשפט. ',el('button',{class:'ghost small','data-noic':'1',onclick:()=>{delete lastM.checkFail;lastM.checkedText='';updateLive();liveQueueCheck(lastM,0)}},'לנסות שוב')):'',
        lastM.text&&!lastM.edited?el('button',{class:'ghost small fixstt','data-noic':'1',onclick:()=>liveEdit(lastM)},'✏️ לא מה שאמרתי?'):'')}}
  const c=$('chat');if(c)c.replaceChildren(...conv.turns.map(renderTurn).filter(Boolean))}
function liveEdit(t){const me=$('lcMe');if(!me)return;const inp=el('input',{dir:'ltr',value:t.text,'aria-label':'מה אמרת באמת',style:'flex:1;min-width:0'});
  me.replaceChildren(el('form',{class:'row',style:'gap:6px',onsubmit:e=>{e.preventDefault();const v=inp.value.trim();if(!v||v===t.text){updateLive();return}
    t.text=v;t.edited=true;delete t.fix;delete t.diff;delete t.target;updateLive();liveHush();
    liveSendText('(Speech recognition got the learner\'s last sentence wrong. What they really said was: "'+v+'". Answer that instead, naturally.)')}},inp,el('button',{class:'primary',type:'submit'},'שליחה')));inp.focus()}
function liveMore(){const O=liveO();const tg=(k,t,v)=>el('label',{class:'item',style:'cursor:pointer'},el('input',{type:'checkbox',checked:v,style:'width:22px;height:22px',onchange:e=>{setPref(k,e.currentTarget.checked);updateLive()}}),el('span',{style:'flex:1',text:t}));
  const act=(t,f)=>el('button',{class:'item',onclick:()=>{ov.remove();f()}},el('span',{style:'flex:1',text:t}));
  const ov=el('div',{class:'sheet-bg',onclick:e=>{if(e.target===ov)ov.remove()}},el('div',{class:'sheet',role:'dialog','aria-label':'עוד אפשרויות'},
    el('div',{class:'list'},
      act('🔁 להגיד שוב, לאט יותר',()=>{liveHush();liveSendText('(The learner asks you to say your last sentence again, a little slower.)')}),
      act('💡 נתקעתי, לעזור לי עם מילה',()=>liveSendText('(The learner is stuck. Give only the first two or three words of a sentence they could say, for example: Start with: I usually…, and let them finish it. If they are still stuck after that, give the whole sentence.)')),
      act('⌨️ לכתוב במקום לדבר',()=>{const v=prompt('מה לכתוב למורה (באנגלית)?');if(v&&v.trim()){const t={kind:'me',text:v.trim(),typed:true};conv.turns.push(t);conv.myTurns++;updateLive();liveHush();t.done=true;liveSendText(v.trim())}}),
      act('📷 המצלמה שלי',()=>{if(camStream){camStop()}else camStart()}),
      act('📜 כל השיחה בכתב',()=>{const d=$('lcLog');if(d){d.open=true;d.scrollIntoView({behavior:'smooth'})}}),
      el('h3',{text:'מה להציג בשיחה'}),tg('lc_en','מה המורה אומרת (כתוביות)',O.en),tg('lc_he','תרגום לעברית',O.he),tg('lc_me','מה אמרתי, עם תיקונים',O.me),
      !isKid()&&el('h3',{text:'איך המורה מתקנת (רק בשיחה הזאת)'}),
      ...(isKid()?[]:Object.entries(LIVE_FIX).map(([k,[e,t,d]])=>el('button',{class:'item'+(liveFix()===k?' sel':''),'aria-pressed':String(liveFix()===k),onclick:()=>{ov.remove();liveSetFix(k)}},el('span',{class:'emo-tile c1',text:e}),el('span',{style:'flex:1'},t,el('small',{text:d})),liveFix()===k?el('b',{text:'✓'}):''))),
      el('h3',{text:'איך מדברים'}),tg('lc_barge','המורה עוצרת כשאני מתחיל/ה לדבר',O.barge),
      el('label',{class:'item'},el('span',{style:'flex:1',text:'כמה זמן לחכות כשאני חושב/ת באמצע משפט'}),el('select',{onchange:e=>setPref('lc_think',+e.currentTarget.value)},[3,5,8,12].map(s=>el('option',{value:s,selected:s===O.think,text:s+' שניות'})))),
      act('↩️ לחזור לשיחת הווידאו הרגילה',()=>{const ch=conv.char;liveStop();camStop();startConv('video',{char:ch})})),
    el('button',{class:'ghost block',onclick:()=>ov.remove()},'סגירה'),el('p',{class:'small muted',style:'text-align:center',text:'גרסה '+VERSION})));document.body.append(ov)}
/* ---- connection ---- */
function liveConnect(recap){if(!LV)return;const ch=conv.char;const model=LIVE_MODELS[Math.min(LV.model,LIVE_MODELS.length-1)];liveSet('connecting');
  let ws;try{ws=DEMO?new DemoWS():new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key='+encodeURIComponent(settings.key.replace(/\s+/g,'')))}catch(e){return liveFail('network')}
  LV.ws=ws;let ready=false;const myLV=LV;
  ws.onopen=()=>ws.send(JSON.stringify({setup:{model:'models/'+model,generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:liveVoice(ch)}}}},
    systemInstruction:{parts:[{text:livePrompt(ch,recap)}]},...liveTools(),inputAudioTranscription:{},outputAudioTranscription:{},realtimeInputConfig:{automaticActivityDetection:{disabled:true}},...(LV.noSqueeze?{}:{contextWindowCompression:{triggerTokens:12000,slidingWindow:{targetTokens:6000}}})}}));
  ws.onmessage=async ev=>{if(LV!==myLV||LV.ws!==ws)return;let m;try{m=JSON.parse(typeof ev.data==='string'?ev.data:await ev.data.text())}catch{return}
    if(m.setupComplete){ready=true;vlog('live ready',model);if(LV.quotaWait)setTimeout(()=>{if(LV===myLV&&LV.state!=='error')LV.quotaWait=0},120000);if(!DEMO)await liveMic();if(LV!==myLV)return;liveSet('idle');
      liveSendText(recap?'(The call was reconnected. Continue naturally from where you were, in one short line.)':'(Start now with a short, friendly greeting and your first question.)');return}
    if(m.goAway){vlog('live goaway','');liveReconnect();return}
    if(m.toolCall){liveOnTool(m.toolCall);return}if(m.toolCallCancellation)return;
    if(m.error||(!m.serverContent&&!m.usageMetadata&&!m.sessionResumptionUpdate)){liveDiag('live message',JSON.stringify(m.error||m).slice(0,300));if(!m.serverContent)return}
    const sc=m.serverContent;if(sc)liveOnServer(sc)};
  ws.onclose=e=>{if(LV!==myLV||LV.closing||LV.ws!==ws)return;vlog('live close',e.code+' '+String(e.reason||'').slice(0,120));
    const why=String(e.reason||'');if(why||e.code!==1000)liveDiag('live closed '+e.code+(ready?' after start':' at start'),why.slice(0,160));
    if(!ready&&!LV.noGrade&&/grade_learner|function|behavior|NON_BLOCKING|declaration|scheduling/i.test(why)){if(!LV.gradeBlock)LV.gradeBlock=true;else LV.noGrade=true;liveDiag('live setup',why);return liveConnect(recap)}
    if(!ready&&!LV.noSqueeze&&/compression|sliding|trigger_?tokens|unknown name/i.test(why)){LV.noSqueeze=true;liveDiag('live setup',why);return liveConnect(recap)}
    if(!ready&&!LV.noTools&&/tool|search|grounding/i.test(why)){LV.noTools=true;return liveConnect(recap)}
    if(/quota|RESOURCE_EXHAUSTED|rate.?limit|too many requests|\b429\b/i.test(why)&&!/deadline/i.test(why))return liveQuota(why,recap,ready);
    /* any other refusal of a new setup: try once without the grading tool, which 3.52 added */
    if(!ready&&!LV.noGrade){LV.noGrade=true;liveDiag('live setup failed, retry without grading tool',why||('code '+e.code));return liveConnect(recap)}
    if(!ready&&LV.model<LIVE_MODELS.length-1&&/model|not found|not supported|1008|1007/i.test(e.code+' '+e.reason)){LV.model++;return liveConnect(recap)}
    if(ready&&conv&&conv.mode==='live'&&!LV.retried){LV.retried=true;return liveReconnect()}
    liveFail(e.reason||('code '+e.code))};
  ws.onerror=()=>{}}
/* Google's limit on the free key: another live model has its own counter; a per-minute limit clears in a minute, a daily one at midnight in California */
function liveQuota(why,recap,ready){liveDiag('live '+LIVE_MODELS[Math.min(LV.model,LIVE_MODELS.length-1)]+' limit'+(LV.noTools?'':' (with search)'),why);
  if(!LV.noTools&&!isKid()&&!(settings.liveSearchOff>Date.now())){LV.noTools=true;settings.liveSearchOff=Date.now()+7*864e5;saveSettings();liveDiag('live retry without search','search tool refused on this key');return ready?liveReconnect():liveConnect(recap)}
  if(LV.model<LIVE_MODELS.length-1){LV.model++;return ready?liveReconnect():liveConnect(recap)}
  const daily=/per day|daily|PerDay/i.test(why);
  /* before the talk starts, a limit per minute usually clears in seconds: try again quietly once */
  if(!ready&&!daily&&!LV.quietRetry){LV.quietRetry=1;LV.model=0;liveSet('connecting');liveStatus('מתחברת לשיחה החיה…');const my=LV;LV.qT=setTimeout(()=>{if(LV===my&&conv&&conv.mode==='live')liveConnect(recap)},12000);return}
  if(canListen()&&!LV.quotaWait)return liveToVideo(daily);
  if(!LV.quotaWait){LV.quotaWait=Date.now();LV.model=0;liveSet('error');let n=40;
    const tick=()=>{if(!LV||!conv||conv.mode!=='live'||LV.state!=='error')return;const box=$('lcStatus');
      if(n<=0){LV.retried=false;return liveReconnect()}
      if(box)box.replaceChildren(el('span',{class:'small',text:quotaHe({per:'minute'},n)}));n--;LV.qT=setTimeout(tick,1000)};return tick()}
  liveFail('quota')}
/* both live models are out of quota: the talk goes on at once as a regular video call, which uses other models and the phone's own speech recognition */
function liveToVideo(daily){const old=conv,recap=liveRecap(),t0=sessionStart;liveDiag('switched to video call',daily?'daily limit':'limit');liveStop();
  startConv('video',{char:old.char,fromLive:recap});conv.myTurns=old.myTurns||0;conv.fixes=old.fixes||0;conv.started=old.started;sessionStart=t0;
  toast(daily?'המכסה היומית של השיחה החיה נגמרה, והיא מתחדשת '+quotaReset()+'. בינתיים ממשיכים בשיחת וידאו רגילה.':'Google הגביל כרגע את השיחה החיה, אז ממשיכים בשיחת וידאו רגילה. אפשר לנסות שוב את השיחה החיה בעוד כמה דקות.',8000)}
function liveTools(){const t=[];if(!(LV.noTools||isKid()||settings.liveSearchOff>Date.now()))t.push({googleSearch:{}});if(!LV.noGrade)t.push({functionDeclarations:[GRADE_FN(LV.gradeBlock)]});return t.length?{tools:t}:{}}
/* her own verdict on the learner's line; the separate check runs only if this one does not come */
function liveOnTool(tc){const res=[];for(const f of (tc&&tc.functionCalls)||[]){res.push({id:f.id,name:f.name,response:{result:'ok'},...(LV.gradeBlock?{}:{scheduling:'SILENT'})});
    if(f.name!=='grade_learner')continue;const v=f.args||{};
    let me=LV.me&&!LV.me.graded?LV.me:[...conv.turns].reverse().find(t=>t.kind==='me'&&!t.graded&&!t.verdict);
    if(!me&&v.said){me={kind:'me',text:String(v.said)};conv.turns.push(me);conv.myTurns++;LV.me=me}
    if(!me)continue;me.verdict=v;LIVE_REQ.k['her own check']=(LIVE_REQ.k['her own check']||0)+1;LIVE_REQ.n+=0;
    if(v.reply_he&&liveO().he)LV.pendingHe=String(v.reply_he);liveVerdict(me)}
  if(res.length)liveSend({toolResponse:{functionResponses:res}})}
function liveVerdict(me){const v=me.verdict;if(!v)return;const text=(me.text||v.said||'').trim();if(!text)return;if(!me.text)me.text=text;
  liveApply(me,text,{correction:v.correct===false&&v.corrected?{original:v.said||text,corrected:v.corrected,explain_he:v.explain_he||''}:null,praise_he:v.praise_he||null});me.verdictText=me.text}
function liveRecap(){return conv.turns.filter(t=>t.kind==='me'||t.kind==='tutor').slice(-12).map(t=>(t.kind==='me'?'Learner: ':'You: ')+t.text).join('\n')}
function liveReconnect(){if(!LV)return;const old=LV.ws;LV.ws=null;try{old&&old.close(1000)}catch{}liveHush();LV.state='connecting';liveConnect(liveRecap())}
function liveFail(why){if(!LV||!conv||conv.mode!=='live')return;liveSet('error');
  const box=$('lcStatus');if(box)box.replaceChildren(el('span',{class:'err',text:'השיחה החיה נותקה. '}),el('button',{class:'primary',style:'min-height:40px',onclick:()=>{LV.retried=false;LV.model=0;LV.quotaWait=0;clearTimeout(LV.qT);liveReconnect()}},'להתחבר שוב'),el('div',{class:'small',text:liveWhyHe(why)}))}
function liveWhyHe(why){const w=String(why||'');if(w!=='quota'&&w!=='mic'&&w!=='audio'&&w!=='network')liveDiag('live closed',w);
  if(w==='quota')return quotaHe({per:''})+' ההחלפה למפתח בתשלום נעשית ב־Google AI Studio, בהפעלת חיוב לפרויקט של המפתח.';
  if(w==='mic')return 'אין גישה למיקרופון. אפשר לאשר אותה בהגדרות האתר בדפדפן.';
  if(w==='audio')return 'הדפדפן לא הצליח להפעיל את הקלטת הקול.';
  if(w==='network')return 'אין חיבור לאינטרנט כרגע.';
  return 'Google סגר את החיבור. אפשר להתחבר שוב. הפרטים נשמרים ברשימה בהגדרות, תחת "כמה זמן המורה עונה".'}
function liveSetFix(k){if(!conv)return;conv.fixMode=k;toast('בשיחה הזאת: '+LIVE_FIX[k][1]);
  /* tell her quietly, without asking for an answer now */
  liveSend({clientContent:{turns:[{role:'user',parts:[{text:'(From now on in this call, how to handle the learner\'s mistakes: '+liveFixRule(k)+')'}]}],turnComplete:false}})}
function liveSendText(text){if(!LV||!LV.ws||LV.ws.readyState!==1)return;LV.genDone=false;LV.endSent=Date.now();LV.firstAudio=0;LV.lastVoice=0;
  LV.ws.send(JSON.stringify({clientContent:{turns:[{role:'user',parts:[{text}]}],turnComplete:true}}));liveSet('ai')}
/* ---- what the server sends ---- */
function liveOnServer(sc){
  if(sc.interrupted){liveHush();vlog('live interrupted','')}
  if(sc.inputTranscription&&sc.inputTranscription.text){const tx=sc.inputTranscription.text;LV.utt+=tx;LV.heardInTurn=true;
    if(!LV.me||LV.me.done){LV.me={kind:'me',text:''};conv.turns.push(LV.me);conv.myTurns++}LV.me.text=(LV.me.text+tx).replace(/\s+/g,' ').trimStart();liveQueueCheck(LV.me,15000);updateLive()}
  const parts=(sc.modelTurn&&sc.modelTurn.parts)||[];
  for(const p of parts)if(p.inlineData&&p.inlineData.data){if(!LV.firstAudio){LV.firstAudio=Date.now();liveLatency()}livePlay(p.inlineData.data)}
  if(sc.outputTranscription&&sc.outputTranscription.text){if(!LV.ai||LV.ai.done){LV.ai={kind:'tutor',text:''};conv.turns.push(LV.ai);if(LV.pendingHe){LV.ai.he=LV.pendingHe;LV.pendingHe=''}}LV.ai.text=(LV.ai.text+sc.outputTranscription.text).replace(/\s+/g,' ').trimStart();updateLive()}
  if(sc.turnComplete){LV.genDone=true;const me=LV.me,ai=LV.ai;if(me)me.done=true;if(ai)ai.done=true;LV.me=null;LV.ai=null;
    if(me&&me.verdict&&me.text!==me.verdictText)liveVerdict(me);
    const willCheck=me&&me.text&&!me.graded&&!me.verdict;if(willCheck&&!me.checking){me.checkedText='';liveQueueCheck(me,800)}
    if(ai&&ai.text&&liveO().he&&!willCheck)liveTranslate(ai);if(!LV.sources.length)liveSet('idle')}}
function liveLatency(){const from=LV.lastVoice||LV.endSent;if(!from)return;const ms=LV.firstAudio-from;LV.lat.push(ms);vlog('live latency',ms+'ms');
  if(LV.lastVoice)TIMES.push({t0:LV.endSent,wait:Math.max(0,LV.endSent-LV.lastVoice),reply:LV.firstAudio,audio:LV.firstAudio,speak:LV.firstAudio,done:LV.firstAudio,mode:'live',v:'gemini-live'});while(TIMES.length>12)TIMES.shift()}
/* ---- her voice ---- */
function liveOut(){if(!LV.out){const AC=window.AudioContext||window.webkitAudioContext;LV.out=new AC({sampleRate:24000})}if(LV.out.state!=='running')LV.out.resume().catch(()=>{});return LV.out}
function livePlay(b64){let ctx;try{ctx=liveOut()}catch(e){return}const bin=atob(b64);const n=bin.length>>1;const buf=ctx.createBuffer(1,n,24000);const ch=buf.getChannelData(0);
  for(let i=0;i<n;i++){let v=bin.charCodeAt(i*2)|(bin.charCodeAt(i*2+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}
  const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);const t=Math.max(ctx.currentTime+.03,LV.playAt);s.start(t);LV.playAt=t+buf.duration;LV.sources.push(s);
  if(LV.state!=='ai')liveSet('ai');try{MY&&MY.flap&&MY.flap(true)}catch{}
  s.onended=()=>{if(!LV)return;LV.sources=LV.sources.filter(x=>x!==s);if(!LV.sources.length){try{MY&&MY.flap&&MY.flap(false)}catch{}if(LV.genDone&&LV.state==='ai')liveSet('idle')}}}
function liveHush(){if(!LV)return;LV.sources.forEach(s=>{try{s.stop()}catch{}});LV.sources=[];LV.playAt=0;try{MY&&MY.flap&&MY.flap(false)}catch{}}
/* ---- the mic and the turn ---- */
async function liveMic(){if(!LV||LV.mic)return;
  try{LV.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){micHelp('denied');return liveFail('mic')}
  const AC=window.AudioContext||window.webkitAudioContext;LV.in=new AC();
  const code=`class P extends AudioWorkletProcessor{constructor(){super();this.r=sampleRate/16000;this.acc=[];this.pos=0;this.e=0;this.k=0}
    process(i){const x=i[0]&&i[0][0];if(!x)return true;for(let k=0;k<x.length;k++)this.e+=x[k]*x[k];this.k+=x.length;
      for(;this.pos<x.length;this.pos+=this.r)this.acc.push(x[Math.floor(this.pos)]);this.pos-=x.length;
      if(this.acc.length>=640){const o=new Int16Array(this.acc.length);for(let k=0;k<o.length;k++){const v=Math.max(-1,Math.min(1,this.acc[k]));o[k]=v<0?v*32768:v*32767}
        this.port.postMessage({pcm:o.buffer,rms:Math.sqrt(this.e/this.k),ms:o.length/16},[o.buffer]);this.acc=[];this.e=0;this.k=0}return true}}
    registerProcessor('ts-live',P);`;
  try{await LV.in.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'text/javascript'})))}catch(e){return liveFail('audio')}
  LV.node=new AudioWorkletNode(LV.in,'ts-live');LV.in.createMediaStreamSource(LV.mic).connect(LV.node);LV.floor=null;
  LV.node.port.onmessage=e=>liveFrame(e.data)}
function b64of(buf){let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)}
function liveSend(o){if(LV&&LV.ws&&LV.ws.readyState===1)LV.ws.send(JSON.stringify(o))}
function liveAudio(pcm){liveSend({realtimeInput:{audio:{data:b64of(pcm),mimeType:'audio/pcm;rate=16000'}}})}
function liveFrame({pcm,rms,ms}){if(!LV||!LV.ws||LV.ws.readyState!==1||LV.state==='connecting'||LV.state==='error')return;
  LV.floor=LV.floor===null?rms:Math.min(rms,LV.floor+(rms-LV.floor)*.004);
  const loud=!LV.muted&&rms>Math.max(.02,LV.floor*3.5);const now=Date.now();
  const m=$('lcMic');if(m)m.classList.toggle('hear',loud);
  /* keep the last ~0.4 s, so the start of a sentence is not cut off */
  LV.pre.push(pcm);if(LV.pre.length>10)LV.pre.shift();
  LV.speechMs=loud?LV.speechMs+ms:Math.max(0,LV.speechMs-ms*2);
  if(LV.state==='ai'&&!LV.sources.length&&LV.endSent&&!LV.firstAudio&&now-LV.endSent>10000){LV.endSent=0;liveSet('idle');liveStatus('לא הגיעה תשובה. אפשר לדבר שוב')}
  if(LV.muted)return;
  if(LV.state==='ai'){/* she is talking: only clear speech of about half a second stops her */
    if(liveO().barge&&LV.speechMs>=500){liveHush();LV.barged=true;liveOpen(now)}return}
  if(LV.state==='idle'){if(LV.speechMs>=200)liveOpen(now);return}
  /* the learner's turn is open */
  liveAudio(pcm);if(loud){LV.lastVoice=now;if(LV.state==='wait')liveSet('user');LV.check=null;LV.checkFor='';return}
  const sil=now-LV.lastVoice,O=liveO(),txt=LV.utt.trim();
  if(sil>=250&&txt&&LV.checkFor!==txt){LV.checkFor=txt;LV.check='pending';liveComplete(txt).then(v=>{if(LV&&LV.checkFor===txt)LV.check=v})}
  /* a finished sentence is answered after a short pause; beginners get a little longer */
  if(sil<(liveBeg()?750:550))return;
  if(!txt){if(sil>=(liveBeg()?1600:1100))liveClose(false);return}
  if(LV.check==='complete')return liveClose(false);if(LV.check==='unknown'&&sil<1100)return;
  if(LV.check==='incomplete'){if(LV.state!=='wait')liveSet('wait');if(sil>=O.think*1000)liveClose(true);return}
  if(sil>=1100)liveClose(false)}
function liveOpen(now){if(LV.me&&LV.me.text){LV.me.done=true;LV.me=null}LV.utt='';LV.check=null;LV.checkFor='';LV.heardInTurn=false;LV.lastVoice=now;LV.turnStart=now;liveSend({realtimeInput:{activityStart:{}}});LV.pre.forEach(liveAudio);LV.pre=[];liveSet('user')}
function liveClose(stuck){const txt=LV.utt.trim();
  if(stuck)liveSend({realtimeInput:{text:'(The learner stopped in the middle of a sentence'+(txt?': "'+txt+'"':'')+'. They may be stuck. In a few words, gently give only the first two or three words they could start with (for example: Start with: I went…), or the one word they may need, and let them finish the sentence themselves.)'}});
  else if(LV.barged&&!txt)liveSend({realtimeInput:{text:'(If you heard only noise and no words from the learner, continue exactly what you were saying before, from where you stopped.)'}});
  LV.barged=false;LV.endSent=Date.now();LV.firstAudio=0;LV.genDone=false;liveSend({realtimeInput:{activityEnd:{}}});liveSet('ai')}
/* the light model allows 15 requests a minute on a free key; the live call keeps a few for the line checks */
const LITE=[];let liteCool=0;function liteOk(kind,room){const now=Date.now();while(LITE.length&&now-LITE[0].t>6e4)LITE.shift();if(now<liteCool)return false;return LITE.length<(room||12)}
const LIVE_REQ={n:0,k:{}};function liteUse(kind){LITE.push({t:Date.now(),kind});LIVE_REQ.n++;LIVE_REQ.k[kind]=(LIVE_REQ.k[kind]||0)+1}
function liteHit(e,kind){if(e&&e.code==='rate_limited'){liteCool=Date.now()+(e.per==='day'?36e5:Math.max(8000,e.retryMs||15000));liveDiag(kind+' '+(e.per==='day'?'daily limit':e.per==='minute'?'per-minute limit':'limit'),e.detail)}}
async function liteCall(kind,prompt,ms,maxOut){liteUse(kind);try{return await geminiCall('gemini-3.5-flash-lite',[{role:'user',content:prompt}],true,true,ms,{fast:true,maxOut})}catch(e){liteHit(e,kind);throw e}}
/* does this sound like a finished sentence? A quick rule first, then a tiny model check */
const LIVE_OPEN_END=/\b(and|but|because|so|or|to|the|a|an|of|in|on|at|with|for|from|my|your|his|her|our|their|i|we|they|he|she|it's|is|am|are|was|were|will|would|can|could|should|want|wanted|going|gonna|um+|uh+|er+|hmm+|like|that|when|if|then|than|very|really|about|also|i'm|i've|there|this|these|some)\s*[,.…]*$/i;
async function liveComplete(text){const t=text.trim();if(!t)return 'incomplete';if(/(\.\.\.|…|,)\s*$/.test(t)||LIVE_OPEN_END.test(t))return 'incomplete';
  if(t.split(/\s+/).length<=2&&!/[.?!]$/.test(t)&&!/^(yes|no|yeah|yep|nope|ok|okay|sure|thanks|thank you|hi|hello|bye|maybe|right|exactly|really|fine|good|great)\b/i.test(t))return 'incomplete';
  if(sampleFn||!liteOk('turn end',9))return 'unknown';
  try{const out=await liteCall('turn end','A Hebrew-speaking English learner is talking in a voice call. Speech recognition so far: "'+t.slice(-300)+'". Did they finish what they wanted to say, or did they stop in the middle of a sentence or thought? Answer ONLY with JSON: {"complete":true} or {"complete":false}',1200,20);
    return out&&out.complete===false?'incomplete':'complete'}catch(e){return 'complete'}}
/* ---- corrections, notebook and Hebrew, in the background ---- */
function liveLastTutor(before){const i=conv.turns.indexOf(before);for(let k=(i<0?conv.turns.length:i)-1;k>=0;k--)if(conv.turns[k].kind==='tutor'&&conv.turns[k].text)return conv.turns[k].text;return ''}
/* each line of the learner is checked once her answer is in, so the screen matches what she said aloud;
   checks run side by side (one slow check never holds up the next), a check that takes too long shows "?" and is tried again */
/* kept on the device across reloads, so the exact reason Google gave can be seen later in Settings (never holds a key) */
const LIVE_DIAG=(()=>{try{return JSON.parse(localStorage.getItem('ts-live-diag')||'[]').slice(-20)}catch{return []}})();
function liveDiag(what,why){LIVE_DIAG.push({t:new Date().toLocaleString('he-IL',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}),what,why:String(why||'').replace(/key=[^&\s]+/gi,'key=…').slice(0,160)});while(LIVE_DIAG.length>20)LIVE_DIAG.shift();try{localStorage.setItem('ts-live-diag',JSON.stringify(LIVE_DIAG))}catch{}vlog('live '+what,why)}
function liveQueueCheck(me,wait){if(!me||!me.text||me.checkedText===me.text)return;clearTimeout(me.qT);me.qT=setTimeout(()=>liveCheckMe(me),wait)}
function liveReplyTurn(me){const i=conv.turns.indexOf(me);for(let k=i+1;k<conv.turns.length;k++){const t=conv.turns[k];if(t.kind==='me')break;if(t.kind==='tutor'&&t.text)return t}return null}
const liveCheckPrompt=(prev,text,reply,he)=>`${learnerCtx()} In a live voice call the teacher said: "${prev}". The learner answered (speech transcript: ignore punctuation, capital letters and digits written as numbers): "${text}".${reply?` The teacher then replied: "${reply}". If that reply corrects the learner (for example "we say…", "instead of…", "you can say…"), your correction must agree with it.`:''}
Is the learner's answer natural, correct English? Look at grammar and at words used in the wrong way (for example "goes good" for "is going well", "I am agree", "make a party"). Ignore small speech-recognition slips and names. If there is a clear mistake, give {"original": their sentence, "corrected": one natural corrected sentence that fixes every clear mistake and changes as few words as possible, "explain_he": one short, kind Hebrew sentence about the main fix}. If it was correct and something in it was worth praising, give "praise_he": one short specific Hebrew note, else null.
${he?`Also translate the teacher's reply into natural, simple Hebrew as "he".`:''}
Answer ONLY with JSON: {"correction":null or {...},"praise_he":null or "..."${he?',"he":"..."':''}}`;
const LIVE_FILLER=/^(yes|yeah|yep|no|nope|ok|okay|sure|thanks|thank you|hi|hello|bye|maybe|right|exactly|really|fine|good|great|cool|wow|hmm+|um+|uh+|mhm|of course|i see|me too|not really|i don'?t know)[.!?,]*$/i;
async function liveCheckMe(me,attempt=0){const text=me.text.trim();if(!text||me.checkedText===me.text||me.verdict)return;
  if(LIVE_FILLER.test(text)){me.checkedText=me.text;liveApply(me,text,{correction:null,filler:1});liveHeAfter(me);return}const mine=me.text;me.checkedText=mine;me.checking=true;
  const rep=liveReplyTurn(me),wantHe=!!(rep&&rep.done&&!rep.he&&liveO().he);if(wantHe)rep.heBy='check';
  const prompt=liveCheckPrompt(liveLastTutor(me),text,rep?rep.text:'',wantHe);
  const timeout=ms=>new Promise((_,rej)=>setTimeout(()=>rej({code:'timeout',detail:'check took over '+ms/1000+'s'}),ms));
  try{let r;
    /* the light model answers fast and has its own free quota; the usual model is the fallback */
    try{if(sampleFn)throw {code:'sample'};if(!liteOk('check',14))throw {code:'rate_limited',per:'minute',detail:'held back: 15 requests a minute on a free key',local:1};r=await Promise.race([liteCall('check',prompt,8000,wantHe?600:400),timeout(9000)])}
    catch(e1){if(e1&&e1.code==='rate_limited'&&groqReady()){r=await Promise.race([groqAsk(prompt,{fast:true,limit:8000,maxOut:wantHe?600:400}),timeout(9000)]);liveDiag('check by Groq',e1.detail||'light model limit')}else{
      if(e1&&e1.code==='rate_limited'&&e1.per!=='day')throw e1;if(!(e1&&e1.code==='sample'))liveDiag('check light',e1&&(e1.code+(e1.detail?': '+e1.detail:'')));r=await Promise.race([ask(prompt,{fast:true,limit:8000,maxOut:wantHe?600:400,maxModels:1}),timeout(10000)])}}
    if(!conv||conv.mode!=='live'||me.text!==mine){me.checking=false;return}
    if(wantHe&&r&&r.he&&!rep.he)rep.he=String(r.he);if(rep&&rep.heBy==='check')delete rep.heBy;liveApply(me,text,r);liveHeAfter(me)}
  catch(e){return liveCheckFail(me,e,mine,attempt,wantHe,rep)}}
function liveApply(me,text,r){
    const was=!!me.fix;delete me.fix;delete me.diff;delete me.target;delete me.praise;delete me.checkFail;const c=r&&r.correction;
    if(c&&c.corrected){const fix={original:c.original||text,corrected:c.corrected,native:c.corrected,explain_he:c.explain_he||''};const tg=fullTarget(text,fix)||String(c.corrected);const dd=diffWords(text,tg);
      if(dd&&dd.changed){me.fix=fix;me.diff=dd;me.target=tg;if(!was){conv.fixes++;skill('gram',40);
        Mistakes.save(prof.id,{id:uid(),original:fix.original,corrected:fix.corrected,explain_he:fix.explain_he,box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}}}
    if(!me.fix){if(!(r&&r.filler))skill('gram',90);if(r&&r.praise_he)me.praise=String(r.praise_he).slice(0,120)}
    me.graded=true;me.checking=false;updateLive()}
function liveCheckFail(me,e,mine,attempt,wantHe,rep){{const why=e&&(e.code+(e.detail?': '+e.detail:''))||e&&e.message||String(e);if(me.text!==mine){me.checking=false;return}
    if(wantHe&&rep&&rep.heBy==='check')delete rep.heBy;
    me.checking=false;me.checkFail=e&&e.code==='rate_limited'?quotaShort(e):why;if(!(e&&e.local))liveDiag('check failed',why);updateLive();liveHeAfter(me);
    /* one more try in the background; the "?" turns into ✓ or ✗ if it works */
    const minute=e&&e.code==='rate_limited'&&e.per!=='day';if((attempt<1||minute&&attempt<3)&&conv&&conv.mode==='live')setTimeout(()=>{if(me.text===mine&&!me.graded){me.checkedText='';liveCheckMe(me,attempt+1)}},minute?Math.max(liteCool-Date.now(),e.retryMs||0,10000):3000)}}
function liveHeAfter(me){const rr=conv&&liveReplyTurn(me);if(rr&&rr.done&&!rr.he&&!rr.heBy&&liveO().he)liveTranslate(rr)}
function quotaShort(e){return e.per==='day'?'נגמרה המכסה היומית החינמית':'יותר מדי בקשות בדקה. אנסה שוב עוד רגע'}
async function liveTranslate(ai){if(ai.he||ai.heBy)return;ai.heBy='alone';try{const pr=`Translate this spoken English line into natural, simple Hebrew: "${ai.text}". Answer ONLY with JSON: {"he":"..."}`;
    const r=sampleFn?await ask(pr,{fast:true,limit:12000,maxOut:300,maxModels:1}):liteOk('translate',11)?await liteCall('translate',pr,8000,300):null;
    if(r&&r.he){ai.he=String(r.he);updateLive()}}catch(e){}delete ai.heBy}
function liveStop(){if(!LV)return;LV.closing=true;try{LV.ws&&LV.ws.close(1000)}catch{}liveHush();try{LV.node&&LV.node.disconnect()}catch{}try{LV.mic&&LV.mic.getTracks().forEach(t=>t.stop())}catch{}
  try{LV.in&&LV.in.close()}catch{}try{LV.out&&LV.out.close()}catch{}document.body.classList.remove('vc-on');LV=null}
function liveEnd(){const lat=LV?LV.lat:[];liveStop();camStop();if(lat.length)vlog('live median',[...lat].sort((a,b)=>a-b)[lat.length>>1]+'ms');endConv()}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&LV&&!LV.muted){LV.muted=true;liveSet(LV.state)}});
function updateVideo(){
  const en=$('vcEn');if(!en)return;
  const lastT=[...conv.turns].reverse().find(t=>t.kind==='tutor'),lastM=[...conv.turns].reverse().find(t=>t.kind==='me'),typing=conv.turns.some(t=>t.kind==='typing'),err=[...conv.turns].reverse().find(t=>t.kind==='error');
  const hideT=conv.mode==='call'&&!conv.showText;
  en.replaceChildren(typing?typingDots():hideT&&lastT?el('button',{class:'ghost small','data-noic':'1',onclick:()=>{conv.showText=true;updateVideo()}},'👀 להציג את מה שנאמר'):document.createTextNode(lastT?lastT.text:''));if(lastT&&lastT.corr&&!typing&&!hideT)en.replaceChildren(document.createTextNode(lastT.text.slice(0,lastT.text.length-lastT.target.length)));
  $('vcHe').textContent=lastT&&lastT.he?lastT.he:'';
  if(lastM){const d=lastM.diff&&lastM.diff.changed?lastM.diff:null;const soft=lastM.fix&&lastM.fix.soft;$('vcMe').replaceChildren(lastM.retryOk||(lastM.graded&&!lastM.fix&&!lastM.he&&conv.mode!=='placement')?el('span',{class:'mbadge ok',text:'✓'}):d?el('span',{class:'mbadge '+(soft?'soft':'no'),text:soft?'💡':'✗'}):'',el('span',{text:'את/ה: '}),lastM.retryOk?okView(lastM,true):d?marked(d.said,'bad',soft?'soft':'bad',true):el('bdi',{text:lastM.text}),
    lastM.heardFix?el('div',{class:'small heard-fix'},'🎧 נשמע ',el('bdi',{dir:'ltr',text:'"'+lastM.heardFix.heard+'"'}),', הבנתי ',el('bdi',{dir:'ltr',text:'"'+lastM.heardFix.meant+'"'})):'',
    lastM.praise?el('div',{class:'small praise-note',text:'👍 '+lastM.praise}):'',
    lastM.note&&lastM.fix?el('div',{class:'small fix-note'},el('span',{text:lastM.fix.small?'✏️ ':'💡 '}),el('bdi',{dir:'ltr',text:lastM.target||lastM.fix.corrected}),lastM.fix.explain_he?el('div',{text:lastM.fix.explain_he}):null):'',
    !lastM.he&&!lastM.retryOk&&!lastM.retryTry&&conv.mode!=='placement'&&!typing?el('button',{class:'ghost small fixstt','data-noic':'1','aria-label':'לתקן את מה שנכתב',onclick:()=>{stopSay();if(listening)cancelListening();editMine(lastM,$('vcMe'))}},'✏️ לא מה שאמרתי?'):'')}
  const fx=$('vcFix');fx.replaceChildren();
  const stk=conv.turns[conv.turns.length-1];if(stk&&stk.kind==='stuck'&&!typing){fx.append(stuckView(stk));return}
  if(lastT&&lastT.guide&&!typing)fx.append(el('div',{class:'fix vc-fix guide-he',dir:'rtl'},el('b',{text:'🇮🇱 '}),el('span',{text:lastT.guide})));
  const br=[...conv.turns].reverse().find(t=>t.kind==='bridge');if(br&&br.state!=='ok'&&br.state!=='moved'&&!typing){fx.append(bridgeView(br));return}
  if(err)fx.append(el('div',{class:'card'},el('p',{class:'err',style:'margin:0 0 8px',text:err.text}),err.retry&&el('button',{class:'primary',onclick:()=>{conv.turns=conv.turns.filter(x=>x!==err);err.retry()}},'לנסות שוב')));
  else if(lastM&&lastM.retryOk&&!typing)fx.append(el('div',{class:'fix vc-fix ok',text:'✓ נכון! ממשיכים בשיחה'}));
  else if(lastT&&lastT.stretch&&!typing&&!(lastM&&conv.turns.indexOf(lastM)>conv.turns.indexOf(lastT)))fx.append(el('div',{class:'fix vc-fix stretch'},el('b',{text:'💡 תגידו קצת יותר: '}),el('span',{text:lastT.stretch})));
  else if(conv.pending&&conv.pending.type==='retry'&&!typing){const P=conv.pending,tw=P.turn,tg=(tw.diff||diffWords('',P.target)).target;
    const nat=tw.fix&&!tw.fix.soft&&tw.fix.native&&norm(tw.fix.native)!==norm(P.target)?tw.fix.native:'';
    fx.append(el('div',{class:'fix vc-fix'},el('div',{class:'small corr-lab',text:tw.fix&&tw.fix.soft?'💬 ככה דוברי אנגלית אומרים:':'✏️ המשפט הנכון:'}),marked(tg,'isNew','add'),nat&&el('div',{class:'small ltr',style:'margin-top:4px',text:'Like a native: '+nat}),el('div',{class:'small',text:(tw.fix&&tw.fix.explain_he)||''}),retryNote(tw)))}
}
function famCodeBox(){
  const code=el('input',{type:'password',id:'famCode',autocomplete:'off',value:settings.famCode||'',placeholder:'הקוד שבחרתם',dir:'auto'});
  const cst=el('p',{class:'small',role:'status','aria-live':'polite'});
  const saveCode=el('button',{class:'ghost small','data-noic':'1',onclick:async()=>{settings.famCode=code.value.trim();saveSettings();modelsMan=undefined;
    if(!settings.famCode){cst.textContent='הקוד נמחק מהמכשיר';return}
    const man=await modelsInfo();liveFrom(man);const locked=LIVE.filter(c=>liveEntry(man,c.id));if(!locked.length){cst.textContent='✓ הקוד נשמר במכשיר. הדמויות הנעולות עוד לא עלו לאתר.';return}
    const ok=[],bad=[],net=[];
    for(const c of locked){const nm=c.he||c.n;cst.textContent='פותח את '+nm+'…';const rec=await MayaStore.get(c.id);if(rec&&rec.src==='lock')await MayaStore.del(c.id);
      try{await mayaBlob(c.id);ok.push(nm)}catch(e){(e&&e.code==='badcode'?bad:net).push(nm)}}
    cst.textContent=bad.length===locked.length?'הקוד הזה לא פותח את הדמויות. כדאי לבדוק אותו ולנסות שוב.':
      (ok.length?'✓ הקוד נכון. מוכנים לשיחת וידאו: '+ok.join(', ')+'.':'')+(bad.length?' הקוד לא פותח את: '+bad.join(', ')+'.':'')+(net.length?' לא הצלחתי להוריד את: '+net.join(', ')+'. כדאי לבדוק את החיבור.':'')}},'💾 שמירת הקוד');
  /* once: make the family lock, so new teachers can be locked for this family without the code */
  const fst=el('p',{class:'small',role:'status','aria-live':'polite'});const fout=el('div');
  const mk=el('button',{class:'ghost small','data-noic':'1',onclick:async()=>{const c=(code.value||'').trim()||settings.famCode;if(!c){fst.textContent='קודם מקלידים את קוד המשפחה ושומרים';return}
    fst.textContent='מכין…';try{const L=await import('./lock.js?v='+VERSION);const line=await L.famSetup(c);
      const ta=el('textarea',{readonly:'',dir:'ltr',rows:'4',style:'width:100%;font-size:12px;margin-top:6px'});ta.value=line;
      const cp=el('button',{class:'ghost small','data-noic':'1',onclick:async()=>{try{await navigator.clipboard.writeText(line);fst.textContent='✓ הועתק. אפשר להדביק אותו בצ׳אט עם Claude.'}catch{ta.select();fst.textContent='אפשר לסמן ולהעתיק את השורה'}}},'📋 העתקה');
      const sh=navigator.share?el('button',{class:'ghost small','data-noic':'1',onclick:()=>navigator.share({text:line}).catch(()=>{})},'📤 שיתוף'):null;
      fout.replaceChildren(ta,el('div',{class:'row',style:'gap:8px;margin-top:6px'},cp,sh));
      fst.textContent='זו שורת המנעול של המשפחה. היא נעולה בקוד שלכם, ואין בה את הקוד. מעתיקים ושולחים אותה ל־Claude פעם אחת.'}catch(e){fst.textContent='לא הצלחתי להכין את המנעול במכשיר הזה'}}},'🔐 הכנת מנעול לדמויות חדשות');
  return el('div',{class:'card maya-set'},el('p',{class:'small',text:'קוד אחד לכל הדמויות הנעולות ולכל הפרופילים במכשיר הזה. מקלידים אותו פעם אחת, והוא נשמר רק כאן.'}),
    el('label',{for:'famCode',class:'small',style:'display:block;font-weight:700;margin-top:6px'},'🔑 קוד המשפחה'),el('div',{class:'row',style:'gap:8px;align-items:center'},code,saveCode),cst,
    el('hr',{style:'border:0;border-top:1px solid var(--line,#ddd);margin:12px 0'}),
    el('p',{class:'small',text:'פעם אחת: כדי ש־Claude יוכל לנעול לבד מורים חדשים, בלי לדעת את הקוד.'}),mk,fst,fout)}
function mayaRow(){const st=el('span',{class:'small',text:'בודק…'});
  const box=el('div',{class:'card maya-set'},el('b',{text:'מאיה ✨ · דמות פיילוט'}),el('p',{class:'small',text:'דמות תלת־ממד חיה עם קול AI של Gemini, בשיחת וידאו.'}),
    el('button',{class:'ghost small','data-noic':'1',style:'margin:6px 0',onclick:()=>settingsScreen('famcode')},'🔑 קוד המשפחה נמצא בהגדרות הכלליות'),st,
  el('div',{class:'row',style:'gap:8px;flex-wrap:wrap;margin-top:8px'},(()=>{const inp=el('input',{type:'file',accept:'.glb,model/gltf-binary',class:'maya-file',id:'mayaFile','aria-label':'קובץ הדמות של מאיה'});const lab=el('label',{class:'ghost small btnlike',for:'mayaFile'},'📂 לטעון או להחליף את קובץ הדמות',inp);const arm=()=>pickMayaFile(inp).then(ok=>{if(ok)upd();arm()});arm();return lab})(),el('button',{class:'ghost small','data-noic':'1',onclick:async()=>{await MayaStore.del();mayaHas=false;upd()}},'🗑️ להסיר')));
  const upd=()=>MayaStore.get().then(r=>{st.textContent=r?(r.src==='lock'?'✓ מאיה נפתחה עם קוד המשפחה ונשמרה במכשיר':'✓ קובץ הדמות שמור ('+(r.size/1048576).toFixed(1)+'MB)'):'מאיה עוד לא נפתחה במכשיר הזה'});upd();return box}
/* a live teacher's card shows a still of the real 3D face, taken on this device during the first call */
async function livePicBlob(c){const man=await modelsInfo();const e=liveEntry(man,c.id),pic=e&&e.pic;const rec=await MayaStore.get('pic-'+c.id);
  if(rec&&rec.blob&&(!pic||rec.v===pic.v))return rec.blob;
  if(!pic||!settings.famCode||!man.fam)return rec?rec.blob:null;
  const r=await fetch('./'+pic.file+'?v='+pic.v,{cache:'no-store'});if(!r.ok)return rec?rec.blob:null;
  const L=await import('./lock.js?v='+VERSION);const b=new Blob([await L.open(await r.arrayBuffer(),settings.famCode,man.fam)],{type:'image/jpeg'});
  try{await MayaStore.put(b,{src:'pic',v:pic.v},'pic-'+c.id)}catch{}return b}
function livePic(c){PICFOR.set(c.av,c.id);return avatar(c.av,'sm')}
const replacedByLive=c=>liveFor().some(l=>l.id!=='maya'&&(l.replaces===c.id||l.id===c.id||String(l.n).toLowerCase()===String(c.n).toLowerCase()));
function pickCast(){
  shell({title:'שיחת וידאו',back:()=>goTab(fromTab()),mode:'none'});
  const age=prof&&prof.age;const kidP=ageGroup(age)==='kid';let list=CAST.filter(c=>!replacedByLive(c)&&(kidP?(c.kid||c.teen):!c.kid));
  if(ageGroup(age)==='kid')list.sort((a,b)=>(b.kid?2:b.teen?1:0)-(a.kid?2:a.teen?1:0));
  show([el('p',{class:'wiz-sub',text:'בוחרים עם מי לדבר. כל דמות מדברת אחרת ומספרת על החיים שלה.'}),
    el('div',{class:'cast'},(liveFor().map(c=>el('button',{class:'cast-card maya-card','data-noic':'1',onclick:()=>startLive(c)},livePic(c),el('b',{text:c.n+' ✨'}),el('small',{text:c.role||'מורה לאנגלית'}),el('small',{class:'live-tag',text:'✨ תלת־ממד חי'}),el('span',{class:'acc',text:{us:'🇺🇸',gb:'🇬🇧',au:'🇦🇺'}[c.acc]||'🇺🇸'})))).concat(list.map(c=>el('button',{class:'cast-card','data-noic':'1',onclick:()=>startConv('video',{char:c})},avatar(c.av,'sm'),el('b',{text:c.n}),el('small',{text:c.role}),el('span',{class:'acc',text:{us:'🇺🇸',gb:'🇬🇧',au:'🇦🇺'}[c.acc]})))).concat(CHARS.filter(c=>kidP?(c.ages&&c.ages.includes('kid')||['maya','luis'].includes(c.id)):(!c.ages||c.ages.includes(ageGroup(age)))).map(c=>el('button',{class:'cast-card','data-noic':'1',onclick:()=>startConv('character',{char:c})},avatar(c.av,'sm'),el('b',{text:c.t.split(',')[0]}),el('small',{text:(c.t.split(',')[1]||'דמות').trim()})))))]);
}
function scrollDown(){requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight))}
function renderTurn(t){
  const hide=conv.mode==='call'&&!conv.showText;
  if(t.kind==='tutor'&&t.corr){const P=conv.pending,d=diffWords('',t.target);const tw=P&&P.ct===t?P.turn:[...conv.turns].reverse().find(x=>x.kind==='me'&&x.fix===t.fix);
    const tg=tw&&tw.diff?tw.diff.target:d.target;
    return el('div',{class:'msg tutor corr'},el('div',{class:'small corr-lab',text:t.soft?'💬 ככה דוברי אנגלית אומרים:':'✏️ המשפט הנכון:'}),marked(tg,'isNew','add'),
      t.fix&&t.fix.native&&norm(t.fix.native)!==norm(t.target)&&el('div',{class:'small ltr',style:'margin-top:4px',text:'Like a native: '+t.fix.native}),
      t.fix&&t.fix.explain_he&&el('div',{class:'small',style:'margin-top:6px',text:t.fix.explain_he}),
      el('div',{class:'tools'},el('button',{onclick:()=>say(t.target)},icon('vol'),'להשמיע'),el('button',{onclick:()=>say(t.target,.75)},icon('slow'),'לאט')),
      tw&&retryNote(tw))}
  if(t.kind==='tutor'){
    if(hide)return el('div',{class:'msg tutor'},el('div',{class:'row'},icon('vol'),el('span',{class:'small muted',text:'נאמר בקול'}),el('button',{class:'outline',style:'min-height:36px;padding:4px 10px',onclick:()=>say(t.text)},'שוב')));
    return el('div',{class:'msg tutor'},
      t.help_en&&el('div',{class:'panel',style:'margin:0 0 8px'},el('div',{class:'en',style:'font-weight:600',text:t.help_en}),t.help_he&&el('div',{class:'small',text:t.help_he})),
      t.guide&&el('div',{class:'panel guide-he',style:'margin:0 0 8px;font-weight:600',dir:'rtl'},'🇮🇱 '+t.guide),
      el('div',{class:'en',text:t.text}),
      t.stretch&&el('div',{class:'stretch'},el('b',{text:'💡 תגידו קצת יותר: '}),el('span',{text:t.stretch})),
      el('div',{class:'tools'},el('button',{onclick:()=>say(t.text)},icon('vol'),'להשמיע'),el('button',{onclick:()=>say(t.text,.8)},icon('slow'),'לאט'),el('button',{onclick:e=>explain(t,e.currentTarget)},'פירוק בעברית'),biOn()&&el('button',{onclick:notUnderstood},'🤔 לא הבנתי')),
      t.panel);
  }
  if(t.kind==='me'){const isLast=!t.he&&!t.retryOk&&!t.retryTry&&conv.mode!=='placement'&&[...conv.turns].reverse().find(x=>x.kind==='me')===t&&!conv.turns.some(x=>x.kind==='typing');
    const badge=conv.mode==='placement'||t.he&&!t.retryTry?null:t.retryOk?el('span',{class:'mbadge ok','aria-label':'נכון',text:'✓'}):(t.diff&&t.diff.changed)?(t.fix&&t.fix.soft?el('span',{class:'mbadge soft','aria-label':'אפשר לומר טבעי יותר',text:'💡'}):el('span',{class:'mbadge no','aria-label':'יש מה לתקן',text:'✗'})):(t.graded&&!t.fix)?el('span',{class:'mbadge ok','aria-label':'נכון',text:'✓'}):null;
    const body=t.retryOk&&!hide?okView(t):t.diff&&t.diff.changed&&!hide?marked(t.diff.said,'bad',t.fix&&t.fix.soft?'soft':'bad'):el('div',{class:'en',text:t.text});
    const hf=t.heardFix&&!hide&&el('div',{class:'small heard-fix'},'🎧 נשמע ',el('bdi',{dir:'ltr',text:'"'+t.heardFix.heard+'"'}),', הבנתי ',el('bdi',{dir:'ltr',text:'"'+t.heardFix.meant+'"'}),t.heardFix.note?el('div',{text:t.heardFix.note}):null);
    const pr=t.praise&&!hide&&el('div',{class:'small praise-note',text:'👍 '+t.praise});
    const fn=t.note&&t.fix&&!hide&&el('div',{class:'small fix-note'},el('span',{text:t.fix.small?'✏️ ':'💡 '}),el('bdi',{dir:'ltr',text:t.target||t.fix.corrected}),t.fix.explain_he?el('div',{text:t.fix.explain_he}):null);
    const bub=el('div',{class:'msg me'},badge,body,fn,pr,hf,isLast&&!hide&&el('button',{class:'ghost small fixstt','data-noic':'1','aria-label':'לתקן את מה שנכתב',onclick:()=>editMine(t,bub)},'✏️ לא מה שאמרתי?'));
    if(t.stretched&&!hide)return el('div',{style:'display:contents'},bub,el('div',{class:'small corr-ok',text:'👏 יופי, תשובה מלאה יותר'}));
    return bub}
  if(t.kind==='bridge')return bridgeView(t);
  if(t.kind==='stuck')return faceOn()?null:stuckView(t);
  if(t.kind==='typing')return el('div',{class:'msg tutor'},typingDots(),t.search?el('span',{class:'small muted',text:' 🔎 מחפשת באינטרנט…'}):null);
  if(t.kind==='error')return el('div',{class:'card'},el('p',{class:'err',style:'margin:0 0 8px',text:t.text}),t.retry&&el('button',{class:'primary',onclick:()=>{conv.turns=conv.turns.filter(x=>x!==t);t.retry()}},'לנסות שוב'));
  return null;
}
function editMine(t,bub){
  const inp=el('input',{dir:'ltr',value:t.text,'aria-label':'מה אמרת באמת',style:'flex:1;min-width:0'});
  const f=el('form',{class:'row',style:'gap:6px',onsubmit:e=>{e.preventDefault();const v=inp.value.trim();if(!v||v===t.text){repaint();return}
    stopSay();const i=conv.turns.indexOf(t);conv.turns=conv.turns.slice(0,i+1);t.text=v;delete t.fix;delete t.heardFix;delete t.diff;t.graded=false;conv.pending=null;
    if(conv.history.length>=2&&conv.history[conv.history.length-1].role==='assistant')conv.history.splice(-2,2);
    repaint();tutorTurn(v+' (The learner fixed what speech recognition wrote: this is what they really said.)')}},inp,el('button',{class:'primary',type:'submit'},'שליחה'),el('button',{class:'outline',type:'button',onclick:()=>repaint()},'ביטול'));
  bub.replaceChildren(el('div',{class:'small',text:'כתבו מה אמרתם באמת, והמורה תענה מחדש:'}),f);inp.focus();
}
function repaint(){if(!conv)return;if(conv.mode==='live'){updateLive();return}const c=$('chat');if(c)c.replaceChildren(...conv.turns.map(renderTurn).filter(Boolean));if(faceOn()){updateVideo();return}if(c)scrollDown()}
/* a question about something current: the teacher said "let me check", now she looks it up and answers briefly */
let searchOff=0;
function searchOn(){return !!(conv&&!isKid()&&conv.mode!=='placement'&&settings.key&&!sampleFn&&!(searchOff>Date.now()))}
async function tutorSearch(q,userText){const typing={kind:'typing',search:true};conv.turns.push(typing);repaint();setAv('thinking');
  const lvl=prof.level||'A2';const role=(conv.mode==='video'&&conv.char?conv.char.d:TUTOR.d)||'a friendly English teacher';
  const base=`You are ${role}, in a spoken English practice conversation with a Hebrew-speaking learner at ${lvl} level. They asked: "${userText}".`;
  let text='',searched=true;
  try{text=await ask(`${base} Look it up with Google Search ("${q}"). Answer in one or two short spoken sentences at ${lvl} level, with the facts only (no links, no lists, no markdown), then ask one short question that keeps them talking in English about this topic. Plain text only.`,{json:false,fast:true,search:true,limit:20000,firstMs:12000,maxOut:300,maxModels:1})}
  catch(e){searched=false;vlog('search off',e&&(e.code||e.detail)||e);if(e&&['no_access','bad_request','no_search','rate_limited','blocked'].includes(e.code))searchOff=Date.now()+(e.code==='rate_limited'?36e5:864e5);
    try{text=await ask(`${base} You cannot look it up right now. Say so in a few words, then answer from what you know, starting with "As far as I know", in one or two short spoken sentences at ${lvl} level, and ask one short question to keep them talking about this topic. Plain text only.`,{json:false,fast:true,limit:15000,maxOut:200,maxModels:2})}catch(e2){text=''}}
  conv.turns=conv.turns.filter(t=>t!==typing);text=String(text||'').replace(/[*_#`]/g,'').replace(/\s+/g,' ').trim();
  if(!text){setAv('idle');repaint();return}
  const turn={kind:'tutor',text,he:'',searched};conv.turns.push(turn);conv.history.push({role:'user',content:'(The app '+(searched?'searched the web for: '+q:'could not search the web')+')'},{role:'assistant',content:JSON.stringify({reply:text})});
  repaint();setAv('idle');resumeSave();await say(text)}
async function tutorTurn(userText){
  const typing={kind:'typing'};conv.turns.push(typing);repaint();setAv('thinking');
  const intro=tutorPrompt();
  let heardNote='';if(lastHeard&&lastHeard.text&&userText.startsWith(lastHeard.text)&&lastHeard.alts&&lastHeard.alts.length)heardNote=' (Speech recognition also heard: '+lastHeard.alts.map(a=>'"'+a+'"').join(' or ')+')';lastHeard=null;
  const lt0=[...conv.turns].reverse().find(t=>t.kind==='tutor'&&t!==typing);const extraNote=(conv.noteNext||'')+(lt0&&lt0.stretch?' (You just asked them to say more: do not ask for more again now.)':'');conv.noteNext='';const userMsg={role:'user',content:(conv.history.length?'Learner: ':'(The session starts.) ')+userText+heardNote+extraNote};
  const hist=conv.history.length>28?conv.history.slice(-28):conv.history;
  const msgs=[...hist,userMsg].map((m,i)=>i===0?{role:'user',content:intro+(hist.length<conv.history.length?'\n(Earlier parts of this conversation are left out; the learner\'s details you need are above.)':'')+'\n\n'+m.content}:m);
  try{
    let pre=false,preHe=false,early=null;TT=TT||{};TT.t0=Date.now();const onPartial=acc=>{ttMark('first');if(!preHe&&gUse(liveCh)){const h=/"guide_he"\s*:\s*"((?:[^"\\]|\\.)+)"/.exec(acc);if(h){preHe=true;try{gPrefetch(JSON.parse('"'+h[1]+'"'),true)}catch{}}}if(pre)return;const m=/"reply"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(acc);if(!m)return;pre=true;let t='';try{t=JSON.parse('"'+m[1]+'"')}catch{return}ttMark('reply');if(gUse(liveCh))gPrefetch(t);else kokoroPrefetch(t);
      /* nothing will stop the talk (no correction, no tip that waits, no Hebrew guide first): start speaking now, while the rest of the answer arrives */
      const hold=!/"correction"\s*:\s*null/.test(acc)||(corrMode()==='all'&&conv.mode!=='placement'&&!/"natural"\s*:\s*null/.test(acc))||(biOn()&&!/"guide_he"\s*:\s*null/.test(acc));
      if(!hold&&t&&conv){ttMark('speak');early=say(t);const ve=document.getElementById('vcEn');if(ve)ve.textContent=t}};
    let r=await ask(msgs,{onPartial,fast:conv.mode!=='placement',limit:20000,firstMs:9000,maxOut:1500,maxModels:2,deadline:24000});ttMark('done');
    if(typeof r==='string')r=parseJSON(r);
    conv.turns=conv.turns.filter(t=>t!==typing);
    conv.history.push(userMsg,{role:'assistant',content:JSON.stringify(r)});
    const lastMe=[...conv.turns].reverse().find(t=>t.kind==='me');
    if(Array.isArray(r.tasks_done)&&conv.scene&&conv.scene.tasks){conv.tasksDone=[...new Set([...(conv.tasksDone||[]),...r.tasks_done.map(Number).filter(i=>i>=1&&i<=conv.scene.tasks.length)])];updTasks()}
    if(lastMe&&r.heard_fix&&r.heard_fix.heard&&r.heard_fix.meant&&conv.mode!=='placement')lastMe.heardFix={heard:String(r.heard_fix.heard),meant:String(r.heard_fix.meant),note:String(r.heard_fix.note_he||'')};
    if(lastMe&&!lastMe.graded){lastMe.graded=true;
      if(r.correction&&r.correction.corrected&&conv.mode!=='placement'){lastMe.fix=r.correction;conv.fixes++;skill('gram',40);
        await Mistakes.save(prof.id,{id:uid(),original:r.correction.original||lastMe.text,corrected:r.correction.native||r.correction.corrected,explain_he:r.correction.explain_he||'',box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}
      else if(r.small&&r.small.corrected&&conv.mode!=='placement'&&corrMode()==='important'){skill('gram',70);lastMe.fix={original:r.small.original||lastMe.text,corrected:r.small.corrected,native:r.small.corrected,explain_he:r.small.explain_he||'',soft:true,small:true};
        await Mistakes.save(prof.id,{id:uid(),original:lastMe.fix.original,corrected:lastMe.fix.corrected,explain_he:lastMe.fix.explain_he,box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}
      else if(r.natural&&r.natural.natural&&conv.mode!=='placement'&&corrMode()!=='none'){skill('gram',90);lastMe.fix={original:r.natural.original||lastMe.text,corrected:r.natural.natural,native:r.natural.natural,explain_he:r.natural.explain_he||'',soft:true}}
      else if(conv.mode!=='placement')skill('gram',90)}
    if(lastMe&&r.praise_he&&!lastMe.fix&&conv.mode!=='placement')lastMe.praise=String(r.praise_he).slice(0,120);
    const prevT=[...conv.turns].reverse().find(t=>t.kind==='tutor');const turn={kind:'tutor',text:String(r.reply||''),he:r.reply_he||'',help_en:r.help_en||null,help_he:r.help_he||null,guide:biOn()&&r.guide_he?String(r.guide_he):null,stretch:conv.mode!=='placement'&&!(prevT&&prevT.stretch)&&r.stretch_he?String(r.stretch_he):null};
    if(lastMe&&lastMe.fix&&lastMe.fix.soft&&corrMode()==='important'&&conv.mode!=='placement'){const tg=fullTarget(lastMe.text,lastMe.fix);const dd=tg?diffWords(lastMe.text,tg):null;if(dd&&dd.changed){lastMe.diff=dd;lastMe.note=true;lastMe.target=tg}}
    else if(lastMe&&lastMe.fix&&conv.mode!=='placement'&&corrMode()!=='none'){const tg=fullTarget(lastMe.text,lastMe.fix);
      const dd=tg?diffWords(lastMe.text,tg):null;const fo=String(lastMe.fix.original||'');if(dd&&dd.changed&&dd.lcs/Math.max(1,tokens(tg).length)>=.34&&(!fo||overlap(lastMe.text,fo)>=.6)){lastMe.diff=diffWords(lastMe.text,tg);const ct={kind:'tutor',corr:true,soft:!!lastMe.fix.soft,target:tg,fix:lastMe.fix,text:(lastMe.fix.soft?softIntro():corrIntro(lastMe.diff,true))+' '+tg};
        if(early){stopSay();early=null}TT=null;conv.pending={type:'retry',target:tg,turn:lastMe,held:turn,tries:0,ct};conv.turns.push(ct);repaint();setAv('idle');
        await sayCorr(ct);autoListen();return}}
    conv.turns.push(turn);repaint();if(!early)setAv('idle');resumeSave();
    if(conv.mode==='placement')conv.qcount++;
    if(turn.guide){setAv('speaking');const fl=on=>{try{myLive&&MY&&MY.flap&&MY.flap(on)}catch(e){}};if(!(myLive&&MY&&await geminiSayHe(turn.guide))){fl(true);try{await sayHe(turn.guide)}finally{fl(false)}}setAv('idle')}
    if(early)await early;else{ttMark('speak');await say(turn.text)}
    if(r.search&&searchOn())await tutorSearch(String(r.search),userText);
    if(TT&&TT.t0){TIMES.push({...TT,mode:conv&&conv.mode,v:gUse(liveCh)?'gemini':liveCh?'kokoro':'device'});while(TIMES.length>12)TIMES.shift()}TT=null;
    if(conv&&(conv.mode==='call'||conv.mode==='video')&&conv.handsFree&&canListen()&&!listening){const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t);else if(t==='')silenceNudge()})}
  }catch(e){conv.turns=conv.turns.filter(t=>t!==typing);setAv('idle');conv.turns.push({kind:'error',text:errText(e),retry:()=>tutorTurn(userText)});repaint()}
}

/* ===== teaching moves: Hebrew bridge and retry (see research in the proposal) ===== */
function heRatio(t){const he=(t.match(/[\u0590-\u05FF]/g)||[]).length,lat=(t.match(/[A-Za-z]/g)||[]).length;return he+lat?he/(he+lat):0}
function overlap(said,target){const a=tokens(said).map(x=>x.n),b=tokens(target).map(x=>x.n);if(!b.length)return 0;let hit=0;const pool=[...a];for(const w of b){const i=pool.indexOf(w);if(i>=0){hit++;pool.splice(i,1)}}return hit/b.length}
function lastTutorLine(){const t=[...conv.turns].reverse().find(x=>x.kind==='tutor');return t?t.text:''}
async function startBridge(text){
  const lvl=prof.level||'A2';const mixed=heRatio(text)<.5;
  const typing={kind:'typing'};conv.turns.push(typing);repaint();setAv('thinking');
  try{
    const r=await ask(`A native Hebrew speaker (English level ${lvl}${ageGroup(prof.age)==='kid'?', a child aged '+(AGE_SHORT[prof.age]||''):''}) is practising spoken English. The tutor said: "${lastTutorLine()}". The learner answered ${mixed?'in English mixed with Hebrew':'in Hebrew'}: "${text}".
Give the natural English way to say exactly what the learner meant, in first person, at ${lvl} level, at most 14 words. Keep their meaning; do not answer for them or add ideas. Choose each English word for the exact meaning of the Hebrew in this context, not the first dictionary match (for example "להזמין" is book, order or invite depending on the sentence).
Answer ONLY with JSON: {"en":"...","he_note":"one short Hebrew sentence: the key word or structure to notice","words":[{"en":"key word or phrase from en","he":"Hebrew"}]} (words: at most 3).`);
    conv.turns=conv.turns.filter(t=>t!==typing);
    const b={kind:'bridge',src:text,en:String(r.en||'').trim(),note:r.he_note||'',words:(r.words||[]).slice(0,3),tries:0,state:'wait'};
    if(!b.en)throw {code:'parse'};
    conv.turns.push(b);conv.pending={type:'bridge',turn:b};conv.bridges=(conv.bridges||0)+1;repaint();setAv('idle');
    await say('In English, you can say: '+b.en,(prof.rate||1)*.9);await say('Now you try!');
    autoListen();
  }catch(e){conv.turns=conv.turns.filter(t=>t!==typing);setAv('idle');conv.turns.push({kind:'error',text:errText(e),retry:()=>startBridge(text)});repaint()}
}
async function checkPending(text){
  const P=conv.pending;if(!P)return false;
  if(P.type==='bridge'){const b=P.turn;b.tries++;
    if(heRatio(text)>0){b.state='again';b.last=text;repaint();await say('Try it in English: '+b.en,(prof.rate||1)*.85);autoListen();return true}
    const sc=overlap(text,b.en);b.last=text;
    if(sc>=.6||b.tries>=3){b.state=sc>=.6?'ok':'moved';conv.pending=null;addXP(sc>=.6?6:2);skill('vocab',sc>=.6?80:50);
      for(const w of b.words)await addWord({en:w.en,he:w.he,example:b.en}).catch(()=>{});
      if(sc>=.6)await Mistakes.save(prof.id,{id:uid(),original:b.src,corrected:b.en,explain_he:'איך אומרים את זה באנגלית. '+(b.note||''),box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{});
      conv.turns.push({kind:'me',text,graded:true});repaint();
      await tutorTurn(text);return true}
    b.state='close';repaint();await say('Almost! Listen: '+b.en,(prof.rate||1)*.85);autoListen();return true}
  if(P.type==='retry'){const ok=retryOK(text,P.target);
    if(!ok&&heRatio(text)<.25){const d0=diffWords(text,P.target);if(d0.lcs/Math.max(1,tokens(P.target).length)<.5){
      // a different answer, not a try at the corrected sentence: judge it on its own and keep the earlier fix for review
      conv.pending=null;P.turn.retryMiss=true;const h=conv.history;for(let i=h.length-1;i>=0;i--)if(h[i].role==='assistant'){h[i]={role:'assistant',content:JSON.stringify({reply:P.ct.text,correction:P.turn.fix})};break}
      conv.noteNext=' (The learner did not repeat the corrected sentence "'+P.target+'" and gave a different answer instead. Judge this new answer on its own: if it is correct, give no correction; if it has a new mistake, correct only that one; if it repeats the same mistake as before, correct it again.)';
      return false}}
    P.tries++;
    if(ok){conv.pending=null;P.turn.retried=true;addXP(4);skill('gram',85);conv.turns.push({kind:'me',text,graded:true,retryOk:true,okDiff:diffWords(P.turn.text,text)});repaint();
      if(Math.random()<.4)await say(ackLine(),prof.rate||1);return continueHeld(P)}
    if(heRatio(text)>=.25){conv.turns.push({kind:'me',text,graded:true,he:true,retryTry:true});repaint();await say('Try it in English: '+P.target,(prof.rate||1)*.85);autoListen();return true}
    const d=diffWords(text,P.target);conv.turns.push({kind:'me',text,graded:true,retryTry:true,diff:d});
    if(P.tries>=3){conv.pending=null;P.turn.retryMiss=true;repaint();await say(['Good try! We will practise it again later.','Nice effort! Let\'s keep going.','That\'s okay, we\'ll come back to it.'][Math.floor(Math.random()*3)]);return continueHeld(P)}
    repaint();await say(['Almost! Listen:','Nearly there. Once more:','Close! Again:'][P.tries%3],prof.rate||1);await say(P.target,(prof.rate||1)*.85);autoListen();return true}
  return false
}
function fullTarget(said,fix){const c=String(fix.corrected||fix.native||'').trim(),o=String(fix.original||'').trim();
  if(!c||!o||norm(o)===norm(said))return c;
  const esc=o.replace(/[.*+?^${}()|[\]\\]/g,m=>'\\'+m).replace(/\s+/g,'\\s+');const re=new RegExp(esc,'i');
  if(re.test(said))return said.replace(re,c).replace(/\s+/g,' ').trim();
  return c}
async function continueHeld(P){const t=P.held;if(!t||!conv)return true;conv.turns.push(t);repaint();await say(t.text);autoListen();return true}
function skipRetry(){const P=conv&&conv.pending;if(!P||P.type!=='retry')return;stopSay();conv.pending=null;P.turn.retryMiss=true;continueHeld(P)}
/* word-level diff for corrections: LCS on normalised words */
function diffWords(said,target){const a=tokens(said),b=tokens(target);const n=a.length,m=b.length;const L=[...Array(n+1)].map(()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i].n===b[j].n?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const A=a.map(x=>({raw:x.raw,bad:true})),B=b.map(x=>({raw:x.raw,isNew:true}));let i=0,j=0;
  while(i<n&&j<m){if(a[i].n===b[j].n){A[i].bad=false;B[j].isNew=false;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}
  return {said:A,target:B,lcs:L[0][0],changed:A.some(x=>x.bad)||B.some(x=>x.isNew)}}
function retryOK(said,target){const d=diffWords(said,target),b=tokens(target);if(!b.length)return false;
  const newOnes=d.target.filter(x=>x.isNew).length;return d.lcs/b.length>=.85&&newOnes<=Math.floor(b.length/8)}
function marked(parts,key,cls,inline){return el(inline?'span':'div',{class:'en mk'+(inline?' inl':'')},...parts.flatMap((p,i)=>[i?' ':'',p[key]?el('mark',{class:cls,text:p.raw}):p.raw]).filter(x=>x!==''))}
function corrIntro(d,track){const addW=d?d.target.filter(x=>x.isNew).map(x=>norm(x.raw)).join(' '):'';const again=track&&addW&&conv.lastAdd===addW;if(track)conv.lastAdd=addW;
  if(again){const w=d.target.filter(x=>x.isNew).map(x=>x.raw).slice(0,3).join(' ');return ['Remember, we say "'+w+'". So:','Like before, it\'s "'+w+'". So:'][Math.floor(Math.random()*2)]}
  const bad=d?d.said.filter(x=>x.bad).map(x=>x.raw).slice(0,3).join(' '):'',add=d?d.target.filter(x=>x.isNew).map(x=>x.raw).slice(0,3).join(' '):'';
  const k=isKid()||prof.level==='A1';const lead=k?['Oops!','Almost!']:['Almost!','Close!','Nearly!'];const L=lead[Math.floor(Math.random()*lead.length)];
  if(bad&&add&&bad.split(' ').length<=3)return L+' Not "'+bad+'", we say "'+add+'". So:';
  if(add)return L+' You need "'+add+'". So:';
  if(bad)return L+' We don\'t need "'+bad+'". So:';
  return L+' We say:'}
async function sayCorr(ct){const intro=ct.text.slice(0,ct.text.length-ct.target.length).trim();await say(intro,prof.rate||1);if(!conv)return;await say(ct.target,(prof.rate||1)*.88);if(conv)await say(isKid()?'Now you say it!':['Try again.','Can you say it?','Now you try again.'][Math.floor(Math.random()*3)],prof.rate||1)}
function softIntro(){const L=isKid()?['Good! People usually say:','Nice! We often say:']:['Good! But natives usually say:','That works! A more natural way to say it is:','Nice! People usually say:'];return L[Math.floor(Math.random()*L.length)]}
function okView(t,inline){const d=t.okDiff;return d&&d.target.some(x=>x.isNew)?marked(d.target,'isNew','add',inline):inline?el('bdi',{text:t.text}):el('div',{class:'en',text:t.text})}
function ackLine(){const L=isKid()?['Super!','Well done!','Yes! Great job!','Perfect!']:['Perfect!','Yes, that\'s it!','Exactly!','Much better!','That\'s right!','Nice, well said!'];return L[Math.floor(Math.random()*L.length)]}
function retryNote(t){const on=conv.pending&&conv.pending.type==='retry'&&conv.pending.turn===t;
  if(t.retried)return el('div',{class:'small corr-ok',text:'✓ תיקנת את עצמך, ממשיכים בשיחה'});
  if(t.retryMiss)return el('div',{class:'small muted',style:'align-self:flex-end',text:t.fix&&t.fix.soft?'ממשיכים בשיחה':'המשפט נשמר לחזרה בהמשך'});
  return on?el('div',{class:'retry-ask'},el('span',{text:'🎤 עכשיו אמרו את המשפט הנכון'}),el('button',{class:'ghost small','data-noic':'1',onclick:skipRetry},'להמשיך בלי')):null}
function skipBridge(b){conv.pending=null;b.state='moved';repaint();conv.turns.push({kind:'me',text:b.en,graded:true});tutorTurn(b.en)}
function autoListen(){if(conv&&(conv.mode==='call'||conv.mode==='video'||faceOn())&&conv.handsFree&&canListen()&&!listening){const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t);else if(t==='')silenceNudge()})}}
function bridgeView(b){
  const st={wait:'עכשיו נסו לומר את זה באנגלית 🎤',again:'עניתם שוב בעברית. נסו באנגלית, המשפט כאן למטה',close:'כמעט! הקשיבו ונסו שוב',ok:'מצוין! אמרתם את זה באנגלית 🎉',moved:'ממשיכים. המשפט נשמר לחזרה'}[b.state];
  return el('div',{class:'bridge'+(b.state==='ok'?' ok':'')},
    el('div',{class:'small',text:'אמרתם בעברית: '+b.src}),
    el('div',{class:'small',style:'font-weight:700;margin-top:6px',text:'ככה אומרים את זה באנגלית:'}),
    el('bdi',{class:'en big',text:b.en}),
    b.note&&el('div',{class:'small muted',text:b.note}),
    b.words.length?el('div',{class:'small'},b.words.map(w=>el('span',{class:'chip'},el('bdi',{text:w.en}),' = '+w.he))):null,
    el('div',{class:'st',text:st}),
    b.last&&b.state!=='ok'&&el('div',{class:'small ltr muted',text:'You said: '+b.last}),
    (b.state==='wait'||b.state==='again'||b.state==='close')&&el('div',{class:'tools'},
      el('button',{onclick:()=>say(b.en,(prof.rate||1)*.8)},icon('slow'),'לשמוע לאט'),
      canListen()&&el('button',{onclick:()=>{const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t)})}},icon('mic'),'לומר עכשיו'),
      el('button',{onclick:()=>skipBridge(b)},'לדלג')));
}

/* ===== level growth: evidence from every conversation, monthly check, level-up ===== */
function snapshot(){if(!prof.skills)return;prof.hist=prof.hist||{};const sk=prof.skills;const avg=Math.round((sk.pron+sk.flu+sk.gram+sk.vocab+sk.listen)/5);prof.hist[today()]={a:avg,l:prof.level||'A1'};const ks=Object.keys(prof.hist).sort();if(ks.length>120)delete prof.hist[ks[0]]}
function recordEvidence(cefr,turns){
  if(!prof.level||!LEVELS.includes(cefr)||turns<4)return;
  prof.ev=[...(prof.ev||[]),{d:today(),l:cefr}].slice(-8);snapshot();
  const cur=LEVELS.indexOf(prof.level),last=prof.ev.slice(-5);
  const up=last.filter(e=>LEVELS.indexOf(e.l)>cur).length,down=last.filter(e=>LEVELS.indexOf(e.l)<cur).length;
  const since=prof.levelAt?Math.round((Date.parse(today())-Date.parse(prof.levelAt))/864e5):99;
  if(last.length>=4&&up>=4&&since>=7&&cur<LEVELS.length-1)prof.levelHint={dir:'up',to:LEVELS[cur+1],d:today()};
  else if(last.length>=5&&down>=5&&since>=14&&cur>0)prof.levelHint={dir:'down',to:LEVELS[cur-1],d:today()};
  save();
}
function setLevel(lvl,how){const old=prof.level;if(!LEVELS.includes(lvl))return;prof.level=lvl;prof.levelAt=today();prof.levelHint=null;prof.ev=[];prof.lvlHist=[...(prof.lvlHist||[]),{d:today(),l:lvl,how}].slice(-20);snapshot();save();return old}
function checkDue(){if(!prof.level)return false;const last=prof.checkAt||prof.levelAt||prof.skills0at;if(!last)return true;return (Date.parse(today())-Date.parse(last))/864e5>=30}
function levelCard(){
  const h=prof.levelHint;
  if(h&&h.dir==='up')return {id:'levelup',e:'🚀',c:'c5',t:'נראה שהתקדמת לרמה '+h.to+'!',d:'בדיקה קצרה של שש שאלות, ואם תעבור/י, השיעורים יעלו רמה',go:()=>startConv('placement',{check:true})};
  if(h&&h.dir==='down')return {id:'levelup',e:'🧭',c:'c5',t:'בדיקת רמה קצרה',d:'נראה שהשיחות קצת קשות. בדיקה של שש שאלות תתאים אותן',go:()=>startConv('placement',{check:true})};
  if(checkDue())return {id:'levelup',e:'🎯',c:'c9',t:'בדיקת רמה חודשית',d:'שש שאלות, כדי לראות כמה התקדמת',go:()=>startConv('placement',{check:true})};
  return null;
}
function levelChart(){
  const H=prof.hist||{};const ks=Object.keys(H).sort().slice(-60);if(ks.length<2)return el('p',{class:'small muted',text:'הגרף יופיע אחרי כמה שיחות בימים שונים.'});
  const W=320,Hh=150,pad=26,xs=i=>pad+(W-pad-8)*(ks.length===1?0:i/(ks.length-1)),ys=v=>Hh-18-(Hh-30)*(v/100);
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+Hh);svg.setAttribute('class','lchart');svg.setAttribute('role','img');svg.setAttribute('aria-label','גרף התקדמות');
  const mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);svg.append(e);return e};
  LEVELS.forEach(l=>{const y=ys(BASE[l]);mk('line',{x1:pad,x2:W-8,y1:y,y2:y,class:'lgrid'});const t=mk('text',{x:4,y:y+4,class:'llab'});t.textContent=l});
  mk('polyline',{points:ks.map((k,i)=>xs(i)+','+ys(H[k].a)).join(' '),class:'lline'});
  ks.forEach((k,i)=>{if(i===0||H[k].l!==H[ks[i-1]].l||i===ks.length-1){const c=mk('circle',{cx:xs(i),cy:ys(H[k].a),r:4,class:'ldot'})}});
  const f=mk('text',{x:pad,y:Hh-2,class:'llab'});f.textContent=ks[0].slice(5).split('-').reverse().join('.');const g=mk('text',{x:W-40,y:Hh-2,class:'llab'});g.textContent=ks[ks.length-1].slice(5).split('-').reverse().join('.');
  return svg;
}
/* "I'm stuck": each press gives a bit more: a Hebrew hint, then the start of a sentence, then two answers to say aloud */
const stuckOn=()=>conv&&!biOn()&&!['placement'].includes(conv.mode);
async function stuckHelp(){if(!stuckOn()||conv.turns.some(t=>t.kind==='typing'))return;stopSay();cancelListening&&listening&&cancelListening();
  const lt=lastTutorLine();if(!lt)return;let S=conv.turns.find(t=>t.kind==='stuck');
  if(!S||S.line!==lt){conv.turns=conv.turns.filter(t=>t.kind!=='stuck');S={kind:'stuck',line:lt,lvl:0,data:null};conv.turns.push(S)}
  S.lvl=Math.min(3,S.lvl+1);
  if(!S.data){S.loading=true;repaint();
    const ctx=conv.turns.filter(t=>t.kind==='tutor'||t.kind==='me').slice(-6).map(t=>(t.kind==='me'?'Learner: ':'Tutor: ')+t.text).join('\n');
    try{let r=await ask(`A native Hebrew speaker (English level ${prof.level||'A2'}, goal: ${GOALS[prof.goal||'daily']}) is practising spoken English and is stuck: they don't know what to answer.\nConversation so far:\n${ctx}\nAnswer ONLY with JSON: {"hint_he":"one short, kind Hebrew sentence: what the tutor asked and what kind of answer fits, without giving a full English answer","starter":"the first 3 to 6 words of a natural English answer, ending with ...","options":["a short natural first-person English answer at ${prof.level||'A2'} level","a different short answer"]}`);
      if(typeof r==='string')r=parseJSON(r);S.data={hint_he:String(r.hint_he||''),starter:String(r.starter||''),options:(r.options||[]).map(String).filter(Boolean).slice(0,2)}}
    catch(e){S.loading=false;S.err=errText(e);repaint();return}S.loading=false}
  repaint();const d=S.data;
  if(S.lvl===1&&d.hint_he)await sayHe(d.hint_he);else if(S.lvl===2&&d.starter)await say(d.starter);else if(S.lvl===3)for(const o of d.options){await say(o);await new Promise(r=>setTimeout(r,300))}}
function stuckView(S){
  if(S.loading)return el('div',{class:'fix stuck'},typingDots());
  if(S.err)return el('div',{class:'fix stuck'},el('p',{class:'err',text:S.err}));
  const d=S.data||{};
  const pick=async o=>{if(!canListen()){sendText(o);return}await say(o);const p=listen(t=>{const b=$('typeBox');if(b)b.value=t});if(p)p.then(t=>{if(t)sendText(t)})};
  return el('div',{class:'fix stuck'},el('b',{text:'💡 עזרה'}),
    el('button',{class:'ghost small',style:'align-self:flex-start',onclick:heHelp},'✍️ יודעים מה להגיד בעברית? כותבים ומקבלים באנגלית'),
    d.hint_he&&el('div',{class:'small',text:d.hint_he}),
    S.lvl>=2&&d.starter&&el('div',{class:'stuck-start'},el('span',{class:'small',text:'אפשר להתחיל כך: '}),el('bdi',{dir:'ltr',text:d.starter}),el('button',{class:'ghost small','aria-label':'להשמיע',onclick:()=>say(d.starter)},'🔊')),
    S.lvl>=3&&el('div',{class:'stuck-opts'},el('div',{class:'small',text:'בוחרים תשובה ואומרים אותה בקול:'}),d.options.map(o=>el('button',{class:'outline stuck-opt',dir:'ltr',onclick:()=>pick(o)},o))),
    S.lvl<3&&el('button',{class:'ghost small',onclick:stuckHelp},'עוד עזרה'))}
/* a long silence in hands-free talk: a gentle line, and the help button lights up */
async function silenceNudge(){if(!conv||!stuckOn()||conv.nudged||conv.pending||conv.turns.some(t=>t.kind==='typing'))return false;conv.nudged=true;
  try{$('toast').classList.add('hidden')}catch{}
  const line=['Take your time.','No rush, take your time.','Take your time. I\'m listening.'][Math.floor(Math.random()*3)];
  document.querySelectorAll('.stuck-btn').forEach(b=>b.classList.add('glow'));
  await say(line);await sayHe('אם צריך, אפשר ללחוץ על "נתקעתי" ולקבל רמז');
  if(conv&&conv.handsFree&&canListen()&&!listening){const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t)})}return true}
async function notUnderstood(){if(!conv||conv.turns.some(t=>t.kind==='typing'))return;stopSay();cancelListening&&listening&&cancelListening();
  conv.turns.push({kind:'me',text:'🤔 לא הבנתי',graded:true,he:true});repaint();
  await tutorTurn('[The child pressed the button "I didn\'t understand". Explain in Hebrew in "guide_he" what you said or asked and how to answer, then ask it again in simpler English in "reply".]')}
async function sendText(text){
  text=(text||'').trim();if(!text||!conv)return;
  if(conv.turns.some(t=>t.kind==='typing'))return;
  $('typeBox').value='';
  if(conv.pending&&await checkPending(text))return;
  if(conv.mode!=='placement'&&heRatio(text)>=.25){conv.turns.push({kind:'me',text,graded:true,he:true});repaint();return startBridge(text)}
  conv.turns=conv.turns.filter(t=>t.kind!=='stuck');conv.nudged=false;
  const ltS=[...conv.turns].reverse().find(t=>t.kind==='tutor');conv.turns.push({kind:'me',text,stretched:!!(ltS&&ltS.stretch&&tokens(text).length>=5)});repaint();
  conv.myTurns++;addXP(3);
  const n=tokens(text).length;if(ltS&&ltS.stretch&&n>=5)addXP(2);skill('flu',n>=12?92:n>=8?75:n>=5?55:n>=3?38:22);
  if(conv.mode==='placement'&&conv.qcount>=6){finishPlacement();return}
  if(conv.mode==='readtalk'&&conv.myTurns>=4){await tutorTurn(text+' (That was the last question. Reply with one short warm closing sentence, no new question.)');return endConv()}
  if(conv.mode==='lesson'&&conv.myTurns>=3){await tutorTurn(text+' (This was the last question. Reply with one short warm closing sentence, no new question.)');return endConv()}
  await tutorTurn(text);
}
async function explain(t,btn){
  if(t.panel){t.panel=null;repaint();return}
  btn.disabled=true;
  try{
    const r=await ask(`Explain this English sentence to a native Hebrew speaker at ${prof.level||'A2'} level.
Sentence: "${t.text}"
Answer ONLY with JSON: {"translation_he":"natural Hebrew translation","words":[{"en":"word or short phrase","he":"Hebrew meaning"}],"grammar_he":"one short Hebrew note on the main grammar point or expression"}. Include every content word, at most 10 items.`);
    t.panel=el('div',{class:'panel'},el('div',{style:'font-weight:600',text:r.translation_he||''}),
      el('ul',{class:'clean'},(r.words||[]).map(w=>el('li',{},el('bdi',{style:'font-weight:700',text:w.en}),' · ',w.he))),
      r.grammar_he&&el('div',{class:'small muted',text:r.grammar_he}),
      el('button',{class:'outline',style:'min-height:36px;margin-top:8px',onclick:async e=>{const b=e.currentTarget;b.disabled=true;let n=0;for(const w of (r.words||[]).slice(0,10))if(await addWord({en:w.en,he:w.he,example:t.text}))n++;b.textContent=n?'נוספו '+n+' מילים לכרטיסיות':'המילים כבר בכרטיסיות'}},'להוסיף לכרטיסיות'));
    repaint();
  }catch(e){toast(errText(e))}finally{btn.disabled=false}
}
async function finishPlacement(){
  stopSay();ld('מבחן רמה','בודק את התשובות…',null);
  const transcript=conv.turns.filter(t=>t.kind==='me'||t.kind==='tutor').map(t=>(t.kind==='me'?'Learner: ':'Examiner: ')+t.text).join('\n');
  try{
    const r=await ask(`You are a CEFR speaking examiner. Rate this learner (native Hebrew speaker, ${AGES[prof.age]}) on the CEFR scale from their answers below. Judge range, accuracy, fluency and coherence of the learner's lines only. Answers may come from speech recognition: ignore punctuation and capital letters.
${transcript}
Answer ONLY with JSON: {"level":"A1|A2|B1|B2|C1|C2","skills":{"pron":0-100,"flu":0-100,"gram":0-100,"vocab":0-100,"listen":0-100},"strengths_he":["..."],"weaknesses_he":["..."],"next_he":"one sentence in Hebrew: what to practise first"}`,{tier:'complex'});
    const lvl=LEVELS.includes(r.level)?r.level:'A2';
    const wasCheck=conv&&conv.check,old=prof.level;setLevel(lvl,wasCheck?'check':'test');prof.checkAt=today();const b=BASE[lvl];const s=r.skills||{};
    prof.skills={pron:+s.pron||b,flu:+s.flu||b,gram:+s.gram||b,vocab:+s.vocab||b,listen:+s.listen||b};snapshot();if(!prof.skills0){prof.skills0={...prof.skills};prof.skills0at=today()}
    markDone('placement');addXP(20);await addMinutes();
    await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'מבחן רמה: '+lvl,summary:(r.strengths_he||[]).join(' '),next:r.next_he||''}).catch(()=>{});
    shell({title:'מבחן רמה',back:()=>goTab('today'),mode:'none'});
    show([el('section',{class:'hero'},el('div',{class:'ring',style:'--p:'+((LEVELS.indexOf(lvl)+1)/6*100)},el('div',{},el('b',{text:lvl}))),el('div',{},el('p',{class:'muted small',style:'margin:0',text:old&&old!==lvl?(LEVELS.indexOf(lvl)>LEVELS.indexOf(old)?'🎉 עלית רמה! מ־'+old+' ל־'+lvl:'הרמה עודכנה מ־'+old+' ל־'+lvl+', כדי שיהיה נוח יותר'):old===lvl?'הרמה נשארת '+lvl+'. ממשיכים להתקדם':'הרמה שלך'}),el('h2',{style:'margin:2px 0',text:LEVEL_HE[lvl]}))),
      el('h3',{text:'מה כבר טוב'}),el('div',{class:'card'},el('ul',{class:'clean'},(r.strengths_he||[]).map(x=>el('li',{text:x})))),
      el('h3',{text:'על מה לעבוד'}),el('div',{class:'card'},el('ul',{class:'clean'},(r.weaknesses_he||[]).map(x=>el('li',{text:x})))),
      r.next_he&&el('div',{class:'note',text:r.next_he}),
      el('p',{class:'small muted',text:'זו הערכה של המורה לפי שיחה קצרה, לא מבחן מוסמך. כדאי לחזור עליה כל חודש.'}),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>startLesson(nextUnit())},'לשיעור הראשון'),el('button',{class:'outline block',onclick:()=>goTab('today')},'לדף הבית')))]);
    conv=null;
  }catch(e){shell({title:'מבחן רמה',back:()=>goTab('today'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:finishPlacement},'לנסות שוב'))])}
}
/* a child's end of a conversation: stars, a sticker and a few words, and the details folded for parents */
function kidConvDone(r,added){const k=kidData();const n=(r.mistakes||[]).length,mine=conv.turns.filter(t=>t.kind==='me').length;const stars=mine<2?1:n<=1?3:n<=3?2:1;
  const words=(r.new_words||[]).slice(0,3).map(w=>({...w,o:kidWord(String(w.en||'').toLowerCase())}));const pic=(words.find(w=>w.o)||{}).o;const st=pic?pic.pic.split('\n')[0]:'🎉';
  k.stickers.push({en:'talk',pic:st,at:today()});kidDay();save();
  shell({title:'כל הכבוד!',back:()=>goTab('today'),mode:'none'});fanfare();confetti();
  show([el('div',{class:'stage'},el('div',{class:'kstk big',text:st}),el('div',{style:'font-size:44px;color:var(--near);letter-spacing:6px',text:'★'.repeat(stars)+'☆'.repeat(3-stars)}),el('h2',{style:'text-align:center',text:stars===3?'דיברת מעולה!':'כל הכבוד שדיברת!'})),
    words.length>0&&el('div',{class:'krow'},words.map(w=>el('button',{class:'kpic sm','aria-label':w.en,onclick:()=>say(w.en)},el('span',{class:'kp',text:w.o?w.o.pic.split('\n')[0]:'🔊'}),el('b',{dir:'ltr',text:w.en})))),
    el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 סיכום להורים'})),el('p',{class:'small',text:r.summary_he||''}),r.takeaway_he&&el('p',{class:'small',text:'לתרגל בבית: '+r.takeaway_he}),
      n&&el('ul',{class:'clean small'},r.mistakes.map(m=>el('li',{},el('bdi',{dir:'ltr',text:m.original+' → '+m.corrected})))) ),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>goTab('today')},'לבית ←')))]);
  sayHe(stars===3?'דיברת מעולה!':'כל הכבוד שדיברת!')}
/* typical mistakes of Hebrew speakers, counted over time */
const HE_ERR={no_do:'שאלה בלי do או does',perfect:'הווה במקום Present Perfect',article:'a, an או the חסרים',must_to:'must to או can to',s3:'s חסרה בגוף שלישי',past:'זמן עבר',prep:'מילות יחס: in, on, at',order:'סדר מילים',calque:'תרגום מילולי מעברית',be:'am, is או are חסרים',plural:'יחיד ורבים',other:'אחר'};
const HE_ERR_EN={no_do:'questions without do/does',perfect:'present simple instead of present perfect (I live here five years)',article:'missing a/an/the',must_to:'must to / can to',s3:'missing third-person -s',past:'past tense forms',prep:'prepositions in/on/at',order:'word order',calque:'word-for-word translation from Hebrew (make a party, open the light)',be:'missing am/is/are',plural:'singular and plural'};
function errTop(n=2){return Object.entries((prof&&prof.errTypes)||{}).filter(([k])=>HE_ERR[k]&&k!=='other').sort((a,b)=>b[1].n-a[1].n||String(b[1].at).localeCompare(String(a[1].at))).slice(0,n)}
const commOn=()=>prof&&['B1','B2','C1','C2'].includes(prof.level)&&ageGroup(prof.age)!=='kid';
function commCard(c){const row=(k,he)=>{const v=Math.max(1,Math.min(5,+c[k]||0));return el('div',{class:'skill'},el('span',{text:he}),el('div',{class:'bar'},el('i',{style:'width:'+v*20+'%'})),el('b',{text:v+'/5'}))};
  return el('div',{class:'card'},el('b',{text:'איך תקשרת'}),row('answered','ענית לשאלה'),row('register','משלב מתאים'),row('polite','נימוס'),row('confident','ביטחון'),c.note_he&&el('p',{class:'small',style:'margin:8px 0 0',text:c.note_he}))}
/* today's takeaway as five short sentences to say */
function drillScreen(d){let i=0,score=0;
  const step=()=>{const it=d.items[i];shell({title:'תרגול: '+d.pattern,back:()=>goTab('today'),mode:'none'});
    const ans=el('div',{class:'card hidden'},el('div',{class:'ltr',style:'font-weight:700',text:it.en}),el('button',{class:'outline',style:'min-height:36px;margin-top:6px',onclick:()=>say(it.en)},icon('vol'),'להשמיע'));
    const next=el('button',{class:'primary block hidden',onclick:()=>{i++;if(i<d.items.length)step();else done()}},i<d.items.length-1?'למשפט הבא ←':'סיום');
    show([el('div',{class:'steps'},d.items.map((_,j)=>el('i',{class:j<i?'done':j===i?'on':''}))),el('p',{class:'wiz-sub',dir:'ltr',text:d.pattern}),el('div',{class:'card'},el('div',{class:'small muted',text:'איך אומרים באנגלית?'}),el('h3',{style:'margin:6px 0',text:it.he})),
      speakItem({target:it.en,hint:'אומרים את המשפט באנגלית',onDone:(sc,tr)=>{if(tr===1&&sc>=70)score++;ans.classList.remove('hidden');next.classList.remove('hidden')}}).node,
      el('button',{class:'ghost small',onclick:()=>{ans.classList.remove('hidden');next.classList.remove('hidden');say(it.en)}},'לראות את התשובה'),ans,el('div',{class:'footer'},el('div',{},next))])};
  const done=()=>{addXP(5);shell({title:'כל הכבוד!',back:()=>goTab('today'),mode:'none'});show([el('div',{class:'stage'},el('h2',{style:'text-align:center',text:score+' מתוך '+d.items.length+' בניסיון הראשון'}),el('p',{class:'muted',style:'text-align:center',text:'השיחה הבאה תיפתח עם '+d.pattern})),el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום')))])};
  step()}
function tasksCard(){const T=conv.scene.tasks,d=conv.tasksDone||[];return el('div',{class:'card tasks',id:'sceneTasks'},el('b',{text:'המשימות שלך ('+d.length+'/'+T.length+')'}),el('ul',{class:'clean'},T.map((x,i)=>el('li',{class:d.includes(i+1)?'done':''},el('span',{text:d.includes(i+1)?'✅ ':'⬜ '}),el('span',{text:x[1]}),x[1]!==x[0]&&el('small',{dir:'ltr',class:'muted',text:' · '+x[0]})))))}
function updTasks(){const o=document.getElementById('sceneTasks');if(o&&conv)o.replaceWith(tasksCard())}
/* speaking time and answer length, per day */
function speakLog(conv){if(!conv||!prof)return;const mine=conv.turns.filter(t=>t.kind==='me'&&!t.he);if(!mine.length)return;prof.speak=prof.speak||{};const t=today();const d=prof.speak[t]||{sec:0,words:0,answers:0};
  d.sec+=Math.round(conv.speakSec||0);d.words+=mine.reduce((a,x)=>a+tokens(x.text).length,0);d.answers+=mine.length;prof.speak[t]=d;const ks=Object.keys(prof.speak).sort();while(ks.length>90)delete prof.speak[ks.shift()]}
function speakCard(){const S=prof.speak||{};const t=today();const days=[...Array(14)].map((_,i)=>addDays(t,i-13));const mins=days.map(d=>(S[d]&&S[d].sec||0)/60),avg=days.map(d=>S[d]&&S[d].answers?S[d].words/S[d].answers:0);
  if(!days.some(d=>S[d]))return el('div',{class:'card'},el('p',{class:'small muted',style:'margin:0',text:'אחרי השיחה הבאה יופיעו כאן זמן הדיבור שלך ואורך התשובות.'}));
  const mx=Math.max(1,...mins);const wk=days.slice(7).reduce((a,d)=>a+(S[d]&&S[d].sec||0),0)/60;const recent=days.slice(7).filter(d=>S[d]&&S[d].answers),older=days.slice(0,7).filter(d=>S[d]&&S[d].answers);
  const av=l=>l.length?l.reduce((a,d)=>a+S[d].words,0)/Math.max(1,l.reduce((a,d)=>a+S[d].answers,0)):0;const a1=av(recent),a0=av(older);
  return el('div',{class:'card'},el('div',{class:'week'},days.map((d,i)=>el('div',{},el('span',{text:mins[i]>=1?String(Math.round(mins[i])):mins[i]>0?'<1':''}),el('i',{style:'height:'+Math.max(3,Math.round(mins[i]/mx*100))+'%'}),el('span',{text:i%2?'':dayName(d)})))),
    el('div',{class:'mini-stats'},el('span',{class:'mini'},el('span',{class:'e',text:'🎙️'}),el('b',{text:wk>=1?String(Math.round(wk)):wk>0?'פחות מ־1':'0'}),'דקות דיבור השבוע'),el('span',{class:'mini'},el('span',{class:'e',text:'📏'}),el('b',{text:a1?a1.toFixed(1):'–'}),'מילים בתשובה')),
    el('p',{class:'small muted',style:'margin:6px 0 0',text:'העמודות: דקות שדיברת בכל יום (רק בדיבור, לא בהקלדה).'+(a1&&a0?' אורך התשובה הממוצע '+(a1>a0?'עלה':'ירד')+' מ־'+a0.toFixed(1)+' ל־'+a1.toFixed(1)+' מילים לעומת השבוע הקודם.':'')}))}
async function endConv(){camStop();
  if(!conv)return;if(conv.mode!=='placement'||conv.qcount>=3)resumeSet(null);
  if(conv.mode==='placement'){if(conv.qcount<3){toast('כדאי לענות לפחות על שלוש שאלות כדי לקבל רמה.');return}return finishPlacement()}
  stopSay();
  const mine=conv.turns.filter(t=>t.kind==='me');
  if(!mine.length){if(conv.mode==='lesson')return lessonDone(conv.lesson);goTab(fromTab());return}
  const isLesson=conv.mode==='lesson';
  ld(isLesson?conv.title:'סיכום השיחה','מכין סיכום…',null);
  const transcript=conv.turns.filter(t=>t.kind==='me'||t.kind==='tutor').map(t=>(t.kind==='me'?'Learner: ':'Tutor: ')+t.text).join('\n');
  try{
    const r=await ask(`Summarise this English practice session for a native Hebrew speaker (${AGES[prof.age]}, level ${prof.level||'A2'}). Write all explanations in Hebrew. Ignore punctuation and capital letters.
${transcript}
Answer ONLY with JSON: {"cefr":"A1|A2|B1|B2|C1|C2: the CEFR level the learner's own lines show in this session (range, accuracy, fluency); null if they said too little","summary_he":"2 sentences: what went well","takeaway_he":"the one most important thing to work on next, one Hebrew sentence","mistakes":[{"original":"learner's phrase","corrected":"correct natural English","explain_he":"short rule in Hebrew","type":"one of: ${Object.keys(HE_ERR).join(', ')}"}],"drill":{"pattern":"short English name of the pattern behind takeaway_he, e.g. Present perfect with for and since","items":[{"he":"short Hebrew sentence","en":"its natural English, using the pattern"}]},${commOn()?'"comm":{"answered":1-5 did their answers answer the questions,"register":1-5 does their tone fit the situation (work, polite, casual),"polite":1-5 politeness (please, could you, softeners),"confident":1-5 do they sound sure (full sentences, few fillers, no apologising),"note_he":"one Hebrew sentence on the weakest of the four, with one phrase to try"},':''}"new_words":[{"en":"useful word or phrase from the session or one the learner needed","he":"Hebrew meaning","example":"short English example sentence"}],"facts":["short neutral fact the learner shared about themselves that a tutor would remember, e.g. 'has a daughter in first grade', 'likes aquariums'"]}. At most 5 mistakes, 6 new words and 3 facts. drill.items: exactly 5 short sentences on the same pattern, everyday topics close to this session, at the learner's level; drill is null if the session was too short. Facts: only hobbies, plans, family members' roles, work topics; never health, money, religion, politics or anything private; empty list if none.`);
    const added=[];for(const w of (r.new_words||[]).slice(0,6)){if(await addWord(w))added.push(w)}
    const known=await Mistakes.all(prof.id).catch(()=>[]);
    for(const m of (r.mistakes||[]).slice(0,5)){if(!known.some(k=>norm(k.corrected)===norm(m.corrected||''))&&m.corrected)await Mistakes.save(prof.id,{id:uid(),original:m.original,corrected:m.corrected,explain_he:m.explain_he||'',box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}
    addXP(10);
    recordEvidence(r.cefr,mine.length);speakLog(conv);
    if(ageGroup(prof.age)!=='kid'){prof.errTypes=prof.errTypes||{};for(const m of (r.mistakes||[]).slice(0,5)){if(!HE_ERR[m.type]||m.type==='other')continue;const e=prof.errTypes[m.type]||{n:0};prof.errTypes[m.type]={n:e.n+1,o:String(m.original||''),c:String(m.corrected||''),at:today()}}
      const dr=r.drill&&Array.isArray(r.drill.items)?{pattern:String(r.drill.pattern||''),items:r.drill.items.filter(x=>x&&x.en&&x.he).slice(0,5).map(x=>({he:String(x.he),en:String(x.en)}))}:null;
      if(dr&&dr.items.length>=3){r.drill=dr;prof.nextOpen={pattern:dr.pattern,take:r.takeaway_he||'',at:today()}}else r.drill=null;await save()}
    const replayOf=conv.mode==='roleplay'&&conv.scene?{scene:conv.scene,fixes:[...new Set([...conv.turns.filter(t=>t.kind==='me'&&t.fix&&!t.fix.soft).map(t=>t.target||t.fix.corrected),...(r.mistakes||[]).map(m=>m.corrected)].filter(Boolean))].slice(0,3)}:null;
    const used=conv.replay?conv.replay.fixes.filter(f=>mine.some(t=>overlap(t.text,f)>=.75)):null;
    const nf=(r.facts||[]).filter(f=>typeof f==='string'&&f.length<120);
    if(nf.length){prof.facts=[...(prof.facts||[]).filter(f=>!nf.includes(f)),...nf].slice(-12);await save()}
    if(isLesson){const L=conv.lesson;L.summary=r.summary_he||'';L.takeaway=r.takeaway_he||'';L.next=r.takeaway_he||'';conv=null;return lessonDone(L)}
    if(['chat','call','character','roleplay','readtalk','debate','video'].includes(conv.mode))markDone('talk');
    await addMinutes();
    await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:conv.title,summary:r.summary_he||'',next:r.takeaway_he||''}).catch(()=>{});
    if(isKid()){kidConvDone(r,added);conv=null;return}
    shell({title:'סיכום השיחה',back:()=>goTab('today'),mode:'none'});
    const ch=convChar();
    show([el('div',{class:'stage'},avatar(ch.av),el('h2',{style:'text-align:center;margin:4px 0',text:'כל הכבוד!'}),el('p',{class:'muted',style:'text-align:center;margin:0',text:r.summary_he||''})),
      conv.scene&&conv.scene.tasks&&conv.scene.tasks.length&&(()=>{const c=tasksCard();c.removeAttribute('id');return c})(),
      used&&el('div',{class:'note'},el('b',{text:'🔁 סיבוב שני: '}),'השתמשת ב־'+used.length+' מתוך '+conv.replay.fixes.length+' התיקונים מהפעם הקודמת.'+(used.length?'':' שווה לנסות שוב.')),
      r.takeaway_he&&el('div',{class:'note'},el('b',{text:'המסקנה של היום: '}),r.takeaway_he,r.drill&&el('div',{style:'margin-top:8px'},el('button',{class:'primary',onclick:()=>drillScreen(r.drill)},'🏋️ לתרגל את זה: 5 משפטים'),el('div',{class:'small muted',text:'השיחה הבאה תיפתח עם הדפוס הזה'}))),
      el('h3',{text:'מה לתקן'}),
      (r.mistakes||[]).length?el('div',{class:'list'},r.mistakes.map(m=>el('div',{class:'card mistake'},el('div',{class:'from',text:m.original}),el('div',{class:'to',text:m.corrected}),el('div',{class:'small',style:'margin-top:4px',text:m.explain_he||''}),el('button',{class:'outline',style:'min-height:36px;margin-top:8px',onclick:()=>say(m.corrected)},icon('vol'),'להשמיע')))):el('div',{class:'note',text:'לא נמצאו טעויות בשיחה הזאת.'}),
      (r.mistakes||[]).length>0&&el('p',{class:'small muted',text:'הטעויות נשמרו במחברת הטעויות, ויחזרו לחימום בשיעורים הבאים.'}),
      replayOf&&replayOf.fixes.length>0&&el('div',{class:'card'},el('b',{text:'לשחק שוב את אותו תרחיש?'}),el('p',{class:'small',text:'המורה ייתן לך הזדמנות להשתמש בתיקונים: '}),el('ul',{class:'clean ltr'},replayOf.fixes.map(f=>el('li',{text:f}))),el('button',{class:'primary',onclick:()=>startConv('roleplay',{scene:replayOf.scene,replay:{fixes:replayOf.fixes}})},'🔁 לנסות שוב עם התיקונים')),
      (r.comm&&commOn()||errTop().length||added.length)&&el('details',{class:'card more-sum'},el('summary',{},el('b',{text:'עוד מהשיחה'}),el('span',{class:'small muted',text:' '+[r.comm&&commOn()&&'איך תקשרת',errTop().length&&'הדפוסים שלך',added.length&&'מילים חדשות'].filter(Boolean).join(' · ')})),
  r.comm&&commOn()&&commCard(r.comm),
  errTop().length>0&&el('div',{class:'card'},el('b',{text:'הדפוסים שחוזרים אצלך'}),el('ul',{class:'clean'},errTop(3).map(([k,e])=>el('li',{},HE_ERR[k]+' · ',el('b',{text:e.n===1?'פעם אחת':e.n+' פעמים'})))),el('p',{class:'small muted',text:'המורה יחזור אליהם בשיחה הבאה'})),
  added.length>0&&el('section',{},el('h3',{text:'מילים שנוספו לכרטיסיות'}),el('div',{class:'card'},el('ul',{class:'clean'},added.map(w=>el('li',{},el('bdi',{style:'font-weight:700',text:w.en}),' · ',w.he)))))),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום'),el('button',{class:'outline block',onclick:()=>notebook()},'למחברת הטעויות')))]);
    conv=null;
  }catch(e){shell({title:'סיכום',back:()=>{conv=null;goTab('today')},mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('div',{class:'row'},el('button',{class:'primary',onclick:endConv},'לנסות שוב'),el('button',{class:'outline',onclick:()=>{conv=null;goTab('today')}},'יציאה בלי סיכום')))])}
}

/* ================= pronunciation lab ================= */
/* pronunciation lab: our own checked content, no AI needed, so every pair is a real English word pair */
const LAB={
 th:{how:'שמים את קצה הלשון בין השיניים הקדמיות ונושפים אוויר. ב־think הצליל בלי קול, וב־this עם קול, כלומר עם רטט בגרון. דוברי עברית אומרים לרוב ס או ט במקום th, ואז think נשמע כמו sink.',
  pairs:[['think','sink'],['three','tree'],['thin','tin'],['mouth','mouse'],['they','day'],['thank','tank']],words:['think','three','mother','bath'],
  stress:[['birthday',['birth','day'],0],['thirty',['thir','ty'],0],['together',['to','geth','er'],1]],sentence:'I think three of them are thirsty.'},
 wv:{how:'ב־w מעגלים את השפתיים כמו לנשיקה, בלי לגעת בשיניים, ופותחים אותן אל התנועה הבאה. ב־v השיניים העליונות נוגעות בשפה התחתונה. בעברית אין w אמיתי, ולכן west יוצא לפעמים כמו vest.',
  pairs:[['west','vest'],['wet','vet'],['wine','vine'],['worse','verse'],['wheel','veal'],['while','vile']],words:['water','very','window','voice'],
  stress:[['wonderful',['won','der','ful'],0],['November',['No','vem','ber'],1],['vacation',['va','ca','tion'],1]],sentence:'We visited the village every winter.'},
 ii:{how:'ב־ee של sheep התנועה ארוכה ומתוחה, עם שפתיים בחיוך. ב־i של ship התנועה קצרה ורפויה. בעברית יש רק צליל "אי" אחד, ולכן ship ו־sheep נשמעים אצלנו אותו דבר.',
  pairs:[['ship','sheep'],['live','leave'],['sit','seat'],['fill','feel'],['hit','heat'],['bit','beat']],words:['sheep','ship','green','big'],
  stress:[['difficult',['dif','fi','cult'],0],['between',['be','tween'],1],['finish',['fin','ish'],0]],sentence:'Please sit in this seat.'},
 ae:{how:'ב־cat פותחים את הפה רחב ומורידים את הלסת, צליל שבין "א" ל"אֶ". ב־cut זה "א" קצר ורפוי, והפה פתוח פחות. דוברי עברית אומרים את שניהם כמו "א" רגיל.',
  pairs:[['cat','cut'],['bag','bug'],['hat','hut'],['cap','cup'],['ran','run'],['match','much']],words:['apple','black','cup','sun'],
  stress:[['happy',['hap','py'],0],['family',['fam','i','ly'],0],['umbrella',['um','brel','la'],1]],sentence:'The black cat ran under the bus.'},
 r:{how:'ב־r האמריקאי מסלסלים את קצה הלשון אחורה בלי לגעת בחך, והגרון לא משתתף. ה־ר העברית נאמרת בגרון, ולכן היא נשמעת זרה באנגלית. בסוף מילה כמו car האמריקאים מבטאים r רך, והבריטים כמעט לא מבטאים אותו.',
  pairs:[['right','light'],['read','lead'],['rock','lock'],['road','load'],['grass','glass'],['pray','play']],words:['red','car','three','bird'],
  stress:[['tomorrow',['to','mor','row'],1],['remember',['re','mem','ber'],1],['library',['li','brar','y'],0]],sentence:'Robert drove the red car to the river.'},
 ed:{how:'אחרי צליל בלי קול, כמו p, k, s, sh או ch, הסיומת ed נשמעת כמו t: walked. אחרי צליל עם קול היא נשמעת כמו d: played. רק אחרי t או d מוסיפים הברה: wanted, needed. הטעות הנפוצה היא להוסיף הברה לכל מילה, כמו walk-ed.',
  endings:{opts:[['t','/t/','כמו ט, בלי הברה נוספת'],['d','/d/','כמו ד, בלי הברה נוספת'],['id','/ɪd/','הברה נוספת: אִד']],items:[['played','d'],['walked','t'],['wanted','id'],['cleaned','d'],['watched','t'],['needed','id']]},
  words:['played','worked','started','lived'],stress:[['visited',['vis','it','ed'],0],['decided',['de','ci','ded'],1],['finished',['fin','ished'],0]],sentence:'I walked home, cooked dinner and watched a movie.'},
 s:{how:'אחרי צליל בלי קול, כמו t, k או p, הסיומת s נשמעת כמו ס: cats. אחרי צליל עם קול היא נשמעת כמו ז: dogs. אחרי s, z, sh או ch מוסיפים הברה: boxes, watches.',
  endings:{opts:[['s','/s/','כמו ס'],['z','/z/','כמו ז'],['iz','/ɪz/','הברה נוספת: אִז']],items:[['cats','s'],['dogs','z'],['boxes','iz'],['books','s'],['cars','z'],['buses','iz']]},
  words:['cats','dogs','watches','plays'],stress:[['oranges',['or','an','ges'],0],['potatoes',['po','ta','toes'],1],['glasses',['glass','es'],0]],sentence:'She buys apples, bananas and peaches.'},
 stress:{how:'בעברית ההטעמה היא בדרך כלל בסוף המילה. באנגלית היא זזה, ובהרבה מילים היא בהתחלה. ההברה המוטעמת ארוכה, חזקה וגבוהה יותר, והשאר מתקצרות. הטעמה במקום הלא נכון מקשה להבין אותך יותר מצליל לא מדויק.',
  words:['banana','hotel','computer','photograph'],stress:[['photograph',['pho','to','graph'],0],['photography',['pho','tog','ra','phy'],1],['banana',['ba','na','na'],1],['computer',['com','pu','ter'],1],['hotel',['ho','tel'],1],['interesting',['in','ter','est','ing'],0]],sentence:'The hotel has a computer and a piano.'}
};
async function lab(sound){
  sessionStart=Date.now();
  const D=LAB[sound.id]||LAB.th;const ok=w=>/^[a-z' ]+$/i.test(w);
  const pairs=shuffle((D.pairs||[]).filter(([a,b])=>ok(a)&&ok(b)&&a!==b)).slice(0,5).map(([a,b])=>({a,b}));
  const S={sound,how:D.how,pairs,endings:D.endings?{opts:D.endings.opts,items:shuffle(D.endings.items).slice(0,5)}:null,words:D.words.filter(ok),stress:shuffle(D.stress.map(([word,syllables,stressed])=>({word,syllables,stressed}))).slice(0,3),sentence:D.sentence,stage:0,i:0,ok:0,n:0};
  S.stages=['intro',...(S.pairs.length?['pairs']:[]),...(S.endings?['endings']:[]),'words',...(S.stress.length?['stress']:[]),'sentence'];
  labStep(S);
}
function labStep(S){
  const st=S.stages[S.stage];
  shell({title:'מעבדת הגייה: '+S.sound.t,back:()=>{stopSay();goTab(fromTab())},mode:'none'});
  const bar=el('div',{class:'steps'},S.stages.map((s,i)=>el('i',{class:i<S.stage?'done':i===S.stage?'on':''})));
  const nextStage=()=>{S.stage++;S.i=0;if(S.stage>=S.stages.length)return labDone(S);labStep(S)};
  const nextI=(n)=>{S.i++;if(S.i>=n)nextStage();else labStep(S)};
  const foot=(label,fn,en=true)=>{const b=el('button',{class:'primary block',onclick:fn,disabled:!en},label);return {node:el('div',{class:'footer'},el('div',{},b)),btn:b}};
  if(st==='intro'){
    const f=foot('להתחיל לתרגל',nextStage);
    show([bar,el('div',{class:'stage'},avatar(TUTOR.av),el('h2',{style:'margin:0',text:S.sound.t}),el('span',{class:'ltr muted',text:S.sound.s})),el('div',{class:'card'},el('b',{text:'איך מבטאים'}),el('p',{style:'margin:6px 0 0',text:S.how})),f.node]);return;
  }
  if(st==='pairs'){
    const p=S.pairs[S.i];const target=Math.random()<.5?'a':'b';const word=p[target];
    const f=foot('המשך',()=>nextI(S.pairs.length),false);
    const ch=el('div',{class:'grid2',style:'grid-template-columns:repeat(2,minmax(0,1fr))'},['a','b'].map(k=>el('button',{class:'mode',style:'min-height:90px;align-items:center;justify-content:center',onclick:e=>{if(ch.dataset.done)return;ch.dataset.done=1;S.n++;const b=e.currentTarget;if(k===target){S.ok++;b.style.background='var(--okbg)';skill('listen',95)}else{b.style.background='var(--badbg)';skill('listen',30);ch.children[target==='a'?0:1].style.background='var(--okbg)'}f.btn.disabled=false}},el('b',{class:'ltr',style:'font-size:24px',text:p[k]}))));
    show([bar,el('b',{text:'איזו מילה שמעתם?'}),el('div',{class:'flash',style:'min-height:140px'},el('div',{class:'row center'},el('button',{class:'primary',onclick:()=>say(word,.85)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(word,.65)},icon('slow'),'לאט')),el('div',{class:'small muted',text:'זוג '+(S.i+1)+' מתוך '+S.pairs.length})),el('div',{style:'margin-top:14px'},ch),f.node]);
    setTimeout(()=>say(word,.85),300);return;
  }
  if(st==='endings'){
    const it=S.endings.items[S.i];const [word,ans]=it;
    const f=foot('המשך',()=>nextI(S.endings.items.length),false);
    const ch=el('div',{class:'grid3'},S.endings.opts.map(([k,ipa,he])=>el('button',{class:'opt','data-noic':'1',onclick:e=>{if(ch.dataset.done)return;ch.dataset.done=1;S.n++;const b=e.currentTarget;if(k===ans){S.ok++;b.classList.add('on');b.style.background='var(--okbg)';skill('listen',95)}else{b.style.background='var(--badbg)';skill('listen',30);[...ch.children][S.endings.opts.findIndex(o=>o[0]===ans)].style.background='var(--okbg)'}say(word,.85);f.btn.disabled=false}},el('b',{dir:'ltr',text:ipa}),el('small',{text:he}))));
    show([bar,el('b',{text:'איך נשמעת הסיומת?'}),el('div',{class:'flash',style:'min-height:140px'},el('div',{class:'en',style:'font-size:34px',text:word}),el('div',{class:'row center'},el('button',{class:'primary',onclick:()=>say(word,.85)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(word,.6)},icon('slow'),'לאט')),el('div',{class:'small muted',text:'מילה '+(S.i+1)+' מתוך '+S.endings.items.length})),el('div',{style:'margin-top:14px'},ch),f.node]);
    setTimeout(()=>say(word,.85),300);return;
  }
  if(st==='words'){
    const w=S.words[S.i];
    const f=foot(S.i<S.words.length-1?'המילה הבאה':'המשך',()=>nextI(S.words.length));
    const sp=speakItem({target:w,hint:'אמרו את המילה'});
    show([bar,el('b',{text:'אמרו את המילה'}),el('div',{class:'flash',style:'min-height:150px'},el('div',{class:'en',style:'font-size:34px',text:w}),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(w,.85)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(w,.6)},icon('slow'),'לאט'))),sp.node,f.node]);return;
  }
  if(st==='stress'){
    const x=S.stress[S.i];
    const f=foot('המשך',()=>nextI(S.stress.length),false);
    const row=el('div',{class:'row center',style:'direction:ltr;gap:6px'},x.syllables.map((sy,k)=>el('button',{class:'outline',style:'font-size:22px;min-width:64px',onclick:e=>{if(row.dataset.done)return;row.dataset.done=1;S.n++;const b=e.currentTarget;if(k===+x.stressed){S.ok++;b.style.background='var(--okbg)'}else{b.style.background='var(--badbg)';row.children[+x.stressed].style.background='var(--okbg)'}f.btn.disabled=false;say(x.word,.75)}},sy)));
    show([bar,el('b',{text:'איזו הברה מודגשת?'}),el('div',{class:'flash',style:'min-height:150px'},el('div',{class:'en',style:'font-size:30px',text:x.word}),el('div',{class:'row center'},el('button',{class:'primary',onclick:()=>say(x.word,.75)},icon('vol'),'להשמיע'))),el('div',{style:'margin-top:14px'},row),el('p',{class:'small muted',style:'text-align:center',text:'בעברית רוב המילים מודגשות בסוף. באנגלית ההדגשה זזה, וזה משנה את ההבנה.'}),f.node]);
    setTimeout(()=>say(x.word,.75),300);return;
  }
  if(st==='sentence'){
    const f=foot('סיום',nextStage);
    const sp=speakItem({target:S.sentence,hint:'אמרו את המשפט כולו'});
    show([bar,el('b',{text:'משפט מסכם'}),el('div',{class:'flash'},el('div',{class:'en',style:'font-size:24px',text:S.sentence}),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(S.sentence)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(S.sentence,.75)},icon('slow'),'לאט'))),sp.node,f.node]);
  }
}
async function labDone(S){
  markDone('sound');addXP(15);await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'מעבדת הגייה: '+S.sound.t+(S.n?' · '+S.ok+'/'+S.n+' בהאזנה':''),summary:'',next:''}).catch(()=>{});
  shell({title:'מעבדת הגייה',back:()=>goTab(fromTab()),mode:'none'});
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('h2',{style:'margin:4px 0',text:'סיימת!'}),el('p',{class:'muted',text:S.n?'זיהית נכון '+S.ok+' מתוך '+S.n+' · +15 נקודות':'+15 נקודות'})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום'),el('button',{class:'outline block',onclick:()=>lab(S.sound)},'עוד סבב')))]);
}

/* ================= mistake notebook ================= */
async function notebook(){
  shell({title:'מחברת טעויות',back:()=>goTab(fromTab()),mode:'none'});
  const all=(await Mistakes.all(prof.id).catch(()=>[])).sort((a,b)=>(b.at||0)-(a.at||0));
  const t=today();const due=all.filter(m=>(m.due||t)<=t);
  if(!all.length){show([el('div',{class:'card'},el('b',{text:'המחברת ריקה בינתיים.'}),el('p',{class:'muted',style:'margin:4px 0 0',text:'כל תיקון בשיחה נשמר כאן, ויחזור לתרגול עד שהוא נשמע טבעי.'}))]);return}
  show([due.length?el('button',{class:'primary block',onclick:()=>reviewMistakes(due)},'לתרגל '+due.length+' טעויות של היום'):el('div',{class:'note',text:'אין טעויות לחזרה היום.'}),
    el('h3',{text:'כל הטעויות ('+all.length+')'}),
    el('div',{class:'list'},all.map(m=>el('div',{class:'card mistake'},el('div',{class:'from',text:m.original}),el('div',{class:'to',text:m.corrected}),el('div',{class:'small',text:m.explain_he||''}),el('div',{class:'row',style:'margin-top:8px;justify-content:space-between'},el('span',{class:'small muted',text:(m.box||0)>=3?'כמעט נלמד':'בתרגול'}),el('div',{class:'row'},el('button',{class:'outline',style:'min-height:36px','aria-label':'להשמיע',onclick:()=>say(m.corrected)},icon('vol')),el('button',{class:'ghost small',onclick:async e=>{await Mistakes.del(prof.id,m.id);e.currentTarget.closest('.card').remove()}},'הסרה'))))))]);
}
function reviewMistakes(items,then){
  let i=0;
  const step=()=>{
    if(i>=items.length){(then||notebook)();return}
    const m=items[i];
    shell({title:'מחברת טעויות',back:()=>{stopSay();notebook()},mode:'none'});
    const f=el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>{i++;step()}},i<items.length-1?'הבא':'סיום')));
    const sp=speakItem({target:m.corrected,hint:'אמרו את הגרסה הנכונה',onDone:async s=>{m.revAt=today();if(s>=80){m.box=Math.min(6,(m.box||0)+1);m.due=addDays(today(),INTERVALS[m.box]);addXP(5)}else{m.box=0;m.due=addDays(today(),1)}await Mistakes.save(prof.id,m).catch(()=>{})}});
    show([el('p',{class:'small muted',text:(i+1)+' מתוך '+items.length}),el('div',{class:'flash'},el('div',{class:'small muted',text:'במקום:'}),el('div',{class:'en mistake'},el('span',{class:'from',text:m.original})),el('div',{class:'small muted',text:'אומרים:'}),el('div',{class:'en',style:'font-size:22px',text:m.corrected}),el('div',{class:'small',text:m.explain_he||''}),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(m.corrected)},icon('vol'),'להשמיע'))),sp.node,f]);
  };
  step();
}
async function reviewMix(){
  sessionStart=Date.now();
  const t=today();const due=(await Mistakes.all(prof.id).catch(()=>[])).filter(m=>(m.due||t)<=t);
  const after=async()=>{markDone('review');await addMinutes();cards(true)};
  if(due.length)reviewMistakes(due.slice(0,8),after);else after();
}

/* ================= flashcards ================= */
async function addWord(w){
  if(!w||!w.en)return false;
  const list=await Words.all(prof.id).catch(()=>[]);
  if(list.some(x=>norm(x.en)===norm(w.en)))return false;
  await Words.save(prof.id,{id:uid(),en:String(w.en),he:String(w.he||''),example:String(w.example||''),box:0,due:today(),added:Date.now()}).catch(()=>{});
  return true;
}
async function cards(fromPlan){
  if(!fromPlan)sessionStart=Date.now();
  shell({title:'כרטיסיות מילים',back:()=>goTab(fromPlan?'today':'practice'),mode:'none'});
  const all=await Words.all(prof.id).catch(()=>[]);
  const t=today();const queue=all.filter(w=>(w.due||t)<=t).sort((a,b)=>(a.box||0)-(b.box||0));
  const gen=el('section',{},el('h3',{text:'מילים חדשות לפי נושא'}),el('div',{class:'chips'},TOPICS.map(tp=>el('button',{'data-noic':'1',onclick:e=>newWords(tp,e.currentTarget)},(EMO_TOPIC[tp]||'')+' '+tp))));
  if(!queue.length){if(fromPlan)markDone('review');show([el('div',{class:'card'},el('b',{text:all.length?'אין מילים לחזרה היום.':'עוד אין מילים.'}),el('p',{class:'muted',style:'margin:4px 0 0',text:all.length?'המילים יחזרו בימים הקרובים, לפי מה שזכרת.':'אפשר להוסיף לפי נושא, והן נוספות גם מהשיעורים והשיחות.'})),gen]);return}
  let i=0,done=0;
  const step=()=>{
    if(i>=queue.length){if(fromPlan)markDone('review');addMinutes();show([el('div',{class:'stage'},avatar(TUTOR.av),el('h2',{style:'margin:4px 0',text:'סיימת את החזרה'}),el('p',{class:'muted',text:'עברת על '+done+' מילים.'})),gen,el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום')))]);return}
    const w=queue[i];
    const back=el('div',{class:'hidden'},el('div',{style:'font-size:22px;font-weight:700',text:w.he}),w.example&&el('div',{class:'en muted',style:'text-align:center;font-size:16px;font-weight:400',text:w.example}));
    const rateRow=el('div',{class:'row center hidden',style:'margin-top:14px'},el('button',{class:'outline',onclick:()=>g2(0)},'לא ידעתי'),el('button',{class:'outline',onclick:()=>g2(1)},'קשה'),el('button',{class:'primary',onclick:()=>g2(2)},'ידעתי'));
    const heardP=el('p',{class:'small ltr',style:'text-align:center;margin:0'});
    const card=el('div',{class:'flash'},el('div',{class:'en',text:w.en}),back,
      el('div',{class:'row center'},el('button',{class:'outline','aria-label':'להשמיע',onclick:()=>say(w.en)},icon('vol')),
        el('button',{class:'outline',onclick:()=>{const p=listen();if(p)p.then(t=>{if(!t)return;const g=grade(w.en,t);heardP.textContent=(g.score>=80?'✓ ':'✗ ')+t;heardP.style.color=g.score>=80?'var(--ok)':'var(--bad)'})}},icon('mic'),'להגיד')),heardP);
    const flip=el('button',{class:'accent',onclick:()=>{back.classList.remove('hidden');rateRow.classList.remove('hidden');flip.classList.add('hidden')}},'להציג תרגום');
    async function g2(q){
      const t=today();
      if(q===2){w.box=Math.min(6,(w.box||0)+1);w.due=addDays(t,INTERVALS[w.box]);skill('vocab',92)}
      else if(q===1){w.due=addDays(t,1);skill('vocab',55)}
      else{w.box=0;w.due=t;queue.push({...w});skill('vocab',20)}
      addXP(2);await Words.save(prof.id,w).catch(()=>{});done++;i++;step()}
    show([el('div',{class:'steps'},el('i',{class:'on',style:'flex:'+Math.max(1,i)}),el('i',{style:'flex:'+Math.max(1,queue.length-i)})),el('p',{class:'small muted',style:'margin:0 0 10px',text:'נשארו '+(queue.length-i)}),card,el('div',{class:'row center',style:'margin-top:14px'},flip),rateRow,gen]);
  };
  step();
}
async function newWords(topic,btn){
  if(needAI())return;
  btn.disabled=true;btn.textContent='מכין…';
  try{
    const have=(await Words.all(prof.id).catch(()=>[])).map(w=>w.en).slice(-60).join(', ');
    const r=await ask(`${learnerCtx()} Give 8 useful spoken American English words or short phrases about "${topic}". Avoid these: ${have||'none'}. Answer ONLY with JSON: {"words":[{"en":"...","he":"Hebrew meaning","example":"short natural English example sentence"}]}`);
    let n=0;for(const w of (r.words||[]).filter(w=>enOK(w.en)))if(await addWord(w))n++;
    toast('נוספו '+n+' מילים על '+topic);cards();
  }catch(e){btn.textContent=topic;btn.disabled=false;toast(errText(e))}
}

/* ================= dictation: hear, type, check spelling ================= */
const DICT_FALLBACK={A1:['I have a big dog.','My sister is ten.','We eat lunch at one.','The bus is late today.','I like green apples.'],A2:['We went to the beach yesterday.','Can you help me with this bag?','My brother works in a big office.','I usually drink coffee in the morning.','The weather was really nice last week.'],B1:['I have been learning English for two years.','Could you tell me where the station is?','If it rains tomorrow, we will stay home.','She was tired because she worked all night.','I would rather walk than take a taxi.'],B2:['Although it was expensive, the trip was worth it.','I wish I had known about it earlier.','The meeting has been postponed until Thursday.','He apologised for not answering my message.','We should have booked the tickets in advance.']};
function charDiff(a,b){a=String(a);b=String(b);const n=a.length,m=b.length;const L=[...Array(n+1)].map(()=>Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i].toLowerCase()===b[j].toLowerCase()?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];let i=0,j=0;while(i<n&&j<m){if(a[i].toLowerCase()===b[j].toLowerCase()){out.push([b[j],0]);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else{out.push([b[j],1]);j++}}while(j<m)out.push([b[j++],1]);return out}
async function dictation(opt={}){
  if(needAI())return;sessionStart=Date.now();
  const lvl=['A1','A2','B1','B2'].includes(prof.level)?prof.level:['C1','C2'].includes(prof.level)?'B2':'A2';
  const st={list:[],i:0,res:[],topic:opt.topic||TOPICS[0]};
  ld('הכתבה','מכין משפטים…',()=>goTab(fromTab()));
  try{const r=await ask(`${learnerCtx()} Write 5 short natural English sentences for a dictation (listen and write) exercise about "${st.topic}", at ${lvl} level, 4 to 10 words each, with everyday words whose spelling is worth practising (for example silent letters, double letters, -ed and -ing endings). No names, no numbers written as digits, no abbreviations. Answer ONLY with JSON: {"sentences":[{"en":"...","he":"Hebrew translation"}]}`);
    st.list=(r.sentences||[]).filter(x=>x&&x.en&&enOK(x.en)).slice(0,5)}catch(e){}
  if(!st.list.length)st.list=DICT_FALLBACK[lvl].map(en=>({en,he:''}));
  dictStep(st);
}
function dictFix(d){const bads=d.said.filter(y=>y.bad);let k=0;
  return d.target.flatMap((x,i)=>{const pm=x.raw.match(/^(.*?)([.,!?;:]*)$/);const node=x.isNew?el('mark',{class:'add'},...charDiff((bads[k++]||{raw:''}).raw.replace(/[^\w']/g,''),pm[1]).map(([c,b])=>b?el('u',{text:c}):c),pm[2]):x.raw;return i?[' ',node]:[node]})}
function dictStep(st){
  const s=st.list[st.i];
  shell({title:'הכתבה',back:()=>goTab(fromTab()),mode:'none'});
  const inp=el('input',{dir:'ltr',type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'מה שמעת',placeholder:'Type what you hear…',style:'width:100%;font-size:19px;margin-top:12px'});
  const out=el('div',{});
  const check=()=>{const v=inp.value.trim();if(!v){toast('כתבו מה ששמעתם');return false}
    const d=diffWords(v,s.en);const words=tokens(s.en).length;const ok=d.target.filter(x=>!x.isNew).length;const pct=Math.round(ok/Math.max(1,words)*100);st.res[st.i]={v,pct};
    if(pct<100)Mistakes.save(prof.id,{id:uid(),original:v,corrected:s.en,explain_he:'איות בהכתבה',box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{});
    addXP(pct===100?5:2);skill('listen',Math.max(40,pct));dictStep(st);return true};
  const r=st.res[st.i];
  if(r){inp.value=r.v;inp.disabled=true;const d=diffWords(r.v,s.en);
    out.append(el('div',{class:'card',style:'margin-top:12px'},
      el('div',{class:'row',style:'gap:8px;align-items:center'},el('span',{class:'mbadge '+(r.pct===100?'ok':'no'),style:'position:static',text:r.pct===100?'✓':'✗'}),el('b',{text:r.pct===100?'מושלם! כתבת הכל נכון':'כתבת נכון '+r.pct+'% מהמילים'})),
      r.pct<100&&el('div',{class:'small muted',style:'margin-top:8px',text:'מה כתבת:'}),r.pct<100&&marked(d.said,'bad','bad'),
      el('div',{class:'small muted',style:'margin-top:8px',text:r.pct<100?'איך כותבים נכון (האותיות שתוקנו מסומנות בקו):':'המשפט:'}),el('div',{class:'en mk'},...dictFix(d)),
      s.he&&el('div',{class:'muted small',style:'margin-top:6px',text:s.he})))}
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}});
  const chips=el('div',{class:'chips hscroll'},TOPICS.map(tp=>el('button',{'data-noic':'1',class:tp===st.topic?'on':'',onclick:()=>dictation({topic:tp})},(EMO_TOPIC[tp]||'')+' '+tp)));
  const last=st.i>=st.list.length-1;
  const f=el('div',{class:'footer'},el('div',{},st.i>0&&el('button',{class:'outline block',onclick:()=>{st.i--;dictStep(st)}},'הקודם'),
    !r?el('button',{class:'primary block',onclick:check},'לבדוק'):last?el('button',{class:'primary block',onclick:()=>dictDone(st)},'סיום'):el('button',{class:'primary block',onclick:()=>{st.i++;dictStep(st)}},'המשפט הבא')));
  show([chips,el('div',{class:'steps',style:'margin-top:12px'},st.list.map((x,k)=>el('i',{class:k<st.i?'done':k===st.i?'on':''}))),
    el('div',{class:'flash'},el('div',{class:'muted',text:'הקשיבו וכתבו בדיוק מה ששמעתם. אותיות גדולות ופיסוק לא נבדקים.'}),
      el('div',{class:'row center'},el('button',{class:'primary',onclick:()=>say(s.en)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(s.en,.7)},icon('slow'),'לאט'))),
    inp,out,f]);
  if(!r){say(s.en);setTimeout(()=>{try{inp.focus()}catch{}},50)}
}
async function dictDone(st){
  const sc=st.res.filter(Boolean).map(r=>r.pct);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0;
  addXP(8);await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'הכתבה · '+avg+'%',summary:'כתבת '+sc.length+' משפטים, בממוצע '+avg+'% מהמילים נכונות.',next:avg<100?'המשפטים עם הטעויות נשמרו במחברת הטעויות.':''}).catch(()=>{});
  shell({title:'הכתבה',back:()=>goTab(fromTab()),mode:'none'});
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('div',{class:'score',text:avg+'%'}),el('p',{class:'muted',text:'מילים שנכתבו נכון'})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'outline block',onclick:()=>dictation({topic:st.topic})},'עוד הכתבה'),el('button',{class:'primary block',onclick:()=>goTab(fromTab())},'לתרגול')))]);
}

/* ================= read aloud ================= */
async function readTalk(){
  if(needAI())return;
  sessionStart=Date.now();
  ld('קריאה בקול','מכין קטע קריאה…',()=>goTab(fromTab()));
  try{
    const topic=(prof.interests||[])[Math.floor(Math.random()*Math.max(1,(prof.interests||[]).length))]||'everyday life';
    const r=await ask(`${learnerCtx()} Write a short, interesting text for reading aloud, on the topic "${topic}" (the topic name may be in Hebrew; write the text itself in English). Length: ${['A1','A2'].includes(prof.level||'A2')?'40 to 60':'70 to 100'} words, at the learner's level. Answer ONLY with JSON: {"title":"short English title","text":"the text","he":"natural Hebrew translation","questions":["3 short discussion questions about the text"]}`);
    if(!r.text)throw {code:'empty'};
    const R={title:r.title||'',text:r.text,he:r.he||'',questions:(r.questions||[]).slice(0,3)};
    shell({title:'קריאה בקול',back:()=>{stopSay();goTab(fromTab())},mode:'none'});
    const tr=el('div',{class:'hidden small',style:'margin-top:8px',text:R.he});
    const sp=speakItem({target:R.text,hint:'קראו את הקטע בקול'});
    show([el('div',{class:'flash',style:'align-items:stretch;text-align:start'},el('b',{class:'ltr',style:'font-size:20px',text:R.title}),el('div',{class:'en',style:'font-size:18px;font-weight:400;line-height:1.7;text-align:left',text:R.text}),tr,
        el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(R.text)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(R.text,.75)},icon('slow'),'לאט'),el('button',{class:'ghost small',onclick:()=>tr.classList.toggle('hidden')},'תרגום'))),
      sp.node,
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>startConv('readtalk',{passage:R})},'לשיחה על הקטע'),el('button',{class:'outline block',onclick:async()=>{stopSay();if(sp.tries())await addMinutes();readTalk()}},'קטע אחר, בלי שיחה')))]);
  }catch(e){shell({title:'קריאה ושיחה',back:()=>goTab(fromTab()),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:readTalk},'לנסות שוב'))])}
}

/* ================= help dialogs ================= */
function heHelp(){
  const inp=el('input',{id:'heAsk',placeholder:'למשל: אני רוצה להזמין שולחן לשניים'});
  const out=el('div',{});
  const form=el('form',{onsubmit:async e=>{e.preventDefault();if(!inp.value.trim())return;out.replaceChildren(typingDots());
      try{const r=await ask(`A native Hebrew speaker at ${prof.level||'A2'} level wants to say this in natural spoken American English: "${inp.value.trim()}". Pick each word for its exact meaning in this sentence, not a word-for-word translation. Answer ONLY with JSON: {"en":"the natural English sentence","alt":"one shorter or more casual alternative","tip_he":"one short Hebrew tip on a word or pronunciation"}`);
        out.replaceChildren(el('div',{class:'panel'},el('div',{class:'en',style:'font-size:20px;font-weight:700',text:r.en}),r.alt&&el('div',{class:'en muted',text:r.alt}),r.tip_he&&el('div',{class:'small',style:'margin-top:6px',text:r.tip_he}),
          el('div',{class:'row',style:'margin-top:10px'},el('button',{type:'button',class:'outline',onclick:()=>say(r.en)},icon('vol'),'להשמיע'),conv&&el('button',{type:'button',class:'primary',onclick:()=>{$('typeBox').value=r.en;$('dlg').close();$('typeBox').focus()}},'להשתמש במשפט'))))}
      catch(err){out.replaceChildren(el('p',{class:'err',text:errText(err)}))}}},
    el('h3',{style:'margin-top:0',text:'איך אומרים באנגלית?'}),el('label',{for:'heAsk',text:'כותבים בעברית מה רוצים להגיד'}),inp,
    el('div',{class:'row',style:'margin-top:12px'},el('button',{class:'primary',type:'submit'},'לתרגם'),el('button',{type:'button',class:'outline',onclick:()=>$('dlg').close()},'סגירה')),out);
  $('dlgBody').replaceChildren(form);$('dlg').showModal();inp.focus();
}
function askTutor(){
  if(!prof)return;
  const inp=el('textarea',{id:'tq',rows:3,placeholder:'למשל: מתי אומרים did ומתי was?',style:'min-height:90px'});
  const out=el('div',{});
  const form=el('form',{onsubmit:async e=>{e.preventDefault();if(!inp.value.trim()||needAI())return;out.replaceChildren(typingDots());
      try{const r=await ask(`${learnerCtx()} The learner asks a question in Hebrew about English: "${inp.value.trim()}". Answer in clear, friendly Hebrew for their level, short (up to 5 sentences), with 2 English example sentences. Answer ONLY with JSON: {"answer_he":"...","examples":[{"en":"...","he":"..."}]}`);
        out.replaceChildren(el('div',{class:'panel'},el('div',{style:'white-space:pre-wrap',text:r.answer_he||''}),el('ul',{class:'clean'},(r.examples||[]).map(x=>el('li',{},el('bdi',{style:'font-weight:700',text:x.en}),' · ',x.he,' ',el('button',{type:'button',class:'outline',style:'min-height:32px;padding:2px 8px','aria-label':'להשמיע',onclick:()=>say(x.en)},icon('vol')))))))}
      catch(err){out.replaceChildren(el('p',{class:'err',text:errText(err)}))}}},
    el('div',{class:'row'},avatar(TUTOR.av,'sm'),el('h3',{style:'margin:0',text:'שאלה ל'+TUTOR.name+', בעברית'})),el('label',{for:'tq',text:'מה רצית לשאול על אנגלית?'}),inp,
    el('div',{class:'row',style:'margin-top:12px'},el('button',{class:'primary',type:'submit'},'לשאול'),el('button',{type:'button',class:'outline',onclick:()=>$('dlg').close()},'סגירה')),out);
  $('dlgBody').replaceChildren(form);$('dlg').showModal();inp.focus();
}


/* ================= share ================= */
function logoSVG(big){const t=document.querySelector('svg.logo').cloneNode(true);const sfx=Math.random().toString(36).slice(2,7);t.querySelectorAll('linearGradient').forEach(g=>{const o=g.id;g.id=o+sfx;t.querySelectorAll('[fill="url(#'+o+')"]').forEach(e=>e.setAttribute('fill','url(#'+o+sfx+')'))});if(big)t.classList.add('big');return t}
const SHARE_TEXT='TalkSpring: מצאתי אפליקציה ללימוד אנגלית מדוברת מעברית: מורה שמדבר איתך, מתקן ומלמד. כדאי לפתוח ב־Chrome:';
async function shareApp(){
  const url=APP_URL;
  const full=SHARE_TEXT+' '+url;
  const copy=async b=>{try{await navigator.clipboard.writeText(full);b.textContent='הקישור הועתק'}catch{b.textContent=url}};
  const box=el('div',{},
    el('div',{style:'display:flex;gap:12px;align-items:center'},logoSVG(true),el('div',{},el('h3',{style:'margin:0',text:'לשלוח את TalkSpring'}),el('p',{class:'small muted',style:'margin:4px 0 0',text:'אתם בוחרים למי לשלוח. האפליקציה לא שולחת כלום בעצמה.'}))),
    el('div',{class:'list',style:'margin-top:14px'},
      navigator.share&&el('button',{class:'primary block',onclick:async()=>{try{await navigator.share({title:'TalkSpring',text:SHARE_TEXT,url})}catch(e){}}},'שליחה דרך הטלפון'),
      el('a',{class:'button-link',href:'https://wa.me/?text='+encodeURIComponent(full),target:'_blank',rel:'noopener',text:'שליחה בוואטסאפ'}),
      el('a',{class:'button-link',href:'mailto:?subject='+encodeURIComponent('TalkSpring: אנגלית מדוברת')+'&body='+encodeURIComponent(full),text:'שליחה במייל'}),
      el('button',{class:'outline block',onclick:e=>copy(e.currentTarget)},'העתקת הקישור')),
    el('div',{class:'note',style:'margin-top:14px'},el('b',{text:'כדאי לדעת: '}),'מי שמקבל פותח את גרסת Chrome. כדי שהמורה ידבר איתו, הוא מדביק בהגדרות מפתח Gemini חינמי משלו, בחשבון Google שלו. המפתח שלך נשאר רק במכשיר שלך.'),
    el('p',{class:'small muted',text:'בן משפחה באותו טלפון? אין צורך לשלוח. בדף הבית לוחצים על "פרופיל חדש", ולכל אחד יש מסלול משלו.'}),
    el('div',{class:'row',style:'margin-top:12px'},el('button',{class:'outline',onclick:()=>$('dlg').close()},'סגירה')));
  $('dlgBody').replaceChildren(box);$('dlg').showModal();
}

/* ================= settings ================= */
function settingsScreen(page,from){
  const backMain=prof?()=>goTab(tab):home;
  const menu=()=>settingsScreen();
  const seg=(label,opts,cur,onPick)=>{const box=el('div',{class:'opt-list',role:'radiogroup','aria-label':label});opts.forEach(([v,e,t,sub])=>{const b=el('button',{type:'button',class:'opt'+(cur()===v?' on':''),'data-noic':'1','aria-pressed':cur()===v?'true':'false',onclick:async()=>{await onPick(v);[...box.children].forEach((c,j)=>{const on=cur()===opts[j][0];c.classList.toggle('on',on);c.setAttribute('aria-pressed',on?'true':'false')})}},el('span',{class:'emo',text:e}),el('b',{text:t}),sub&&el('small',{text:sub}));box.append(b)});return box};
  const st=(ok,yes,no)=>el('small',{style:'color:'+(ok?'var(--ok)':'var(--bad)'),text:ok?yes:no});
  if(!page){
    shell({title:'הגדרות',back:backMain,mode:'none'});
    const row=(e,t,sub,go,extra)=>el('button',{class:'item set-row','data-noic':'1',onclick:go},el('span',{class:'emo-tile c1',text:e}),el('span',{style:'flex:1'},t,sub&&el('small',{text:sub})),extra||icon('left'));
    show([el('div',{class:'list'},
      prof&&row('👤','ההגדרות של '+prof.name,'מורה, רמה, מהירות, תיקונים, דמות ועוד',()=>settingsScreen('profile')),
      row('🔓','קוד המשפחה',settings.famCode?'שמור במכשיר · פותח את הדמויות':'פותח את הדמויות הנעולות, כמו מאיה',()=>settingsScreen('famcode')),
      !sampleFn&&row('🔑','חיבור המורה',aiReady()?'מחובר: '+(settings.model||''):'צריך להדביק מפתח Gemini',()=>settingsScreen('key')),
      row('🔊','בדיקת קול ומיקרופון','האם הטלפון משמיע ומקליט',()=>settingsScreen('sound')),
      (TIMES.length>0||LIVE_DIAG.length>0)&&row('⏱️','כמה זמן המורה עונה',TIMES.length?'בתור האחרון: '+secs(ttTotal(TIMES[TIMES.length-1]))+' שניות':'יופיע אחרי שיחה',()=>settingsScreen('timing')),
      row('📤','שליחה לבן משפחה או לחבר','וואטסאפ, מייל או קישור',()=>shareApp()),
      !inClaude&&row('📲','התקנה במסך הבית','איך מתקינים בטלפון',()=>settingsScreen('install'))),
      el('p',{class:'small muted',style:'margin-top:16px',text:'כאן נמצאות רק הגדרות של האפליקציה כולה. כל מה שקשור ללומד מסוים נמצא בהגדרות של הפרופיל שלו, שנפתחות גם בלחיצה על השם בראש המסך.'}),
      el('p',{class:'small muted',style:'margin-top:12px;text-align:center',text:'גרסה '+VERSION+(inClaude?' · בתוך Claude':' · גרסת Chrome')})]);
    return;
  }
  const titles={lcfix:'איך המורה מתקנת',famcode:'קוד המשפחה',profile:prof?'ההגדרות של '+prof.name:'פרופיל',daily:'יעד יומי',hehelp:'עזרה בעברית',level:'הרמה שלי',del:'מחיקת הפרופיל',kstage:'השלב בשיעורי הילדים',stt:'זיהוי הדיבור',pause:'זמן לחשוב באמצע משפט',read:'קריאה',tutor:'המורה שלי',key:'חיבור המורה',sound:'בדיקת קול ומיקרופון',timing:'כמה זמן המורה עונה',voice:'מהירות הדיבור',avatar:'הדמות בשיחה',corr:'תיקונים בזמן שיחה',install:'התקנה במסך הבית'};
  shell({title:titles[page],back:from==='who'?()=>goTab(tab):(from==='profile'||['daily','hehelp','level','del','kstage','read','stt','pause'].includes(page))?()=>settingsScreen('profile'):menu,mode:'none'});
  if(page==='profile'&&prof){
    const row=(e,t,sub,go,cls)=>el('button',{class:'item set-row'+(cls?' '+cls:''),'data-noic':'1',onclick:go},el('span',{class:'emo-tile c1',text:e}),el('span',{style:'flex:1'},t,sub&&el('small',{text:sub})),icon('left'));
    const I=ACC_INFO[TUTOR.accent]||ACC_INFO.us;
    const H=t=>el('h3',{class:'sec',text:t});
    show([H('הלימוד'),el('div',{class:'list'},
      row('🧑‍🏫','המורה שלי',TUTOR.name+' · '+I.flag+' '+I.he,()=>settingsScreen('tutor','profile')),
      !isKid()&&row('🎓','הרמה שלי',(prof.level||'?')+' · '+(LEVEL_HE[prof.level]||'')+(prof.levelAt?' · עודכנה '+prof.levelAt.split('-').reverse().join('.'):''),()=>settingsScreen('level')),
      isKid()&&row('🌱','השלב בשיעורי הילדים','שלב '+kidData().stage+' מתוך 4: '+KID_STAGE_HE[kidData().stage],()=>settingsScreen('kstage')),
      isKid()&&row('📖','קריאה',noRead()?'עוד לא קורא, הכול בתמונות וקול':'קורא, מוצגות גם מילים',()=>settingsScreen('read')),
      row('🎯','יעד יומי',(prof.daily||15)+' דקות ביום',()=>settingsScreen('daily'))),
    H('השיחה עם המורה'),el('div',{class:'list'},
      row('🔊','מהירות הדיבור',{0.8:'איטי',0.9:'קצת איטי',1:'רגיל',1.1:'מהיר'}[prof.rate]||'לפי הרמה והגיל',()=>settingsScreen('voice','profile')),
      row('✏️','תיקונים בזמן שיחה',{all:'כל טעות',important:'רק חשובות',none:'רק בסוף'}[corrMode()],()=>settingsScreen('corr','profile')),
      row(isKid()?'👨‍👩‍👧':'🎙️',isKid()?'להורים: איך המורה מתקנת בשיחה חיה':'איך המורה מתקנת בשיחה חיה',LIVE_FIX[liveFixDef()][1],()=>settingsScreen('lcfix','profile')),
      row('🎭','הדמות בשיחה',({big:'גדולה',small:'קטנה',off:'מוסתרת'}[pref('avatar')]||'גדולה')+' · '+(pref('face3d')==='off'?'ציור':'תלת־ממד כשיש'),()=>settingsScreen('avatar','profile')),
      row('🎙️','זיהוי הדיבור',pref('stt')==='gemini'?'Gemini: מדויק יותר בשמות ובמבטא':'הטלפון: מהיר, רואים את המילים תוך כדי',()=>settingsScreen('stt')),
      row('⏳','זמן לחשוב באמצע משפט',(pauseMs()/1000).toLocaleString('he')+' שניות של שקט ואז נשלח',()=>settingsScreen('pause')),
      row('🇮🇱','עזרה בעברית',{more:'תמיד להציג תרגום',less:'בלי תרגום מראש'}[prof.heHelp]||'לפי הרמה',()=>settingsScreen('hehelp')),
      ),H('הפרופיל'),el('div',{class:'list'},
      row('🔁','החלפת פרופיל','חזרה לרשימת בני המשפחה',()=>home()),
      row('✏️','עריכת הפרטים','שם, גיל, מטרה ותחומי עניין',()=>editProfile(prof)),
      row('🗑️','מחיקת הפרופיל','מוחק את ההתקדמות של '+prof.name,()=>settingsScreen('del'),'danger-row')),
      el('p',{class:'small muted',style:'margin-top:14px',text:'ההגדרות כאן שייכות רק '+heP('ל',prof.name)+'. לכל בן משפחה יש הגדרות משלו.'})]);return}
  if(page==='kstage'&&prof){const k=kidData();show([el('p',{class:'wiz-sub',text:'הגיל קבע את נקודת ההתחלה. מאז השלב עולה אחרי שני שיעורים טובים מאוד ויורד אחרי שני שיעורים קשים. אפשר גם לבחור ידנית.'}),
      seg('שלב',[1,2,3,4].map(n=>[n,['','🌱','🌿','🌳','🚀'][n],'שלב '+n+': '+KID_STAGE_HE[n],KID_STAGE_SUB[n]]),()=>k.stage,async v=>{k.stage=v;k.stageAt=today();await save()}),
      k.hist.length>0&&el('p',{class:'small muted',text:'השיעורים האחרונים: '+k.hist.slice(-5).map(h=>h.pct+'%').join(' · ')})]);return}
  if(page==='read'&&prof){show([el('p',{class:'wiz-sub',text:'לילד שעוד לא קורא, ההוראות נאמרות בקול בעברית והמילים באנגלית מוסתרות עד השלבים המתקדמים.'}),
      seg('קריאה',[[1,'🖼️','עוד לא קורא','תמונות וקול בלבד'],[0,'📖','קורא','מוצגות גם המילים']],()=>noRead()?1:0,async v=>{prof.noRead=!!v;await save()}),
      !hasHe()&&el('div',{class:'note',text:'בטלפון הזה לא נמצא קול בעברית, אז את ההוראות בעברית כדאי שמבוגר יקרא. אפשר להוסיף קול עברית בהגדרות הטלפון, בהמרת טקסט לדיבור של Google.'})]);return}
  if(page==='pause'&&prof){show([el('p',{class:'wiz-sub',text:'כמה שניות של שקט ההקלטה מחכה לפני שהיא שולחת. אפשר תמיד ללחוץ "סיימתי לדבר" כדי לשלוח מיד.'}),
      seg('זמן לחשוב',[[0,'🧭','לפי הגיל והרמה','עכשיו: '+((()=>{const x=prof.pause;prof.pause=0;const v=pauseMs();prof.pause=x;return v})()/1000)+' שניות'],[1300,'⚡','קצר','1.3 שניות'],[2000,'🙂','רגיל','2 שניות'],[3000,'🤔','ארוך','3 שניות'],[4500,'🐢','ארוך מאוד','4.5 שניות']],()=>+(prof.pause||0),async v=>{prof.pause=v||undefined;await save()})]);return}
  if(page==='stt'&&prof){const can=!!settings.key&&!sampleFn;show([el('p',{class:'wiz-sub',text:'מי הופך את מה שאומרים לטקסט'}),
      seg('זיהוי הדיבור',[['phone','📱','הזיהוי של הטלפון','מהיר, רואים את המילים תוך כדי דיבור. לפעמים טועה בשמות ישראליים'],['gemini','✨','Gemini','מדויק יותר בשמות, במקומות ובמבטא ישראלי. לוקח עוד כ־2 עד 4 שניות']],()=>pref('stt')==='gemini'?'gemini':'phone',v=>setPref('stt',v)),
      !can&&el('div',{class:'note',text:sampleFn?'בתוך אפליקציית Claude הזיהוי הוא של Claude, אז ההגדרה הזו לא משנה כאן.':'כדי להשתמש ב־Gemini צריך קודם לחבר מפתח Gemini בהגדרות הכלליות.'}),
      el('p',{class:'small muted',text:'בכל מקרה, אם נכתב משהו שלא אמרת, לוחצים על "לא מה שאמרתי?" מתחת להודעה שלך, מתקנים, והמורה עונה מחדש.'})]);return}
  if(page==='daily'&&prof){show([el('p',{class:'wiz-sub',text:'כמה זמן ביום '+prof.name+' רוצה לתרגל'}),seg('יעד',DAILY_OPTS,()=>+(prof.daily||15),async v=>{prof.daily=v;await save()})]);return}
  if(page==='hehelp'&&prof){show([el('p',{class:'wiz-sub',text:'האם להציג תרגום לעברית בשיחות מראש. תמיד אפשר לפתוח אותו בכפתור "תרגום".'}),seg('עזרה בעברית',[['auto','🧭','לפי הרמה','תרגום ברמות A1 ו־A2 ולילדים צעירים'],['more','🇮🇱','תמיד להציג תרגום','הכי נוח בהתחלה'],['less','🇬🇧','בלי תרגום מראש','רק כשלוחצים']],()=>prof.heHelp||'auto',async v=>{prof.heHelp=v==='auto'?null:v;await save()})]);return}
  if(page==='level'&&prof){show([el('p',{class:'wiz-sub',text:'הרמה עולה מעצמה כשהשיחות מראות התקדמות. אפשר גם לבדוק עכשיו או לבחור ידנית.'}),
      el('button',{class:'primary block',style:'margin-bottom:14px',onclick:()=>startConv('placement',{check:true})},'בדיקת רמה עכשיו (שש שאלות)'),
      seg('רמה',LEVEL_OPTS.filter(o=>o[0]),()=>prof.level,async v=>{setLevel(v,'manual')})]);return}
  if(page==='del'&&prof){const name=prof.name;show([el('div',{class:'card'},el('p',{style:'margin:0 0 6px;font-weight:700',text:'למחוק את הפרופיל של '+name+'?'}),el('p',{class:'small',style:'margin:0',text:'יימחקו הרמה, השיעורים שהושלמו, המילים והטעויות של '+name+'. אי אפשר לשחזר אותם. שאר הפרופילים במכשיר לא ייפגעו.'})),
      el('div',{class:'footer'},el('div',{},el('button',{class:'danger block',onclick:async()=>{await deleteProfileAll(prof.id);toast('הפרופיל של '+name+' נמחק');prof=null;await loadProfiles();home()}},'כן, למחוק את '+name),el('button',{class:'outline block',onclick:()=>settingsScreen('profile')},'ביטול')))]);return}
  if(page==='tutor'){show([el('p',{class:'wiz-sub',text:'לוחצים על מורה כדי לשמוע אותו ולבחור'}),tutorList(()=>prof&&prof.tutor,id=>{prof.tutor=id;save();pickTutor();voiceFor=''})]);return}
  if(page==='voice'&&prof){show([el('p',{class:'wiz-sub',text:'כמה מהר '+TUTOR.name+' ידבר עם '+prof.name}),seg('מהירות',[[0,'🧭','לפי הרמה והגיל','מומלץ'],[.8,'🐢','איטי'],[.9,'🚶','קצת איטי'],[1,'🙂','רגיל'],[1.1,'🐇','מהיר']],()=>+(prof.rate||0),async v=>{prof.rate=v||undefined;await save();say('This is how fast I will speak.',v||undefined)})]);return}
  if(page==='sound'||page==='voice'){
    show([el('div',{class:'card'},el('div',{class:'list'},
        el('div',{},el('b',{text:'קול: '}),st(!!(tts||('speechSynthesis' in window)),tts?'הקול של Claude':'הקול של המכשיר','לא זמין')),
        el('div',{},el('b',{text:'הקלטה: '}),st(canListen(),dict?'זיהוי הדיבור של Claude':'זיהוי הדיבור של Chrome',inClaude?'לא זמינה באפליקציית Claude':'לא זמינה בדפדפן הזה'))),
        el('button',{class:'outline',style:'margin-top:12px',onclick:()=>say('Hello! This is '+TUTOR.en+', your English tutor. Can you hear me?')},icon('vol'),'בדיקת קול'))]);
    return;
  }
  if(page==='avatar'){show([el('p',{class:'wiz-sub',text:'כמה מקום תתפוס הדמות במסך השיחה'}),seg('הדמות',[['big','🧑','גדולה'],['small','🙂','קטנה'],['off','🙈','בלי דמות']],()=>pref('avatar')||'big',v=>setPref('avatar',v)),seg('פנים בתלת־ממד',[['on','🧊','תלת־ממד','כשיש דמות כזו'],['off','🖼️','ציור','מהיר יותר בטלפון ישן']],()=>pref('face3d')||'on',v=>{setPref('face3d',v)}),mayaRow()]);return}
  if(page==='timing'){const T=[...TIMES].reverse();const cell=v=>v==null?'–':secs(v);
    show([el('p',{class:'wiz-sub',text:'מהרגע שסיימת לדבר עד שהמורה מתחיל לדבר, בתורות האחרונים בשיחה הזו מאז שהאפליקציה נפתחה'}),
      T.length?el('div',{class:'card'},el('table',{class:'ttable'},el('tr',{},['סה״כ','שקט בסוף','זיהוי','מודל','קול'].map(h=>el('th',{text:h}))),T.map(x=>{const st=ttParts(x);return el('tr',{},el('td',{},el('b',{text:cell(st.total)})),el('td',{text:cell(st.wait)}),el('td',{text:cell(st.stt)}),el('td',{text:cell(st.model)}),el('td',{text:cell(st.voice)}))})),
        el('p',{class:'small muted',style:'margin:8px 0 0',text:'שקט בסוף: כמה האפליקציה חיכתה אחרי המילה האחרונה. זיהוי: רק כשזיהוי הדיבור הוא Gemini. מודל: עד שהמשפט של המורה היה מוכן. קול: עד שהקול התחיל להישמע. המספרים בשניות.'})):el('div',{class:'note',text:'אחרי כמה תורות בשיחה יופיעו כאן הזמנים.'}),
      LIVE_DIAG.length>0&&el('details',{class:'card'},el('summary',{},el('b',{text:'תקלות בשיחה החיה ('+LIVE_DIAG.length+')'})),el('ul',{class:'small',dir:'ltr',style:'margin:6px 0 0;padding-inline-start:18px'},[...LIVE_DIAG].reverse().map(x=>el('li',{text:x.t+' '+x.what+': '+x.why}))),LIVE_REQ.n>0&&el('p',{class:'small muted',text:'בקשות ל־Gemini בשיחה החיה האחרונה, מלבד השיחה עצמה: '+Object.entries(LIVE_REQ.k).map(([k,v])=>({'turn end':'סוף משפט','check':'בדיקת משפט','translate':'תרגום'}[k]||k)+' '+v).join(', ')}))]);return}
  if(page==='lcfix'){show([el('p',{class:'wiz-sub',text:'מה המורה עושה כשיש טעות בשיחה חיה. תמיד רואים על המסך איך אומרים נכון, ובסוף מקבלים סיכום של כל הטעויות.'}),
    isKid()&&el('p',{class:'small muted',text:'בפרופיל של ילד רק כאן אפשר לשנות את זה, ולא מתוך השיחה.'}),
    seg('תיקונים בשיחה חיה',Object.entries(LIVE_FIX).map(([k,[e,t,d]])=>[k,e,t,d]),()=>liveFixDef(),v=>{if(prof){prof.lcFix=v;save()}})]);return}
  if(page==='corr'){show([el('p',{class:'wiz-sub',text:'בסוף כל שיחה תמיד מקבלים סיכום של כל הטעויות'}),el('p',{class:'small muted',text:'אם לא בוחרים, מרמה B1 המורה מתקן רק את מה שחשוב, וטעויות קטנות מופיעות בלי לעצור את השיחה'}),seg('תיקונים',[['all','✅','כל טעות','עוצרים על כל טעות וחוזרים עליה'],['important','⭐','רק טעויות חשובות','טעויות קטנות מופיעות בלי לעצור'],['none','🏁','רק בסוף השיחה','בלי הפרעות']],()=>corrMode(),v=>{if(prof){prof.corr=v;save()}else{settings.corr=v;saveSettings()}})]);return}
  if(page==='install'){show([el('div',{class:'card'},el('ol',{class:'clean',style:'padding-inline-start:20px;margin:0'},el('li',{text:'פותחים את האתר ב־Chrome בטלפון.'}),el('li',{text:'בתפריט שלוש הנקודות בוחרים "הוספה למסך הבית" או "התקנת אפליקציה".'}),el('li',{text:'האפליקציה נפתחת במסך מלא, עם האייקון של TalkSpring.'})))]);return}
  if(page==='famcode'){show([famCodeBox()]);return}
  if(page==='key'){
    const key=el('input',{id:'gKey',type:'password',autocomplete:'off',value:settings.key,placeholder:'AQ… או AIza…',dir:'ltr'});
    const model=el('select',{id:'gModel'},[['','אוטומטי: הטוב ביותר שעובד עם המפתח (מומלץ)'],...GEMINI_MODELS.map(m=>[m,MODEL_HE[m]||m])].map(([v,t])=>el('option',{value:v,selected:(settings.pinModel||'')===v},t)));
    const out=el('p',{class:'small',id:'gTest'});
    show([el('div',{class:'card'},
      el('ol',{class:'clean',style:'padding-inline-start:20px;margin:0 0 10px'},el('li',{text:'פותחים מפתח חינמי ב־Google AI Studio.'}),el('li',{text:'מעתיקים ומדביקים כאן. המפתח נשמר רק במכשיר הזה.'})),
      el('a',{href:'https://aistudio.google.com/apikey',target:'_blank',rel:'noopener',style:'font-weight:700;color:var(--primary)',text:'לפתיחת מפתח ב־Google AI Studio'}),
      el('label',{for:'gKey',text:'מפתח Gemini'}),key,
      el('details',{style:'margin-top:10px'},el('summary',{class:'small',text:'מודל (מתקדם)'}),model),
      el('p',{class:'small muted',text:'בשכבה החינמית Google עשויה להשתמש בשיחות כדי לשפר את המוצרים שלה.'})),
      out,groqCard(),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:async()=>{settings.key=key.value.replace(/\s+/g,'');settings.pinModel=model.value;saveSettings();out.style.color='';out.textContent='בודק את כל המודלים במקביל… עד 20 שניות.';
          try{const res=await probeModels();const lines=res.map(r=>(r.ok?'✅ ':'❌ ')+(MODEL_HE[r.m]||r.m)+(r.ok?' · '+(r.ms/1000).toFixed(1)+' שנ׳':' · '+(WHY_HE[r.e&&r.e.code]||'לא ענה')));
            const okL=res.filter(r=>r.ok);if(!okL.length){const e=(res.find(r=>r.e&&['bad_key','no_access','network','region'].includes(r.e.code))||res[0]).e;out.textContent=errText(e)+'\n'+lines.join('\n');out.style.color='var(--bad)';return}
            if(settings.pinModel&&okL.some(r=>r.m===settings.pinModel))settings.model=settings.pinModel;saveSettings();
            out.textContent='המורה מחובר. עובד עם '+(MODEL_HE[settings.model]||settings.model)+'.\n'+lines.join('\n');out.style.color='var(--ok)'}catch(e){out.textContent=errText(e);out.style.color='var(--bad)'}}},'שמירה ובדיקה')))]);
  }
}

/* ================= composer ================= */
$('sendBtn').addEventListener('click',()=>sendText($('typeBox').value));
$('typeBox').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendText($('typeBox').value)}});
$('micBtn').addEventListener('click',()=>{const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t);else if(t==='')$('typeBox').value=''})});
$('endBtn').addEventListener('click',endConv);
$('heHelpBtn').addEventListener('click',heHelp);$('stuckBtn').addEventListener('click',stuckHelp);
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});

/* ================= Chrome app: offline + updates ================= */
function setupPWA(){
  if(inClaude||!('serviceWorker' in navigator)||location.protocol!=='https:')return;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{try{reg.update()}catch(e){}
    reg.addEventListener('updatefound',()=>{const nw=reg.installing;nw&&nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller){
      const b=el('div',{class:'toast'},el('div',{class:'row',style:'justify-content:space-between'},el('span',{text:'יש גרסה חדשה'}),el('button',{class:'primary',style:'min-height:40px',onclick:()=>location.reload()},'לעדכן')));document.body.append(b)}})});
  }).catch(()=>{});
  const newer=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0)}return false};
  let shown=false;
  const check=async()=>{if(document.hidden||shown)return;try{const v=(await (await fetch('version.json?x='+Date.now(),{cache:'no-store'})).json()).version;if(!v||!newer(v,VERSION))return;
    navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{});
    if(!conv&&!document.body.classList.contains('wiz-on')&&!prof){location.reload();return}
    shown=true;const b=el('div',{class:'update-bar',role:'status'},el('span',{text:'יש גרסה חדשה של TalkSpring ('+v+')'}),el('button',{class:'primary',onclick:()=>location.reload()},'לעדכן עכשיו'));document.body.append(b)}catch(e){}};
  document.addEventListener('visibilitychange',check);setInterval(check,20*60*1000);setTimeout(check,4000);
}

/* ================= boot ================= */
/* ================= kids path ================= */
/* each world has two lessons of four words */
const KID_LESSONS=window.KIDS_WORLDS.flatMap(W=>[0,1].map(k=>({id:W.id+'-'+(k+1),w:W,k,words:W.words.slice(k*4,k*4+4)})));
const KID_STAGE_HE={1:'מילים בודדות',2:'משפטים קצרים',3:'שאלה ותשובה',4:'שיחה קצרה'};
const KID_STAGE_SUB={1:'שומעים, אומרים מילה ומצביעים על תמונה',2:'אומרים משפט של 3 עד 4 מילים',3:'עונים על שאלה של המורה במשפט',4:'עונים במשפט שלם ומספרים על עצמנו'};
const KID_FULL='When the child answers with one right word, that is not a mistake: give no correction, say the full sentence they meant in "reply" and invite them to say it back ("Yes! I like dogs. Can you say: I like dogs?").';
const KID_NEAR=' When the child says a word close to the right one ("house" for "home"), that is a near miss: in guide_he say "קרוב מאוד, אבל המילה היא" with the right English word, ask them to try again, and praise only when they say the right word.';
const KID_STAGE_STYLE={1:'Kid stage 1 of 4: the child knows only single words. Use single words and 2 to 3 word phrases, model every answer ("Say: dog!"), accept one-word answers with big praise.',
 2:'Kid stage 2 of 4: the child can say short frames like "It\'s a cat" and "I like dogs". Use sentences of up to 5 words and give a frame to copy when they get stuck. '+KID_FULL,
 3:'Kid stage 3 of 4: the child can answer simple questions with a short sentence. Use sentences of up to 8 words, ask what/who/where questions, give a model answer if they struggle. '+KID_FULL,
 4:'Kid stage 4 of 4: the child can talk in simple full sentences (about A1). Ask open but easy questions about their life and keep the language simple. '+KID_FULL};
const KID_START={k6:1,k8:2,k10:3};
/* "ל" + "Dana" reads as "ל־Dana", while "ל" + "דנה" stays "לדנה" */
const heP=(pre,name)=>pre+(/^[A-Za-z0-9]/.test(String(name||''))?'־':'')+(name||'');
const isKid=()=>!!(prof&&/^k/.test(prof.age||''));
const biOn=()=>{try{const lt=typeof liveTutor==='function'?liveTutor():null;return !!(isKid()||(conv&&conv.char&&conv.char.bi)||(lt&&lt.bi))}catch(e){return isKid()}};
function kidData(){
  const k=prof.kid=prof.kid||{};
  if(!k.stage){k.stage=KID_START[prof.age]||2;if(['A2','B1','B2','C1','C2'].includes(prof.level))k.stage=Math.min(4,k.stage+1);k.hist=[];k.done={};k.seen={};k.stickers=[];k.startAge=prof.age}
  k.hist=k.hist||[];k.done=k.done||{};k.seen=k.seen||{};k.stickers=k.stickers||[];
  return k;
}
const noRead=()=>prof&&(prof.noRead!==undefined?!!prof.noRead:prof.age==='k6');
function kidNext(){const k=kidData();return KID_LESSONS.find(l=>!k.done[l.id])||KID_LESSONS[(Object.keys(k.done).length)%KID_LESSONS.length]}
function kidDue(){const k=kidData(),t=today();return Object.entries(k.seen).filter(([w,s])=>(s.due||t)<=t).map(([w])=>kidWord(w)).filter(Boolean)}
function kidWord(en){for(const W of window.KIDS_WORLDS){const x=W.words.find(w=>w[0]===en);if(x)return {en:x[0],he:x[1],pic:x[2],s2:x[3],W}}return null}
const wobj=(x,W)=>({en:x[0],he:x[1],pic:x[2],s2:x[3],W});
const art=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function fill(t,w){return t.replace('{a}',art(w)).replace('{W}',cap(w)).replace('{w}',w)}
function kidSentence(o){return o.s2||fill(o.W.f2,o.en)}
/* a personal yes/no question about a new word; the child's short answer becomes a full sentence they say back */
const KID_PL={fish:'fish',sheep:'sheep',mouse:'mice'};
function kidPl(w){if(KID_PL[w])return KID_PL[w];if(/(s|x|ch|sh)$/.test(w))return w+'es';if(/[^aeiou]y$/.test(w))return w.slice(0,-1)+'ies';return w+'s'}
const KID_ASK={
 pets:o=>{const p=kidPl(o.en);return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 wild:o=>{const p=kidPl(o.en);return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 toys:o=>{const p=kidPl(o.en);return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 colors:o=>['Do you like '+o.en+'?','Yes, I like '+o.en+'.',"No, I don't like "+o.en+'.'],
 food:o=>{const p=['apple','banana','egg'].includes(o.en)?kidPl(o.en):o.en;return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 clothes:o=>{const p=['shirt','dress','hat','coat'].includes(o.en)?kidPl(o.en):o.en;return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 numbers:o=>['Is '+o.en+' your lucky number?','Yes, '+o.en+' is my lucky number.','No, '+o.en+' is not my lucky number.'],
 school:o=>{const a=/s$/.test(o.en)?o.en:art(o.en);return ['Do you have '+a+' in your bag?','Yes, I have '+a+' in my bag.',"No, I don't have "+a+' in my bag.']},
 nature:o=>{const p={sun:'the sun',rain:'the rain',sea:'the sea',snow:'snow',cloud:'clouds',tree:'trees',flower:'flowers',star:'stars'}[o.en]||o.en;return ['Do you like '+p+'?','Yes, I like '+p+'.',"No, I don't like "+p+'.']},
 actions:o=>['Do you like to '+o.en+'?','Yes, I like to '+o.en+'.',"No, I don't like to "+o.en+'.'],
 feelings:o=>['happy','hungry','tired','hot','cold'].includes(o.en)?['Are you '+o.en+' today?','Yes, I am '+o.en+' today.',"No, I'm not "+o.en+' today.']:null};
function kidAsk(o){const f=KID_ASK[o.W.id];return f?f(o):null}
function yesNo(t){t=String(t||'').toLowerCase();if(/\b(no|nope|not|don'?t|can'?t|isn'?t|nah)\b|לא/.test(t))return 'no';if(/\b(yes|yeah|yep|yup|sure|i do|i like|i can|i am|i'?m|of course|ok|okay)\b|כן/.test(t))return 'yes';return null}
/* Let's Talk at the end of a world: pictures from its lessons, one question at a time about the child */
/* talk questions are choices ("A or B?"), so they never repeat the yes/no questions of the lessons */
function kidNoun(o){const w=o.en,id=o.W.id;if(['pets','wild','toys'].includes(id))return kidPl(w);if(id==='food')return ['apple','banana','egg'].includes(w)?kidPl(w):w;
  if(id==='clothes')return ['shirt','dress','hat','coat'].includes(w)?kidPl(w):w;if(id==='nature')return {sun:'the sun',rain:'the rain',sea:'the sea',cloud:'clouds',tree:'trees',flower:'flowers',star:'stars'}[w]||w;return w}
const KID_CHOOSE={actions:[(a,b)=>'What can you do? Can you '+a.en+' or '+b.en+'?',x=>'I can '+x.en+'.'],
 feelings:[(a,b)=>'How do you feel now? '+cap(a.en)+' or '+b.en+'?',x=>'I feel '+x.en+'.'],
 numbers:[(a,b)=>'What is your lucky number? '+cap(a.en)+' or '+b.en+'?',x=>'My lucky number is '+x.en+'.'],
 body:'what',family:'what',home:'what',school:'what'};
function kidChoice(a,b){const t=KID_CHOOSE[a.W.id];if(t==='what')return {q:'What is this? '+cap(art(a.en))+' or '+art(b.en)+'?',full:x=>'It is '+art(x.en)+'.',quiz:true};
  if(t)return {q:t[0](a,b),full:t[1],quiz:false};return {q:'Do you like '+kidNoun(a)+' or '+kidNoun(b)+'?',full:x=>'I like '+kidNoun(x)+'.',quiz:false}}
const FEEL_SCENES=[
 {feel:'happy',he:'שמח',face:'😊',other:'sad',otherFace:'😢',hint:'תראו את הפה שלו, הוא מחייך',scene:'😊🎂🎈',because:'🎂',not:'🌧️',full:'He is happy because it is his birthday.',react:'Oh, it is his birthday! That is happy.'},
 {feel:'sad',he:'עצוב',face:'😢',other:'happy',otherFace:'😊',hint:'תראו את הפה שלו, הוא לא מחייך',scene:'😢🎈💨',because:'🎈',not:'🍕',full:'He is sad because his balloon flew away.',react:'Oh no, his balloon flew away. That is sad.'},
 {feel:'scared',he:'מפוחד',face:'😨',other:'happy',otherFace:'😊',hint:'תראו את העיניים שלו, הן גדולות ופתוחות',scene:'😨⛈️',because:'⛈️',not:'🍦',full:'He is scared because of the storm.',react:'Oh, the storm is loud. That is scary.'},
 {feel:'hungry',he:'רעב',face:'😋',other:'tired',otherFace:'😴',hint:'תראו, הוא מסתכל על הצלחת',scene:'😋🍽️',because:'🍽️',not:'🛏️',full:'He is hungry because his plate is empty.',react:'Oh, his plate is empty. He wants to eat!'},
 {feel:'tired',he:'עייף',face:'😴',other:'angry',otherFace:'😠',hint:'תראו, העיניים שלו נסגרות',scene:'😴🌙',because:'🌙',not:'☀️',full:'He is tired because it is late.',react:'Oh, it is late at night. Time to sleep.'},
 {feel:'cold',he:'קר לו',face:'🥶',other:'hot',otherFace:'🥵',hint:'תראו, הוא רועד',scene:'🥶❄️',because:'❄️',not:'🔥',full:'He is cold because it is snowing.',react:'Oh, it is snowing. Brrr!'}];
function kidTalk(W){stopSay();sessionStart=sessionStart||Date.now();const k=kidData();
  const safe=W.id==='feelings'?['happy','hungry','tired','hot','cold']:W.id==='family'?['baby','brother','sister','grandma','grandpa']:null;
  const all=shuffle(W.words.map(x=>wobj(x,W)).filter(o=>!safe||safe.includes(o.en)));const words=all.slice(0,4);
  const L={l:{id:W.id+'-talk',w:W,k:2,talk:true},W,stage:k.stage,nw:words,review:[],first:0,total:0,wrongRun:0,rightRun:0,said:0,si:0,ii:0,hard:new Set(),answers:[]};
  const w8=W.id==='actions'?all.slice(0,8):words;L.pairsQ=[0,2,4,6].map(i=>[w8[i],w8[i+1]]).filter(p=>p[0]&&p[1]);L.whyList=W.id==='feelings'?shuffle(FEEL_SCENES).slice(0,2):[];
  L.steps=[...(L.whyList.length?['why']:[]),'talk'];kidStep(L)}
function kidCommand(o){const a=o.W.act;if(a==='touch')return 'Touch your '+o.en+'!';if(a==='be')return 'Move like '+art(o.en)+'!';if(a==='do')return cap(o.en)+'!';if(a==='show')return 'Show me '+o.en+'!';return null}

/* sounds that say right and wrong without words */
let kidAC=null;
function tone(seq){try{kidAC=kidAC||new (window.AudioContext||window.webkitAudioContext)();const t0=kidAC.currentTime;seq.forEach(([f,d,at])=>{const o=kidAC.createOscillator(),g=kidAC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t0+at);g.gain.exponentialRampToValueAtTime(.18,t0+at+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+at+d);o.connect(g).connect(kidAC.destination);o.start(t0+at);o.stop(t0+at+d+.05)})}catch(e){}}
const yay=()=>tone([[660,.14,0],[880,.22,.12]]);
const oops=()=>tone([[330,.25,0]]);
const fanfare=()=>tone([[523,.12,0],[659,.12,.12],[784,.12,.24],[1047,.35,.36]]);
/* Hebrew voice for instructions, so a child who can't read yet can follow */
let heVoice;
function sayHe(text){return new Promise(res=>{try{if(!('speechSynthesis' in window))return res();if(heVoice===undefined){const vs=speechSynthesis.getVoices();heVoice=vs.find(v=>/^(he|iw)/i.test(v.lang))||null}if(!heVoice&&!speechSynthesis.getVoices().length)heVoice=undefined;if(!heVoice)return res();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(speakableHe(text));u.lang='he-IL';u.voice=heVoice;u.rate=.95;u.onend=res;u.onerror=res;speechSynthesis.speak(u);setTimeout(res,9000)}catch(e){res()}})}
const hasHe=()=>{try{return speechSynthesis.getVoices().some(v=>/^(he|iw)/i.test(v.lang))}catch(e){return false}};
async function guide(he,en){if(noRead()||kidData().stage===1)await sayHe(he);if(en)await say(en)}
function confetti(){const box=el('div',{class:'kconf','aria-hidden':'true'},...['⭐','🎉','✨','🌟','🎈'].flatMap(e=>[e,e]).map((e,i)=>el('span',{style:'--i:'+i,text:e})));document.body.append(box);setTimeout(()=>box.remove(),1600)}

/* ============ letters and sounds ============ */
/* the teacher never says a word before the child reads it; a hard word is broken into its sounds */
const PH_FALLBACK_NOTE={shown:false};
function phData(){const k=kidData();k.ph=k.ph||{done:{},letters:{}};k.ph.done=k.ph.done||{};k.ph.letters=k.ph.letters||{};return k.ph}
function phIpa(key){const L=window.PH_LETTERS[key]||window.PH_SOUNDS[key];return L&&L.ipa}
/* one sound, said exactly (the free voice on the device); without it, the friend's word stands in */
async function phPlay(key,o){o=o||{};const ipa=o.ipa||phIpa(key);const ctx=mayaCtx();
  if(ipa&&KT&&KT.ready()&&!kokoroOff&&ctx){try{if(ctx.state!=='running')await Promise.race([ctx.resume(),new Promise(r=>setTimeout(r,400))]);const g=sayGen;
    const buf=await KT.speakBuffer(ctx,'/'+ipa+'/',{voice:'af_heart',speed:o.speed||.85});if(g!==sayGen)return;
    await new Promise(res=>{try{const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);plainSrc=s;s.onended=()=>{if(plainSrc===s)plainSrc=null;res()};s.start()}catch(e){res()}});return}catch(e){vlog('ph error',e&&e.message||e)}}
  const L=window.PH_LETTERS[key]||window.PH_SOUNDS[key];
  if(!PH_FALLBACK_NOTE.shown){PH_FALLBACK_NOTE.shown=true;toast('צלילי האותיות עוד יורדים למכשיר. עד אז המורה אומרת את המילה של האות',6000)}
  if(L&&L.w)await say(L.w,.8)}
/* the sounds of a word one by one, each letter lighting up; the whole word only when asked */
function phSplit(w){const out=[];for(let i=0;i<w.length;i++){const two=w.slice(i,i+2);if(window.PH_SOUNDS[two]){out.push(two);i++}else out.push(w[i])}return out}
async function phSoundOut(tiles,parts,withWord,word){for(let i=0;i<parts.length;i++){if(tiles[i]&&!tiles[i].isConnected)return;tiles.forEach((t,j)=>t.classList.toggle('lit',j===i));await phPlay(parts[i]);await new Promise(r=>setTimeout(r,180))}
  tiles.forEach(t=>t.classList.add('lit'));if(withWord)await say(word,.85);setTimeout(()=>tiles.forEach(t=>t.classList.remove('lit')),600)}
function phPath(){
  tab='path';shell({title:'אותיות וצלילים',back:()=>goTab('path'),mode:'none'});const P=phData();
  const nx=window.PH_UNITS.find(u=>!P.done[u.id])||window.PH_UNITS[0];
  show([el('p',{class:'wiz-sub',text:'לומדים את הצליל של כל אות, ואז קוראים מילים לבד'}),
    el('div',{class:'list'},window.PH_UNITS.map((u,i)=>{const st=P.done[u.id];const open=i===0||P.done[window.PH_UNITS[i-1].id];
      return el('button',{class:'kworld ph'+(st?' done':'')+(u===nx?' cur':''),disabled:!open,onclick:()=>phLesson(u),'aria-label':'יחידה '+(i+1)+': '+u.t+(st?', הושלמה':'')},
        el('span',{class:'kw-e',text:u.letters?u.letters.map(l=>window.PH_LETTERS[l].pic).slice(0,2).join(''):u.kind==='two'?'🚢🐥':u.kind==='magic'?'🪄':u.kind==='family'?'🐱🎩':u.kind==='sight'?'👀':'👏'}),
        el('b',{style:'flex:1;text-align:start'},el('bdi',{dir:'ltr',text:u.t})),el('small',{text:st?'★'.repeat(st):(u===nx?'הבא':open?'':'🔒')}))}))]);
  const ctx=mayaCtx();voiceGate({voice:'af_heart',he:'המורה'}).catch(()=>{})}
function phLesson(u){stopSay();sessionStart=sessionStart||Date.now();const k=kidData();
  const L={u,ph:true,stage:k.stage,si:0,ii:0,first:0,total:0,hard:new Set(),read:[],W:{he:'אותיות וצלילים'}};
  if(u.letters)L.steps=[...u.letters.flatMap(l=>[['meet',l],['trace',l]]),['first'],['blend'],...(u.odd?[['odd']]:[]),...(u.story?[['story']]:[])];
  else if(u.kind==='two')L.steps=[...u.sounds.map(s=>['meet',s]),['first'],['blend'],['odd'],['story']];
  else if(u.kind==='magic')L.steps=[['magic'],['story']];
  else if(u.kind==='family')L.steps=[['rhyme'],['story']];
  else if(u.kind==='sight')L.steps=[['sight'],['story']];
  else L.steps=[['claps']];
  shell({title:'אותיות וצלילים',back:()=>{stopSay();phPath()},mode:'none'});kidOpening({today:'אותיות וצלילים, \u2066'+u.t+'\u2069',onGo:()=>phStep(L)})}
const PHSTEP={meet:['🔤','אות חדשה','מקשיבים לצליל ואומרים אותו'],trace:['✍️','כותבים את האות','עוברים עם האצבע על האות'],first:['👂','באיזה צליל מתחיל?','לוחצים על התמונה שמתחילה בצליל'],
  blend:['🧩','מחברים צלילים','קוראים את המילה לבד. אפשר לשמוע את הצלילים'],odd:['🕵️','מי שונה?','איזו מילה מתחילה בצליל אחר?'],story:['📖','קוראים סיפור קטן','קוראים את המשפט בקול. לוחצים על מילה קשה כדי לשמוע את הצלילים שלה'],
  magic:['🪄','ה־E הקסומה','E בסוף המילה משנה את הצליל של האות באמצע'],rhyme:['🎶','מילים מתחרזות','לוחצים על כל המילים שנשמעות אותו דבר בסוף'],sight:['👀','מילים שקוראים במבט','שומעים מילה ולוחצים על המילה הכתובה'],claps:['👏','מחיאות כפיים','מוחאים כף על כל חלק במילה']};
function phStep(L){
  const [step,arg]=L.steps[L.si];const [e,title,he]=PHSTEP[step];const u=L.u;
  shell({title:'אותיות וצלילים',back:()=>{stopSay();phPath()},mode:'none'});
  const bar=el('div',{class:'steps',role:'progressbar','aria-valuenow':L.si+1,'aria-valuemax':L.steps.length},L.steps.map((s,i)=>el('i',{class:i<L.si?'done':i===L.si?'on':''})));
  const head=el('div',{class:'khead'},el('span',{class:'kbig',text:e}),el('b',{style:'flex:1',text:title}),el('button',{class:'outline kround','aria-label':'לשמוע את ההוראה',onclick:()=>sayHe(he)},'🔊'));
  const next=()=>{stopSay();L.ii=0;L.si++;if(L.si>=L.steps.length)return phDone(L);phStep(L)};
  const go=(label,fn)=>el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:fn},label)));
  const intro=L.ii===0;const known=Object.keys(phData().letters);
  if(step==='meet'){const S=window.PH_LETTERS[arg]||window.PH_SOUNDS[arg];
    const sp=kidSay({target:S.w,word:S.w,L:{stage:1,said:0},he:''});
    show([bar,head,el('div',{class:'kcard'},el('div',{class:'phbig',dir:'ltr'},arg.length===1?arg.toUpperCase()+' '+arg:arg),
        el('button',{class:'kpic huge','aria-label':'לשמוע את הצליל',onclick:()=>phPlay(arg)},el('span',{class:'kp',text:S.pic})),el('b',{class:'kword',dir:'ltr',text:S.w}),
        el('div',{class:'small muted',text:'הצליל דומה ל'+S.he}),el('button',{class:'outline',onclick:async()=>{await phPlay(arg);await phPlay(arg);await say(S.w,.85)}},'🔊 הצליל')),
      el('p',{class:'kinst',text:'אומרים את הצליל, ואז את המילה '+S.w}),sp.node,go('הלאה ←',()=>{phData().letters[arg]=1;next()})]);
    (async()=>{await say('This is '+(arg.length===1?arg:arg.split('').join(' '))+'. It says:');await phPlay(arg);await phPlay(arg);await say(S.w,.85);await sayHe('הצליל דומה ל'+S.he+'. עכשיו אתם')})();
    return}
  if(step==='trace'){const cv=el('canvas',{class:'phtrace',width:300,height:300,'aria-label':'משטח לכתיבת האות '+arg});const ctx=cv.getContext('2d');let done=false;
    const mask=document.createElement('canvas');mask.width=mask.height=300;const mx=mask.getContext('2d');if(!ctx||!mx)return next();mx.font='bold 230px system-ui, sans-serif';mx.textAlign='center';mx.textBaseline='middle';mx.fillText(arg,150,160);
    const md=mx.getImageData(0,0,300,300).data;let total=0;for(let i=3;i<md.length;i+=4)if(md[i]>100)total++;
    const paint=()=>{ctx.clearRect(0,0,300,300);ctx.fillStyle='rgba(120,120,140,.25)';ctx.font=mx.font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(arg,150,160)};paint();
    const hit=new Uint8Array(300*300);let drawing=false,last=null;
    const pos=ev=>{const r=cv.getBoundingClientRect();return [(ev.clientX-r.left)*300/r.width,(ev.clientY-r.top)*300/r.height]};
    const mark=(x,y)=>{for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){const X=Math.round(x+dx),Y=Math.round(y+dy);if(X>=0&&Y>=0&&X<300&&Y<300&&dx*dx+dy*dy<=196)hit[Y*300+X]=1}};
    const check=()=>{if(done)return;let c=0;for(let i=0;i<hit.length;i++)if(hit[i]&&md[i*4+3]>100)c++;if(c/total>=.55){done=true;yay();addXP(1);fb.textContent='👏 יפה מאוד!';sayHe('יפה מאוד');nb.classList.remove('hidden')}};
    cv.onpointerdown=ev=>{drawing=true;last=pos(ev);cv.setPointerCapture(ev.pointerId)};
    cv.onpointermove=ev=>{if(!drawing)return;const p=pos(ev);ctx.strokeStyle='#5b7cfa';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(last[0],last[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();
      const n=Math.ceil(Math.hypot(p[0]-last[0],p[1]-last[1])/4)||1;for(let i=0;i<=n;i++)mark(last[0]+(p[0]-last[0])*i/n,last[1]+(p[1]-last[1])*i/n);last=p};
    cv.onpointerup=()=>{drawing=false;check()};
    const fb=el('div',{class:'kfb','aria-live':'polite'});const nb=go('הלאה ←',next);nb.classList.add('hidden');
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},cv,el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>{hit.fill(0);paint()}},'↺ מחדש'),el('button',{class:'ghost small',onclick:()=>{done=true;nb.classList.remove('hidden')}},'דילוג'))),fb,nb]);
    sayHe('עוברים עם האצבע על האות').then(()=>phPlay(arg));return}
  const pool=(u.letters||u.sounds||[]);
  if(step==='first'){const keys=L.firstKeys=L.firstKeys||shuffle(pool).slice(0,3);const key=keys[L.ii];if(!key)return next();
    const S=window.PH_LETTERS[key]||window.PH_SOUNDS[key];const snd=w=>{const f=phSplit(w)[0];return f==='c'||f==='k'?'k':f};const others=shuffle(Object.entries(window.PH_LETTERS).filter(([l,x])=>!pool.includes(l)&&!['x','q'].includes(l)&&snd(x.w)!==snd(S.w)&&!(window.PH_SOUNDS[S.w.slice(0,2)]&&x.w.startsWith(S.w.slice(0,2))))).slice(0,2).map(([l,x])=>x);
    const opts=shuffle([S,...others]);let tries=0;const nb=go('הלאה ←',()=>{L.ii++;phStep(L)});nb.classList.add('hidden');
    const grid=el('div',{class:'kgrid n3'},opts.map(o=>el('button',{class:'kpic','aria-label':o.w,onclick:ev=>{if(grid.dataset.done)return;
      if(o===S){grid.dataset.done=1;ev.currentTarget.classList.add('right');yay();L.total++;if(!tries)L.first++;say(o.w).then(()=>nb.classList.remove('hidden'))}
      else{tries++;ev.currentTarget.classList.add('wrong');oops();say(o.w).then(()=>sayHe('זה מתחיל בצליל אחר. מקשיבים שוב:')).then(()=>phPlay(key))}}},el('span',{class:'kp',text:o.pic}))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kask'},el('button',{class:'primary kround big','aria-label':'לשמוע את הצליל',onclick:()=>phPlay(key)},'🔊')),grid,nb]);
    (intro?sayHe(he):Promise.resolve()).then(()=>say('Which one starts with')).then(()=>phPlay(key));return}
  if(step==='blend'){const list=u.words;const it=list[L.ii];if(!it)return next();const [w,pic]=it;const parts=phSplit(w);
    const tiles=parts.map(p=>el('span',{class:'phtile',text:p}));const picEl=el('span',{class:'kp huge-e phhide',text:pic});let tries=0,done=false;
    const fb=el('div',{class:'kfb','aria-live':'polite'});const nb=go(L.ii<list.length-1?'המילה הבאה ←':'הלאה ←',()=>{if(!done){L.hard.add(w)}L.ii++;phStep(L)});
    const win=()=>{done=true;picEl.classList.remove('phhide');yay();addXP(2);L.total++;if(!tries)L.first++;L.read.push(w);fb.replaceChildren(el('span',{class:'kbig',text:'👏'}),el('b',{text:'קראתם לבד!'}));say(w)};
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לקרוא בקול',onclick:()=>{if(done)return;if(!canListen()){win();return}const p=listen();if(p)p.then(t=>{if(!t||done)return;
      const tk=tokens(t).map(x=>x.n);const good=tk.some(x=>sim(x,norm(w))>=.75);
      if(good)return win();tries++;
      const apart=tk.length>=2&&tk.every(x=>x.length<=2);
      if(apart){fb.replaceChildren(el('b',{text:'תגידו את זה מהר יותר, כמו מילה אחת'}));sayHe('תגידו את זה מהר יותר, כמו מילה אחת');return}
      if(tries===1){fb.replaceChildren(el('b',{text:'קרוב! נקשיב לצלילים שוב ונחבר אותם'}));sayHe('קרוב! נקשיב לצלילים שוב').then(()=>phSoundOut(tiles,parts,false,w))}
      else{fb.replaceChildren(el('b',{text:'המילה היא '+w+'. עכשיו אתם'}));L.hard.add(w);phSoundOut(tiles,parts,true,w)}})}},icon('mic'));
    const demo=L.ii===0&&u.id==='u1';
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},picEl,el('div',{class:'phword',dir:'ltr'},tiles),
        el('button',{class:'outline',onclick:()=>phSoundOut(tiles,parts,false,w)},'🔊 הצלילים')),el('div',{class:'row center'},mic),
      el('div',{class:'row center'},el('button',{class:'ghost small',onclick:win},'✋ קראתי בקול')),fb,nb]);
    (async()=>{if(intro)await sayHe(demo?'קודם אני מראה: מחברים את הצלילים למילה':'עכשיו אתם קוראים לבד. אני מחכה');if(demo){await phSoundOut(tiles,parts,true,w);done=true;picEl.classList.remove('phhide');L.read.push(w)}})();
    return}
  if(step==='odd'){const set=(u.odd||[])[0];if(!set||L.ii>0)return next();const items=[[set[0],set[1]],[set[2],set[3]],[set[4],set[5]]];const firsts=items.map(x=>phSplit(x[0])[0]);
    const oddIdx=firsts.findIndex((f,i)=>firsts.filter(g=>g===f).length===1);let tries=0;const nb=go('הלאה ←',next);nb.classList.add('hidden');
    const grid=el('div',{class:'kgrid n3'},items.map((x,i)=>el('button',{class:'kpic','aria-label':x[0],onclick:ev=>{if(grid.dataset.done)return;say(x[0]);
      if(i===oddIdx){grid.dataset.done=1;ev.currentTarget.classList.add('right');yay();L.total++;if(!tries)L.first++;nb.classList.remove('hidden')}else{tries++;ev.currentTarget.classList.add('wrong');oops();sayHe('זאת מתחילה כמו עוד מילה. נסו אחרת')}}},el('span',{class:'kp',text:x[1]}),!noRead()&&el('b',{dir:'ltr',text:x[0]}))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),grid,nb]);
    sayHe(he).then(async()=>{for(const x of items){await say(x[0]);await new Promise(r=>setTimeout(r,300))}});return}
  if(step==='story'){const [sent,pic]=u.story;const words=sent.split(' ');let done=false;
    const fb=el('div',{class:'kfb','aria-live':'polite'});
    const line=el('div',{class:'phstory',dir:'ltr'},words.map(x=>{const bare=x.replace(/[^A-Za-z]/g,'').toLowerCase();const sight=['the','is','a','i','on','in','my','to','you','he','she','we','go','no','see','like','can','fly'].includes(bare);
      return el('button',{class:'phw',onclick:ev=>{if(sight)say(bare);else{const ts=[...ev.currentTarget.querySelectorAll('i')];phSoundOut(ts,phSplit(bare),true,bare);L.hard.add(bare)}}},...(sight?[x]:x.split('').map(ch=>el('i',{text:ch}))))}));
    const target=sent;const sp=kidSay({target,word:words.find(x=>x.length>2)||words[0],L:{stage:3,said:0},he:''});
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:pic}),line),sp.node,go('הלאה ←',()=>{L.read.push(sent);L.total++;if(sp.ok())L.first++;next()})]);
    sayHe('קוראים את המשפט לבד, בקול. אני מקשיבה');return}
  if(step==='magic'){const pr=u.pairs[L.ii];if(!pr)return next();const [a,b,pic]=pr;let phase=0;
    const word=el('div',{class:'phword',dir:'ltr'},a.split('').map(ch=>el('span',{class:'phtile',text:ch})));const fb=el('div',{class:'kfb','aria-live':'polite'});
    const eBtn=el('button',{class:'primary',onclick:()=>{if(phase!==1)return;phase=2;word.append(el('span',{class:'phtile magic',text:'e'}));sayHe('ה־E קסומה ושקטה: היא לא נשמעת, אבל האות באמצע אומרת את השם שלה').then(()=>{fb.textContent='עכשיו קוראים את המילה החדשה';})}},'🪄 מוסיפים E');
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לקרוא בקול',onclick:()=>{if(!canListen())return;const tgt=phase<2?a:b;const p=listen();if(p)p.then(t=>{if(!t)return;const ok=tokens(t).some(x=>sim(x.n,tgt)>=.75);
      if(ok){yay();L.total++;L.first++;L.read.push(tgt);if(phase===0){phase=1;fb.textContent='יפה! עכשיו מוסיפים E';say(a)}else{fb.replaceChildren(el('span',{class:'kp',text:pic}),el('b',{dir:'ltr',text:' '+b}));say(b)}}
      else if(phase===2&&tokens(t).some(x=>sim(x.n,a)>=.75)){fb.textContent='זה עדיין '+a+'. עם E הצליל באמצע משתנה. נקשיב:';phPlay(b.slice(1,2)+'_e')}
      else{fb.textContent='קרוב! נקשיב לצלילים';phSoundOut([...word.children],phase<2?phSplit(a):[a[0],a[1]+'_e',a[2]],false,tgt)}})}},icon('mic'));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},word,eBtn),el('div',{class:'row center'},mic),el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>{if(phase===0){phase=1;say(a)}else if(phase===2){L.read.push(b);fb.replaceChildren(el('span',{class:'kp',text:pic}),el('b',{dir:'ltr',text:' '+b}));say(b)}}},'✋ קראתי בקול')),fb,
      go(L.ii<u.pairs.length-1?'הבא ←':'הלאה ←',()=>{L.ii++;phStep(L)})]);
    sayHe(intro?'קוראים את המילה לבד, ואז מוסיפים E':'קוראים את המילה לבד');return}
  if(step==='rhyme'){const f=u.fams[L.ii];if(!f)return next();const [end,ws,odd]=f;const items=shuffle([...ws.slice(0,3),odd]);let found=0,tries=0;
    const nb=go(L.ii<u.fams.length-1?'הבא ←':'הלאה ←',()=>{L.ii++;phStep(L)});nb.classList.add('hidden');
    const grid=el('div',{class:'kgrid'},items.map(x=>el('button',{class:'kpic','aria-label':x[0],onclick:ev=>{const b=ev.currentTarget;if(b.dataset.done)return;say(x[0]);
      if(x!==odd){b.dataset.done=1;b.classList.add('right','ringed');found++;if(found===3){yay();L.total++;if(!tries)L.first++;sayHe('כל הכבוד! כולן נגמרות ב־'+end.split('').join(' '));nb.classList.remove('hidden')}}
      else{tries++;b.classList.add('wrong');oops();sayHe('זאת לא נגמרת אותו דבר. מקשיבים לסוף המילה')}}},el('span',{class:'kp',text:x[1]}),el('b',{dir:'ltr',text:x[0]}))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'phbig small',dir:'ltr'},'-'+end),grid,nb]);
    (intro?sayHe(he):Promise.resolve()).then(()=>sayHe('מחפשים מילים שנגמרות ב')).then(()=>phSoundOut([],phSplit(end),false,end));return}
  if(step==='sight'){const list=L.sightList=L.sightList||shuffle(u.sight).slice(0,6);const w=list[L.ii];if(!w)return next();
    const opts=shuffle([w,...shuffle(u.sight.filter(x=>x!==w)).slice(0,2)]);let tries=0;const nb=go('הלאה ←',()=>{L.ii++;phStep(L)});nb.classList.add('hidden');
    const grid=el('div',{class:'phsight'},opts.map(x=>el('button',{class:'phsw',dir:'ltr',onclick:ev=>{if(grid.dataset.done)return;
      if(x===w){grid.dataset.done=1;ev.currentTarget.classList.add('right');yay();L.total++;if(!tries)L.first++;say(w);nb.classList.remove('hidden')}else{tries++;ev.currentTarget.classList.add('wrong');oops();sayHe('קרוב מאוד, אבל זאת המילה '+x+'. מקשיבים שוב').then(()=>say(w))}}},x)));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kask'},el('button',{class:'primary kround big','aria-label':'לשמוע',onclick:()=>say(w)},'🔊')),grid,nb]);
    (intro?sayHe(he):Promise.resolve()).then(()=>say(w));return}
  if(step==='claps'){const c=u.claps[L.ii];if(!c)return next();const [w,pic,n,hw,hn]=c;let count=0,done=false;
    const dots=el('div',{class:'phclaps'});const fb=el('div',{class:'kfb','aria-live':'polite'});const nb=go(L.ii<u.claps.length-1?'הבא ←':'הלאה ←',()=>{L.ii++;phStep(L)});nb.classList.add('hidden');
    const check=el('button',{class:'primary',onclick:()=>{if(done)return;if(count===n){done=true;yay();L.total++;L.first++;fb.textContent=n===hn?('גם בעברית '+hw+' זה '+hn+' מחיאות'):('בעברית '+hw+' זה '+hn+(hn===1?' מחיאה':' מחיאות')+', ובאנגלית '+w+' זה '+n);sayHe(fb.textContent);nb.classList.remove('hidden')}
      else{oops();sayHe('נספור שוב יחד. מקשיבים לאט');count=0;dots.replaceChildren();say(w,.6)}}},'✔ בדיקה');
    const clap=el('button',{class:'kpic yn','aria-label':'מחיאת כף',onclick:()=>{if(done)return;count++;dots.append(el('span',{text:'👏'}));tone([[880,.06,0]])}},el('span',{class:'kp',text:'👏'}));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:pic}),el('b',{class:'kword',dir:'ltr',text:w}),el('button',{class:'outline',onclick:()=>say(w,.7)},'🔊 לשמוע לאט')),el('div',{class:'row center'},clap),dots,el('div',{class:'row center'},check),fb,nb]);
    (intro?sayHe(he):Promise.resolve()).then(()=>say(w,.7));return}
}
async function phDone(L){stopSay();const P=phData();const pct=L.total?Math.round(L.first/L.total*100):100;const stars=pct>=85?3:pct>=60?2:1;
  P.done[L.u.id]=Math.max(stars,P.done[L.u.id]||0);const k=kidData();const pic=L.u.letters?window.PH_LETTERS[L.u.letters[0]].pic:'🔤';k.stickers.push({en:L.u.t,pic,at:today()});
  const hard=[...L.hard];const summary='אותיות וצלילים: '+L.u.t+'.'+(L.read.length?' נקראו לבד: '+L.read.slice(0,8).map(x=>x.replace(/[.!?]$/,'')).join(', ')+'.':'')+(hard.length?' היה קשה: '+hard.join(', ')+'.':'');
  const nextU=window.PH_UNITS.find(u=>!P.done[u.id]);const next=hard.length?'אפשר לקרוא בבית יחד את '+hard.slice(0,2).join(' ו־')+', צליל אחרי צליל.':nextU?'ביחידה הבאה: \u2066'+nextU.t+'\u2069.':'סיימנו את כל המסלול!';
  k.reports=k.reports||[];k.reports.push({at:today(),title:'אותיות וצלילים: '+L.u.t,summary,next,hard,stars});while(k.reports.length>20)k.reports.shift();
  addXP(20);markDone('lesson');kidDay();await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'אותיות וצלילים: '+L.u.t+' · '+'★'.repeat(stars),summary,next}).catch(()=>{});await save();
  shell({title:'כל הכבוד!',back:()=>phPath(),mode:'none'});fanfare();confetti();
  show([el('div',{class:'stage'},el('div',{class:'kstk big',text:pic}),el('div',{style:'font-size:44px;color:var(--near);letter-spacing:6px',text:'★'.repeat(stars)+'☆'.repeat(3-stars)}),el('h2',{style:'text-align:center',text:stars===3?'מושלם!':'כל הכבוד!'})),
    el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 סיכום להורים'})),el('p',{class:'small',text:summary}),el('p',{class:'small muted',text:next})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>phPath()},'לאותיות וצלילים ←')))]);
  sayHe('כל הכבוד!')}

/* ============ reading (8+) and grammar (10-11) ============ */
function rgData(){const k=kidData();k.rg=k.rg||{done:{}};k.rg.done=k.rg.done||{};return k.rg}
const rgOn=()=>prof&&(prof.age==='k8'||prof.age==='k10'),grOn=()=>prof&&prof.age==='k10';
const rgPlain=s=>s.replace(/[\[\]]/g,'');
const rgMark=s=>s.split(/(\[[^\]]+\])/).filter(Boolean).map(p=>p[0]==='['?el('mark',{class:'gmark',text:p.slice(1,-1)}):document.createTextNode(p));
function rgPath(){
  tab='path';shell({title:grOn()?'קוראים ומדקדקים':'קוראים ומבינים',back:()=>goTab('path'),mode:'none'});const R=rgData();
  const list=(units,kind)=>units.map((u,i)=>{const st=R.done[u.id];const open=i===0||R.done[units[i-1].id];const cur=!st&&open;
    return el('button',{class:'kworld ph'+(st?' done':'')+(cur?' cur':''),disabled:!open,onclick:()=>rgLesson(u,kind),'aria-label':u.t+(st?', הושלם':'')},
      el('span',{class:'kw-e',text:u.pic}),el('b',{style:'flex:1',dir:'ltr',text:u.t}),el('small',{text:st?'★'.repeat(st):cur?'הבא':open?'':'🔒'}))});
  show([el('p',{class:'wiz-sub',text:'קוראים סיפור קצר בקול ועונים על שאלות'}),el('div',{class:'list'},list(window.RD_UNITS,'rd')),
    grOn()&&el('p',{class:'wiz-sub',text:'דקדוק: כלל קצר בצבע, תרגול, ואם טועים שומעים איך אומרים וחוזרים'}),grOn()&&el('div',{class:'list'},list(window.GR_UNITS,'gr'))]);
  voiceGate({voice:'af_heart',he:'המורה'}).catch(()=>{})}
function rgLesson(u,kind){stopSay();sessionStart=sessionStart||Date.now();
  const L={u,kind,si:0,first:0,total:0,hard:new Set(),read:[]};
  L.steps=kind==='rd'?[...u.text.map((_,i)=>['read',i]),...u.q.map((_,i)=>['q',i]),...u.yn.map((_,i)=>['yn',i])]:[['rule'],...u.items.map((_,i)=>['item',i])];
  shell({title:u.t,back:()=>{stopSay();rgPath()},mode:'none'});kidOpening({today:(kind==='rd'?'קוראים סיפור: ':'דקדוק: ')+u.t,onGo:()=>rgStep(L)})}
const RGSTEP={read:['📖','קוראים בקול','קוראים את המשפט בקול. לוחצים על מילה כדי לשמוע אותה'],q:['🤔','שאלה על הסיפור','עונים לפי הסיפור'],yn:['✅','נכון או לא?','האם זה נכון לפי הסיפור?'],
  rule:['💡','הכלל','מסתכלים על החלק הצבעוני'],pick:['👆','בוחרים','בוחרים את המילה שחסרה'],build:['🧩','בונים משפט','לוחצים על המילים לפי הסדר'],type:['⌨️','כותבים','כותבים את הפועל בצורה הנכונה']};
function rgStep(L){
  const [step,i]=L.steps[L.si];const u=L.u;const it=step==='item'?u.items[i]:null;const [e,title,he]=RGSTEP[it?it.k:step];
  shell({title:u.t,back:()=>{stopSay();rgPath()},mode:'none'});
  const bar=el('div',{class:'steps',role:'progressbar','aria-valuenow':L.si+1,'aria-valuemax':L.steps.length},L.steps.map((s,j)=>el('i',{class:j<L.si?'done':j===L.si?'on':''})));
  const head=el('div',{class:'khead'},el('span',{class:'kbig',text:e}),el('b',{style:'flex:1',text:title}),el('button',{class:'outline kround','aria-label':'לשמוע את ההוראה',onclick:()=>sayHe(he)},'🔊'));
  const next=()=>{stopSay();L.si++;if(L.si>=L.steps.length)return rgDone(L);rgStep(L)};
  const nextBtn=el('div',{class:'footer hidden'},el('div',{},el('button',{class:'primary block kgo',onclick:next},'הלאה ←')));
  const firstOfKind=!L.steps.slice(0,L.si).some(s=>s[0]===step&&(!it||u.items[s[1]]&&u.items[s[1]].k===it.k));
  const textCard=(hi,lo)=>el('div',{class:'kcard rdtext',dir:'ltr'},u.text.map((s,j)=>el('p',{class:'rds'+(j===hi?' on':'')+(lo&&j!==hi?' lo':'')},
      s.split(' ').map(w=>el('button',{class:'rdw',onclick:()=>say(w.replace(/[^A-Za-z']/g,''))},w+' ')))));
  if(step==='read'){const s=u.text[i];const key=s.replace(/[^A-Za-z' ]/g,'').split(' ').sort((a,b)=>b.length-a.length)[0];
    const sp=kidSay({target:s,word:key,L:{stage:3,said:0},he:''});
    show([bar,head,firstOfKind&&el('p',{class:'kinst',text:he}),textCard(i,true),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(s,.85)},'🔊 לשמוע את המשפט')),sp.node,
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>{if(sp.ok())L.read.push(s);next()}},'הלאה ←')))]);
    if(firstOfKind)sayHe('קוראים את הסיפור בקול, משפט אחרי משפט. קודם אתם קוראים');return}
  if(step==='q'||step==='yn'){const Q=step==='q'?u.q[i]:u.yn[i];const card=textCard(-1);const fb=el('div',{class:'kfb','aria-live':'polite'});let tries=0,over=false;
    const opts=step==='q'?shuffle(Q.o.map((o,j)=>({t:o[0],pic:o[1],ok:j===0}))):[{t:'Yes',pic:'✅',ok:!!Q.y},{t:'No',pic:'❌',ok:!Q.y}];
    const right=opts.find(o=>o.ok);const answer=step==='q'?right.t:(Q.y?'Yes. ':'No. ')+u.text[Q.a];
    const btns=opts.map(o=>el('button',{class:'kpic rdopt','aria-label':o.t,onclick:()=>pick(o)},el('span',{class:'kp',text:o.pic}),el('b',{dir:'ltr',text:o.t})));
    const light=()=>{const p=card.children[Q.a];p.classList.add('on');try{p.scrollIntoView({block:'center',behavior:'smooth'})}catch{}};
    const pick=o=>{if(over)return;if(o.ok){over=true;yay();L.total++;if(!tries)L.first++;btns[opts.indexOf(o)].classList.add('right');fb.replaceChildren(el('b',{text:'נכון!'}));say(answer);nextBtn.classList.remove('hidden');return}
      tries++;oops();btns[opts.indexOf(o)].disabled=true;
      if(tries===1){light();fb.replaceChildren(el('b',{text:'כמעט. התשובה נמצאת במשפט הצבוע'}));sayHe('כמעט. התשובה נמצאת במשפט הזה').then(()=>say(u.text[Q.a],.85))}
      else{over=true;L.total++;L.hard.add(step==='q'?Q.q:Q.s);btns[opts.indexOf(right)].classList.add('right');fb.replaceChildren(el('b',{text:'התשובה: '}),el('b',{dir:'ltr',text:answer}));sayHe('התשובה היא').then(()=>say(answer));nextBtn.classList.remove('hidden')}};
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לענות בקול',onclick:()=>{if(!canListen())return;const p=listen();if(p)p.then(t=>{if(!t)return;
      const h=opts.find(o=>tokens(o.t).every(x=>tokens(t).some(y=>sim(y.n,x.n)>=.7))&&tokens(o.t).length);if(h)pick(h);else sayHe('לא שמעתי אחת מהתשובות. אפשר גם ללחוץ')})}},icon('mic'));
    const qtext=step==='q'?Q.q:Q.s;
    show([bar,head,firstOfKind&&el('p',{class:'kinst',text:he}),card,el('div',{class:'kcard'},el('b',{class:'kq',dir:'ltr',text:qtext}),step==='q'&&el('div',{class:'small muted',text:Q.he}),
      el('button',{class:'outline small',onclick:()=>say(qtext)},'🔊')),el('div',{class:'kgrid n'+opts.length},btns),el('div',{class:'row center'},mic),fb,nextBtn]);
    (async()=>{if(firstOfKind)await sayHe(he);await say(qtext)})();return}
  if(step==='rule'){
    show([bar,head,el('div',{class:'kcard'},el('p',{class:'grule',text:u.he}),el('div',{class:'grex',dir:'ltr'},u.ex.map(x=>el('button',{class:'grline',onclick:()=>say(rgPlain(x))},...rgMark(x),' 🔊')))),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:next},'מתחילים ←')))]);
    (async()=>{await sayHe(u.he);for(const x of u.ex){await say(rgPlain(x));await new Promise(r=>setTimeout(r,250))}})();return}
  /* grammar items: one try, then one recast that the child repeats */
  const full=rgPlain(it.full);const fb=el('div',{class:'kfb','aria-live':'polite'});let over=false;const area=el('div',{class:'kcard'});
  const win=()=>{over=true;yay();L.total++;L.first++;addXP(2);fb.replaceChildren(el('span',{class:'kbig',text:'👏'}),el('b',{dir:'ltr'},...rgMark(it.full)));say(full);nextBtn.classList.remove('hidden')};
  const recast=()=>{over=true;oops();L.total++;L.hard.add(full);
    const sp=kidSay({target:full,word:(it.full.match(/\[([^\]]+)\]/)||[0,full.split(' ')[0]])[1].replace(/[^A-Za-z']/g,'')||full.split(' ')[0],L:{stage:3,said:0},he:''});
    fb.replaceChildren(el('div',{class:'kcard grecast'},el('b',{text:'אומרים כך:'}),el('div',{class:'kq',dir:'ltr'},...rgMark(it.full)),el('p',{class:'small',text:'עכשיו אומרים את המשפט בקול'})),sp.node);
    sayHe('אומרים כך').then(()=>say(full,.85)).then(()=>sayHe('עכשיו אתם'));nextBtn.classList.remove('hidden')};
  if(it.k==='pick'){const opts=shuffle(it.o.map((t,j)=>({t,ok:j===0})));const line=el('div',{class:'kq',dir:'ltr',text:it.s});
    const btns=opts.map(o=>el('button',{class:'kchip',dir:'ltr',onclick:()=>{if(over)return;line.textContent=it.s.replace('___',o.t);btns.forEach(b=>b.disabled=true);o.ok?win():recast()}},o.t));
    area.append(line,el('div',{class:'row center wrap'},btns))}
  else if(it.k==='build'){const ans=el('div',{class:'gbuild',dir:'ltr'});const pool=el('div',{class:'row center wrap',dir:'ltr'});const picked=[];
    const check=()=>{if(picked.length<it.w.length)return;[...pool.children].forEach(b=>b.disabled=true);[...ans.children].forEach(b=>b.disabled=true);picked.map(p=>p.w).join(' ')===it.w.join(' ')?win():recast()};
    shuffle(it.w.map((w,j)=>({w,j}))).forEach(t=>{const b=el('button',{class:'kchip',onclick:()=>{if(over)return;b.classList.add('hidden');picked.push(t);
      const a=el('button',{class:'kchip on',onclick:()=>{if(over)return;picked.splice(picked.indexOf(t),1);a.remove();b.classList.remove('hidden')}},t.w);ans.append(a);check()}},t.w);pool.append(b)});
    area.append(ans,pool)}
  else{const inp=el('input',{type:'text',dir:'ltr',autocapitalize:'off',autocomplete:'off',spellcheck:'false',class:'gtype','aria-label':'הפועל'});
    const parts=it.s.split(/\(([^)]+)\)/);
    const ok=()=>{if(over||!inp.value.trim())return;inp.disabled=true;inp.value.trim().toLowerCase().replace(/[.!?]$/,'')===it.a?win():recast()};
    inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')ok()});
    area.append(el('div',{class:'kq',dir:'ltr'},parts[0],inp,parts[2]),el('div',{class:'small muted',dir:'ltr',text:'('+parts[1]+')'}),el('div',{class:'row center'},el('button',{class:'primary',onclick:ok},'בודקים')))}
  show([bar,head,firstOfKind&&el('p',{class:'kinst',text:he}),area,fb,nextBtn]);
  (async()=>{if(firstOfKind)await sayHe(he);if(it.k==='build')return;await say(it.s.replace('___','blank').replace(/\(([^)]+)\)/,'$1').replace(/^[^A-Za-z]+/,''))})();
}
async function rgDone(L){stopSay();const R=rgData();const pct=L.total?Math.round(L.first/L.total*100):100;const stars=pct>=85?3:pct>=60?2:1;
  R.done[L.u.id]=Math.max(stars,R.done[L.u.id]||0);const k=kidData();k.stickers.push({en:L.u.t,pic:L.u.pic,at:today()});const hard=[...L.hard];
  const name=(L.kind==='rd'?'קוראים: ':'דקדוק: ')+L.u.t;
  const summary=name+'. '+(L.kind==='rd'?'קראו בקול '+L.read.length+' מתוך '+L.u.text.length+' משפטים, וענו נכון בפעם הראשונה על '+L.first+' מתוך '+L.total+' שאלות.':'נכון בפעם הראשונה: '+L.first+' מתוך '+L.total+'.')+(hard.length?' היה קשה: '+hard.map(x=>x.replace(/[.!?]$/,'')).join(' · ')+'.':'');
  const units=L.kind==='rd'?window.RD_UNITS:window.GR_UNITS;const nextU=units.find(u=>!R.done[u.id]);
  const next=hard.length?(L.kind==='rd'?'אפשר לקרוא בבית את הסיפור שוב ולשאול את השאלות.':'אפשר לומר בבית יחד: '+hard.slice(0,2).join(' · ')):nextU?'בפעם הבאה: '+nextU.t+'.':'סיימנו את כל היחידות בחלק הזה!';
  k.reports=k.reports||[];k.reports.push({at:today(),title:name,summary,next,hard,stars});while(k.reports.length>20)k.reports.shift();
  addXP(20);markDone('lesson');kidDay();await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:name+' · '+'★'.repeat(stars),summary,next}).catch(()=>{});await save();
  shell({title:'כל הכבוד!',back:()=>rgPath(),mode:'none'});fanfare();confetti();
  show([el('div',{class:'stage'},el('div',{class:'kstk big',text:L.u.pic}),el('div',{style:'font-size:44px;color:var(--near);letter-spacing:6px',text:'★'.repeat(stars)+'☆'.repeat(3-stars)}),el('h2',{style:'text-align:center',text:stars===3?'מושלם!':'כל הכבוד!'})),
    el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 סיכום להורים'})),el('p',{class:'small',text:summary}),el('p',{class:'small muted',text:next})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>rgPath()},'חזרה לרשימה ←')))]);
  sayHe('כל הכבוד!')}

/* ============ path ============ */
function kidsPath(){
  tab='path';shell({title:'העולמות שלי',back:home});
  const k=kidData(),nx=kidNext();
  const P=phData();const phN=Object.keys(P.done).length;
  const out=[el('button',{class:'kworld ph-entry',onclick:()=>phPath()},el('span',{class:'kw-e',text:'🔤'}),el('b',{style:'flex:1',text:'אותיות וצלילים'}),el('small',{text:phN?phN+'/'+window.PH_UNITS.length:'חדש'})),rgOn()&&el('button',{class:'kworld ph-entry rg-entry',onclick:()=>rgPath()},el('span',{class:'kw-e',text:'📖'}),el('b',{style:'flex:1',text:grOn()?'קוראים ומדקדקים':'קוראים ומבינים'}),el('small',{text:(()=>{const n=Object.keys(rgData().done).length,t=window.RD_UNITS.length+(grOn()?window.GR_UNITS.length:0);return n?n+'/'+t:'חדש'})()})),el('div',{class:'kstage'},el('span',{class:'kbig',text:['','🌱','🌿','🌳','🚀'][k.stage]}),el('div',{style:'flex:1'},el('b',{text:'שלב '+k.stage+' מתוך 4: '+KID_STAGE_HE[k.stage]}),el('div',{class:'small muted',text:KID_STAGE_SUB[k.stage]})),el('button',{class:'outline',style:'min-height:44px','aria-label':'ההתקדמות, השלבים והמדבקות',onclick:()=>kidProgress()},'📈 🏅 '+k.stickers.length))];
  const bag=(k.bag||[]).map(id=>(window.KIDS_STORY||{})[id]).filter(Boolean);
  out.push(el('div',{class:'kstory kbag','aria-label':'התרמיל של קיקו: '+bag.length+' דברים'},el('span',{class:'kbig',text:bag.length?'🦘🐶':'🦘'}),el('div',{style:'flex:1'},el('b',{text:'התרמיל של קיקו'}),el('div',{class:'kbag-row',text:bag.length?bag.map(x=>x.pic).join(' '):'מסיימים עולם, וקיקו מקבל משהו לתרמיל'}))));
  for(const W of window.KIDS_WORLDS){
    const ls=KID_LESSONS.filter(l=>l.w===W);
    out.push(el('div',{class:'kworld'},el('span',{class:'kw-e',text:W.e}),el('b',{style:'flex:1',text:W.he}),
      ...ls.map(l=>{const st=k.done[l.id];return el('button',{class:'kl'+(st?' done':'')+(nx.id===l.id?' cur':''),onclick:()=>kidLesson(l),'aria-label':W.he+' שיעור '+(l.k+1)+(st?', הושלם':'')},el('span',{class:'kl-pics',text:l.words.map(w=>w[2].split('\n')[0].slice(0,2)).slice(0,2).join('')}),el('small',{text:st?'★'.repeat(st):(nx.id===l.id?'הבא':'שיעור '+(l.k+1))}))}),
      ls.every(l=>k.done[l.id])&&el('button',{class:'kl talk'+(k.done[W.id+'-talk']?' done':''),onclick:()=>kidTalk(W),'aria-label':W.he+': בואו נדבר'},el('span',{class:'kl-pics',text:'💬'}),el('small',{text:k.done[W.id+'-talk']?'★'.repeat(k.done[W.id+'-talk']):'נדבר'}))));
  }
  show(out);
}
/* home for a child who can't read yet: big pictures, every tile can speak */
function kidHome(){
  tab='today';shell({title:'TalkSpring',back:home});
  const k=kidData(),nx=kidNext(),due=kidDue(),t=today();
  const doneToday=k.hist.filter(h=>h.at===t).length;
  const c=(()=>{const ks=CAST.filter(x=>x.kid);const pool=ks.length?ks:CAST;return pool[(Math.floor(Date.now()/864e5)+(prof.name||'').length)%pool.length]})();
  const tile=(o)=>el('div',{class:'ktile '+(o.cls||'')},
    el('button',{class:'ktile-go','aria-label':o.he,onclick:()=>{stopSay();o.go()}},el('span',{class:'ktile-pic',text:o.pic}),o.sub&&el('span',{class:'ktile-sub','aria-hidden':'true',text:o.sub})),
    el('button',{class:'ktile-say','aria-label':'לשמוע מה זה',onclick:e=>{e.stopPropagation();sayHe(o.he)}},'🔊'));
  const tiles=[
    {pic:nx.w.e,sub:nx.words.slice(0,3).map(w=>w[2].split('\n')[0].slice(0,2)).join(''),he:'שיעור חדש: '+nx.w.he,go:()=>kidLesson(nx),cls:'big'},
    due.length&&{pic:'🔁',sub:due.slice(0,3).map(o=>o.pic.split('\n')[0].slice(0,2)).join(''),he:'משחק חזרה על מילים שלמדנו',go:()=>kidReview()},
    {pic:'🎥',sub:'',he:'שיחת וידאו עם '+c.he,go:()=>startConv('video',{char:c})},
    {pic:'🎲',sub:'🃏⚡🔍',he:'משחקים',go:()=>kidPractice()},
    {pic:'🔤',sub:'',he:'אותיות וצלילים',go:()=>phPath()},
    {pic:'🗺️',sub:'',he:'כל העולמות',go:()=>goTab('path')},
    {pic:'📈',sub:'🏅'+k.stickers.length,he:'ההתקדמות והמדבקות שלי',go:()=>kidProgress()}
  ].filter(Boolean);
  show([el('div',{class:'khello'},avatar(TUTOR.av,'sm'),el('div',{class:'kstars','aria-label':'שיעורים היום: '+doneToday},[0,1,2].map(i=>el('span',{class:i<doneToday?'on':'',text:'⭐'}))),
      el('button',{class:'outline kround','aria-label':'לשמוע שוב',onclick:()=>kidGreet(doneToday)},'🔊')),
    el('div',{class:'ktiles'},tiles.map(tile))]);
  kidGreet(doneToday);
}
function kidGreet(n){sayHe(n>=3?'כל הכבוד '+prof.name+'! סיימת שלושה שיעורים היום':n?'שלום '+prof.name+'! רוצה עוד שיעור? לוחצים על התמונה הגדולה':'שלום '+prof.name+'! מה נעשה היום? לוחצים על התמונה הגדולה כדי להתחיל')}
function kidReview(){
  const due=shuffle(kidDue()).slice(0,4);if(!due.length)return kidLesson(kidNext());
  const W=due[0].W;const k=kidData();
  const L={l:{id:'review-'+today(),w:W,k:0,review:true},W,stage:k.stage,nw:due,review:[],first:0,total:0,wrongRun:0,rightRun:0,said:0,si:0,ii:0};
  k.revN=(k.revN||0)+1;const mode=due.length>=3?['tap','pairs','flash'][k.revN%3]:'tap';L.steps=mode==='tap'?['tap','say']:[mode,'say','check'];kidStep(L);
}
/* one game on its own, with words the child already learned */
function kidGame(mode){const k=kidData();let learned=Object.keys(k.seen||{}).map(kidWord).filter(Boolean);
  /* before the first lesson the games use the words of the first world, so a child can play right away */
  if(learned.length<3)learned=[...learned,...kidNext().w.words.map(x=>wobj(x,kidNext().w))].filter((o,i,a)=>a.findIndex(b=>b.en===o.en)===i);
  const nw=shuffle(learned).slice(0,4);const W=nw[0].W;
  const L={l:{id:'game-'+mode+'-'+today(),w:W,k:0,review:true},W,stage:k.stage,nw,review:[],first:0,total:0,wrongRun:0,rightRun:0,said:0,si:0,ii:0,hard:new Set(),answers:[]};
  L.steps=mode==='find'?['find','where']:[mode];kidStep(L)}
/* kids' dictation: hear a word (or its short sentence) they learned, and write it */
function kidDictation(){const k=kidData();const learned=Object.keys(k.seen||{}).map(kidWord).filter(Boolean);if(learned.length<3){toast('קודם לומדים שיעור אחד');return}
  const items=shuffle(learned).slice(0,5),stage=k.stage;let i=0,ok=0;
  const step=()=>{const o=items[i];const target=stage>=3?kidSentence(o):o.en;shell({title:'הכתבה',back:()=>{stopSay();kidPractice()},mode:'none'});
    const inp=el('input',{dir:'ltr',autocapitalize:'off',autocomplete:'off',spellcheck:'false',class:'gtype',style:'width:100%','aria-label':'כותבים כאן'});const fb=el('div',{class:'kfb','aria-live':'polite'});
    const nextB=el('button',{class:'primary block kgo hidden',onclick:()=>{i++;i<items.length?step():done()}},i<items.length-1?'הלאה ←':'סיום');
    const check=()=>{if(!inp.value.trim()||inp.disabled)return;inp.disabled=true;const good=norm(inp.value)===norm(target);if(good){ok++;yay()}else oops();
      fb.replaceChildren(el('span',{class:'kbig',text:good?'👏':'🙂'}),el('b',{text:good?'נכון!':'כותבים כך:'}),!good&&el('div',{class:'kmodel',dir:'ltr',text:target}));say(target);nextB.classList.remove('hidden')};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')check()});
    show([el('div',{class:'steps'},items.map((_,j)=>el('i',{class:j<i?'done':j===i?'on':''}))),el('div',{class:'kcard'},el('button',{class:'kpic huge','aria-label':'לשמוע שוב',onclick:()=>say(target,.8)},el('span',{class:'kp',text:'🔊'})),el('p',{class:'small muted',text:o.pic.split('\n')[0]+' '+o.he})),
      inp,el('div',{class:'row center'},el('button',{class:'primary',onclick:check},'בודקים')),fb,el('div',{class:'footer'},el('div',{},nextB))]);say(target,.85)};
  const done=()=>{addXP(5);shell({title:'כל הכבוד!',back:()=>kidPractice(),mode:'none'});show([el('div',{class:'stage'},el('h2',{style:'text-align:center',text:ok+' מתוך '+items.length+' נכון'})),el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>kidPractice()},'למשחקים ←')))])};
  step()}
/* the kids' practice screen: every game, track and talk, each opened directly */
/* role play with a goal: buying ice cream from the teacher, in three steps (order, answer, pay) */
const SHOP_FLAVORS=[['chocolate','שוקולד','🍫'],['strawberry','תות','🍓'],['vanilla','וניל','🍦']];
function kidShop(st){stopSay();sessionStart=sessionStart||Date.now();const k=kidData();st=st||{step:0,said:0,stage:k.stage};
  shell({title:'בגלידרייה',back:()=>{stopSay();goTab(fromTab())},mode:'none'});
  const easy=st.stage<=1||prof.age==='k6';
  const goals=[['🍨','להזמין גלידה'],['🙋','לענות למוכרת'],['🪙','לשלם']];
  const quest=el('div',{class:'shop-goals',role:'list','aria-label':'המשימות'},goals.map(([e,t],i)=>el('span',{role:'listitem',class:'sg'+(i<st.step?' done':i===st.step?' on':'')},el('b',{text:i<st.step?'✓':e}),' '+t)));
  const seller=el('div',{class:'shop-seller'},avatar(TUTOR.av,'sm'),el('div',{class:'shop-bubble',dir:'ltr'}));
  const bub=seller.querySelector('.shop-bubble');const talk=(t,rate)=>{bub.textContent=t;return say(t,rate||(easy?.85:1))};
  const L={stage:st.stage,said:0};const body=el('div',{});const fb=el('div',{class:'kfb','aria-live':'polite'});
  const sayIt=(target,word,he)=>{const sp=kidSay({target,word,L,he,onOk:()=>{st.said++;st.step++;setTimeout(()=>kidShop(st),900)}});return sp.node};
  const pick=(items,onPick)=>el('div',{class:'kgrid n3'},items.map(([en,he,e])=>el('button',{class:'kpic','aria-label':he,onclick:()=>onPick(en,he,e)},el('span',{class:'kp',text:e}),el('small',{dir:'ltr',text:en}))));
  if(st.step===0){
    body.append(el('p',{class:'kinst',text:'בוחרים טעם, ואז מזמינים מהמוכרת באנגלית'}),pick(SHOP_FLAVORS,(en,he)=>{st.flavor=en;const target=easy?en[0].toUpperCase()+en.slice(1)+', please.':"I'd like "+en+', please.';
      body.replaceChildren(el('p',{class:'kinst'},'אומרים: ',el('bdi',{dir:'ltr',class:'kmodel',text:target})),sayIt(target,en,he));say(target,.85)}));
    show([quest,seller,body,fb]);talk('Hi! Welcome to my ice cream shop! What would you like?').then(()=>sayHe('בוחרים טעם'));return}
  if(st.step===1){const opts=[['cone','גביע','🍦'],['cup','כוס','🥣']];
    body.append(el('p',{class:'kinst',text:'המוכרת שואלת: בגביע או בכוס?'}),pick(opts,(en,he)=>{st.cup=en;const target=easy?'A '+en+', please.':'In a '+en+', please.';
      body.replaceChildren(el('p',{class:'kinst'},'אומרים: ',el('bdi',{dir:'ltr',class:'kmodel',text:target})),sayIt(target,en,he));say(target,.85)}));
    show([quest,seller,body,fb]);talk('Yummy, '+st.flavor+'! Do you want it in a cone or in a cup?');return}
  if(st.step===2){const target=easy?'Here you are!':'Here you are. Thank you!';
    body.append(el('div',{class:'shop-coins','aria-hidden':'true',text:'🪙🪙🪙🪙🪙'}),el('p',{class:'kinst'},'נותנים כסף ואומרים: ',el('bdi',{dir:'ltr',class:'kmodel',text:target})),sayIt(target,'here',''));
    show([quest,seller,body,fb]);talk("That's five shekels, please.");return}
  /* done: the ice cream, a sticker and a word for the parent */
  const ice=st.cup==='cup'?'🥣':'🍦';yay();addXP(5);if(!k.stickers.includes('🍦'))k.stickers.push('🍦');kidDay&&kidDay();save();
  show([quest,seller,el('div',{class:'shop-done'},el('span',{class:'kbig',style:'font-size:72px',text:ice}),el('b',{text:'קיבלת גלידה '+(SHOP_FLAVORS.find(f=>f[0]===st.flavor)||[,'' ])[1]+'!'}),el('p',{class:'small',text:'הזמנת, ענית למוכרת ושילמת, הכול באנגלית. קיבלת מדבקה 🍦'})),
    el('div',{class:'footer'},el('div',{class:'row',style:'gap:8px'},el('button',{class:'primary',onclick:()=>kidShop()},'עוד פעם'),el('button',{class:'outline',onclick:()=>goTab(fromTab())},'סיימנו')))]);
  talk('Here you go! Enjoy your ice cream!').then(()=>sayHe('כל הכבוד! הזמנת גלידה באנגלית'))}
function kidPractice(){tab='practice';shell({title:'משחקים ותרגול',back:home});const k=kidData();const learned=Object.keys(k.seen||{}).length;
  const doneW=window.KIDS_WORLDS.filter(W=>KID_LESSONS.filter(x=>x.w===W).every(x=>k.done[x.id]));
  const lock='';
  const tile=(e,t,d,go,off)=>el('button',{class:'mode'+(off?' off':''),disabled:!!off,onclick:()=>{stopSay();go()}},el('span',{class:'emo-tile c6',text:e}),el('b',{text:t}),el('span',{text:off||d}));
  const groups=[
    ['משחקים',[tile('🃏','זוגות','מוצאים מילה ותמונה שהולכות יחד',()=>kidGame('pairs'),lock),tile('⚡','מה נעלם?','זוכרים שלוש תמונות',()=>kidGame('flash'),lock),
      tile('👂','מקשיבים ומצביעים','שומעים ולוחצים על התמונה',()=>kidGame('tap'),lock),tile('🔍','מוצאים בתמונה','מחפשים בתמונה עמוסה',()=>kidGame('find'),lock),
      kidDue().length>0&&tile('🔁','משחק חזרה','מילים שמחכות לחזרה היום',()=>kidReview())]],
    ['לומדים',[tile('🗺️','העולמות','השיעור הבא: '+kidNext().w.he,()=>goTab('path')),tile('🔤','אותיות וצלילים','קוראים מילים לבד',()=>phPath()),rgOn()&&tile('📖',grOn()?'קוראים ומדקדקים':'קוראים ומבינים','סיפורים קצרים'+(grOn()?' ודקדוק':''),()=>rgPath())]],
    ['מדברים',[tile('🍦','בגלידרייה','מזמינים גלידה מהמורה, באנגלית',()=>kidShop()),tile('🎥','שיחת וידאו','עם דמות או מורה',pickCast),...(doneW.length?doneW.map(W=>tile('💬','נדבר: '+W.he,'שיחה על העולם שסיימנו',()=>kidTalk(W))):[tile('💬','בואו נדבר','',()=>{},'נפתח כשמסיימים עולם')])]],
    ['שלי',[tile('📈','ההתקדמות והמדבקות','🏅 '+k.stickers.length+' מדבקות',()=>kidProgress())]]];
  show([...groups.map(([t,ms])=>el('section',{},el('h3',{class:'sec',text:t}),el('div',{class:'grid2'},ms.filter(Boolean)))),
    !noRead()&&el('details',{class:'card'},el('summary',{},el('b',{text:'תרגולים נוספים'}),el('span',{class:'small muted',text:prof.age==='k10'?' הגייה, הכתבה ומשחק תפקידים':' הכתבה ומשחק תפקידים'})),el('div',{class:'grid2',style:'margin-top:10px'},
      [prof.age==='k10'&&['👂','מעבדת הגייה',pickSound],['✍️','הכתבה','שומעים מילה שלמדנו וכותבים',()=>kidDictation()],['🎭','משחק תפקידים',pickScene]].filter(Boolean).map(([e,t,d,go])=>go?tile(e,t,d,go):tile(e,t,'',d))))]);
  if(noRead())sayHe('בוחרים משחק')}
/* progress chart for the child, and lesson reminders that the parent sets */
function kidDay(){const k=kidData();kidDaysSeed(k);const t=today();k.days[t]=(k.days[t]||0)+1;const ks=Object.keys(k.days).sort();while(ks.length>120)delete k.days[ks.shift()]}
function kidDaysSeed(k){if(k.days)return;k.days={};for(const r of k.reports||[])k.days[r.at]=(k.days[r.at]||0)+1}
const DAY_HE=DAYS_HE,DAY_RR=['SU','MO','TU','WE','TH','FR','SA'];
function kidProgress(){
  shell({title:'ההתקדמות שלי',back:()=>goTab('path'),mode:'none'});const k=kidData();kidDaysSeed(k);
  const days=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);const key=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return {key,d,n:k.days[key]||0}});
  const max=Math.max(3,...days.map(x=>x.n));const Wd=340,H=150,bw=Wd/14;
  const svg=`<svg viewBox="0 0 ${Wd} ${H+34}" width="100%" role="img" aria-label="שיעורים ב־14 הימים האחרונים" style="direction:ltr">`+
    days.map((x,i)=>{const h=x.n?Math.max(8,x.n/max*H):3;const y=H-h;const isT=i===13;return `<rect x="${i*bw+4}" y="${y}" width="${bw-8}" height="${h}" rx="5" fill="${x.n?'var(--accent,#f59e0b)':'var(--line,#ddd)'}"${isT?' stroke="var(--text-primary,#333)" stroke-width="2"':''}/>`+
      (x.n?`<text x="${i*bw+bw/2}" y="${y-5}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${x.n}</text>`:'')+
      `<text x="${i*bw+bw/2}" y="${H+16}" text-anchor="middle" font-size="12" fill="currentColor">${DAY_HE[x.d.getDay()]}</text>`+(i%7===0||isT?`<text x="${i*bw+bw/2}" y="${H+31}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".7">${isT?'היום':x.d.getDate()+'.'+(x.d.getMonth()+1)}</text>`:'')}).join('')+'</svg>';
  const chart=el('div',{class:'kcard kchart'});chart.innerHTML=svg;
  const seen=Object.keys(k.seen||{}).length,known=Object.values(k.seen||{}).filter(s=>(s.box||0)>=2).length;
  const week=days.slice(7).reduce((a,x)=>a+x.n,0),streak=(()=>{let n=0;for(let i=13;i>=0;i--){if(days[i].n)n++;else if(i<13)break}return n})();
  const tile=(pic,num,he)=>el('div',{class:'kstat'},el('span',{class:'kbig',text:pic}),el('b',{text:String(num)}),el('small',{text:he}));
  const R=kidRemind();
  const timeIn=el('input',{type:'time',value:R.time,class:'ktime','aria-label':'שעת התזכורת',onchange:()=>{R.time=timeIn.value||'17:00';save();links()}});
  const dayBtns=DAY_HE.map((d,i)=>{const b=el('button',{class:'kchip kday'+(R.days.includes(i)?' on':''),'aria-pressed':String(R.days.includes(i)),onclick:()=>{R.days=R.days.includes(i)?R.days.filter(x=>x!==i):[...R.days,i].sort();if(!R.days.length)R.days=[i];b.classList.toggle('on',R.days.includes(i));b.setAttribute('aria-pressed',String(R.days.includes(i)));save();links()}},d);return b});
  const linkBox=el('div',{class:'row center wrap'});
  const links=()=>{const g=kidRemindGoogle(R),ics=kidRemindIcs(R);linkBox.replaceChildren(
    el('a',{class:'kcal',href:g,target:'_blank',rel:'noopener'},'📅 הוספה ליומן Google'),
    el('button',{class:'outline',onclick:()=>{const a=el('a',{href:URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),download:'talkspring-reminder.ics'});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}},'⬇️ קובץ ליומן אחר'))};links();
  show([el('p',{class:'wiz-sub',text:'כל עמודה היא יום, והמספר הוא כמה שיעורים היו בו'}),chart,
    el('div',{class:'kstats'},tile('🔥',streak,streak===1?'יום ברצף':'ימים ברצף'),tile('📚',week,'שיעורים השבוע'),tile('🧠',known,'מילים שכבר יודעים'),tile('👀',seen,'מילים שפגשנו')),
    el('h3',{class:'sec',text:'המדבקות שלי ('+k.stickers.length+')'}),
    el('div',{class:'kalbum'},k.stickers.length?k.stickers.map(s=>el('button',{class:'kstk','aria-label':s.en,onclick:()=>say(s.en)},s.pic.split('\n')[0])):el('p',{class:'small muted',text:'אחרי השיעור הראשון תקבלו כאן מדבקה'})),
    el('h3',{class:'sec',text:'השלבים'}),
    el('div',{class:'list'},[1,2,3,4].map(n=>el('div',{class:'item'+(n===k.stage?' on':''),'data-noic':'1'},el('span',{class:'emo-tile c6',text:['','🌱','🌿','🌳','🚀'][n]}),el('span',{style:'flex:1'},el('b',{text:'שלב '+n+': '+KID_STAGE_HE[n]}),el('small',{text:KID_STAGE_SUB[n]})),n===k.stage&&el('b',{text:'עכשיו'})))),
    el('p',{class:'small muted',text:'השלב עולה אחרי שני שיעורים טובים מאוד ברצף, ויורד אחרי שני שיעורים קשים, כדי שהלימוד יתאים למה שהילד יודע ולא רק לגיל.'}),
    el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 להורים: תזכורת לשיעור'})),
      el('p',{class:'small',text:'בוחרים שעה וימים, ומוסיפים תזכורת חוזרת ליומן בטלפון. היומן מזכיר גם כשהאפליקציה סגורה, ושום דבר לא נשלח לשרת.'}),
      el('div',{class:'row center wrap'},el('label',{class:'small',text:'שעה:'}),timeIn),el('div',{class:'row center wrap',role:'group','aria-label':'ימים'},dayBtns),linkBox),
    (k.reports||[]).length>0&&el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 להורים: השיעורים האחרונים'})),
      el('div',{class:'list'},(k.reports||[]).slice(-8).reverse().map(r=>el('div',{class:'item','data-noic':'1'},el('span',{style:'flex:1'},el('b',{text:r.title+' '+'★'.repeat(r.stars||0)}),el('small',{text:r.at.split('-').reverse().join('.')+' · '+r.next})))))) ]);
}
function kidRemind(){const k=kidData();k.remind=k.remind||{time:'17:00',days:[0,1,2,3,4,5,6]};return k.remind}
function kidRemindStart(R){const d=new Date();const [h,m]=R.time.split(':').map(Number);d.setHours(h,m,0,0);if(d<new Date())d.setDate(d.getDate()+1);
  const f=x=>x.getFullYear()+String(x.getMonth()+1).padStart(2,'0')+String(x.getDate()).padStart(2,'0')+'T'+String(x.getHours()).padStart(2,'0')+String(x.getMinutes()).padStart(2,'0')+'00';
  const e=new Date(d.getTime()+15*60000);return [f(d),f(e)]}
function kidRemindRule(R){return R.days.length===7?'RRULE:FREQ=DAILY':'RRULE:FREQ=WEEKLY;BYDAY='+R.days.map(i=>DAY_RR[i]).join(',')}
function kidRemindGoogle(R){const [s,e]=kidRemindStart(R);const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Jerusalem';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('TalkSpring: שיעור אנגלית')+'&dates='+s+'/'+e+'&ctz='+encodeURIComponent(tz)+'&recur='+encodeURIComponent(kidRemindRule(R))+'&details='+encodeURIComponent(location.origin+location.pathname)}
function kidRemindIcs(R){const [s,e]=kidRemindStart(R);const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'Asia/Jerusalem';
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//TalkSpring//kids//HE','BEGIN:VEVENT','UID:talkspring-kid-'+(prof.id||'k')+'@talkspring','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',
    'DTSTART;TZID='+tz+':'+s,'DTEND;TZID='+tz+':'+e,kidRemindRule(R),'SUMMARY:TalkSpring: שיעור אנגלית','URL:'+location.origin+location.pathname,
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:הגיע הזמן לשיעור אנגלית','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function kidAlbum(){kidProgress()}

/* ============ lesson ============ */
/* Kiko and Rex: the friends who travel through every world */
function kidStoryOf(W,speak){const S=(window.KIDS_STORY||{})[W.id];if(!S)return null;const k=kidData();const rex=W.id!=='pets'&&(k.bag||[]).includes('pets');return {...S,who:rex?'🦘🐶':'🦘',speak}}
/* the opening of a lesson: Hello with the child's name, a line on last time and what we learn today */
function kidOpening({today,onGo,he,story}){const k=kidData();const last=(k.reports||[]).slice(-1)[0];const nm=prof.name||'';
  const lastHe=last?'בפעם הקודמת: '+last.title+'.':'זה השיעור הראשון שלנו!';const todayHe='היום: '+today+'.';let answered=false;
  const fb=el('div',{class:'kfb','aria-live':'polite'});
  const tell=async()=>{if(story&&story.speak){await say(story.en);if(noRead())await sayHe(story.he)}};
  const after=async()=>{if(answered)return;answered=true;await say('Great!');await sayHe(lastHe+' '+todayHe);await tell()};
  const mic=el('button',{class:'mic big-mic kmic','aria-label':'לענות למורה',onclick:()=>{if(!canListen()){after();return}const p=listen();if(p)p.then(t=>{if(t)after();else{fb.replaceChildren(el('b',{dir:'ltr',text:'I am good!'}));say('I am good! Can you say it?')}})}},icon('mic'));
  const card=el('div',{class:'kcard'},avatar(TUTOR.av,'sm'),el('b',{class:'kq',dir:'ltr',text:'Hello '+nm+'! How are you?'}),el('p',{class:'small',text:lastHe}),el('p',{class:'small',text:todayHe}),he&&el('p',{class:'small muted',text:he}),story&&el('div',{class:'kstory'},el('span',{class:'kbig',text:story.who}),el('div',{},el('b',{dir:'ltr',text:story.en}),el('div',{class:'small muted',text:story.he}))));
  show([card,el('div',{class:'row center'},mic),fb,el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>{stopSay();onGo()}},'מתחילים ←')))]);
  (async()=>{await say('Hello '+nm+'! How are you?');setTimeout(()=>{if(!answered&&card.isConnected){answered=true;sayHe(lastHe+' '+todayHe).then(tell)}},9000)})()}
function kidLesson(l){
  stopSay();sessionStart=sessionStart||Date.now();const k=kidData();
  const nw=(k.stage===1?l.words.slice(0,3):l.words).map(x=>wobj(x,l.w));
  const due=kidDue().filter(o=>!nw.some(n=>n.en===o.en));
  const L={l,W:l.w,stage:k.stage,nw,review:shuffle(due).slice(0,2),first:0,total:0,wrongRun:0,rightRun:0,said:0,si:0,ii:0};
  L.askList=shuffle(nw.filter(o=>kidAsk(o))).slice(0,2);L.hard=new Set();L.answers=[];
  L.opened=false;L.steps=[...(L.review.length?['review']:[]),'meet','tap',...(L.askList.length&&L.stage<4?['ask']:[]),...(L.W.act&&(L.stage>2||l.k===0)?['move']:[]),'say',...(L.stage<=2&&(!L.W.act||l.k===1)?['chant']:[]),...(L.stage>=2?['find']:[])];
  shell({title:L.W.he,back:()=>{stopSay();goTab('path')},mode:'none'});kidOpening({today:L.W.he+' '+L.W.e,story:kidStoryOf(L.W,l.k===0),onGo:()=>kidStep(L)});
}
const KSTEP={where:['📍','איפה זה?','מקשיבים עד הסוף: על השולחן, מתחת לשולחן או בתוך הקופסה'],flash:['⚡','זיכרון מהיר','מסתכלים על שלוש תמונות. מה נעלם?'],find:['🔍','מוצאים בתמונה','מקשיבים ומוצאים בתמונה הגדולה'],talk:['💬','בואו נדבר','בואו נדבר על מה שלמדנו!'],why:['🤔','איך הוא מרגיש? ולמה?','מסתכלים על הילד בתמונה ועונים על המורה'],pairs:['🃏','משחק זוגות','הופכים שני קלפים ומחפשים תמונה ומילה שמתאימות'],ask:['💬','שאלה עליך','המורה שואלת עליך. עונים כן או לא, ואז אומרים את כל המשפט'],review:['🔁','חוזרים על מה שלמדנו','בואו נזכר במילים מהפעם הקודמת'],meet:['👋','מילים חדשות','מקשיבים לכל מילה ואומרים אותה'],tap:['👆','מקשיבים ומצביעים','לוחצים על התמונה הנכונה'],move:['🤸','זזים עם המורה','עושים מה שהמורה אומר'],say:['🎤','אומרים באנגלית','אומרים באנגלית למיקרופון'],chant:['🎵','שיר קטן','מקשיבים ושרים יחד'],check:['🏁','בדיקה קטנה','לוחצים על התמונה הנכונה']};
function optN(L){let n={1:2,2:3,3:4,4:4}[L.stage];if(L.wrongRun>=2)n=Math.max(2,n-1);if(L.rightRun>=3&&n<4)n++;return n}
/* a word from any world that sounds almost the same (cat / hat), for two near-identical sentences */
function kidTwin(it){const w=it.en;if(w.includes(' '))return null;const all=window.KIDS_WORLDS.flatMap(W=>W.words.map(x=>wobj(x,W)));
  const c=all.filter(o=>o.en.length===w.length&&o.en!==w&&[...o.en].filter((ch,i)=>ch!==w[i]).length===1);return c.length?shuffle(c)[0]:null}
function kidPool(L){const all=[...L.nw,...L.review];const more=L.W.words.map(x=>wobj(x,L.W)).filter(o=>!all.some(a=>a.en===o.en));return [...all,...more]}
function kidStep(L){
  const step=L.steps[L.si];const [e,title,he]=KSTEP[step];
  shell({title:L.W.he,back:()=>{stopSay();goTab('path')},mode:'none'});
  const bar=el('div',{class:'steps',role:'progressbar','aria-valuenow':L.si+1,'aria-valuemax':L.steps.length},L.steps.map((s,i)=>el('i',{class:i<L.si?'done':i===L.si?'on':''})));
  const head=el('div',{class:'khead'},el('span',{class:'kbig',text:e}),el('b',{style:'flex:1',text:title}),el('button',{class:'outline kround','aria-label':'לשמוע את ההוראה',onclick:()=>sayHe(he)},'🔊'));
  const next=()=>{L.ii=0;L.si++;if(L.si>=L.steps.length)return kidDone(L);kidStep(L)};
  const nextItem=n=>{L.ii++;if(L.ii>=n)next();else kidStep(L)};
  const go=(label,fn)=>el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:fn},label)));
  const intro=L.ii===0;
  if(step==='review'||step==='tap'||step==='check'){
    const cue=o=>step==='tap'&&L.stage>=3?kidSentence(o):o.en;
    const items=step==='review'?L.review:step==='tap'?(L.tapOrder=L.tapOrder||shuffle(L.nw)):(L.checkItems=L.checkItems||shuffle([...shuffle(L.nw).slice(0,2),...(L.review.length?L.review:shuffle(kidPool(L).slice(L.nw.length))).slice(0,1)]));
    const it=items[L.ii];if(!it)return next();
    const pool=kidPool(L).filter(o=>o.en!==it.en);const n=step==='check'?Math.max(3,optN(L)):optN(L);
    const twin=step==='tap'&&L.stage>=3?kidTwin(it):null;
    let opts=shuffle([it,...(twin?[twin]:[]),...shuffle(pool).slice(0,n-1-(twin?1:0))]);
    if(L.lastPos!==undefined&&opts.length>1&&opts.indexOf(it)===L.lastPos){const j=(L.lastPos+1)%opts.length;[opts[L.lastPos],opts[j]]=[opts[j],opts[L.lastPos]]}
    L.lastPos=opts.indexOf(it);
    let tries=0;const nextBtn=go('הלאה ←',()=>nextItem(items.length));nextBtn.classList.add('hidden');
    const grid=el('div',{class:'kgrid n'+opts.length},opts.map(o=>el('button',{class:'kpic','aria-label':noRead()?'תמונה':o.he,onclick:ev=>{
      if(grid.dataset.done)return;const b=ev.currentTarget;
      if(o===it){grid.dataset.done=1;b.classList.add('right');yay();if(tries===0){L.first++;L.rightRun++;L.wrongRun=0}L.total++;kidMark(it.en,tries===0);say(it.en);nextBtn.classList.remove('hidden');if(tries===0)setTimeout(()=>{if(grid.isConnected)nextItem(items.length)},1400)}
      else{tries++;L.wrongRun++;L.rightRun=0;b.classList.add('wrong');b.disabled=true;oops();
        if(tries>=2){grid.dataset.done=1;L.total++;kidMark(it.en,false);L.hard&&L.hard.add(it.en);[...grid.children].forEach((c,i)=>{if(opts[i]===it)c.classList.add('right','hint')});sayHe('הנה זה').then(()=>say(it.en));nextBtn.classList.remove('hidden')}
        else{(step==='check'?sayHe('כמעט! נסו שוב'):sayHe('כמעט! רמז: מחפשים '+it.he)).then(()=>say(cue(it)))}}
    }},el('span',{class:'kp',text:o.pic}))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kask'},el('button',{class:'primary kround big','aria-label':'לשמוע שוב',onclick:()=>say(cue(it))},'🔊'),!noRead()&&L.stage>=3&&step!=='tap'&&el('b',{dir:'ltr',class:'kword',text:it.en})),grid,nextBtn]);
    (intro?guide(step==='tap'&&L.stage>=3?'מקשיבים למשפט ולוחצים על התמונה שמתאימה לו':he):Promise.resolve()).then(()=>setTimeout(()=>say(cue(it)),250));
    return;
  }
  if(step==='meet'){
    const o=L.nw[L.ii];
    const sp=kidSay({target:o.en,word:o.en,L,onDone:()=>{}});
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),
      el('div',{class:'kcard'},el('button',{class:'kpic huge','aria-label':'לשמוע: '+o.en,onclick:()=>say(o.en)},el('span',{class:'kp',text:o.pic})),
        el('b',{class:'kword',dir:'ltr',text:o.en}),el('button',{class:'ghost kheb',onclick:()=>sayHe(o.he),'aria-label':'לשמוע בעברית'},'🇮🇱 '+o.he)),
      sp.node,go(L.ii<L.nw.length-1?'המילה הבאה ←':'הלאה ←',()=>nextItem(L.nw.length))]);
    (intro?guide(he):Promise.resolve()).then(async()=>{await say(o.en);if(noRead()||L.stage===1){await sayHe(o.he);await say(o.en)}});
    return;
  }
  /* "the teacher says": the same picture in two or three places; only listening to the end finds the right one */
  if(step==='where'){const ROUNDS=3;const it=L.whereIt=L.whereIt||shuffle(L.nw)[0];if(L.ii>=ROUNDS)return next();
    const spots=[['on','on the table','על השולחן'],['under','under the table','מתחת לשולחן'],...(L.stage>=2?[['in','in the box','בתוך הקופסה']]:[])];
    const order=L.whereOrder=L.whereOrder||shuffle(spots.map(x=>x[0]));const want=spots.find(x=>x[0]===order[L.ii%order.length]);
    const ask='Touch the '+it.en+' '+want[1]+'.';let heard=false,tries=0;
    const pic=it.pic.split('\n')[0];
    const sc=el('div',{class:'kwhere',dir:'ltr'},el('div',{class:'kw-table','aria-hidden':'true'},el('i',{class:'top'}),el('i',{class:'leg l'}),el('i',{class:'leg r'})),L.stage>=2?el('div',{class:'kw-box','aria-hidden':'true'},'📦'):null);
    const nextBtn=go('הלאה ←',()=>nextItem(ROUNDS));nextBtn.classList.add('hidden');const fb=el('div',{class:'kfb','aria-live':'polite'});
    spots.forEach(([k,en,heTxt])=>{const b=el('button',{class:'kw-item at-'+k,'aria-label':it.he+' '+heTxt},pic);sc.append(b);
      b.onclick=()=>{if(sc.dataset.done)return;
        if(!heard){fb.replaceChildren(el('span',{class:'kbig',text:'👂'}),el('b',{text:'מחכים שהמורה תסיים את המשפט'}));return}
        if(k===want[0]){sc.dataset.done=1;b.classList.add('ring');yay();L.total++;if(!tries){L.first++;L.rightRun++;L.wrongRun=0}kidMark(it.en,!tries);
          fb.replaceChildren(el('span',{class:'kbig',text:'👏'}),el('b',{text:'נכון! '+heTxt}));say('Yes! The '+it.en+' is '+en+'.');nextBtn.classList.remove('hidden')}
        else{tries++;L.wrongRun++;L.rightRun=0;b.classList.add('nope');oops();setTimeout(()=>b.classList.remove('nope'),500);
          fb.replaceChildren(el('span',{class:'kbig',text:'🙂'}),el('b',{text:'האצבע רצה לפני שהאוזניים סיימו להקשיב. מקשיבים עד הסוף:'}));
          sayHe('האצבע רצה לפני שהאוזניים סיימו להקשיב').then(()=>say(ask,.85))}}});
    const play=()=>{heard=false;return say(ask,L.stage<=1?.85:1).then(()=>{heard=true})};
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kask'},el('button',{class:'primary kround big','aria-label':'לשמוע שוב',onclick:play},'🔊')),
      intro&&el('div',{class:'kw-words'},...spots.map(([k,en,heTxt])=>el('span',{},el('b',{dir:'ltr',text:k}),' '+heTxt.split(' ')[0]))),sc,fb,nextBtn]);
    (intro?sayHe(he):Promise.resolve()).then(()=>setTimeout(play,250));return}
  if(step==='find'){
    const items=L.checkItems=L.checkItems||shuffle([...shuffle(L.nw).slice(0,2),...(L.review.length?L.review:shuffle(kidPool(L).slice(L.nw.length))).slice(0,1)]);
    const it=items[L.ii];if(!it)return next();
    if(!L.scene){const pool=shuffle(kidPool(L)).slice(0,9);items.forEach(x=>{if(!pool.includes(x))pool[pool.length]=x});const ps=shuffle(pool).slice(0,Math.max(9,items.length));
      L.scene=ps.map((o,i)=>({o,x:8+((i*37+11)%84),y:8+((i*53+7)%78),r:((i*29)%30)-15}))}
    const ask=L.stage>=3?'Where is the '+it.en+'?':'Find the '+it.en+'!';const me=L.scene.find(p=>p.o===it);
    const near=L.scene.filter(p=>p!==me).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y))[0];
    let tries=0,quiet=0;const nextBtn=go('הלאה ←',()=>{clearTimeout(quiet);nextItem(items.length)});nextBtn.classList.add('hidden');
    const sc=el('div',{class:'kscene'});const area=el('div',{class:'karea hidden',style:'left:'+me.x+'%;top:'+me.y+'%'});sc.append(area);
    const wait=()=>{clearTimeout(quiet);quiet=setTimeout(()=>{if(sc.isConnected&&!sc.dataset.done)say(ask)},8000)};
    L.scene.forEach(p=>{const b=el('button',{class:'kspot','aria-label':noRead()?'תמונה':p.o.he,style:'left:'+p.x+'%;top:'+p.y+'%;transform:translate(-50%,-50%) rotate('+p.r+'deg)'},p.o.pic.split('\n')[0]);sc.append(b);p.b=b;
      b.onclick=()=>{if(sc.dataset.done)return;clearTimeout(quiet);
        if(p.o===it){sc.dataset.done=1;b.classList.add('ring');area.classList.add('hidden');yay();if(tries===0){L.first++;L.rightRun++;L.wrongRun=0}L.total++;kidMark(it.en,tries===0);say('Yes! Say: '+it.en+'!');nextBtn.classList.remove('hidden');if(tries===0)setTimeout(()=>{if(sc.isConnected)nextItem(items.length)},2200)}
        else{tries++;L.wrongRun++;L.rightRun=0;b.classList.add('nope');oops();setTimeout(()=>b.classList.remove('nope'),500);
          if(tries===1){(near?sayHe('רמז: זה ליד ה'+near.o.he):Promise.resolve()).then(()=>say(ask));wait()}
          else if(tries===2){area.classList.remove('hidden');sayHe('חפשו כאן, באזור שמסומן').then(()=>say(ask));wait()}
          else{sc.dataset.done=1;L.total++;kidMark(it.en,false);L.hard&&L.hard.add(it.en);area.classList.add('hidden');me.b.classList.add('ring','hint');sayHe('הנה זה').then(()=>say('The '+it.en+'.'));nextBtn.classList.remove('hidden')}}}});
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kask'},el('button',{class:'primary kround big','aria-label':'לשמוע שוב',onclick:()=>say(ask)},'🔊')),sc,nextBtn]);
    (intro?guide(he):Promise.resolve()).then(()=>setTimeout(()=>{say(ask);wait()},250));
    return;
  }
  if(step==='talk'){
    const pr=L.pairsQ[L.ii];if(!pr)return next();const C=kidChoice(pr[0],pr[1]);const shown=C.quiz?shuffle(pr)[0]:null;let done=false;
    const area=el('div',{class:'kask-area'});
    const pick=x=>{if(done)return;if(C.quiz&&x!==shown){oops();sayHe('הממ, תסתכלו שוב על התמונה');return}done=true;yay();const full=C.full(x);L.answers.push({en:x.en,full});
      const sp=kidSay({target:full,word:x.en,L,he:x.he});area.replaceChildren(el('p',{class:'kinst',text:'עכשיו אומרים את כל המשפט:'}),!noRead()&&el('div',{class:'kmodel',dir:'ltr'},full),el('button',{class:'outline',onclick:()=>say(full,.85)},'🔊 לשמוע'),sp.node);
      (noRead()||L.stage<=2?sayHe('אמרו את כל המשפט'):Promise.resolve()).then(()=>say(full,.9))};
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לענות בקול',onclick:()=>{if(!canListen())return;const p=listen();if(p)p.then(t=>{const hit=pr.find(x=>tokens(t||'').some(y=>sim(y.n,norm(x.en))>=.7));if(hit)return pick(hit);const heHit=/[\u0590-\u05ff]/.test(t||'')&&pr.find(x=>(t||'').includes(x.he));if(heHit){sayHe('נכון! ועכשיו באנגלית').then(()=>pick(heHit));return}sayHe(t?'אפשר לבחור באחת התמונות':'אפשר להגיד למשל: '+C.full(pr[0])+' או ללחוץ על תמונה').then(()=>say(C.q))})}},icon('mic'));
    area.append(el('div',{class:'row center'},mic),el('div',{class:'row center',style:'gap:14px'},pr.map(x=>el('button',{class:'kpic yn','aria-label':x.he,onclick:()=>pick(x)},el('span',{class:'kp',text:x.pic.split('\n')[0]}),!noRead()&&el('b',{dir:'ltr',text:x.en})))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},shown&&el('span',{class:'kp huge-e',text:shown.pic}),!noRead()&&el('b',{class:'kq',dir:'ltr',text:C.q}),el('button',{class:'outline',onclick:()=>say(C.q)},'🔊 השאלה')),area,
      go(L.ii<L.pairsQ.length-1?'הבא ←':'הלאה ←',()=>nextItem(L.pairsQ.length))]);
    (intro?guide(he):Promise.resolve()).then(()=>say(C.q));
    return;
  }
  if(step==='why'){
    const sc=L.whyList[L.ii];if(!sc)return next();let phase=0;
    const area=el('div',{class:'kask-area'});
    const feelQ='How does he feel?',whyQ='Why is he '+sc.feel+'?',said='He is '+sc.feel+'.';
    const toWhy=()=>{phase=1;const opts=shuffle([{t:sc.because,ok:true},{t:sc.not,ok:false}]);
      const react=()=>{phase=2;yay();area.replaceChildren(el('p',{class:'kinst',text:'נכון!'}),!noRead()&&el('div',{class:'kmodel',dir:'ltr'},sc.full),el('button',{class:'outline',onclick:()=>say(sc.full,.85)},'🔊 לשמוע'));say(sc.react)};
      const mic=el('button',{class:'mic big-mic kmic','aria-label':'לענות בקול',onclick:()=>{if(!canListen())return;const p=listen();if(p)p.then(t=>{if(t&&phase===1)react()})}},icon('mic'));
      area.replaceChildren(el('p',{class:'kinst',text:'למה? אפשר להגיד גם בעברית, או ללחוץ על תמונה'}),el('div',{class:'row center'},mic),
        el('div',{class:'row center',style:'gap:14px'},opts.map(x=>el('button',{class:'kpic yn','aria-label':'סיבה',onclick:()=>{if(phase!==1)return;if(x.ok)react();else{oops();sayHe('הממ, תסתכלו שוב על התמונה')}}},el('span',{class:'kp',text:x.t})))));
      (L.stage<=2||noRead()?sayHe('למה?'):Promise.resolve()).then(()=>say(whyQ))};
    const feelOpts=shuffle([{f:sc.feel,e:sc.face},{f:sc.other,e:sc.otherFace}]);
    const pickFeel=x=>{if(phase!==0)return;if(x.f!==sc.feel){oops();sayHe(sc.hint);return}yay();phase=0.5;
      const sp=kidSay({target:said,word:sc.feel,L,he:sc.he});L.total++;L.first++;L.answers.push({en:sc.feel,full:said});
      area.replaceChildren(el('p',{class:'kinst',text:'אומרים את כל המשפט:'}),!noRead()&&el('div',{class:'kmodel',dir:'ltr'},said),sp.node,el('div',{class:'row center'},el('button',{class:'primary',onclick:toWhy},'ולמה? ←')));say(said,.9)};
    area.append(el('div',{class:'row center',style:'gap:14px'},feelOpts.map(x=>el('button',{class:'kpic yn','aria-label':x.f,onclick:()=>pickFeel(x)},el('span',{class:'kp',text:x.e}),!noRead()&&el('b',{dir:'ltr',text:x.f})))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:sc.scene}),!noRead()&&el('b',{class:'kq',dir:'ltr',text:feelQ}),el('button',{class:'outline',onclick:()=>say(phase>=1?whyQ:feelQ)},'🔊 השאלה')),area,
      go(L.ii<L.whyList.length-1?'הבא ←':'הלאה ←',()=>nextItem(L.whyList.length))]);
    (intro?guide(he):Promise.resolve()).then(()=>say('Look! '+feelQ));
    return;
  }
  if(step==='flash'){
    const set=L.flashSet=L.flashSet||shuffle(L.nw).slice(0,3);if(L.ii>0)return next();const gone=L.flashGone=L.flashGone||shuffle(set)[0];
    const row=el('div',{class:'krow big'},set.map(o=>el('span',{class:'kp',text:o.pic.split('\n')[0]})));let tries=0;const nextBtn=go('הלאה ←',next);nextBtn.classList.add('hidden');
    const ask=el('div',{class:'kask-area hidden'});
    const pick=o=>{if(ask.dataset.done)return;if(o===gone){ask.dataset.done=1;yay();L.total++;if(!tries)L.first++;kidMark(gone.en,!tries);say(gone.en);[...row.children][set.indexOf(gone)].textContent=gone.pic.split('\n')[0];nextBtn.classList.remove('hidden')}
      else{tries++;oops();if(tries>=2){ask.dataset.done=1;L.total++;kidMark(gone.en,false);L.hard&&L.hard.add(gone.en);[...row.children][set.indexOf(gone)].textContent=gone.pic.split('\n')[0];sayHe('הנה מה שנעלם').then(()=>say(gone.en));nextBtn.classList.remove('hidden')}else sayHe('זה עדיין כאן. מה חסר?')}};
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לומר מה נעלם',onclick:()=>{if(!canListen())return;const p=listen();if(p)p.then(t=>{const h=set.find(o=>tokens(t||'').some(x=>sim(x.n,norm(o.en))>=.7));if(h)pick(h);else if(t)sayHe('אפשר ללחוץ על התמונה')})}},icon('mic'));
    ask.append(el('b',{dir:'ltr',class:'kq',text:"What's missing?"}),el('div',{class:'row center'},mic),el('div',{class:'kgrid n3'},shuffle(set).map(o=>el('button',{class:'kpic','aria-label':noRead()?'תמונה':o.he,onclick:()=>pick(o)},el('span',{class:'kp',text:o.pic.split('\n')[0]})))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},row),ask,nextBtn]);
    (async()=>{await guide(he);for(const o of set){await say(o.en);await new Promise(r=>setTimeout(r,250))}await new Promise(r=>setTimeout(r,2500));if(!row.isConnected)return;
      [...row.children].forEach(c=>c.textContent='❓');await new Promise(r=>setTimeout(r,700));if(!row.isConnected)return;[...row.children].forEach((c,i)=>{c.textContent=set[i]===gone?'⬜':set[i].pic.split('\n')[0]});ask.classList.remove('hidden');say("What's missing?")})();
    return;
  }
  if(step==='pairs'){
    const cards=shuffle(L.nw.flatMap(o=>[{o,kind:'pic'},{o,kind:'word'}]));let open=[],found=0,miss=0,busy=false;
    const grid=el('div',{class:'kpairs n'+cards.length});const nextBtn=go('הלאה ←',()=>{stopSay();next()});nextBtn.classList.add('hidden');
    const face=c=>c.kind==='pic'?el('span',{class:'kp',text:c.o.pic.split('\n')[0]}):el('b',{dir:'ltr',class:'kword',text:noRead()?'🔊':c.o.en});
    cards.forEach(c=>{const b=el('button',{class:'kcardflip','aria-label':'קלף'},el('span',{class:'back',text:'❓'}));c.b=b;grid.append(b);
      b.onclick=()=>{if(busy||c.done||open.includes(c))return;b.replaceChildren(face(c));b.classList.add('up');b.setAttribute('aria-label',c.kind==='pic'?c.o.he:c.o.en);if(c.kind==='word'&&noRead())say(c.o.en);open.push(c);
        if(open.length<2)return;const [a,d]=open;open=[];
        if(a.o===d.o&&a.kind!==d.kind){a.done=d.done=true;a.b.classList.add('right');d.b.classList.add('right');found++;yay();L.total++;if(!a.o.miss)L.first++;kidMark(a.o.en,!a.o.miss);
          sayHe('כל הכבוד! אמרו את המילה').then(()=>say(a.o.en));
          if(found===L.nw.length){addXP(2);setTimeout(()=>{confetti();nextBtn.classList.remove('hidden')},700)}}
        else{miss++;a.o.miss=d.o.miss=true;busy=true;setTimeout(()=>{[a,d].forEach(x=>{x.b.replaceChildren(el('span',{class:'back',text:'❓'}));x.b.classList.remove('up');x.b.setAttribute('aria-label','קלף')});busy=false},1100);
          if(miss===4){const h=cards.find(x=>!x.done&&x.kind==='pic');if(h){sayHe('רמז: הנה התמונה של '+h.o.he+'. איפה המילה שלה?');h.b.classList.add('hint');setTimeout(()=>h.b.classList.remove('hint'),2200)}}}}});
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),grid,nextBtn]);
    guide(he);
    return;
  }
  if(step==='ask'){
    const o=L.askList[L.ii];if(!o)return next();const [q,yesS,noS]=kidAsk(o);
    const area=el('div',{class:'kask-area'});let answered=false;
    const pick=ans=>{if(answered)return;answered=true;const full=ans==='no'?noS:yesS;L.answers.push({en:o.en,full});
      const sp=kidSay({target:full,word:full.split(/[ ,.]/)[0],L});
      area.replaceChildren(el('p',{class:'kinst',text:'עכשיו אומרים את כל המשפט:'}),!noRead()&&el('div',{class:'kmodel',dir:'ltr'},full),el('button',{class:'outline',onclick:()=>say(full,.85)},'🔊 לשמוע'),sp.node);
      (noRead()||L.stage<=2?sayHe('אמרו את כל המשפט'):Promise.resolve()).then(()=>say(full,.9))};
    const mic=el('button',{class:'mic big-mic kmic','aria-label':'לענות בקול',onclick:()=>{if(!canListen())return;const p=listen();if(p)p.then(t=>{const a=yesNo(t);if(a)pick(a);else if(t)sayHe('לוחצים על האגודל למעלה או למטה')})}},icon('mic'));
    area.append(el('div',{class:'row center'},mic),el('div',{class:'row center',style:'gap:14px'},el('button',{class:'kpic yn','aria-label':'כן, Yes',onclick:()=>{yay();pick('yes')}},el('span',{class:'kp',text:'👍'}),el('b',{dir:'ltr',text:'Yes'})),el('button',{class:'kpic yn','aria-label':'לא, No',onclick:()=>pick('no')},el('span',{class:'kp',text:'👎'}),el('b',{dir:'ltr',text:'No'}))));
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:o.pic}),!noRead()&&el('b',{class:'kq',dir:'ltr',text:q}),el('button',{class:'outline',onclick:()=>say(q)},'🔊 השאלה')),area,
      go(L.ii<L.askList.length-1?'הבא ←':'הלאה ←',()=>nextItem(L.askList.length))]);
    (intro?guide(he):Promise.resolve()).then(()=>say(q));
    return;
  }
  if(step==='move'){
    const list=L.nw.filter(o=>kidCommand(o)).slice(0,3);const o=list[L.ii];if(!o)return next();
    const cmd=kidCommand(o);
    show([bar,head,intro&&el('p',{class:'kinst',text:he}),el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:o.pic}),el('b',{class:'kword',dir:'ltr',text:cmd}),el('button',{class:'outline',onclick:()=>say(cmd)},'🔊 עוד פעם')),
      go('עשיתי! ✋',()=>{yay();addXP(1);nextItem(list.length)})]);
    (intro?guide(he):Promise.resolve()).then(()=>say(cmd));
    return;
  }
  if(step==='say'){
    const o=L.nw[L.ii];
    const target=L.stage===1?o.en:L.stage===2?kidSentence(o):L.stage===3?kidSentence(o):fill(o.W.f4,o.en);
    const q=L.stage>=3?(L.stage===3?o.W.q3:o.W.q4):null;
    const sp=kidSay({target,word:o.en,L,q,he:o.he});
    show([bar,head,intro&&el('p',{class:'kinst',text:L.stage===1?'אומרים את המילה באנגלית':L.stage===2?'אומרים את המשפט באנגלית':'עונים למורה באנגלית'}),
      el('div',{class:'kcard'},el('span',{class:'kp huge-e',text:o.pic}),q&&el('b',{class:'kq',dir:'ltr',text:q}),
        L.stage===2&&!noRead()&&el('div',{class:'kmodel',dir:'ltr'},target),
        L.stage>=3&&!noRead()&&(()=>{const m=el('div',{class:'kmodel hidden',dir:'ltr'},target);const tip=el('div',{class:'small hidden'});let n=0;const h=el('button',{class:'ghost small',onclick:()=>{n++;if(n===1){const t=kidHint(o,target);tip.textContent='💡 '+t;tip.classList.remove('hidden');h.textContent='💡 לראות את התשובה';sayHe(t)}else{m.classList.remove('hidden');h.remove();say(target,.85)}}},'💡 רמז');return el('div',{class:'khint'},h,tip,m)})(),
        el('button',{class:'outline',onclick:()=>say(q||target)},'🔊 '+(q?'השאלה':'לשמוע'))),
      sp.node,go(L.ii<L.nw.length-1?'הבא ←':'הלאה ←',()=>{if(!sp.ok()&&L.hard)L.hard.add(o.en);nextItem(L.nw.length)})]);
    (intro?guide(L.stage===1?'מה זה באנגלית? אמרו בקול':L.stage===2?'אמרו את המשפט':'המורה שואלת, אתם עונים'):Promise.resolve()).then(()=>say(q||target));
    return;
  }
  if(step==='chant'){
    const lines=L.nw.map(o=>cap(o.en)+', '+o.en+'! '+kidSentence(o));
    let i=0;const cur=el('b',{class:'kchant',dir:'ltr',text:lines[0]});
    const play=async()=>{for(i=0;i<lines.length;i++){if(!cur.isConnected)return;cur.textContent=lines[i];pics.children[i]?.classList.add('on');await say(lines[i],.85);await new Promise(r=>setTimeout(r,1700))}};
    const pics=el('div',{class:'krow'},L.nw.map(o=>el('span',{class:'kp',text:o.pic.split('\n')[0]})));
    show([bar,head,el('p',{class:'kinst',text:'מקשיבים לשורה ושרים אותה אחרי המורה'}),el('div',{class:'kcard'},pics,cur,el('button',{class:'outline',onclick:()=>{[...pics.children].forEach(c=>c.classList.remove('on'));play()}},'🎵 עוד פעם')),go('הלאה ←',()=>{stopSay();next()})]);
    guide('מקשיבים ושרים יחד').then(play);
    return;
  }
}
/* a hint in Hebrew that points the way without giving the English answer */
function kidHint(o,target){const first=String(target).split(/\s+/)[0].replace(/[^A-Za-z']/g,'');const w=o.en;
  if(target.toLowerCase()===w.toLowerCase())return 'איך אומרים '+o.he+' באנגלית? המילה מתחילה ב־'+w[0].toUpperCase();
  return 'מתחילים ב־'+first+', ואז איך אומרים '+o.he+' באנגלית?'}
/* after a partial answer, ask about the missing part instead of saying the whole answer */
function kidGuide(target,word,heard,he){if(!heard)return null;const tw=tokens(target).map(x=>x.n),hw=tokens(heard).map(x=>x.n);if(tw.length<2||!hw.length)return null;
  const key=norm(String(word).split(' ')[0]),hasKey=hw.some(x=>sim(x,key)>=.7),hasFrame=tw.filter(x=>sim(x,key)<.7).some(x=>hw.includes(x));
  if(hasKey&&!hasFrame)return 'יפה! עכשיו אומרים את כל המשפט, לא רק את המילה';
  if(hasFrame&&!hasKey&&he)return 'כמעט! איך אומרים '+he+' באנגלית?';return null}
/* speaking for kids: every try counts, a model follows, the score is not shown to young children */
/* the first words of a sentence, as a hint that leaves the rest to the child */
function sentStart(t){const w=String(t).replace(/[.!?]+$/,'').split(/\s+/);return w.length>=3?w.slice(0,w.length>=5?3:2).join(' '):''}
function kidSay({target,word,L,q,he,onOk}){
  const box=el('div',{class:'ksay'});const fb=el('div',{class:'kfb','aria-live':'polite'});let tries=0,ok=false,lastHeard='';
  const lenient=L.stage===1||prof.age==='k6';
  const done=(good,heard,near)=>{
    tries++;
    if(!good&&near&&tries<3){const kw=String(word).split(' ')[0];fb.replaceChildren(el('span',{class:'kbig',text:'🙂'}),el('b',{text:'קרוב מאוד, אבל המילה היא '}),el('b',{dir:'ltr',text:kw}));sayHe('קרוב מאוד, אבל המילה היא').then(()=>say(kw,.85)).then(()=>sayHe('נסו שוב'));return}
    if(good){const first=!ok;ok=true;L.said++;yay();addXP(2);fb.replaceChildren(el('span',{class:'kbig',text:'👏'}),el('b',{text:['כל הכבוד!','מעולה!','יופי!'][tries%3]}));sayHe(['כל הכבוד','מעולה','יופי'][tries%3]).then(()=>say(target)).then(()=>{if(first&&onOk)onOk()})}
    else if(tries>=2){fb.replaceChildren(el('span',{class:'kbig',text:'🌟'}),el('b',{text:'ניסיון יפה! מקשיבים עוד פעם:'}),el('span',{dir:'ltr',class:'kmodel',text:target}));say(target,.8)}
    else{const gq=kidGuide(target,word,heard,he);if(gq){fb.replaceChildren(el('span',{class:'kbig',text:'🙂'}),el('b',{text:gq}));sayHe(gq)}
      else{const st=sentStart(target);if(st){fb.replaceChildren(el('span',{class:'kbig',text:'🙂'}),el('b',{text:'כמעט! מתחילים ככה: '}),el('bdi',{dir:'ltr',class:'kmodel',text:st+'…'}));sayHe('כמעט! מתחילים ככה').then(()=>say(st,.8))}
        else{fb.replaceChildren(el('span',{class:'kbig',text:'🙂'}),el('b',{text:'כמעט! מקשיבים ומנסים שוב'}));sayHe('כמעט! הקשיבו ונסו שוב').then(()=>say(target,.8))}}}
    if(heard&&!lenient)fb.append(el('div',{class:'small muted',dir:'ltr',text:'Heard: '+heard}));
    requestAnimationFrame(()=>{try{fb.scrollIntoView({block:'center',behavior:'smooth'})}catch{}});
  };
  const mic=el('button',{class:'mic big-mic kmic','aria-label':'לדבר',onclick:()=>{if(!canListen()){done(true);return}const p=listen();if(p)p.then(t=>{if(!t){if(t===null&&!canListen())done(true);return}
    const g=grade(target,t),key=norm(word.split(' ')[0]),sims=tokens(t).map(x=>[x.n,sim(x.n,key)]).sort((a,b)=>b[1]-a[1]),hit=sims.length&&sims[0][1]>=.7;
    const good=lenient?(hit||g.score>=40):L.stage===4?(hit&&g.score>=35):(g.score>=60||hit&&g.score>=45);
    const near=!good&&!hit&&sims.length&&sims[0][1]>=.45&&sims[0][0]!==key;
    if(!lenient)skill('pron',g.score);done(good,t,near)})}},icon('mic'));
  box.append(el('div',{class:'row center'},mic),el('p',{class:'small muted',style:'text-align:center;margin:6px 0 0',text:canListen()?'לוחצים ומדברים':'אומרים בקול ולוחצים'}),
    el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>done(true)},'✋ אמרתי בקול')),fb);
  return {node:box,ok:()=>ok};
}
function kidMark(en,good){const k=kidData();const s=k.seen[en]||{box:0};s.box=good?Math.min(6,(s.box||0)+1):Math.max(0,(s.box||0)-1);s.due=addDays(today(),INTERVALS[s.box]);k.seen[en]=s}
/* a short note for the parent after each kids lesson: what was learned, what was hard, what the child said */
function kidReport(L,stars,move,k){const hard=[...(L.hard||[])].map(kidWord).filter(Boolean);
  const learned=L.nw.map(o=>o.he+' ('+o.en+')').join(', ');
  let summary=(L.l.review?'חזרה על מילים: ':L.l.talk?'שיחה על: ':'מילים חדשות: ')+learned+'.';
  if(L.answers&&L.answers.length)summary+=' משפטים שלמים שנאמרו: '+L.answers.map(a=>'"'+a.full+'"').join(', ')+'.';
  summary+=hard.length?' מה היה קשה: '+hard.map(o=>o.he+' ('+o.en+')').join(', ')+'.':' שום מילה לא הייתה קשה במיוחד.';
  if(move===1)summary+=' עולים לשלב '+k.stage+': '+KID_STAGE_HE[k.stage]+'.';if(move===-1)summary+=' ממשיכים לתרגל בשלב '+k.stage+'.';
  const next=hard.length?'אפשר לשאול בבית על '+hard.slice(0,2).map(o=>o.en+' ('+o.he+')').join(' ו־')+', והן יחזרו בשיעור הבא.':'בשיעור הבא: '+(kidNext().w.he)+'.';
  return {summary,next,hard:hard.map(o=>o.en),stars}}
async function kidDone(L){
  stopSay();const k=kidData();
  const pct=L.total?Math.round(L.first/L.total*100):100;
  const stars=pct>=85?3:pct>=60?2:1;
  for(const o of L.nw)if(!k.seen[o.en])kidMark(o.en,pct>=60);
  if(!L.l.review)k.done[L.l.id]=Math.max(stars,k.done[L.l.id]||0);
  if(!L.l.talk)k.hist.push({at:today(),pct,stage:L.stage,id:L.l.id});while(k.hist.length>30)k.hist.shift();
  const st=shuffle(L.nw)[0];k.stickers.push({en:st.en,pic:st.pic,at:today()});
  const same=k.hist.filter(h=>h.stage===k.stage).slice(-2);let move=0;
  if(same.length===2&&same.every(h=>h.pct>=85)&&k.stage<4){k.stage++;move=1}
  else if(same.length===2&&same.every(h=>h.pct<=50)&&k.stage>1){k.stage--;move=-1}
  if(move)k.stageAt=today();
  addXP(20);markDone('lesson');kidDaysSeed(k);kidDay();
  await addMinutes();
  const rep=kidReport(L,stars,move,k);k.reports=k.reports||[];k.reports.push({at:today(),title:L.l.talk?'בואו נדבר: '+L.W.he:L.W.he+' '+(L.l.k+1),...rep});while(k.reports.length>20)k.reports.shift();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:(L.l.talk?'בואו נדבר: '+L.W.he:'שיעור: '+L.W.he+' '+(L.l.k+1))+' · '+'★'.repeat(stars),summary:rep.summary,next:rep.next}).catch(()=>{});
  const S=(window.KIDS_STORY||{})[L.W.id];let found=null;k.bag=k.bag||[];
  if(S&&!L.l.review&&!L.l.talk&&KID_LESSONS.filter(x=>x.w===L.W).every(x=>k.done[x.id])&&!k.bag.includes(L.W.id)){k.bag.push(L.W.id);found=S}
  await save();
  shell({title:'כל הכבוד!',back:()=>goTab('path'),mode:'none'});
  const nx=kidNext();
  show([el('div',{class:'stage'},el('div',{class:'kstk big',text:st.pic.split('\n')[0]}),el('div',{style:'font-size:44px;color:var(--near);letter-spacing:6px',text:'★'.repeat(stars)+'☆'.repeat(3-stars)}),
      el('h2',{style:'text-align:center',text:stars===3?'מושלם!':stars===2?'יפה מאוד!':'עשית את זה!'}),el('p',{class:'muted',text:'קיבלת מדבקה חדשה'})),
    found&&el('div',{class:'kstory'},el('span',{class:'kbig',text:'🦘'+found.pic}),el('div',{},el('b',{dir:'ltr',text:found.got}),el('div',{class:'small muted',text:found.gotHe+'. '+found.pic+' נכנס לתרמיל של קיקו'}))),
    move===1&&el('div',{class:'note',text:'🚀 עולים לשלב '+k.stage+': '+KID_STAGE_HE[k.stage]+'. מעכשיו נתרגל '+KID_STAGE_SUB[k.stage].replace(/^./,c=>c)+'.'}),
    move===-1&&el('div',{class:'note',text:'נתרגל עוד קצת בשלב '+k.stage+', '+KID_STAGE_HE[k.stage]+', עד שזה יהיה קל.'}),
    el('details',{class:'card kparent'},el('summary',{},el('b',{text:'👨‍👩‍👧 סיכום להורים'})),el('p',{class:'small',text:rep.summary}),el('p',{class:'small muted',text:rep.next})),
    el('div',{class:'krow'},L.nw.map(o=>el('button',{class:'kpic sm','aria-label':o.en,onclick:()=>say(o.en)},el('span',{class:'kp',text:o.pic.split('\n')[0]})))),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block kgo',onclick:()=>kidLesson(nx)},'לשיעור הבא: '+nx.w.e+' '+nx.w.he),el('button',{class:'outline block',onclick:()=>goTab('today')},'להיום')))]);
  fanfare();confetti();(found?say(found.got):Promise.resolve()).then(()=>sayHe(move===1?'כל הכבוד! עלית שלב':'כל הכבוד!'));
}

const hot=window.claude?.hot;
if(hot){hot.snapshot(()=>({pid:prof?.id||null,tab}))}
async function boot(data){
  /* only inside Claude (a frame) is it worth waiting for its tools */
  const framed=(()=>{try{return window.parent!==window}catch(e){return true}})();
  for(let k=0;k<(framed?20:0)&&!window.claude;k++)await new Promise(r=>setTimeout(r,100));
  const C=window.claude;inClaude=!!(C&&C.use);
  if(inClaude&&!DEMO){
    const tasks=[
      C.use('user').then(async u=>{if(u){try{me=await u.id()}catch{me=null}}}).catch(()=>{}),
      C.use('db').then(d=>{db=d}).catch(()=>{}),
      C.use('sample').then(s=>{sampleFn=s}).catch(()=>{}),
      C.use('tts').then(t=>{tts=t}).catch(()=>{}),
      C.use('dictation').then(d=>{dict=d;setupDict()}).catch(()=>{})];
    await Promise.race([Promise.all(tasks),new Promise(r=>setTimeout(r,12000))]);
    if(!(db&&me))db=null;
  }
  if(DEMO){db=null;inClaude=false;document.body.prepend(el('div',{class:'demo-banner',role:'note'},el('span',{text:'מצב הדגמה, עם תשובות לדוגמה. הפרופילים שלך לא נפגעו.'}),el('button',{class:'demo-exit',onclick:demoExit},'יציאה מההדגמה')))}
  try{await loadProfiles()}catch{db=null;await loadProfiles()}
  setupPWA();
  if(DEMO)return demoTour();
  if(data&&data.pid&&profiles.some(p=>p.id===data.pid)){prof=ensure(profiles.find(p=>p.id===data.pid));pickTutor();goTab(data.tab||'today')}else home();
}
hot&&hot.ready?hot.ready(d=>boot(d||{})):boot(window.claude?.hot?.data??{});
}
