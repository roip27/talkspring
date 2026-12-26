/* TalkSpring — version 2. Plain script, no build step. */
{
const VERSION='3.0.0';
const APP_URL='https://roip27.github.io/talkspring/';

/* ================= data ================= */
const LEVELS=['A1','A2','B1','B2','C1','C2'];
const LEVEL_HE={A1:'מתחיל',A2:'בסיסי',B1:'בינוני',B2:'בינוני-גבוה',C1:'מתקדם',C2:'שוטף'};
const LEVEL_COLOR={A1:'#047857',A2:'#0e7490',B1:'#1d4ed8',B2:'#7c3aed',C1:'#be123c',C2:'#a16207'};
const BASE={A1:20,A2:35,B1:50,B2:65,C1:80,C2:90};
const AGES={kid:'ילד/ה (6 עד 11)',teen:'נער/ה (12 עד 17)',adult:'מבוגר/ת'};
const GOALS={daily:'לדבר בביטחון ביום־יום',travel:'לטיולים בחו״ל',work:'לעבודה',school:'לבית הספר',exam:'למבחן (IELTS, TOEFL, פסיכומטרי)'};
const INTERESTS=['טכנולוגיה','ספורט','אוכל','טיולים','סרטים וסדרות','מוזיקה','משחקים','בעלי חיים','מדע','משפחה','קניות','בריאות'];
const EMO_AGE={kid:'🧒',teen:'🧑‍🎓',adult:'🧑‍💼'};
const AGE_SHORT={kid:'ילד/ה',teen:'נער/ה',adult:'מבוגר/ת'},AGE_SUB={kid:'6 עד 11',teen:'12 עד 17',adult:'18 ומעלה'};
const EMO_GOAL={daily:'💬',travel:'✈️',work:'💼',school:'🎒',exam:'📝'};
const GOAL_SHORT={daily:'לדבר ביום־יום',travel:'לטיולים',work:'לעבודה',school:'לבית הספר',exam:'למבחן'};
const EMO_INT={'טכנולוגיה':'💻','ספורט':'⚽','אוכל':'🍳','טיולים':'🏞️','סרטים וסדרות':'🍿','מוזיקה':'🎵','משחקים':'🎮','בעלי חיים':'🐶','מדע':'🔬','משפחה':'👨‍👩‍👧','קניות':'🛍️','בריאות':'🧘'};
const EMO_TOPIC={'חיי יום־יום':'☀️','משפחה':'👨‍👩‍👧','אוכל':'🍳','נסיעות':'✈️','עבודה':'💼','בית ספר':'🎒','תחביבים':'🎨','קניות':'🛍️'};
const DAILY_OPTS=[[10,'🌱','10 דקות','קליל'],[15,'🌿','15 דקות','מומלץ'],[20,'🌳','20 דקות','רציני'],[30,'🔥','30 דקות','אינטנסיבי'],[45,'🚀','45 דקות','מקסימום']];
const LEVEL_OPTS=[['A1','🌱','מתחיל/ה לגמרי','מכיר/ה כמה מילים'],['A2','🙂','מבין/ה קצת','משפטים פשוטים'],['B1','💬','מסתדר/ת בשיחה','לאט, עם טעויות'],['B2','🗣️','מדבר/ת די טוב','רוב הנושאים'],['C1','⭐','כמעט שוטף','רוצה ללטש'],['','🎯','לא בטוח/ה','נעשה מבחן קצר']];
const COLORS=['#2563eb','#db2777','#7c3aed','#047857','#c2410c','#0e7490'];
const TUTORS=[
 {id:'jenny',name:'ג׳ני',en:'Jenny',accent:'us',t:'ג׳ני · אמריקאית, סבלנית וחמה',d:'Jenny, a warm, patient tutor from Chicago who loves books and hiking. You speak standard American English.',av:{bg:'#dbeafe',skin:'#f2c9a5',hair:'#5b3a29',style:'long',shirt:'#2563eb'}},
 {id:'oliver',name:'אוליבר',en:'Oliver',accent:'gb',t:'אוליבר · בריטי, עם הומור יבש',d:'Oliver, a friendly tutor from London with a dry sense of humour who loves football and tea. You speak standard British English.',av:{bg:'#dcfce7',skin:'#f1c27d',hair:'#a16207',style:'short',shirt:'#15803d'}},
 {id:'marcus',name:'מרקוס',en:'Marcus',accent:'us',t:'מרקוס · אמריקאי, אנרגטי ומעודד',d:'Marcus, an energetic, encouraging tutor from Atlanta who loves basketball, cooking and music. You speak standard American English.',av:{bg:'#fef3c7',skin:'#8d5524',hair:'#111',style:'curly',shirt:'#c2410c'}},
 {id:'emma',name:'אמה',en:'Emma',accent:'gb',t:'אמה · בריטית, רגועה ומדויקת',d:'Emma, a calm, precise tutor from Manchester who loves science, travel and cats. You speak standard British English.',av:{bg:'#fce7f3',skin:'#ffdbac',hair:'#7c2d12',style:'bun',shirt:'#be185d'}}
];
let TUTOR=TUTORS[0];
const pickTutor=()=>{TUTOR=TUTORS.find(t=>t.id===prof?.tutor)||TUTORS[0];return TUTOR};
const SCENES=[
 {id:'cafe',t:'הזמנה בבית קפה',d:'You are a friendly barista in a small café in London. The learner is a customer ordering.',ages:'all',av:{bg:'#fde68a',skin:'#e0ac69',hair:'#2b1b12',style:'short',shirt:'#047857'}},
 {id:'airport',t:'צ׳ק־אין בשדה התעופה',d:'You are an airline check-in agent at JFK airport. The learner is a passenger checking in for a flight to Tel Aviv.',ages:'all',av:{bg:'#bfdbfe',skin:'#c68642',hair:'#111',style:'bun',shirt:'#1e3a8a'}},
 {id:'doctor',t:'אצל הרופא',d:'You are a kind family doctor. The learner is a patient describing a cold.',ages:'teenadult',av:{bg:'#cffafe',skin:'#f1c27d',hair:'#9ca3af',style:'short',shirt:'#f8fafc'}},
 {id:'school',t:'יום ראשון בבית ספר חדש',d:'You are a friendly classmate at a school in Boston meeting the learner on their first day.',ages:'kidteen',av:{bg:'#fbcfe8',skin:'#ffdbac',hair:'#d97706',style:'pony',shirt:'#db2777'}},
 {id:'shop',t:'קנייה בחנות בגדים',d:'You are a shop assistant in a clothing store. The learner wants to buy a jacket and asks about sizes and prices.',ages:'all',av:{bg:'#ede9fe',skin:'#8d5524',hair:'#111',style:'curly',shirt:'#7c3aed'}},
 {id:'job',t:'ראיון עבודה',d:'You are an interviewer at a software company. The learner is interviewing for a developer role.',ages:'adult',av:{bg:'#e2e8f0',skin:'#f2c9a5',hair:'#3f2a1d',style:'short',shirt:'#334155'}},
 {id:'hotel',t:'בעיה בחדר במלון',d:'You are a hotel receptionist. The learner calls about a problem in their room.',ages:'teenadult',av:{bg:'#fee2e2',skin:'#e0ac69',hair:'#7c2d12',style:'bun',shirt:'#be123c'}},
 {id:'friend',t:'חבר חדש בפארק',d:'You are a child the same age as the learner, playing in a park. You want to make friends.',ages:'kid',av:{bg:'#dcfce7',skin:'#ffdbac',hair:'#facc15',style:'pony',shirt:'#16a34a'}},
 {id:'directions',t:'לשאול איך מגיעים',d:'You are a local in New York. The learner is a tourist asking for directions to the Museum of Natural History.',ages:'all',av:{bg:'#fef3c7',skin:'#c68642',hair:'#1f2937',style:'cap',shirt:'#c2410c'}}
];
const CHARS=[
 {id:'maya',t:'קפטן מאיה, טייסת',d:'Captain Maya, an airline pilot who has flown everywhere and loves telling short travel stories and asking about the learner\'s dream trips.',av:{bg:'#bfdbfe',skin:'#f1c27d',hair:'#3f2a1d',style:'pilot',shirt:'#1e3a8a'}},
 {id:'luis',t:'השף לואי',d:'Chef Luis, a cheerful chef who talks about food, cooking and favourite dishes, and asks the learner what they like to eat.',av:{bg:'#fed7aa',skin:'#e0ac69',hair:'#111',style:'chef',shirt:'#f8fafc'}},
 {id:'tal',t:'ד״ר טל, חוקרת דינוזאורים',d:'Dr. Tal, a paleontologist who digs up dinosaur bones and explains them simply and with excitement.',av:{bg:'#d9f99d',skin:'#ffdbac',hair:'#b45309',style:'explorer',shirt:'#65a30d'}},
 {id:'sam',t:'סאם מניו יורק',d:'Sam, a relaxed 30-year-old from New York who chats about everyday life, sports, movies and weekends, using natural everyday American English.',av:{bg:'#e9d5ff',skin:'#8d5524',hair:'#111',style:'cap',shirt:'#7c3aed'}},
 {id:'robo',t:'רובו, רובוט סקרן',d:'Robo, a curious friendly robot who is learning about humans and asks the learner simple questions about their life.',av:{bg:'#cbd5e1',skin:'#94a3b8',hair:'#475569',style:'robot',shirt:'#334155'}}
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
const norm=w=>w.toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9']/g,'');
const tokens=s=>String(s||'').split(/\s+/).map(w=>({raw:w,n:norm(w)})).filter(t=>t.n);
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const sim=(a,b)=>1-lev(a,b)/Math.max(a.length,b.length,1);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let toastT=0;
function toast(t,ms=4200){const e=$('toast');e.textContent=t;e.classList.remove('hidden');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.add('hidden'),ms)}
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
const SKIP='.mode,.task,.item,.tutor,.person,.node,.choice,.mic,.send,.share-card,.tabs,[data-noic]';
function iconFor(t){t=t.trim();if(IC_EXACT[t])return IC_EXACT[t];for(const [k,v] of IC_HAS)if(t.includes(k))return v;return null}
function autoIcons(root){
  if(!root||!root.querySelectorAll)return;
  const list=[...(root.matches&&root.matches('button,a.button-link')?[root]:[]),...root.querySelectorAll('button,a.button-link')];
  for(const b of list){if(b.dataset.ic||b.querySelector('svg,.av,.dot')||b.closest(SKIP)||b.closest('[dir=ltr],.row[style*="ltr"]'))continue;
    const n=iconFor(b.textContent||'');b.dataset.ic='1';if(n)b.prepend(icon(n))}
}
new MutationObserver(ms=>{for(const m of ms){for(const n of m.addedNodes)if(n.nodeType===1)autoIcons(n);if(m.type==='characterData'||m.target.nodeType===1&&m.target.matches&&m.target.matches('button')&&m.addedNodes.length){}}}).observe(document.body,{childList:true,subtree:true});
autoIcons(document.body);
function choiceChips(opts,val){const o={value:val};const box=el('div',{class:'chips',role:'radiogroup'},Object.entries(opts).map(([k,t])=>el('button',{type:'button',role:'radio','aria-checked':k===val?'true':'false',class:k===val?'on':'',onclick:e=>{o.value=k;[...box.children].forEach(c=>{c.classList.remove('on');c.setAttribute('aria-checked','false')});e.currentTarget.classList.add('on');e.currentTarget.setAttribute('aria-checked','true')}},t)));o.node=box;return o}

/* ================= settings (device) ================= */
const SK='fluent-settings-v1';
const settings=(()=>{const d={key:'',model:'gemini-3.8-flash',corr:'all',avatar:'big'};try{return Object.assign(d,JSON.parse(localStorage.getItem(SK)||'{}'))}catch{return d}})();
const saveSettings=()=>{try{localStorage.setItem(SK,JSON.stringify(settings))}catch{}};

/* ================= storage ================= */
let db=null,me=null,sampleFn=null,tts=null,dict=null,inClaude=false;
const LS='fluent-family-v1';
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
const Profiles={
  async all(){if(db&&me){const s=await db.collection('data/users/'+me).get();return s.docs.map(d=>({id:d.id,...d.data()})).filter(p=>p.kind==='profile')}return Object.values(local.get().profiles)},
  async save(p){const {id,...rest}=p;rest.kind='profile';if(db&&me){await db.doc('data/users/'+me+'/'+id).set(rest);return}const L=local.get();L.profiles[id]={id,...rest};local.set(L)},
  async del(id){if(db&&me){await db.doc('data/users/'+me+'/'+id).delete();return}const L=local.get();delete L.profiles[id];local.set(L)}
};

/* ================= AI ================= */
const aiReady=()=>!!(sampleFn||settings.key);
function parseJSON(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)throw {code:'parse'};return JSON.parse(t.slice(a,b+1))}
async function ask(prompt,{json=true,tier='default'}={}){
  if(sampleFn){
    if(json){try{return await sampleFn.json(prompt,{modelTier:tier,cache:false})}
      catch(e){if(e&&e.code&&!/parse|json/i.test(e.code))throw e;const r=await sampleFn(prompt,{modelTier:tier,cache:false});return parseJSON(r.text)}}
    return (await sampleFn(prompt,{modelTier:tier,cache:false})).text;
  }
  if(!settings.key)throw {code:'no_ai'};
  const msgs=typeof prompt==='string'?[{role:'user',content:prompt}]:prompt;
  const first=settings.model||GEMINI_MODELS[0];
  const chain=[first,...GEMINI_MODELS.filter(m=>m!==first)];
  let last=null;
  let tried=0;
  for(const model of chain){
    if(++tried>3&&last&&['server','parse','timeout'].includes(last.code))break;
    for(let attempt=0;attempt<2;attempt++){
      try{
        askProgress&&askProgress(model,attempt);
        const out=await geminiCall(model,msgs,json,json&&!(last&&last.code==='parse'&&last.model===model));
        if(model!==settings.model){settings.model=model;saveSettings();toast('המודל '+first+' לא ענה, אז עברתי ל־'+model+'. אפשר להחליף בהגדרות.',6000)}
        return out;
      }catch(e){
        last={...e,model};
        if(e.code==='thinking_unsupported'){noThink=true;attempt--;continue}
        if(['bad_key','no_access','network','blocked','bad_request'].includes(e.code))throw last;
        if(e.code==='timeout')break;
        if(e.code==='server'||e.code==='parse'){if(attempt===0){await new Promise(r=>setTimeout(r,1200));continue}}
        if(e.code==='rate_limited'&&!e.zero&&attempt===0){await new Promise(r=>setTimeout(r,4000));continue}
        break; // try next model: bad_model, zero quota, repeated server/parse
      }
    }
  }
  if(last&&last.code==='bad_model')last.code='no_model';
  throw last||{code:'server'};
}
let noThink=false,askProgress=null;
const GEMINI_TIMEOUT=30000;
const GEMINI_MODELS=['gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-4-hydrogen','gemini-3-flash-preview'];
async function geminiCall(model,msgs,json,mime){
  const body={contents:msgs.map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]})),generationConfig:{temperature:.7}};
  if(mime)body.generationConfig.responseMimeType='application/json';
  if(!noThink)body.generationConfig.thinkingConfig={thinkingLevel:'low'};
  const ctl=typeof AbortController!=='undefined'?new AbortController():null;
  const timer=setTimeout(()=>ctl&&ctl.abort(),GEMINI_TIMEOUT);
  let res,data=null,raw='';
  try{
    try{res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':settings.key.replace(/\s+/g,'')},body:JSON.stringify(body),signal:ctl?ctl.signal:undefined})}
    catch(e){if(e&&e.name==='AbortError')throw {code:'timeout',detail:'no answer in '+GEMINI_TIMEOUT/1000+'s'};throw {code:'network',detail:String(e&&e.message||e).slice(0,120)}}
    try{raw=await res.text();data=JSON.parse(raw)}catch(e){if(e&&e.name==='AbortError')throw {code:'timeout',detail:'no answer in '+GEMINI_TIMEOUT/1000+'s'}}
  }finally{clearTimeout(timer)}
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
    if(s===429)throw {code:'rate_limited',zero:/limit: 0|limit:0|free_tier/i.test(msg),detail};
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
function errText(e){
  const c=e&&e.code;let t;
  if(c==='no_ai')t='המורה עוד לא מחובר. בהגדרות אפשר להדביק מפתח Gemini חינמי.';
  else if(c==='not_granted')t='לא אושרה גישה למורה. אפשר לאשר בפעם הבאה שנשאלים.';
  else if(c==='rate_limited')t=e.zero?'במפתח הזה אין מכסה חינמית למודלים של Gemini. כדאי לפתוח מפתח חדש ב־Google AI Studio, בפרויקט חדש.':'הגעת למכסת הבקשות של המפתח החינמי לדקה או ליום. נסו שוב בעוד דקה, ואם זה חוזר, מחר.';
  else if(c==='bad_key')t='Google לא מכיר את המפתח הזה. כדאי להעתיק אותו שוב מ־Google AI Studio, בלי רווחים, ולהדביק בהגדרות.';
  else if(c==='no_access')t='המפתח תקין, אבל אין לו הרשאה להשתמש ב־Gemini. ב־Google AI Studio כדאי ליצור מפתח חדש עם Create API key, בפרויקט חדש.';
  else if(c==='region')t='Google לא מאפשר את Gemini מהמקום שבו המכשיר נמצא כרגע.';
  else if(c==='bad_model'||c==='no_model')t='אף אחד מהמודלים של Gemini לא זמין למפתח הזה כרגע. נסו שוב מאוחר יותר.';
  else if(c==='server')t='השרתים של Google עמוסים כרגע. ניסיתי שוב וגם מודל אחר. נסו שוב בעוד דקה.';
  else if(c==='blocked')t='Google חסם את התשובה הזאת. נסו לנסח אחרת.';
  else if(c==='network')t='אין חיבור לאינטרנט כרגע, או שהדפדפן חסם את הבקשה. נסו שוב.';
  else if(c==='parse')t='המורה ענה בפורמט לא צפוי. נסו שוב.';
  else if(c==='timeout')t='Google לא ענה תוך חצי דקה, גם אחרי שניסיתי מודל אחר. נסו שוב בעוד רגע.';
  else if(c==='bad_request')t='Google דחה את הבקשה.';
  else t='משהו השתבש בתשובה של המורה. נסו שוב.';
  if(e&&e.detail)t+='\nפרטים: '+(e.model?e.model+' · ':'')+e.detail;
  else if(e&&e.message&&!c)t+='\nפרטים: '+String(e.message).slice(0,120);
  return t}
const learnerCtx=()=>`The learner is a native Hebrew speaker from Israel learning spoken standard ${TUTOR.accent==='gb'?'British':'American'} English. Age group: ${AGES[prof.age]}. CEFR level about ${prof.level||'A2'}. Goal: ${GOALS[prof.goal||'daily']}. Interests: ${(prof.interests||[]).join(', ')||'general'}.${(prof.facts||[]).length?' Things the learner told you in earlier sessions (use them naturally, do not list them): '+prof.facts.join('; ')+'.':''}`;

/* ================= avatar ================= */
function avatar(spec,size){
  const a=spec||TUTOR.av;
  const ns='http://www.w3.org/2000/svg';
  const s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 120 120');s.setAttribute('class','avatar'+(size==='sm'?' sm':''));s.setAttribute('aria-hidden','true');
  const hairBack={long:`<path d="M26 58c0-24 14-38 34-38s34 14 34 38v32H26z" fill="${a.hair}"/>`,bun:`<circle cx="60" cy="22" r="11" fill="${a.hair}"/>`,pony:`<path d="M88 46c12 6 14 22 6 34-2-12-6-20-12-24z" fill="${a.hair}"/>`,curly:`<circle cx="36" cy="44" r="12" fill="${a.hair}"/><circle cx="84" cy="44" r="12" fill="${a.hair}"/>`}[a.style]||'';
  const hairTop={long:`<path d="M32 52c2-16 13-26 28-26s26 10 28 26c-9-7-19-10-28-10s-19 3-28 10z" fill="${a.hair}"/>`,short:`<path d="M33 50c1-15 12-25 27-25s26 10 27 25c-7-6-16-9-27-9s-20 3-27 9z" fill="${a.hair}"/>`,bun:`<path d="M33 50c1-15 12-25 27-25s26 10 27 25c-7-6-16-9-27-9s-20 3-27 9z" fill="${a.hair}"/>`,pony:`<path d="M33 50c1-15 12-25 27-25s26 10 27 25c-7-6-16-9-27-9s-20 3-27 9z" fill="${a.hair}"/>`,curly:`<path d="M34 48c0-14 12-24 26-24s26 10 26 24c-6-5-15-8-26-8s-20 3-26 8z" fill="${a.hair}"/><circle cx="44" cy="32" r="8" fill="${a.hair}"/><circle cx="60" cy="27" r="9" fill="${a.hair}"/><circle cx="76" cy="32" r="8" fill="${a.hair}"/>`,
    cap:`<path d="M32 46c2-14 13-22 28-22s26 8 28 22z" fill="${a.shirt}"/><path d="M60 44h34c0 4-4 6-10 6H60z" fill="${a.shirt}"/>`,
    pilot:`<path d="M30 46c2-15 14-24 30-24s28 9 30 24z" fill="#1e3a8a"/><rect x="30" y="42" width="60" height="7" rx="3" fill="#0f172a"/><circle cx="60" cy="34" r="4" fill="#facc15"/>`,
    chef:`<path d="M38 40c-8 0-10-12-2-15 1-9 13-12 18-5 4-6 16-5 17 3 9-1 12 12 3 17z" fill="#fff" stroke="#e5e7eb"/><rect x="38" y="38" width="44" height="9" rx="3" fill="#fff" stroke="#e5e7eb"/>`,
    explorer:`<ellipse cx="60" cy="42" rx="38" ry="6" fill="#a16207"/><path d="M40 42c0-12 9-20 20-20s20 8 20 20z" fill="#ca8a04"/>`,
    robot:`<rect x="57" y="10" width="6" height="14" rx="3" fill="${a.hair}"/><circle cx="60" cy="10" r="5" fill="#f97316"/>`}[a.style]||'';
  const face=a.style==='robot'?`<rect x="30" y="26" width="60" height="62" rx="18" fill="${a.skin}"/>`:`<ellipse cx="60" cy="60" rx="29" ry="32" fill="${a.skin}"/>`;
  s.innerHTML=`<circle class="halo" cx="60" cy="60" r="57" fill="none" stroke="#c2410c" stroke-width="4"/>
  <circle cx="60" cy="60" r="54" fill="${a.bg}"/>
  <clipPath id="clip${a.style}${a.bg.slice(1)}"><circle cx="60" cy="60" r="54"/></clipPath>
  <g clip-path="url(#clip${a.style}${a.bg.slice(1)})">
   ${hairBack}
   <path d="M22 118c4-20 20-28 38-28s34 8 38 28z" fill="${a.shirt}"/>
   <rect x="52" y="82" width="16" height="12" rx="6" fill="${a.skin}"/>
   ${face}
   <circle cx="40" cy="70" r="5" fill="#f87171" opacity=".35"/><circle cx="80" cy="70" r="5" fill="#f87171" opacity=".35"/>
   <g class="eyes"><ellipse cx="48" cy="58" rx="4" ry="5" fill="#1f2937"/><ellipse cx="72" cy="58" rx="4" ry="5" fill="#1f2937"/><circle cx="49.5" cy="56.5" r="1.4" fill="#fff"/><circle cx="73.5" cy="56.5" r="1.4" fill="#fff"/></g>
   <path d="M42 49q6-4 12 0M66 49q6-4 12 0" stroke="#1f2937" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
   <g class="mouth"><path d="M50 80q10 9 20 0q-10 4-20 0z" fill="#9f1239"/></g>
   ${hairTop}
  </g>`;
  return s;
}
let stageAv=null,stageState=null;
function setAv(state){
  if(stageState&&!stageAv)stageState.textContent={speaking:'מדבר…',listening:'מקשיב לך…',thinking:'חושב…'}[state]||'';
  if(!stageAv)return;
  stageAv.classList.remove('speaking','listening','thinking','happy');
  if(state&&state!=='idle')stageAv.classList.add(state);
  if(stageState)stageState.textContent={speaking:'מדבר…',listening:'מקשיב לך…',thinking:'חושב…',happy:'',idle:''}[state]||'';
}

/* ================= voice out ================= */
let voiceWarned=false,enVoice=null;
let voiceFor='';function pickVoice(){try{const loc=TUTOR.accent==='gb'?'en[-_]GB':'en[-_]US';const re=new RegExp(loc,'i');const vs=speechSynthesis.getVoices();enVoice=vs.find(v=>re.test(v.lang)&&/google/i.test(v.name))||vs.find(v=>re.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;voiceFor=TUTOR.id}catch{}}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch{}}
function deviceSay(text,rate){return new Promise((res,rej)=>{
  if(!('speechSynthesis' in window))return rej({code:'none'});
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(voiceFor!==TUTOR.id)pickVoice();u.lang=TUTOR.accent==='gb'?'en-GB':'en-US';if(enVoice)u.voice=enVoice;u.rate=rate||1;
    let started=false;u.onstart=()=>started=true;u.onend=()=>res();u.onerror=e=>rej({code:e.error||'error'});
    speechSynthesis.speak(u);setTimeout(()=>{if(!started&&!speechSynthesis.speaking)rej({code:'silent'})},2500)}catch(e){rej({code:'error'})}})}
