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

/* reading for age 8+: a short text, read aloud sentence by sentence, then questions.
   a = index of the sentence that holds the answer; o[0] is the right answer */
window.RD_UNITS=[
 {id:'r1',t:'Max the dog',pic:'🐶',he:'טום והכלב שלו',text:['Tom has a dog.','The dog is brown.','His name is Max.','Max likes to run in the park.','Tom and Max are best friends.'],
  q:[{q:'What pet does Tom have?',he:'איזו חיה יש לטום?',a:0,o:[['a dog','🐶'],['a cat','🐱'],['a fish','🐟']]},{q:'What colour is Max?',he:'באיזה צבע מקס?',a:1,o:[['brown','🟤'],['white','⚪'],['black','⚫']]}],
  yn:[{s:'Max likes to run.',a:3,y:1},{s:'Max is a cat.',a:2,y:0}]},
 {id:'r2',t:'At the farm',pic:'🐮',he:'דנה בחווה',text:['Dana is at the farm with her grandpa.','She sees a cow and three ducks.','The cow says moo.','The ducks swim in the water.','Dana is very happy.'],
  q:[{q:'Who is with Dana?',he:'מי נמצא עם דנה?',a:0,o:[['her grandpa','👴'],['her mom','👩'],['her dad','👨']]},{q:'How many ducks are there?',he:'כמה ברווזים יש?',a:1,o:[['three','3️⃣'],['two','2️⃣'],['five','5️⃣']]}],
  yn:[{s:'The ducks swim.',a:3,y:1},{s:'Dana is sad.',a:4,y:0}]},
 {id:'r3',t:'Lunch time',pic:'🥪',he:'נועה אוכלת צהריים',text:['It is twelve o\'clock.','Noa is hungry.','She eats a sandwich and an apple.','She drinks a glass of water.','After lunch, she plays with her friend.'],
  q:[{q:'What does Noa eat?',he:'מה נועה אוכלת?',a:2,o:[['a sandwich','🥪'],['a pizza','🍕'],['a cake','🍰']]},{q:'What does she drink?',he:'מה היא שותה?',a:3,o:[['water','💧'],['milk','🥛'],['juice','🧃']]}],
  yn:[{s:'Noa is hungry.',a:1,y:1},{s:'Noa plays alone after lunch.',a:4,y:0}]},
 {id:'r4',t:'A rainy day',pic:'🌧️',he:'יום גשום של בן',text:['It is raining today.','Ben can\'t go to the park.','He stays at home and reads a book.','Then he draws a big yellow sun.','"Tomorrow it will be sunny," says Ben.'],
  q:[{q:'What is the weather today?',he:'איך מזג האוויר היום?',a:0,o:[['rainy','🌧️'],['sunny','☀️'],['snowy','❄️']]},{q:'What does Ben draw?',he:'מה בן מצייר?',a:3,o:[['a sun','☀️'],['a tree','🌳'],['a house','🏠']]}],
  yn:[{s:'Ben goes to the park.',a:1,y:0},{s:'Ben reads a book.',a:2,y:1}]}
];
/* grammar for age 10-11: a rule with the changing part in colour, then items.
   [x] marks the coloured part; in pick, o[0] is the right answer */
window.GR_UNITS=[
 {id:'g1',t:'I see, she sees',pic:'👀',he:'אחרי he, she ו־it מוסיפים s לפועל.',ex:['I see a cat.','She see[s] a cat.','He like[s] dogs.'],
  items:[{k:'pick',s:'She ___ a dog.',o:['sees','see'],full:'She see[s] a dog.'},{k:'pick',s:'I ___ a bird.',o:['see','sees'],full:'I see a bird.'},{k:'pick',s:'Tom ___ football.',o:['plays','play'],full:'Tom play[s] football.'},
   {k:'build',w:['He','likes','apples.'],full:'He like[s] apples.'},{k:'type',s:'My cat (eat) fish.',a:'eats',full:'My cat eat[s] fish.'}]},
 {id:'g2',t:'He, she, it, they',pic:'👧👦',he:'he לבן, she לבת, it לחיה או לחפץ, they לכמה.',ex:['[She] is my sister.','[He] is my brother.','[It] is my dog.','[They] are my friends.'],
  items:[{k:'pick',s:'👧 ___ is happy.',o:['She','He','It'],full:'[She] is happy.'},{k:'pick',s:'👦 ___ is tall.',o:['He','She','They'],full:'[He] is tall.'},{k:'pick',s:'🐶 ___ is small.',o:['It','She','He'],full:'[It] is small.'},
   {k:'pick',s:'👧👦 ___ are friends.',o:['They','He','It'],full:'[They] are friends.'},{k:'build',w:['She','is','my','sister.'],full:'[She] is my sister.'}]},
 {id:'g3',t:'am, is, are',pic:'🙂',he:'I עם am. he, she ו־it עם is. you, we ו־they עם are.',ex:['I [am] ten.','She [is] ten.','We [are] ten.'],
  items:[{k:'pick',s:'I ___ happy.',o:['am','is','are'],full:'I [am] happy.'},{k:'pick',s:'She ___ my teacher.',o:['is','am','are'],full:'She [is] my teacher.'},{k:'pick',s:'We ___ friends.',o:['are','is','am'],full:'We [are] friends.'},
   {k:'build',w:['They','are','at','home.'],full:'They [are] at home.'},{k:'type',s:'You (be) my best friend.',a:'are',full:'You [are] my best friend.'}]},
 {id:'g4',t:"don't, doesn't",pic:'🙅',he:"לשלילה: I, you, we ו־they עם don't. he, she ו־it עם doesn't, והפועל בלי s.",ex:["I [don't] like milk.","He [doesn't] like milk."],
  items:[{k:'pick',s:'I ___ like rain.',o:["don't","doesn't"],full:"I [don't] like rain."},{k:'pick',s:'She ___ like rain.',o:["doesn't","don't"],full:"She [doesn't] like rain."},{k:'pick',s:'He doesn\'t ___ cats.',o:['like','likes'],full:"He doesn't [like] cats."},
   {k:'build',w:['We',"don't",'have','a','car.'],full:"We [don't] have a car."}]},
 {id:'g5',t:'Do you? Does she?',pic:'❓',he:'שאלה: Do עם I, you, we ו־they. Does עם he, she ו־it, והפועל בלי s.',ex:['[Do] you like pizza?','[Does] she like pizza?'],
  items:[{k:'pick',s:'___ you have a dog?',o:['Do','Does'],full:'[Do] you have a dog?'},{k:'pick',s:'___ he play tennis?',o:['Does','Do'],full:'[Does] he play tennis?'},{k:'pick',s:'Does she ___ music?',o:['like','likes'],full:'Does she [like] music?'},
   {k:'build',w:['Do','they','live','here?'],full:'[Do] they live here?'}]},
 {id:'g6',t:'Yesterday I played',pic:'📅',he:'על מה שכבר קרה מוסיפים ed לפועל: play הופך ל־played.',ex:['Today I play.','Yesterday I play[ed].'],
  items:[{k:'pick',s:'Yesterday I ___ football.',o:['played','play'],full:'Yesterday I play[ed] football.'},{k:'type',s:'Last night we (watch) a movie.',a:'watched',full:'Last night we watch[ed] a movie.'},
   {k:'type',s:'Yesterday she (cook) dinner.',a:'cooked',full:'Yesterday she cook[ed] dinner.'},{k:'build',w:['He','walked','to','school.'],full:'He walk[ed] to school.'}]}
];

