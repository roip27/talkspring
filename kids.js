/* TalkSpring kids path: our own lessons for ages 6 to 11.
   Built from what the leading kids apps share (short lessons, picture and voice first, hear -> say -> try again,
   a check at the start and the end, a reward when done) and from the research on young learners.
   Age only sets the starting stage. After that the stage follows how the child does. */
window.KIDS_WORLDS=[
 {id:'pets',he:'חיות בבית ובחווה',e:'🐶',act:'be',q3:"What's this?",f2:"It's a {w}.",q4:'Do you have a pet?',f4:'Yes, I have a {w}.',
  words:[['cat','חתול','🐱'],['dog','כלב','🐶'],['fish','דג','🐟'],['bird','ציפור','🐦'],['cow','פרה','🐮'],['duck','ברווז','🦆'],['horse','סוס','🐴'],['sheep','כבשה','🐑']]},
 {id:'colors',he:'צבעים',e:'🎨',q3:'What colour is it?',f2:"It's {w}.",q4:'What is your favourite colour?',f4:'My favourite colour is {w}.',
  words:[['red','אדום','🔴'],['blue','כחול','🔵'],['green','ירוק','🟢'],['yellow','צהוב','🟡'],['orange','כתום','🟠'],['purple','סגול','🟣'],['black','שחור','⚫'],['white','לבן','⚪']]},
 {id:'numbers',he:'מספרים',e:'🔢',q3:'How many apples?',f2:'{W} apples.',q4:'How old are you?',f4:"I'm {w}.",
  words:[['one','אחת','🍎','One apple.'],['two','שתיים','🍎🍎'],['three','שלוש','🍎🍎🍎'],['four','ארבע','🍎🍎🍎🍎'],['five','חמש','🍎🍎🍎🍎🍎'],['six','שש','🍎🍎🍎\n🍎🍎🍎'],['seven','שבע','🍎🍎🍎🍎\n🍎🍎🍎'],['eight','שמונה','🍎🍎🍎🍎\n🍎🍎🍎🍎']]},
 {id:'body',he:'הגוף שלי',e:'🙋',act:'touch',q3:"What's this?",f2:'This is my {w}.',q4:'What can you do with your hands?',f4:'I can clap my hands.',
  words:[['head','ראש','🙂'],['nose','אף','👃'],['eyes','עיניים','👀','These are my eyes.'],['ears','אוזניים','👂','These are my ears.'],['mouth','פה','👄'],['hands','ידיים','👐','These are my hands.'],['feet','רגליים','🦶','These are my feet.'],['hair','שיער','💇']]},
 {id:'food',he:'אוכל',e:'🍎',q3:'What do you want?',f2:'I want {a}.',q4:'What do you like to eat?',f4:'I like {w}.',
  words:[['apple','תפוח','🍎'],['banana','בננה','🍌'],['bread','לחם','🍞','I want bread.'],['milk','חלב','🥛','I want milk.'],['egg','ביצה','🥚'],['cake','עוגה','🍰'],['water','מים','💧','I want water.'],['pizza','פיצה','🍕','I want pizza.']]},
 {id:'toys',he:'צעצועים',e:'🧸',q3:'What do you have?',f2:'I have {a}.',q4:'What is your favourite toy?',f4:'My favourite toy is my {w}.',
  words:[['ball','כדור','⚽'],['car','מכונית','🚗'],['doll','בובה','🪆'],['kite','עפיפון','🪁'],['train','רכבת','🚂'],['teddy bear','דובי','🧸'],['robot','רובוט','🤖'],['balloon','בלון','🎈']]},
 {id:'family',he:'המשפחה שלי',e:'👨‍👩‍👧',q3:'Who is this?',f2:'This is my {w}.',q4:'Who is in your family?',f4:'My {w} is in my family.',
  words:[['mom','אמא','👩'],['dad','אבא','👨'],['baby','תינוק','👶'],['brother','אח','👦'],['sister','אחות','👧'],['grandma','סבתא','👵'],['grandpa','סבא','👴'],['family','משפחה','👨‍👩‍👧‍👦','This is my family.']]},
 {id:'home',he:'הבית שלי',e:'🏠',q3:"What's this?",f2:"It's {a}.",q4:'What is in your room?',f4:'There is a {w} in my room.',
  words:[['house','בית','🏠'],['bed','מיטה','🛏️'],['chair','כיסא','🪑'],['door','דלת','🚪'],['window','חלון','🪟'],['lamp','מנורה','💡'],['sofa','ספה','🛋️'],['bath','אמבטיה','🛁']]},
 {id:'clothes',he:'בגדים',e:'👕',q3:'What is this?',f2:"It's {a}.",q4:'What are you wearing today?',f4:"I'm wearing a {w}.",
  words:[['shirt','חולצה','👕'],['dress','שמלה','👗'],['hat','כובע','👒'],['shoes','נעליים','👟','These are shoes.'],['socks','גרביים','🧦','These are socks.'],['coat','מעיל','🧥'],['pants','מכנסיים','👖','These are pants.'],['glasses','משקפיים','👓','These are glasses.']]},
 {id:'wild',he:'חיות בטבע',e:'🦁',act:'be',q3:'What animal is it?',f2:"It's {a}.",q4:'What animal do you like?',f4:'I like the {w}.',
  words:[['lion','אריה','🦁'],['monkey','קוף','🐒'],['elephant','פיל','🐘'],['giraffe','ג׳ירפה','🦒'],['tiger','נמר','🐯'],['bear','דוב','🐻'],['snake','נחש','🐍'],['frog','צפרדע','🐸']]},
 {id:'school',he:'בית הספר',e:'🎒',q3:"What's this?",f2:"It's {a}.",q4:'What is in your school bag?',f4:'I have a {w} in my bag.',
  words:[['book','ספר','📖'],['pencil','עיפרון','✏️'],['pen','עט','🖊️'],['bag','תיק','🎒'],['crayon','צבע','🖍️'],['ruler','סרגל','📏'],['scissors','מספריים','✂️','These are scissors.'],['computer','מחשב','💻']]},
 {id:'nature',he:'מזג אוויר וטבע',e:'🌤️',q3:'What can you see?',f2:'I can see {a}.',q4:"What's the weather like today?",f4:"It's sunny.",
  words:[['sun','שמש','☀️','I can see the sun.'],['rain','גשם','🌧️','I can see the rain.'],['cloud','ענן','☁️'],['snow','שלג','❄️','I can see snow.'],['tree','עץ','🌳'],['flower','פרח','🌸'],['sea','ים','🌊','I can see the sea.'],['star','כוכב','⭐']]},
 {id:'actions',he:'מה אני יכול לעשות',e:'🏃',act:'do',q3:'What can you do?',f2:'I can {w}.',q4:'What do you like to do?',f4:'I like to {w}.',
  words:[['run','לרוץ','🏃'],['jump','לקפוץ','🤸'],['swim','לשחות','🏊'],['eat','לאכול','🍽️'],['sleep','לישון','😴'],['sing','לשיר','🎤'],['dance','לרקוד','💃'],['read','לקרוא','📚']]},
 {id:'feelings',he:'רגשות',e:'😊',act:'show',q3:'How are you?',f2:"I'm {w}.",q4:'How do you feel today?',f4:"I'm {w} today.",
  words:[['happy','שמח','😊'],['sad','עצוב','😢'],['angry','כועס','😠'],['tired','עייף','🥱'],['scared','מפחד','😨'],['hungry','רעב','🤤'],['hot','חם לי','🥵'],['cold','קר לי','🥶']]}
];