async function say(text,rate){
  if(!text)return;rate=rate||prof?.rate||1;
  setAv('speaking');
  try{
    if(tts){try{await tts.speak(text,{language:'en',voice:'airy',rate});return}catch(e){if(e&&e.code==='busy')return}}
    try{await deviceSay(text,rate)}catch(e){if(!voiceWarned){voiceWarned=true;toast(inClaude?'הקול לא זמין בתוך אפליקציית Claude במכשיר הזה. בגרסת Chrome הקול עובד.':'הקול של המכשיר לא זמין. כדאי לבדוק שהעוצמה פתוחה ושמותקן קול באנגלית.',7000)}}
  }finally{setAv('idle')}
}
function stopSay(){try{tts&&tts.stop()}catch{}try{speechSynthesis.cancel()}catch{}setAv('idle')}

/* ================= voice in ================= */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null,listening=false,finalBuf='',onLive=null,resolver=null;
const canListen=()=>!!(dict||(SR&&!inClaude));
function finish(text){listening=false;$('listen').classList.add('hidden');document.querySelectorAll('.mic').forEach(b=>b.classList.remove('live'));setAv('idle');const r=resolver;resolver=null;r&&r(text)}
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
function listen(live){
  if(listening){stopListening();return null}
  stopSay();finalBuf='';onLive=live;
  const p=new Promise(r=>resolver=r);
  const showSheet=()=>{listening=true;$('liveText').textContent='';$('listen').classList.remove('hidden');document.querySelectorAll('.mic').forEach(b=>b.classList.add('live'));setAv('listening')};
  if(dict){showSheet();dict.start().catch(e=>{finish(null);micHelp(e&&e.code==='not_granted'?'denied':'none')});return p}
  if(SR){
    try{
      rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.continuous=false;rec.maxAlternatives=1;
      let gotAny=false,errCode=null;
      rec.onresult=ev=>{let interim='';for(let k=ev.resultIndex;k<ev.results.length;k++){const r=ev.results[k];if(r.isFinal)finalBuf+=(finalBuf?' ':'')+r[0].transcript.trim();else interim+=r[0].transcript}gotAny=true;const t=(finalBuf+' '+interim).trim();$('liveText').textContent=t;onLive&&onLive(t)};
      rec.onerror=ev=>{errCode=ev.error};
      rec.onend=()=>{const txt=finalBuf.trim()||($('liveText').textContent||'').trim();rec=null;
        if(errCode==='not-allowed'||errCode==='service-not-allowed'){finish(null);micHelp(inClaude?'none':'denied');return}
        if(errCode==='audio-capture'){finish(null);toast('לא נמצא מיקרופון במכשיר.');return}
        if(errCode==='network'){finish(null);toast('זיהוי הדיבור צריך אינטרנט. נסו שוב.');return}
        if(!txt&&(errCode==='no-speech'||!gotAny)){finish('');toast('לא שמעתי כלום. נסו שוב, קרוב יותר לטלפון.');return}
        finish(txt)};
      showSheet();rec.start();
    }catch(e){finish(null);micHelp('none')}
    return p;
  }
  finish(null);micHelp('none');return p;
}
function stopListening(){if(dict&&listening){dict.stop().catch(()=>{});return}if(rec){try{rec.stop()}catch{finish(finalBuf.trim())}}else if(listening)finish(finalBuf.trim())}
function cancelListening(){onLive=null;if(dict&&listening){resolver=null;dict.stop().catch(()=>{});finish(null);return}if(rec){const r=rec;rec=null;resolver=null;try{r.abort()}catch{}}finish(null)}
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
  document.body.classList.remove('wiz-on');
  $('title').textContent=title;backTo=back;
  $('backBtn').classList.toggle('hidden',!back);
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
$('whoBtn').addEventListener('click',()=>home());
$('setBtn').addEventListener('click',()=>settingsScreen());
$('shareBtn').addEventListener('click',()=>shareApp());
$('askBtn').addEventListener('click',()=>askTutor());
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>goTab(b.dataset.tab)));
function goTab(t){tab=t;stopSay();({today:todayTab,path:pathTab,practice:practiceTab,progress:progressTab})[t]()}
const toTab=()=>goTab(tab);
function needAI(){if(aiReady())return false;toast(errText({code:'no_ai'}));if(!inClaude)settingsScreen();return true}
const ld=(title,text,back)=>{shell({title,back,mode:'none'});show([el('div',{class:'card row'},typingDots(),el('span',{class:'muted',text}))])};

