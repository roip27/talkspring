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