/* Letters and sounds: our own track. Each letter has a picture friend whose name starts with its sound.
   ipa: how the device voice says the sound (stops short, long sounds held). he: the nearest Hebrew sound, for the Hebrew tip. */
window.PH_LETTERS={
 s:{ipa:'sːː',pic:'🐍',w:'snake',he:'ס'}, a:{ipa:'æː',pic:'🐜',w:'ant',he:'אֶ פתוחה'}, t:{ipa:'t',pic:'🐯',w:'tiger',he:'ט'}, p:{ipa:'p',pic:'🐧',w:'penguin',he:'פּ'},
 i:{ipa:'ɪː',pic:'🦎',w:'iguana',he:'אִ קצרה'}, n:{ipa:'nːː',pic:'👃',w:'nose',he:'נ'}, m:{ipa:'mːː',pic:'🐒',w:'monkey',he:'מ'}, d:{ipa:'d',pic:'🐬',w:'dolphin',he:'ד'},
 g:{ipa:'ɡ',pic:'🦍',w:'gorilla',he:'ג'}, o:{ipa:'ɑː',pic:'🐙',w:'octopus',he:'אָ פתוחה'}, c:{ipa:'k',pic:'🐱',w:'cat',he:'ק'}, k:{ipa:'k',pic:'🪁',w:'kite',he:'ק'},
 e:{ipa:'ɛː',pic:'🥚',w:'egg',he:'אֶ'}, u:{ipa:'ʌː',pic:'☂️',w:'umbrella',he:'אַ קצרה'}, r:{ipa:'ɹːː',pic:'🐰',w:'rabbit',he:'ר באנגלית, בלי לגלגל'}, h:{ipa:'h',pic:'🐴',w:'horse',he:'ה'},
 b:{ipa:'b',pic:'🐻',w:'bear',he:'בּ'}, f:{ipa:'fːː',pic:'🐸',w:'frog',he:'פ'}, l:{ipa:'lːː',pic:'🦁',w:'lion',he:'ל'}, j:{ipa:'ʤ',pic:'🤹',w:'juggler',he:"ג'"},
 v:{ipa:'vːː',pic:'🌋',w:'volcano',he:'ו'}, w:{ipa:'w',pic:'🐳',w:'whale',he:'וו קצרה'}, x:{ipa:'ks',pic:'🦊',w:'fox',he:'קס'}, y:{ipa:'j',pic:'🪀',w:'yo-yo',he:'י'},
 z:{ipa:'zːː',pic:'🦓',w:'zebra',he:'ז'}, q:{ipa:'kw',pic:'👑',w:'queen',he:'קוו'}};