/* ================= home + onboarding ================= */
function home(){
  prof=null;conv=null;TUTOR=TUTORS[0];shell();
  const kids=[
    el('section',{style:'display:flex;gap:14px;align-items:center;padding:6px 0'},avatar(TUTOR.av),el('div',{},el('h2',{style:'margin:0',text:'מי מתרגל עכשיו?'}),el('p',{class:'muted',style:'margin:4px 0 0',text:'לכל בן משפחה מסלול, רמה ומילים משלו.'}))),
    el('div',{class:'people'},
      profiles.map((p,i)=>el('button',{class:'person',onclick:()=>openProfile(p.id)},
        el('span',{class:'av',style:'background:'+(p.color||COLORS[i%COLORS.length]),text:(p.name||'?').slice(0,1)}),
        el('b',{text:p.name}),
        el('span',{text:(p.level?p.level+' · '+LEVEL_HE[p.level]:'עוד לא נבחנו')}))),
      el('button',{class:'person add',onclick:()=>editProfile()},el('span',{class:'av',style:'background:var(--surface2);color:var(--ink)',text:'+'}),el('b',{text:'פרופיל חדש'})))
  ];
  kids.push(el('button',{class:'share-card',onclick:()=>shareApp()},logoSVG(),el('span',{},el('b',{text:'לשלוח את האפליקציה לבן משפחה או לחבר'}),el('small',{text:'בוואטסאפ, במייל או בהעתקת קישור'}))));
  if(!aiReady())kids.push(el('div',{class:'warn'},el('b',{text:'המורה עוד לא מחובר. '}),inClaude?'ממתין לחיבור ל־Claude.':'בהגדרות מדביקים פעם אחת מפתח Gemini חינמי, וזה מספיק לכל המשפחה במכשיר הזה.',!inClaude&&el('div',{style:'margin-top:8px'},el('button',{class:'primary',onclick:settingsScreen},'להגדרות'))));
  show(kids);
}
function editProfile(p){wizard(p)}
function wizard(existing){
  const isNew=!existing;
  const p=existing?{...existing,interests:[...(existing.interests||[])]}:{id:uid(),name:'',age:'',level:undefined,goal:'',interests:[],daily:15,rate:1,tutor:'jenny',streak:0,minutes:0,created:Date.now(),color:COLORS[profiles.length%COLORS.length]};
  if(!isNew&&p.level===undefined)p.level=null;
  const steps=['name','age','goal','interests','tutor','daily','level'];
  let i=0;
  const render=()=>{
    const st=steps[i];
    shell({title:isNew?'נעים להכיר':'עריכת הפרופיל',back:null,mode:'none'});
    document.body.classList.add('wiz-on');
    const tutor=TUTORS.find(t=>t.id===p.tutor)||TUTORS[0];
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
    if(st==='goal')body=[...T('בשביל מה האנגלית?','השיעורים ייבנו סביב המטרה שלך'),opts(Object.keys(GOALS).map(k=>({k,e:EMO_GOAL[k],t:GOAL_SHORT[k]})),k=>p.goal===k,k=>{p.goal=k})];
    if(st==='interests'){const cnt=el('p',{class:'wiz-sub'});const upd=()=>{cnt.textContent=p.interests.length?'נבחרו '+p.interests.length+' מתוך 5':'אפשר לבחור עד 5'};upd();
      body=[...T('על מה כיף לך לדבר?'),cnt,opts(INTERESTS.map(k=>({k,e:EMO_INT[k],t:k})),k=>p.interests.includes(k),k=>{if(p.interests.includes(k))p.interests=p.interests.filter(x=>x!==k);else if(p.interests.length<5)p.interests.push(k);else toast('אפשר לבחור עד 5 נושאים');upd()},'pills')]}
    if(st==='tutor')body=[...T('מי ילמד אותך?','אפשר להחליף מורה בכל זמן'),opts(TUTORS.map(t=>({k:t.id,av:t.av,t:t.name,s:t.t.split('·')[1]||''})),k=>p.tutor===k,k=>{p.tutor=k;const m=mascot.querySelector('svg');if(m)m.replaceWith(avatar(TUTORS.find(t=>t.id===k).av))})];
    if(st==='daily')body=[...T('כמה זמן ביום מתאים לך?','גם 10 דקות ביום עושות הבדל'),opts(DAILY_OPTS.map(([m,e,t,sub])=>({k:m,e,t,s:sub})),k=>+p.daily===k,k=>{p.daily=k},'opt-list')];
    if(st==='level')body=[...T('איך האנגלית שלך היום?','לא צריך לדייק, אפשר לשנות אחר כך'),opts(LEVEL_OPTS.map(([k,e,t,sub])=>({k,e,t,s:sub})),k=>(p.level===null?'':p.level)===k&&p.level!==undefined,k=>{const nl=k||null;if(nl!==p.level)p.skills=null;p.level=nl})];
    const delBtn=!isNew&&st==='level'&&(()=>{let sure=false;return el('button',{type:'button',class:'ghost small err','data-noic':'1',onclick:async e=>{if(!sure){sure=true;e.currentTarget.textContent='ללחוץ שוב כדי למחוק את הפרופיל';return}await Profiles.del(p.id);document.body.classList.remove('wiz-on');await loadProfiles();home()}},'מחיקת הפרופיל')})();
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
  const tasks=!prof.level?[{id:'placement',e:'🎯',c:'c9',t:'מבחן רמה',d:'שש שאלות שקובעות איפה להתחיל',go:()=>startConv('placement')}]:[
    (dueW+dueM)?{id:'review',e:'🔁',c:'c8',t:'חזרה: '+((dueW+dueM)===1?'פריט אחד':(dueW+dueM)+' פריטים'),d:'מילים וטעויות שמחכות לך היום',go:()=>reviewMix()}:null,
    {id:'lesson',e:'📘',c:'c1',t:'שיעור: '+u.t,d:u.level+' · '+u.grammar,go:()=>startLesson(u)},
    {id:'sound',e:'👂',c:'c7',t:'צליל היום: '+weakSound.t,d:'האזנה, אמירה והסבר איך לבטא',go:()=>lab(weakSound)},
    {id:'talk',e:'💬',c:'c3',t:'שיחה של 5 דקות',d:'על '+((prof.interests||[])[0]||'מה שבא לך'),go:()=>startConv('chat')}
  ].filter(Boolean);
  const nDone=tasks.filter(x=>done(x.id)).length;
  show([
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
  tab='practice';shell({title:'תרגול חופשי',back:home});
  const groups=[
    ['לדבר',[
      {e:'💬',c:'c1',t:'שיחה חופשית',d:'על כל נושא',go:()=>startConv('chat')},
      {e:'📞',c:'c2',t:'שיחת טלפון',d:'רק קול',go:()=>startConv('call')},
      {e:'🎭',c:'c3',t:'משחק תפקידים',d:'קפה, שדה תעופה, רופא',go:pickScene},
      {e:'🧑‍✈️',c:'c4',t:'דמויות',d:'טייסת, שף ועוד',go:pickChar},
      {e:'⚖️',c:'c5',t:'דיון',d:'להביע דעה ולנמק',go:pickDebate}]],
    ['לשפר הגייה',[
      {e:'📖',c:'c6',t:'קריאה בקול',d:'ציון לכל מילה',go:()=>sentences()},
      {e:'📰',c:'c2',t:'קריאה ושיחה',d:'קטע קצר ושיחה עליו',go:()=>readTalk()},
      {e:'👂',c:'c7',t:'מעבדת הגייה',d:'צלילים קשים',go:pickSound}]],
    ['לחזור ולבדוק',[
      {e:'🃏',c:'c8',t:'כרטיסיות',d:'מילים לחזרה',go:()=>cards()},
      {e:'📒',c:'c10',t:'מחברת טעויות',d:'תרגול חוזר',go:()=>notebook()},
      {e:'🎯',c:'c9',t:'מבחן רמה',d:prof.level?'הרמה: '+prof.level:'שש שאלות',go:()=>startConv('placement')}]]
  ];
  show(groups.map(([title,ms])=>el('section',{},el('h3',{class:'sec',text:title}),el('div',{class:'grid2'},ms.map(m=>el('button',{class:'mode',onclick:m.go},el('span',{class:'emo-tile '+m.c,text:m.e}),el('b',{text:m.t}),el('span',{text:m.d})))))));
}
function picker(title,items,onPick,withAv){
  shell({title,back:()=>goTab('practice'),mode:'none'});
  show([el('div',{class:'list'},items.map(it=>el('button',{class:'item',onclick:()=>onPick(it)},withAv?avatar(it.av,'sm'):it.ic&&el('span',{class:'ico '+(it.c||'c7')},icon(it.ic)),el('span',{style:'flex:1'},it.t,it.s&&el('small',{class:'ltr',text:it.s})),icon('left'))))]);
}
function pickScene(){const a=prof.age;picker('משחק תפקידים',SCENES.filter(s=>s.ages==='all'||s.ages.includes(a)),s=>startConv('roleplay',{scene:s}),true)}
function pickChar(){picker('עם מי מדברים?',CHARS,c=>startConv('character',{char:c}),true)}
function pickDebate(){picker('על מה מתווכחים?',DEBATES[prof.age].map(t=>({t,s:t,ic:'scale',c:'c5'})),d=>startConv('debate',{topic:d.t}))}
function pickSound(){picker('מעבדת הגייה',SOUNDS.map(s=>({...s,s:s.s,ic:'ear',c:'c7'})),s=>lab(s))}

/* ================= tab: progress ================= */
async function progressTab(){
  tab='progress';shell({title:'ההתקדמות שלי',back:home});
  const [words,mistakes,sessions]=await Promise.all([Words.all(prof.id).catch(()=>[]),Mistakes.all(prof.id).catch(()=>[]),Sessions.all(prof.id).catch(()=>[])]);
  const sk=prof.skills;
  const names={pron:'הגייה',flu:'שטף',gram:'דקדוק',vocab:'אוצר מילים',listen:'הבנת הנשמע'};
  const t=today();const days=[...Array(7)].map((_,i)=>addDays(t,i-6));
  const max=Math.max(prof.daily||15,...days.map(d=>prof.log[d]||0));
  const unitsDone=Object.keys(prof.units).length;
  const fixed=mistakes.filter(m=>(m.box||0)>=3).length;
  show([
    el('section',{class:'hero'},el('div',{class:'ring',style:'--p:'+((LEVELS.indexOf(prof.level||'A1')+1)/6*100)},el('div',{},el('b',{text:prof.level||'?'}))),el('div',{},el('p',{class:'muted small',style:'margin:0',text:'הרמה שלך'}),el('h2',{style:'margin:2px 0',text:prof.level?LEVEL_HE[prof.level]:'עוד לא נבחנו'}),el('p',{class:'muted small',style:'margin:0',text:(prof.minutes||0)+' דקות תרגול בסך הכול'}))),
    el('div',{class:'stats'},el('div',{class:'stat'},el('b',{text:unitsDone}),el('span',{text:'יחידות'})),el('div',{class:'stat'},el('b',{text:words.length}),el('span',{text:'מילים'})),el('div',{class:'stat'},el('b',{text:fixed+'/'+mistakes.length}),el('span',{text:'טעויות שתוקנו'}))),
    el('h3',{text:'המיומנויות שלך'}),
    el('div',{class:'card'},sk?Object.entries(names).map(([k,n])=>el('div',{class:'skill'},el('span',{class:'row',style:'gap:6px;flex-wrap:nowrap'},icon({pron:'mic',flu:'chat',gram:'layers',vocab:'cards',listen:'ear'}[k]),n),el('div',{class:'bar'},el('i',{style:'width:'+sk[k]+'%'})),el('b',{text:sk[k]}),prof.skills0&&el('span',{class:'delta '+(sk[k]-prof.skills0[k]>=0?'up':'down'),text:(sk[k]-prof.skills0[k]>=0?'+':'')+(sk[k]-prof.skills0[k])}))):el('p',{class:'muted',style:'margin:0',text:'המדדים יופיעו אחרי מבחן הרמה.'}),
      sk&&el('p',{class:'small muted',style:'margin:8px 0 0',text:(prof.skills0?'המספר הקטן: השינוי מאז מבחן הרמה הראשון. ':'')+'הציונים מתעדכנים מכל תרגול. הם הערכה של האפליקציה, לא ציון של מבחן מוסמך.'})),
    el('h3',{text:'השבוע'}),
    el('div',{class:'card'},el('div',{class:'week'},days.map(d=>{const m=prof.log[d]||0;return el('div',{},el('span',{text:m||''}),el('i',{class:m>=(prof.daily||15)?'goal':'',style:'height:'+Math.max(3,Math.round(m/max*100))+'%'}),el('span',{text:dayName(d)}))})),el('p',{class:'small muted',style:'margin:8px 0 0',text:'דקות ביום. ירוק: הגעת ליעד.'})),
    el('h3',{text:'פעילות אחרונה'}),
    sessions.length?el('div',{class:'list'},sessions.sort((a,b)=>b.at-a.at).slice(0,8).map(s=>el('div',{class:'card'},el('b',{text:s.title||''}),s.summary&&el('div',{class:'small',text:s.summary}),s.next&&el('div',{class:'small muted',text:'הצעד הבא: '+s.next})))):el('p',{class:'muted',text:'עוד אין פעילות.'}),
    (prof.facts||[]).length&&el('section',{},el('h3',{text:'מה המורה זוכר עליך'}),el('div',{class:'card'},el('p',{class:'small muted',style:'margin-top:0',text:'כדי שהשיחות ימשיכו מאיפה שעצרתם. אפשר למחוק כל פרט.'}),el('ul',{class:'clean'},prof.facts.map(f=>el('li',{class:'row',style:'justify-content:space-between'},el('span',{class:'ltr',text:f}),el('button',{class:'ghost small','aria-label':'למחוק',onclick:async e=>{prof.facts=prof.facts.filter(x=>x!==f);await save();e.currentTarget.closest('li').remove()}},'מחיקה')))))),
    el('div',{class:'row',style:'margin-top:16px'},el('button',{class:'outline',onclick:()=>editProfile(prof)},'עריכת הפרופיל'))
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
  const micB=el('button',{class:'mic big-mic','aria-label':'להקליט',onclick:()=>{const p=listen();if(p)p.then(t=>{if(t)check(t,false);else if(t===null&&!canListen())typed.classList.remove('hidden')})}},icon('mic'));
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
  }
  async function tipFor(target,txt,g,btn){
    btn.disabled=true;const missed=g.T.filter((t,k)=>g.marks[k]!=='ok').map(t=>t.raw.replace(/[^\w'’-]/g,'')).filter(Boolean);
    const box=el('div',{class:'panel'},typingDots());result.append(box);
    try{const r=await ask(`${learnerCtx()} The learner said "${target}" and speech recognition heard "${txt}". Problem words: ${missed.join(', ')||'none'}. In Hebrew, give one short practical tip per word on how to pronounce it (tongue, lips, vowel length, stress, final consonants; mention typical Hebrew-speaker issues). Answer ONLY with JSON: {"tips":[{"word":"...","tip_he":"..."}]}`);
      box.replaceChildren(...(r.tips||[]).map(x=>el('div',{class:'row',style:'margin:4px 0;align-items:flex-start'},el('bdi',{style:'font-weight:700',text:x.word}),el('span',{style:'flex:1',text:x.tip_he}),el('button',{class:'outline',style:'min-height:36px;padding:4px 10px','aria-label':'להשמיע '+x.word,onclick:()=>say(x.word,.8)},icon('vol')))))}
    catch(e){box.replaceChildren(el('span',{class:'err',text:errText(e)}))}
  }
  wrap.append(el('div',{class:'row center',style:'margin-top:14px;gap:16px'},micB),
    el('p',{class:'small muted',style:'text-align:center;margin:6px 0 0',text:hint||'לוחצים על המיקרופון ואומרים באנגלית'}),
    el('div',{class:'row center'},el('button',{class:'ghost small',onclick:()=>{typed.classList.toggle('hidden');inp.focus()}},icon('keyb'),'להקליד במקום')),typed,result);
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
    const L={u,intro:r.intro_he||'',phrases:(r.phrases||[]).slice(0,4),pattern:r.pattern||null,listening:(r.listening||[]).slice(0,3).map(x=>({en:x.en,opts:shuffle((x.options_he||[]).map((o,i)=>({t:o,ok:i===0})))})),questions:(r.questions||[]).slice(0,3),scores:[],listenOk:0,listenN:0};
    const t=today();
    L.warm=(await Mistakes.all(prof.id).catch(()=>[])).filter(m=>(m.due||t)<=t).slice(0,2);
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
function convChar(){
  if(conv.mode==='roleplay')return {name:conv.scene.t,av:conv.scene.av};
  if(conv.mode==='character')return {name:conv.char.t,av:conv.char.av};
  return {name:TUTOR.name,av:TUTOR.av};
}
function tutorPrompt(){
  const lvl=prof.level||'A2',m=conv.mode;
  let role=TUTOR.d;
  let task='Have a natural conversation about topics the learner enjoys (use their interests). Ask one question at a time.';
  if(m==='roleplay'){role=conv.scene.d;task='Stay in this role-play scene. Keep it realistic and move the scene forward.'}
  if(m==='character'){role=conv.char.d;task='Stay in character. Be lively and curious about the learner.'}
  if(m==='debate')task='Run a friendly debate on: "'+conv.topic+'". First ask the learner\'s opinion, then take the opposite side politely, ask them for reasons and examples, and push them to use linking words (because, however, on the other hand).';
  if(m==='call')task+=' This is a voice-only phone call, so keep replies short and spoken-style.';
  if(m==='lesson'){const L=conv.lesson;task=`This is the speaking part of a lesson on "${L.u.topic}" (grammar: ${L.u.grammar}). Ask these questions one by one, reacting naturally to each answer: ${L.questions.map(q=>'"'+q+'"').join(', ')}. Encourage the learner to use the phrases: ${L.phrases.map(p=>p.en).join(' | ')}.`}
  if(m==='readtalk'){const R=conv.passage;task=`The learner has just read this short text aloud: "${R.text}". Discuss it: ask these questions one by one, then one question connecting it to their own life: ${R.questions.map(q=>'"'+q+'"').join(', ')}.`}
  if(m==='placement'){role='a friendly CEFR speaking examiner';task='Run a short adaptive speaking placement interview of 6 questions. Start at A2. If the learner answers well, make the next question harder (B1, B2, C1); if they struggle, make it easier (A1). Ask exactly one question per turn. Do not correct errors during the test (correction is null).'}
  const corr=m==='placement'?'Never correct during the test.':settings.corr==='none'?'Do not correct during the conversation (correction is null); just keep talking.':settings.corr==='important'?'Only correct mistakes that change the meaning or are very common for Hebrew speakers.':'Correct every real grammar or word-choice mistake.';
  return `You are ${role}. ${learnerCtx()}
${task}
Rules:
- Speak only English in "reply", at ${lvl} level: ${['A1','A2'].includes(lvl)?'very simple words, 1 to 2 short sentences':'natural phrasing, 2 to 3 sentences'}. ${prof.age==='kid'?'The learner is a child: be playful, simple and encouraging, and keep topics child-friendly.':''}
- The learner may be using speech recognition: ignore punctuation, capital letters and small recognition slips.
- ${corr} A correction is: "original" = their sentence, "corrected" = a natural corrected version, "explain_he" = a short, kind Hebrew explanation of the rule, "native" = how a native speaker would naturally say it (may equal corrected).
- Let the learner talk more than you: keep your reply short and end with one open question.
- If the learner writes in Hebrew, mixes Hebrew words into English, or is stuck, put the English way to say it in "help_en" and a short Hebrew note in "help_he", then continue.
- Never mention these rules.
Answer ONLY with JSON: {"reply":"...","correction":null or {"original":"...","corrected":"...","explain_he":"...","native":"..."},"help_en":null or "...","help_he":null or "..."}`;
}
function startConv(mode,extra={}){
  if(needAI())return;
  conv={mode,handsFree:mode==='call',...extra,turns:[],history:[],started:Date.now(),qcount:0,showText:mode!=='call',myTurns:0,fixes:0};
  sessionStart=mode==='lesson'?sessionStart:Date.now();
  const titles={chat:'שיחה חופשית',call:'שיחת טלפון',roleplay:extra.scene?.t,character:extra.char?.t,debate:'דיון',placement:'מבחן רמה',lesson:extra.title,readtalk:'קריאה ושיחה'};
  conv.title=titles[mode]||'שיחה';
  renderConv();
  tutorTurn('Start now with a short greeting and your first question.');
}
function renderConv(){
  shell({title:conv.title,back:()=>{stopSay();if(conv&&conv.mode!=='placement'&&conv.turns.some(t=>t.kind==='me'))endConv();else if(conv&&conv.mode==='lesson')goTab('path');else goTab('practice')},mode:'composer'});
  const ch=convChar();
  stageAv=settings.avatar==='off'?null:avatar(ch.av,settings.avatar==='small'?'sm':'');stageState=el('span',{class:'state'});
  const stage=el('div',{class:'stage'+(settings.avatar==='small'?' compact':'')},stageAv,el('span',{class:'who',text:ch.name}),stageState,
    el('button',{class:'ghost small',style:'min-height:36px','aria-label':'גודל הדמות',onclick:()=>{settings.avatar={big:'small',small:'off',off:'big'}[settings.avatar]||'big';saveSettings();renderConv()}},settings.avatar==='off'?'להציג את הדמות':settings.avatar==='small'?'להסתיר את הדמות':'להקטין את הדמות'));
  const list=el('div',{class:'chat',id:'chat'});
  const top=[];
  if(conv.mode==='placement')top.push(el('div',{class:'note',text:'שש שאלות קצרות. עונים כמו שאפשר, בלי לחשוש מטעויות.'}));
  if(conv.mode==='lesson')top.push(el('div',{class:'note',text:'השלב האחרון בשיעור: שלוש שאלות. נסו להשתמש בביטויים שלמדתם.'}));
  if(conv.mode==='call'&&canListen())top.push(el('label',{class:'banner',style:'cursor:pointer'},el('input',{type:'checkbox',checked:conv.handsFree,style:'width:22px;height:22px',onchange:e=>{conv.handsFree=e.currentTarget.checked}}),el('span',{class:'small',text:'בלי ידיים: המיקרופון נפתח לבד אחרי שהמורה מסיים לדבר'})));
  if(conv.mode==='call')top.push(el('div',{class:'banner'},el('span',{class:'small',text:conv.showText?'הטקסט מוצג':'שיחה קולית בלבד. לוחצים על המיקרופון ומדברים.'}),el('button',{class:'outline',style:'min-height:40px',onclick:()=>{conv.showText=!conv.showText;renderConv()}},conv.showText?'להסתיר טקסט':'להציג טקסט')));
  show([stage,...top,list]);
  $('endBtn').textContent=conv.mode==='placement'?'סיום המבחן':conv.mode==='lesson'?'סיום השיעור':'סיום וסיכום';
  repaint();
}
function scrollDown(){requestAnimationFrame(()=>window.scrollTo(0,document.body.scrollHeight))}
function renderTurn(t){
  const hide=conv.mode==='call'&&!conv.showText;
  if(t.kind==='tutor'){
    if(hide)return el('div',{class:'msg tutor'},el('div',{class:'row'},icon('vol'),el('span',{class:'small muted',text:'נאמר בקול'}),el('button',{class:'outline',style:'min-height:36px;padding:4px 10px',onclick:()=>say(t.text)},'שוב')));
    return el('div',{class:'msg tutor'},
      t.help_en&&el('div',{class:'panel',style:'margin:0 0 8px'},el('div',{class:'en',style:'font-weight:600',text:t.help_en}),t.help_he&&el('div',{class:'small',text:t.help_he})),
      el('div',{class:'en',text:t.text}),
      el('div',{class:'tools'},el('button',{onclick:()=>say(t.text)},icon('vol'),'להשמיע'),el('button',{onclick:()=>say(t.text,.8)},icon('slow'),'לאט'),el('button',{onclick:e=>explain(t,e.currentTarget)},'פירוק בעברית')),
      t.panel);
  }
  if(t.kind==='me'){const w=el('div',{style:'display:contents'},el('div',{class:'msg me'},el('div',{class:'en',text:t.text})));
    if(t.fix&&!hide)w.append(el('div',{class:'fix'},el('div',{class:'small',style:'font-weight:600',text:'אפשר לומר כך:'}),el('div',{class:'en',text:t.fix.corrected}),t.fix.native&&t.fix.native!==t.fix.corrected&&el('div',{class:'small ltr',text:'Like a native: '+t.fix.native}),el('div',{class:'small',text:t.fix.explain_he||''}),el('div',{class:'row',style:'margin-top:6px'},el('button',{class:'outline',style:'min-height:36px',onclick:()=>say(t.fix.native||t.fix.corrected)},icon('vol'),'להשמיע'),el('button',{class:'outline',style:'min-height:36px',onclick:e=>{const box=e.currentTarget.closest('.fix');if(box.querySelector('.drill'))return;const sp=speakItem({target:t.fix.native||t.fix.corrected,hint:'אמרו את הגרסה הנכונה'});sp.node.classList.add('drill');box.append(sp.node)}},icon('mic'),'לתרגל את המשפט'))));
    return w}
  if(t.kind==='typing')return el('div',{class:'msg tutor'},typingDots());
  if(t.kind==='error')return el('div',{class:'card'},el('p',{class:'err',style:'margin:0 0 8px',text:t.text}),t.retry&&el('button',{class:'primary',onclick:()=>{conv.turns=conv.turns.filter(x=>x!==t);t.retry()}},'לנסות שוב'));
  return null;
}
function repaint(){if(!conv)return;const c=$('chat');if(!c)return;c.replaceChildren(...conv.turns.map(renderTurn).filter(Boolean));scrollDown()}
async function tutorTurn(userText){
  const typing={kind:'typing'};conv.turns.push(typing);repaint();setAv('thinking');
  const intro=tutorPrompt();
  const userMsg={role:'user',content:conv.history.length?'Learner: '+userText:'(The session starts.) '+userText};
  const msgs=[...conv.history,userMsg].map((m,i)=>i===0?{role:'user',content:intro+'\n\n'+m.content}:m);
  try{
    let r=await ask(msgs);
    if(typeof r==='string')r=parseJSON(r);
    conv.turns=conv.turns.filter(t=>t!==typing);
    conv.history.push(userMsg,{role:'assistant',content:JSON.stringify(r)});
    const lastMe=[...conv.turns].reverse().find(t=>t.kind==='me');
    if(lastMe&&!lastMe.graded){lastMe.graded=true;
      if(r.correction&&r.correction.corrected&&conv.mode!=='placement'){lastMe.fix=r.correction;conv.fixes++;skill('gram',40);
        await Mistakes.save(prof.id,{id:uid(),original:r.correction.original||lastMe.text,corrected:r.correction.native||r.correction.corrected,explain_he:r.correction.explain_he||'',box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}
      else if(conv.mode!=='placement')skill('gram',90)}
    const turn={kind:'tutor',text:String(r.reply||''),help_en:r.help_en||null,help_he:r.help_he||null};
    conv.turns.push(turn);repaint();setAv('idle');
    if(conv.mode==='placement')conv.qcount++;
    await say(turn.text);
    if(conv&&conv.mode==='call'&&conv.handsFree&&canListen()&&!listening){const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t)})}
  }catch(e){conv.turns=conv.turns.filter(t=>t!==typing);setAv('idle');conv.turns.push({kind:'error',text:errText(e),retry:()=>tutorTurn(userText)});repaint()}
}
async function sendText(text){
  text=(text||'').trim();if(!text||!conv)return;
  if(conv.turns.some(t=>t.kind==='typing'))return;
  conv.turns.push({kind:'me',text});repaint();$('typeBox').value='';
  conv.myTurns++;addXP(3);
  const n=tokens(text).length;skill('flu',n>=12?92:n>=8?75:n>=5?55:n>=3?38:22);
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
    prof.level=lvl;const b=BASE[lvl];const s=r.skills||{};
    prof.skills={pron:+s.pron||b,flu:+s.flu||b,gram:+s.gram||b,vocab:+s.vocab||b,listen:+s.listen||b};if(!prof.skills0){prof.skills0={...prof.skills};prof.skills0at=today()}
    markDone('placement');addXP(20);await addMinutes();
    await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'מבחן רמה: '+lvl,summary:(r.strengths_he||[]).join(' '),next:r.next_he||''}).catch(()=>{});
    shell({title:'מבחן רמה',back:()=>goTab('today'),mode:'none'});
    show([el('section',{class:'hero'},el('div',{class:'ring',style:'--p:'+((LEVELS.indexOf(lvl)+1)/6*100)},el('div',{},el('b',{text:lvl}))),el('div',{},el('p',{class:'muted small',style:'margin:0',text:'הרמה שלך'}),el('h2',{style:'margin:2px 0',text:LEVEL_HE[lvl]}))),
      el('h3',{text:'מה כבר טוב'}),el('div',{class:'card'},el('ul',{class:'clean'},(r.strengths_he||[]).map(x=>el('li',{text:x})))),
      el('h3',{text:'על מה לעבוד'}),el('div',{class:'card'},el('ul',{class:'clean'},(r.weaknesses_he||[]).map(x=>el('li',{text:x})))),
      r.next_he&&el('div',{class:'note',text:r.next_he}),
      el('p',{class:'small muted',text:'זו הערכה של המורה לפי שיחה קצרה, לא מבחן מוסמך. כדאי לחזור עליה כל חודש.'}),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>startLesson(nextUnit())},'לשיעור הראשון'),el('button',{class:'outline block',onclick:()=>goTab('today')},'לדף הבית')))]);
    conv=null;
  }catch(e){shell({title:'מבחן רמה',back:()=>goTab('today'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:finishPlacement},'לנסות שוב'))])}
}
async function endConv(){
  if(!conv)return;
  if(conv.mode==='placement'){if(conv.qcount<3){toast('כדאי לענות לפחות על שלוש שאלות כדי לקבל רמה.');return}return finishPlacement()}
  stopSay();
  const mine=conv.turns.filter(t=>t.kind==='me');
  if(!mine.length){if(conv.mode==='lesson')return lessonDone(conv.lesson);goTab('practice');return}
  const isLesson=conv.mode==='lesson';
  ld(isLesson?conv.title:'סיכום השיחה','מכין סיכום…',null);
  const transcript=conv.turns.filter(t=>t.kind==='me'||t.kind==='tutor').map(t=>(t.kind==='me'?'Learner: ':'Tutor: ')+t.text).join('\n');
  try{
    const r=await ask(`Summarise this English practice session for a native Hebrew speaker (${AGES[prof.age]}, level ${prof.level||'A2'}). Write all explanations in Hebrew. Ignore punctuation and capital letters.
${transcript}
Answer ONLY with JSON: {"summary_he":"2 sentences: what went well","takeaway_he":"the one most important thing to work on next, one Hebrew sentence","mistakes":[{"original":"learner's phrase","corrected":"correct natural English","explain_he":"short rule in Hebrew"}],"new_words":[{"en":"useful word or phrase from the session or one the learner needed","he":"Hebrew meaning","example":"short English example sentence"}],"facts":["short neutral fact the learner shared about themselves that a tutor would remember, e.g. 'has a daughter in first grade', 'likes aquariums'"]}. At most 5 mistakes, 6 new words and 3 facts. Facts: only hobbies, plans, family members' roles, work topics; never health, money, religion, politics or anything private; empty list if none.`);
    const added=[];for(const w of (r.new_words||[]).slice(0,6)){if(await addWord(w))added.push(w)}
    const known=await Mistakes.all(prof.id).catch(()=>[]);
    for(const m of (r.mistakes||[]).slice(0,5)){if(!known.some(k=>norm(k.corrected)===norm(m.corrected||''))&&m.corrected)await Mistakes.save(prof.id,{id:uid(),original:m.original,corrected:m.corrected,explain_he:m.explain_he||'',box:0,due:addDays(today(),1),at:Date.now()}).catch(()=>{})}
    addXP(10);
    const nf=(r.facts||[]).filter(f=>typeof f==='string'&&f.length<120);
    if(nf.length){prof.facts=[...(prof.facts||[]).filter(f=>!nf.includes(f)),...nf].slice(-12);await save()}
    if(isLesson){const L=conv.lesson;L.summary=r.summary_he||'';L.takeaway=r.takeaway_he||'';L.next=r.takeaway_he||'';conv=null;return lessonDone(L)}
    if(['chat','call','character','roleplay','readtalk','debate'].includes(conv.mode))markDone('talk');
    await addMinutes();
    await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:conv.title,summary:r.summary_he||'',next:r.takeaway_he||''}).catch(()=>{});
    shell({title:'סיכום השיחה',back:()=>goTab('today'),mode:'none'});
    const ch=convChar();
    show([el('div',{class:'stage'},avatar(ch.av),el('h2',{style:'text-align:center;margin:4px 0',text:'כל הכבוד!'}),el('p',{class:'muted',style:'text-align:center;margin:0',text:r.summary_he||''})),
      r.takeaway_he&&el('div',{class:'note'},el('b',{text:'המסקנה של היום: '}),r.takeaway_he),
      el('h3',{text:'מה לתקן'}),
      (r.mistakes||[]).length?el('div',{class:'list'},r.mistakes.map(m=>el('div',{class:'card mistake'},el('div',{class:'from',text:m.original}),el('div',{class:'to',text:m.corrected}),el('div',{class:'small',style:'margin-top:4px',text:m.explain_he||''}),el('button',{class:'outline',style:'min-height:36px;margin-top:8px',onclick:()=>say(m.corrected)},icon('vol'),'להשמיע')))):el('div',{class:'note',text:'לא נמצאו טעויות בשיחה הזאת.'}),
      (r.mistakes||[]).length&&el('p',{class:'small muted',text:'הטעויות נשמרו במחברת הטעויות, ויחזרו לחימום בשיעורים הבאים.'}),
      added.length&&el('section',{},el('h3',{text:'מילים שנוספו לכרטיסיות'}),el('div',{class:'card'},el('ul',{class:'clean'},added.map(w=>el('li',{},el('bdi',{style:'font-weight:700',text:w.en}),' · ',w.he))))),
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום'),el('button',{class:'outline block',onclick:()=>notebook()},'למחברת הטעויות')))]);
    conv=null;
  }catch(e){shell({title:'סיכום',back:()=>{conv=null;goTab('today')},mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('div',{class:'row'},el('button',{class:'primary',onclick:endConv},'לנסות שוב'),el('button',{class:'outline',onclick:()=>{conv=null;goTab('today')}},'יציאה בלי סיכום')))])}
}