/* two friends who travel through every world: Kiko the kangaroo, and Rex the dog who joins in the first world.
   en/he open the world's first lesson; pic goes into Kiko's backpack when the world is done */
window.KIDS_STORY={
 pets:{en:'Hi, I am Kiko! I want a friend for my trip.',he:'קיקו הקנגורו מחפש חבר לטיול',pic:'🦴',got:'Rex the dog is my new friend!',gotHe:'הכלב רקס הצטרף לטיול'},
 colors:{en:'Oh no! My map lost its colours.',he:'במפה של קיקו נעלמו הצבעים',pic:'🗺️',got:'My map has colours again!',gotHe:'למפה חזרו הצבעים'},
 numbers:{en:'Rex and I count the stars to find the way.',he:'קיקו ורקס סופרים כוכבים כדי למצוא את הדרך',pic:'⭐',got:'We found the way!',gotHe:'קיקו ורקס מצאו את הדרך'},
 body:{en:'Rex wants to play "Touch your nose!"',he:'רקס רוצה לשחק במשחק "תגעו באף"',pic:'🎵',got:'That was fun!',gotHe:'המשחק היה כיף'},
 food:{en:'Rex and I are hungry. Let\'s make a picnic!',he:'קיקו ורקס רעבים ומכינים פיקניק',pic:'🧺',got:'Yum! Our picnic is ready.',gotHe:'הפיקניק מוכן'},
 toys:{en:'I lost my ball. Can you help me?',he:'קיקו איבד את הכדור שלו',pic:'⚽',got:'I have my ball again!',gotHe:'קיקו מצא את הכדור'},
 family:{en:'Today we visit my grandma.',he:'היום קיקו ורקס הולכים לסבתא',pic:'👵',got:'Grandma gives me a big hug!',gotHe:'סבתא חיבקה את קיקו'},
 home:{en:'Grandma\'s house is big. Let\'s look inside!',he:'מסתכלים בתוך הבית של סבתא',pic:'🏠',got:'I love Grandma\'s house.',gotHe:'קיקו אוהב את הבית של סבתא'},
 clothes:{en:'Brr! It is cold. I need a hat and a coat.',he:'קר! קיקו צריך כובע ומעיל',pic:'🧥',got:'Now I am warm.',gotHe:'עכשיו לקיקו חם'},
 wild:{en:'Rex and I go to the jungle!',he:'קיקו ורקס יוצאים לג׳ונגל',pic:'🦁',got:'We said hello to a lion!',gotHe:'קיקו ורקס פגשו אריה'},
 school:{en:'Today I go to school with you!',he:'היום קיקו בא איתכם לבית הספר',pic:'🎒',got:'School is fun!',gotHe:'קיקו נהנה בבית הספר'},
 nature:{en:'Look, it is raining! Where is my umbrella?',he:'יורד גשם, וקיקו מחפש מטרייה',pic:'☂️',got:'Now we can walk in the rain.',gotHe:'עכשיו אפשר ללכת בגשם'},
 actions:{en:'Party time! Rex and I run, jump and dance.',he:'מסיבה! קיקו ורקס רצים, קופצים ורוקדים',pic:'🎉',got:'What a great party!',gotHe:'איזו מסיבה!'},
 feelings:{en:'Our trip is almost over. How do I feel?',he:'הטיול נגמר. איך קיקו מרגיש?',pic:'💖',got:'I am happy. Thank you, my friend!',gotHe:'קיקו שמח ואומר לכם תודה'}
};