/* sounds of two letters and of the magic e */
window.PH_SOUNDS={sh:{ipa:'ʃːː',pic:'🚢',w:'ship',he:'ש'},ch:{ipa:'ʧ',pic:'🐥',w:'chick',he:'צ\''},th:{ipa:'θːː',pic:'🛁',w:'bath',he:'בלי מקבילה: הלשון בין השיניים'},
 a_e:{ipa:'eɪ'},i_e:{ipa:'aɪ'},o_e:{ipa:'oʊ'},u_e:{ipa:'juː'}};
/* the track: each unit teaches letters, then words made only from letters already learned */
window.PH_UNITS=[
 {id:'u1',t:'s a t p',letters:['s','a','t','p'],words:[['tap','🚰'],['sat','🪑'],['pat','🤚']],odd:[['sun','🌞','sock','🧦','tap','🚰']],story:null},
 {id:'u2',t:'i n m d',letters:['i','n','m','d'],words:[['pin','📌'],['pan','🍳'],['man','👨'],['map','🗺️'],['tin','🥫'],['dim','🌙']],odd:[['map','🗺️','mop','🧹','nut','🥜']],story:['Sam sat.','🧑🪑']},
 {id:'u3',t:'g o c k',letters:['g','o','c','k'],words:[['cat','🐱'],['dog','🐶'],['pig','🐷'],['cap','🧢'],['pot','🍲'],['top','🔝']],odd:[['cat','🐱','cup','🥤','dog','🐶']],story:['A cat sat on a mat.','🐱🟫']},
 {id:'u4',t:'e u r h',letters:['e','u','r','h'],words:[['hen','🐔'],['sun','☀️'],['red','🔴'],['hat','🎩'],['cup','🥤'],['nut','🥜'],['ten','🔟'],['pen','🖊️']],odd:[['hen','🐔','hat','🎩','sun','☀️']],story:['The hen is in the hut.','🐔🛖']},
 {id:'u5',t:'b f l j',letters:['b','f','l','j'],words:[['bed','🛏️'],['bus','🚌'],['fan','🪭'],['log','🪵'],['jet','✈️'],['leg','🦵'],['bat','🦇'],['bug','🐛']],odd:[['bus','🚌','bed','🛏️','fan','🪭']],story:['A bug is on the bed.','🐛🛏️']},
 {id:'u6',t:'v w x y z q',letters:['v','w','x','y','z','q'],words:[['van','🚐'],['web','🕸️'],['fox','🦊'],['box','📦'],['yak','🐂'],['zip','🤐']],odd:[['van','🚐','vet','🩺','box','📦']],story:['The fox is in the box.','🦊📦']},
 {id:'u7',t:'sh ch th',kind:'two',sounds:['sh','ch','th'],words:[['ship','🚢'],['fish','🐟'],['shop','🏪'],['chick','🐥'],['chop','🪓'],['bath','🛁'],['moth','🦋']],odd:[['ship','🚢','shop','🏪','chick','🐥']],story:['The fish is in the dish.','🐟🍽️']},
 {id:'u8',t:'Magic E',kind:'magic',pairs:[['kit','kite','🪁'],['cap','cape','🦸'],['tap','tape','📼'],['pin','pine','🌲'],['cub','cube','🧊'],['hop','hope','🙏']],story:['I can fly my kite.','🧒🪁']},
 {id:'u9',t:'משפחות מילים',kind:'family',fams:[['at',[['cat','🐱'],['hat','🎩'],['bat','🦇'],['mat','🟫']],['dog','🐶']],['ig',[['pig','🐷'],['wig','💇'],['dig','⛏️']],['sun','☀️']],['ug',[['bug','🐛'],['mug','☕'],['rug','🧶']],['hen','🐔']],['en',[['hen','🐔'],['ten','🔟'],['pen','🖊️']],['cup','🥤']]],story:['A fat cat sat on a hat.','🐱🎩']},
 {id:'u10',t:'מילים שקוראים במבט',kind:'sight',sight:['the','I','a','is','to','you','he','she','we','my','go','no','see','like'],story:['I like my red hat.','🧒🎩']},
 {id:'u11',t:'מחיאות כפיים להברות',kind:'claps',claps:[['bus','🚌',1,'אוטובוס',3],['banana','🍌',3,'בננה',3],['elephant','🐘',3,'פיל',1],['computer','💻',3,'מחשב',2],['pizza','🍕',2,'פיצה',2],['butterfly','🦋',3,'פרפר',2]]}];