/* ================= pronunciation lab ================= */
async function lab(sound){
  if(needAI())return;
  sessionStart=Date.now();
  ld('מעבדת הגייה: '+sound.t,'מכין תרגול…',()=>goTab('practice'));
  try{
    const r=await ask(`${learnerCtx()}
Build a pronunciation drill for this sound or contrast that is hard for Hebrew speakers: ${sound.t} (${sound.s}).
Answer ONLY with JSON:
{"how_he":"2-3 Hebrew sentences: exactly how to make the sound (tongue, lips, teeth, voice, vowel length) and the typical Hebrew-speaker mistake",
"pairs":[{"a":"word","b":"minimal-pair word"}],
"words":["word with the sound"],
"stress":[{"word":"a 2-3 syllable word","syllables":["syl","la","ble"],"stressed":0}],
"sentence":"one short natural sentence full of the sound"}
5 pairs (for a non-contrast sound, pair a correct and a typical wrong pronunciation spelling-alike word), 4 words, 3 stress items, ${['A1','A2'].includes(prof.level||'A2')?'simple':'everyday'} vocabulary.`);
    const S={sound,how:r.how_he||'',pairs:(r.pairs||[]).slice(0,5),words:(r.words||[]).slice(0,4),stress:(r.stress||[]).filter(x=>x&&x.syllables&&x.syllables.length>1).slice(0,3),sentence:r.sentence||'',stage:0,i:0,ok:0,n:0};
    S.stages=['intro',...(S.pairs.length?['pairs']:[]),...(S.words.length?['words']:[]),...(S.stress.length?['stress']:[]),...(S.sentence?['sentence']:[])];
    labStep(S);
  }catch(e){shell({title:'מעבדת הגייה',back:()=>goTab('practice'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:()=>lab(sound)},'לנסות שוב'))])}
}
function labStep(S){
  const st=S.stages[S.stage];
  shell({title:'מעבדת הגייה: '+S.sound.t,back:()=>{stopSay();goTab('practice')},mode:'none'});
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
  shell({title:'מעבדת הגייה',back:()=>goTab('practice'),mode:'none'});
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('h2',{style:'margin:4px 0',text:'סיימת!'}),el('p',{class:'muted',text:S.n?'זיהית נכון '+S.ok+' מתוך '+S.n+' · +15 נקודות':'+15 נקודות'})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום'),el('button',{class:'outline block',onclick:()=>lab(S.sound)},'עוד סבב')))]);
}

/* ================= mistake notebook ================= */
async function notebook(){
  shell({title:'מחברת טעויות',back:()=>goTab('practice'),mode:'none'});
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
    const sp=speakItem({target:m.corrected,hint:'אמרו את הגרסה הנכונה',onDone:async s=>{if(s>=80){m.box=Math.min(6,(m.box||0)+1);m.due=addDays(today(),INTERVALS[m.box]);addXP(5)}else{m.box=0;m.due=addDays(today(),1)}await Mistakes.save(prof.id,m).catch(()=>{})}});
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
    let n=0;for(const w of (r.words||[]))if(await addWord(w))n++;
    toast('נוספו '+n+' מילים על '+topic);cards();
  }catch(e){btn.textContent=topic;btn.disabled=false;toast(errText(e))}
}

/* ================= read aloud ================= */
async function sentences(opt={}){
  if(needAI())return;
  sessionStart=Date.now();
  const st={list:[],i:0,scores:[],topic:opt.topic||TOPICS[0]};
  ld('קריאה בקול','מכין משפטים…',()=>goTab('practice'));
  try{
    const r=await ask(`${learnerCtx()} Write 5 short natural American English sentences about "${st.topic}", useful in daily speech, getting slightly harder. Answer ONLY with JSON: {"sentences":[{"en":"...","he":"Hebrew translation"}]}`);
    st.list=(r.sentences||[]).filter(s=>s&&s.en).slice(0,5);
    if(!st.list.length)throw {code:'empty'};
    sentenceStep(st);
  }catch(e){shell({title:'קריאה בקול',back:()=>goTab('practice'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:()=>sentences(opt)},'לנסות שוב'))])}
}
function sentenceStep(st){
  const s=st.list[st.i];
  shell({title:'קריאה בקול',back:()=>goTab('practice'),mode:'none'});
  const chips=el('div',{class:'chips hscroll'},TOPICS.map(tp=>el('button',{'data-noic':'1',class:tp===st.topic?'on':'',onclick:()=>sentences({topic:tp})},(EMO_TOPIC[tp]||'')+' '+tp)));
  const sp=speakItem({target:s.en,hint:'קראו את המשפט בקול',onDone:sc=>{st.scores[st.i]=Math.max(st.scores[st.i]||0,sc)}});
  const f=el('div',{class:'footer'},el('div',{},st.i>0&&el('button',{class:'outline block',onclick:()=>{st.i--;sentenceStep(st)}},'הקודם'),st.i<st.list.length-1?el('button',{class:'primary block',onclick:()=>{st.i++;sentenceStep(st)}},'המשפט הבא'):el('button',{class:'primary block',onclick:()=>sentenceDone(st)},'סיום')));
  show([chips,el('div',{class:'steps',style:'margin-top:12px'},st.list.map((x,k)=>el('i',{class:k<st.i?'done':k===st.i?'on':''}))),
    el('div',{class:'flash'},el('div',{class:'en',style:'font-size:24px',text:s.en}),el('div',{class:'muted',text:s.he||''}),el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(s.en)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(s.en,.75)},icon('slow'),'לאט'))),
    sp.node,f]);
}
async function sentenceDone(st){
  const sc=st.scores.filter(x=>x!=null);const avg=sc.length?Math.round(sc.reduce((a,b)=>a+b,0)/sc.length):0;
  addXP(10);await addMinutes();
  await Sessions.save(prof.id,{id:uid(),at:Date.now(),title:'קריאה בקול'+(sc.length?' · ציון '+avg:''),summary:sc.length?'קראת '+sc.length+' משפטים, בממוצע '+avg+'.':'',next:avg&&avg<80?'לחזור על המשפטים לאט, מילה אחר מילה.':''}).catch(()=>{});
  shell({title:'קריאה בקול',back:()=>goTab('practice'),mode:'none'});
  show([el('div',{class:'stage'},avatar(TUTOR.av),el('div',{class:'score',text:sc.length?avg:'—'}),el('p',{class:'muted',text:'ציון ממוצע'})),
    el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>goTab('today')},'להיום'),el('button',{class:'outline block',onclick:()=>sentences({topic:st.topic})},'עוד סבב')))]);
}

/* ================= read & talk ================= */
async function readTalk(){
  if(needAI())return;
  sessionStart=Date.now();
  ld('קריאה ושיחה','מכין קטע קריאה…',()=>goTab('practice'));
  try{
    const topic=(prof.interests||[])[Math.floor(Math.random()*Math.max(1,(prof.interests||[]).length))]||'everyday life';
    const r=await ask(`${learnerCtx()} Write a short, interesting text for reading aloud, on the topic "${topic}" (the topic name may be in Hebrew; write the text itself in English). Length: ${['A1','A2'].includes(prof.level||'A2')?'40 to 60':'70 to 100'} words, at the learner's level. Answer ONLY with JSON: {"title":"short English title","text":"the text","he":"natural Hebrew translation","questions":["3 short discussion questions about the text"]}`);
    if(!r.text)throw {code:'empty'};
    const R={title:r.title||'',text:r.text,he:r.he||'',questions:(r.questions||[]).slice(0,3)};
    shell({title:'קריאה ושיחה',back:()=>{stopSay();goTab('practice')},mode:'none'});
    const tr=el('div',{class:'hidden small',style:'margin-top:8px',text:R.he});
    const sp=speakItem({target:R.text,hint:'קראו את הקטע בקול'});
    show([el('div',{class:'flash',style:'align-items:stretch;text-align:start'},el('b',{class:'ltr',style:'font-size:20px',text:R.title}),el('div',{class:'en',style:'font-size:18px;font-weight:400;line-height:1.7;text-align:left',text:R.text}),tr,
        el('div',{class:'row center'},el('button',{class:'outline',onclick:()=>say(R.text)},icon('vol'),'להשמיע'),el('button',{class:'outline',onclick:()=>say(R.text,.75)},icon('slow'),'לאט'),el('button',{class:'ghost small',onclick:()=>tr.classList.toggle('hidden')},'תרגום'))),
      sp.node,
      el('div',{class:'footer'},el('div',{},el('button',{class:'primary block',onclick:()=>startConv('readtalk',{passage:R})},'לשיחה על הקטע')))]);
  }catch(e){shell({title:'קריאה ושיחה',back:()=>goTab('practice'),mode:'none'});show([el('div',{class:'card'},el('p',{class:'err',text:errText(e)}),el('button',{class:'primary',onclick:readTalk},'לנסות שוב'))])}
}

/* ================= help dialogs ================= */
function heHelp(){
  const inp=el('input',{id:'heAsk',placeholder:'למשל: אני רוצה להזמין שולחן לשניים'});
  const out=el('div',{});
  const form=el('form',{onsubmit:async e=>{e.preventDefault();if(!inp.value.trim())return;out.replaceChildren(typingDots());
      try{const r=await ask(`A native Hebrew speaker at ${prof.level||'A2'} level wants to say this in natural spoken American English: "${inp.value.trim()}". Answer ONLY with JSON: {"en":"the natural English sentence","alt":"one shorter or more casual alternative","tip_he":"one short Hebrew tip on a word or pronunciation"}`);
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
function settingsScreen(){
  const back=prof?()=>goTab(tab):home;
  shell({title:'הגדרות',back,mode:'none'});
  const st=(ok,yes,no)=>el('span',{style:'font-weight:600;color:'+(ok?'var(--ok)':'var(--bad)'),text:ok?yes:no});
  const engine=el('div',{class:'card'},
    el('div',{class:'list'},
      el('div',{},el('b',{text:'מורה: '}),st(aiReady(),sampleFn?'Claude':'Gemini','לא מחובר')),
      el('div',{},el('b',{text:'הקלטה: '}),st(canListen(),dict?'זיהוי דיבור של Claude':'זיהוי דיבור של Chrome',inClaude?'לא זמינה באפליקציית Claude':'לא זמינה בדפדפן הזה')),
      el('div',{},el('b',{text:'קול: '}),st(!!(tts||('speechSynthesis' in window)),tts?'קול של Claude':'קול של המכשיר','לא זמין'))),
    el('div',{class:'row',style:'margin-top:12px'},el('button',{class:'outline',onclick:()=>say('Hello! This is '+TUTOR.en+', your English tutor. Can you hear me?',1)},icon('vol'),'בדיקת קול')));
  const seg=el('div',{class:'seg',role:'group','aria-label':'כמה לתקן בזמן שיחה'},[['all','כל טעות'],['important','רק חשובות'],['none','רק בסוף']].map(([v,t])=>el('button',{type:'button',class:settings.corr===v?'on':'',onclick:e=>{settings.corr=v;saveSettings();[...seg.children].forEach(c=>c.classList.remove('on'));e.currentTarget.classList.add('on')}},t)));
  const avSeg=el('div',{class:'seg',role:'group','aria-label':'הדמות בשיחה'},[['big','גדולה'],['small','קטנה'],['off','בלי']].map(([v,t])=>el('button',{type:'button',class:settings.avatar===v?'on':'',onclick:e=>{settings.avatar=v;saveSettings();[...avSeg.children].forEach(c=>c.classList.remove('on'));e.currentTarget.classList.add('on')}},t)));
  const rateSeg=prof&&el('div',{class:'seg',role:'group','aria-label':'מהירות הדיבור של המורה'},[[.8,'🐢 איטי'],[.9,'קצת איטי'],[1,'רגיל'],[1.1,'🐇 מהיר']].map(([v,t])=>el('button',{type:'button','data-noic':'1',class:+(prof.rate||1)===v?'on':'',onclick:async e=>{prof.rate=v;await save();[...rateSeg.children].forEach(c=>c.classList.remove('on'));e.currentTarget.classList.add('on');say('This is how fast I will speak.',v)}},t)));
  const parts=[engine,prof&&el('h3',{text:'מהירות הדיבור של '+TUTOR.name}),rateSeg,el('h3',{text:'הדמות בשיחה'}),avSeg,el('h3',{text:'כמה לתקן בזמן שיחה'}),seg,el('p',{class:'small muted',text:'בכל מקרה מקבלים סיכום של כל הטעויות בסוף השיחה.'})];
  if(!sampleFn){
    const key=el('input',{id:'gKey',type:'password',autocomplete:'off',value:settings.key,placeholder:'AIza…',dir:'ltr'});
    const model=el('select',{id:'gModel'},[['gemini-3.8-flash','Gemini 3.8 Flash (מומלץ)'],['gemini-3.6-flash','Gemini 3.6 Flash'],['gemini-3.5-flash-lite','Gemini 3.5 Flash-Lite (חסכוני)'],['gemini-4-hydrogen','Gemini 4 Hydrogen']].map(([v,t])=>el('option',{value:v,selected:settings.model===v},t)));
    const out=el('p',{class:'small'});
    parts.push(el('h3',{text:'חיבור המורה (Gemini)'}),el('div',{class:'card'},
      el('p',{class:'small muted',style:'margin-top:0',text:'פותחים מפתח ב־Google AI Studio בחשבון Google שלכם, ומדביקים כאן פעם אחת. המפתח נשמר רק במכשיר הזה. בשכבה החינמית Google עשויה להשתמש בשיחות כדי לשפר את המוצרים שלה.'}),
      el('a',{href:'https://aistudio.google.com/apikey',target:'_blank',rel:'noopener',style:'font-weight:700;color:var(--primary)',text:'לפתיחת מפתח ב־Google AI Studio'}),
      el('label',{for:'gKey',text:'מפתח Gemini'}),key,
      el('label',{for:'gModel',text:'מודל'}),model,
      el('div',{class:'row',style:'margin-top:14px'},el('button',{class:'primary',onclick:async()=>{settings.key=key.value.replace(/\s+/g,'');settings.model=model.value;saveSettings();out.textContent='בודק…';out.style.color='';
          askProgress=(m,at)=>{out.textContent='בודק עם '+m+(at?' (ניסיון שני)':'')+'… זה יכול לקחת עד חצי דקה.';out.style.color=''};try{const r=await ask('Reply ONLY with JSON: {"ok":true,"hello":"a one-line friendly hello in English"}');out.textContent='המורה מחובר: '+(r.hello||'OK')+'\nמודל: '+settings.model;out.style.color='var(--ok)'}catch(e){out.textContent=errText(e);out.style.color='var(--bad)'}finally{askProgress=null}}},'שמירה ובדיקה')),out));
  }
  if(!inClaude)parts.push(el('h3',{text:'התקנה במסך הבית'}),el('div',{class:'card small'},'ב־Chrome באנדרואיד: תפריט שלוש הנקודות ← "הוספה למסך הבית" או "התקנת אפליקציה". האפליקציה תיפתח במסך מלא, עם אייקון משלה.'));
  parts.push(el('p',{class:'small muted',style:'margin-top:20px',text:'גרסה '+VERSION+(inClaude?' · בתוך Claude':' · גרסת Chrome')}));
  show(parts);
}

/* ================= composer ================= */
$('sendBtn').addEventListener('click',()=>sendText($('typeBox').value));
$('typeBox').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendText($('typeBox').value)}});
$('micBtn').addEventListener('click',()=>{const p=listen(t=>{$('typeBox').value=t});if(p)p.then(t=>{if(t)sendText(t);else if(t==='')$('typeBox').value=''})});
$('endBtn').addEventListener('click',endConv);
$('heHelpBtn').addEventListener('click',heHelp);
$('dlg').addEventListener('click',e=>{if(e.target===$('dlg'))$('dlg').close()});

/* ================= Chrome app: offline + updates ================= */
function setupPWA(){
  if(inClaude||!('serviceWorker' in navigator)||location.protocol!=='https:')return;
  navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{try{reg.update()}catch(e){}
    reg.addEventListener('updatefound',()=>{const nw=reg.installing;nw&&nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller){
      const b=el('div',{class:'toast'},el('div',{class:'row',style:'justify-content:space-between'},el('span',{text:'יש גרסה חדשה'}),el('button',{class:'primary',style:'min-height:40px',onclick:()=>location.reload()},'לעדכן')));document.body.append(b)}})});
  }).catch(()=>{});
}

/* ================= boot ================= */
const hot=window.claude?.hot;
if(hot){hot.snapshot(()=>({pid:prof?.id||null,tab}))}
async function boot(data){
  for(let k=0;k<20&&!window.claude;k++)await new Promise(r=>setTimeout(r,100));
  const C=window.claude;inClaude=!!(C&&C.use);
  if(inClaude){
    const tasks=[
      C.use('user').then(async u=>{if(u){try{me=await u.id()}catch{me=null}}}).catch(()=>{}),
      C.use('db').then(d=>{db=d}).catch(()=>{}),
      C.use('sample').then(s=>{sampleFn=s}).catch(()=>{}),
      C.use('tts').then(t=>{tts=t}).catch(()=>{}),
      C.use('dictation').then(d=>{dict=d;setupDict()}).catch(()=>{})];
    await Promise.race([Promise.all(tasks),new Promise(r=>setTimeout(r,12000))]);
    if(!(db&&me))db=null;
  }
  try{await loadProfiles()}catch{db=null;await loadProfiles()}
  setupPWA();
  if(data&&data.pid&&profiles.some(p=>p.id===data.pid)){prof=ensure(profiles.find(p=>p.id===data.pid));pickTutor();goTab(data.tab||'today')}else home();
}
hot&&hot.ready?hot.ready(d=>boot(d||{})):boot(window.claude?.hot?.data??{});
}
