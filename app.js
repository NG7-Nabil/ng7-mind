"use strict";
/* NG7 MIND v1 — memory / focus / detail / logic / retention.
   Offline, progress on device. Direct motion, no rebound. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuffle(a).slice(0,n);
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todayKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const fmtTime=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

/* ================= i18n ================= */
const I18N={
ar:{tabHome:"الرئيسية",tabGames:"الألعاب",tabProgress:"التقدم",tabSettings:"الإعدادات",
level:"المستوى",xp:"XP",streak:"أيام متتالية",todayXp:"XP اليوم",dueReviews:"مراجعات مستحقة",
dailyTitle:"جلسة اليوم",dailyDesc:"مزيج ذاكرة وتركيز وتفاصيل ومنطق وحفظ — بمدة تختارها انت.",
minutes:"دقيقة",startDaily:"ابدأ جلسة اليوم",freePlay:"لعب حر",gamesTitle:"كل الألعاب",
skillMemory:"الذاكرة",skillFocus:"التركيز",skillDetail:"التفاصيل",skillLogic:"المنطق",skillSpeed:"السرعة",skillRetention:"الحفظ الطويل",
best:"الأفضل",plays:"مرة",newGame:"جديد",dueNow:"عندك {n} مراجعة مستحقة — الحفظ الطويل يبدأ من هنا",
reviewNow:"راجع الآن",restDay:"يوم راحة؟ عادي، نكمل غدًا بدون ضغط.",
progressTitle:"تقدمك",last7:"XP آخر 7 أيام",accuracyTrend:"الدقة عبر الجلسات",
calendar:"تقويم اللعب",achievements:"الإنجازات",history:"السجل",noHistory:"العب أول جلسة وبيظهر تقدمك هنا",
weekly:"ملخص الأسبوع",weekSessions:"جلسة",weekXp:"XP",weekAcc:"دقة متوسطة",
settingsTitle:"الإعدادات",setLang:"اللغة",setSession:"مدة الجلسة اليومية",setGoal:"هدف XP اليومي",
setSound:"الصوت",setSoundD:"نغمات خفيفة عند النجاح",setHaptics:"الاهتزاز",setStars:"النجوم الحية",
setStarsD:"كثافة وحركة نجوم الخلفية",setDiff:"الصعوبة",diffAuto:"تلقائية متكيفة",diffManual:"يدوية",
setManualLevel:"المستوى اليدوي",dataTitle:"بياناتك",exportBtn:"تصدير التقدم",importBtn:"استيراد",
resetBtn:"تصفير كل التقدم",resetAsk:"متأكد؟ بينمسح كل تقدمك وإعداداتك نهائيًا.",
yes:"نعم",no:"لا",exported:"تم نسخ بياناتك — الصقها في مكان آمن",imported:"تم الاستيراد بنجاح",
importBad:"البيانات غير صالحة، ما تغير شي",about:"تدريب يحسّن المهارة اللي تتدربها فعلًا. تقدمك محفوظ على جهازك فقط.",
exit:"خروج",pause:"إيقاف",resume:"أكمل",quit:"اخرج من اللعبة",paused:"موقوف مؤقتًا",
score:"النقاط",combo:"كومبو",time:"الوقت",round:"جولة",correct:"صح!",wrong:"غلط",great:"رائع!",
good:"جيد",tryAgain:"حاول مرة ثانية",next:"التالي",again:"العب مرة ثانية",home:"الرئيسية",
finish:"خلصت!",accuracy:"الدقة",earnedXp:"+{n} XP",levelUp:"مستوى جديد! صرت مستوى {n}",
gameLevelUp:"صعوبة أعلى — مستوى {n}",gameLevelDown:"خففنا الصعوبة شوي — مستوى {n}",
sessionDone:"جلسة اليوم كاملة!",sessionDoneD:"هذا هو السر: شوي كل يوم، بثبات.",
sessionOf:"لعبة {a} من {b}",memorize:"احفظ…",recallNow:"الآن تذكّر!",watch:"راقب…",yourTurn:"دورك!",
tapInOrder:"اضغط بالترتيب",findNext:"ابحث عن الرقم",mistakes:"أخطاء",
typeNumber:"اكتب الرقم اللي حفظته",check:"تحقق",clear:"مسح",
wordsInOrder:"اختر الكلمات بنفس الترتيب",tilesTap:"اضغط المربعات اللي لمعت",
seqRepeat:"كرر نفس التسلسل",matchBtn:"نفس اللي قبل؟ MATCH",nbackHint:"اضغط MATCH إذا المكان نفسه قبل {n} خطوة",
stroopHint:"اضغط لون الحبر، مو الكلمة!",oddHint:"وحدة مختلفة عن الباقي… عين الصقر!",
matrixHint:"شو القطعة الناقصة؟",logicHint:"شغّل مخك — اختر الجواب الصح",
cardsHint:"طابق كل زوجين",moves:"حركات",pairs:"أزواج",
cupsHint:"كرة ذهبية وحدة تختبئ تحت كوب — تتبعها بعينك بدون ما ترمش!",cupsWatch:"الكرة تحت الكوب {n}… ركّز",
cupsShuffle:"تتبع الكوب بعينك…",cupsPick:"وين الكرة؟ اختر رقم الكوب",cupsFound:"لقيتها! عين صقر 🦅",
cupsMissed:"كانت تحت الكوب {n}",cupsTier:"درجة {a}/6",impossible:"المستحيل 🔥",cupsCount:"{n} كوب",
countHint:"ركّز على لون واحد بس، وعدّه… وتجاهل الباقي",countWatch:"عدّ كرات اللون {color}",
countHowMany:"كم كرة لونها {color} كانت؟",countAnswer:"كانوا {n}",
deckLearn:"احفظ هذي — بترجع لك بمراجعات متباعدة",deckRecall:"تتذكر معناها؟",reveal:"اكشف",
gradeForgot:"نسيت",gradeHard:"صعبة",gradeGood:"جيدة",gradeEasy:"سهلة",
deckDone:"خلصت المراجعات",nextReview:"المراجعة الجاية بعد {n} يوم",dueToday:"مستحقة اليوم",
lociTitle:"قصر الذاكرة",lociHint:"حط كل كلمة في مكان، وبعدين امشِ الطريق في مخك",
lociRecall:"امشِ الطريق: اختر الكلمات بالترتيب",addOwn:"أضف كلمتك الخاصة",
cuePh:"الكلمة / السؤال",ansPh:"المعنى / الجواب",addBtn:"أضف للمراجعة",added:"انضافت! بترجع لك اليوم وبعدين متباعدة",
whyRule:"القاعدة",ruleCount:"عدد النقاط يزيد كل خطوة",ruleSize:"الحجم يكبر كل خطوة",
ruleShade:"التظليل يتدرج كل خطوة",ruleRotate:"الشكل يدور كل خطوة",ruleShape:"كل صف فيه الأشكال الثلاثة",
seqNext:"شو الرقم الجاي؟",mathQ:"احسب بسرعة",trueQ:"صح أو غلط؟",isTrue:"صح",isFalse:"غلط",
achFirst:"أول خطوة",achFirstD:"أكمل أول لعبة",achStreak3:"ثلاثة أيام",achStreak3D:"العب 3 أيام متتالية",
achStreak7:"أسبوع كامل",achStreak7D:"العب 7 أيام متتالية",achXp500:"500 XP",achXp500D:"اجمع 500 XP",
achXp2000:"2000 XP",achXp2000D:"اجمع 2000 XP",achPerfect:"دقة كاملة",achPerfectD:"لعبة بدقة 100%",
achSchulte:"عين سريعة",achSchulteD:"أكمل Schulte تحت 45 ثانية",achDeck:"حفظ طويل",achDeckD:"راجع 20 بطاقة",
achAll:"المستكشف",achAllD:"العب كل الألعاب الـ14",achCups:"صياد الذهب",achCupsD:"لاقي الكرة الذهبية بمستوى 9 أو أعلى",achLevel5:"مستوى 5",achLevel5D:"وصل للمستوى 5",
unlocked:"إنجاز جديد: {n}",goalDone:"هدف اليوم اكتمل!",perGame:"نتائج الألعاب",
g_schulte:"أرقام Schulte",g_schulte_d:"ابحث 1 ثم 2 ثم 3… بالترتيب وبسرعة",
g_numbers:"ذاكرة الأرقام",g_numbers_d:"احفظ الرقم بمجموعات صغيرة واسترجعه",
g_words:"ذاكرة الكلمات",g_words_d:"احفظ الكلمات واخترها بنفس الترتيب",
g_visual:"الشبكة البصرية",g_visual_d:"المربعات تلمع… اضغط نفس الأماكن",
g_sequence:"تسلسل النجوم",g_sequence_d:"راقب التسلسل وكرره بدون غلط",
g_nback:"N-Back",g_nback_d:"نفس المكان قبل كم خطوة؟ تركيز عميق",
g_stroop:"ستروب",g_stroop_d:"لون الحبر يخدعك — ركّز واختر الصح",
g_odd:"عين الصقر",g_odd_d:"وحدة مختلفة بتفصيل صغير… لاقيها",
g_cups:"الكوب الذهبي",g_cups_d:"25 كوب وكرة ذهبية — تتبعها واختر الرقم",
g_count:"عدّ اللون",g_count_d:"عدّ لون واحد بين الكرات وتجاهل الرمادي",
g_matrix:"لغز الأنماط",g_matrix_d:"اكتشف قاعدة الشبكة والقطعة الناقصة",
g_logic:"تشغيل المخ",g_logic_d:"متتاليات وحساب ذهني ومنطق سريع",
g_cards:"مطابقة البطاقات",g_cards_d:"اقلب وطابق الأزواج من ذاكرتك",
g_deck:"الحفظ الطويل",g_deck_d:"تكرار متباعد + قصر الذاكرة — يبقى معك",
catMemory:"الذاكرة",catFocus:"التركيز والتفاصيل",catLogic:"المنطق والألغاز",catRetention:"الحفظ طويل المدى"},
fr:{tabHome:"Accueil",tabGames:"Jeux",tabProgress:"Progrès",tabSettings:"Réglages",
level:"Niveau",xp:"XP",streak:"jours de suite",todayXp:"XP du jour",dueReviews:"révisions dues",
dailyTitle:"Session du jour",dailyDesc:"Mémoire, focus, détails, logique et rétention — durée à ton choix.",
minutes:"min",startDaily:"Lancer la session",freePlay:"Jeu libre",gamesTitle:"Tous les jeux",
skillMemory:"Mémoire",skillFocus:"Focus",skillDetail:"Détails",skillLogic:"Logique",skillSpeed:"Vitesse",skillRetention:"Rétention",
best:"Record",plays:"parties",newGame:"Nouveau",dueNow:"{n} révisions dues — la rétention commence ici",
reviewNow:"Réviser",restDay:"Jour de repos ? Aucun souci, on continue demain.",
progressTitle:"Ton progrès",last7:"XP des 7 derniers jours",accuracyTrend:"Précision par session",
calendar:"Calendrier",achievements:"Succès",history:"Historique",noHistory:"Joue ta première session pour voir ton progrès",
weekly:"Résumé de la semaine",weekSessions:"sessions",weekXp:"XP",weekAcc:"précision moy.",
settingsTitle:"Réglages",setLang:"Langue",setSession:"Durée de session quotidienne",setGoal:"Objectif XP quotidien",
setSound:"Son",setSoundD:"Petites notes de réussite",setHaptics:"Vibration",setStars:"Étoiles vivantes",
setStarsD:"Densité et mouvement des étoiles",setDiff:"Difficulté",diffAuto:"Adaptative auto",diffManual:"Manuelle",
setManualLevel:"Niveau manuel",dataTitle:"Tes données",exportBtn:"Exporter le progrès",importBtn:"Importer",
resetBtn:"Tout réinitialiser",resetAsk:"Sûr ? Tout ton progrès et tes réglages seront effacés.",
yes:"Oui",no:"Non",exported:"Données copiées — garde-les en lieu sûr",imported:"Import réussi",
importBad:"Données invalides, rien n'a changé",about:"L'entraînement améliore la compétence entraînée. Ton progrès reste sur ton appareil.",
exit:"Quitter",pause:"Pause",resume:"Continuer",quit:"Quitter le jeu",paused:"En pause",
score:"Score",combo:"Combo",time:"Temps",round:"Manche",correct:"Correct !",wrong:"Raté",great:"Excellent !",
good:"Bien",tryAgain:"Réessaie",next:"Suivant",again:"Rejouer",home:"Accueil",
finish:"Terminé !",accuracy:"Précision",earnedXp:"+{n} XP",levelUp:"Nouveau niveau ! Niveau {n}",
gameLevelUp:"Plus dur — niveau {n}",gameLevelDown:"Un peu plus doux — niveau {n}",
sessionDone:"Session du jour complète !",sessionDoneD:"Le secret : un peu chaque jour, régulièrement.",
sessionOf:"Jeu {a} sur {b}",memorize:"Mémorise…",recallNow:"À toi de te rappeler !",watch:"Observe…",yourTurn:"À toi !",
tapInOrder:"Touche dans l'ordre",findNext:"Trouve le numéro",mistakes:"erreurs",
typeNumber:"Tape le nombre mémorisé",check:"Valider",clear:"Effacer",
wordsInOrder:"Choisis les mots dans le même ordre",tilesTap:"Touche les cases qui ont brillé",
seqRepeat:"Répète la même séquence",matchBtn:"Même qu'avant ? MATCH",nbackHint:"Touche MATCH si la position est celle d'il y a {n} pas",
stroopHint:"Touche la couleur de l'encre, pas le mot !",oddHint:"Une tuile diffère… œil de faucon !",
matrixHint:"Quelle pièce manque ?",logicHint:"Allume ton cerveau — choisis la bonne réponse",
cardsHint:"Retrouve chaque paire",moves:"coups",pairs:"paires",
cupsHint:"Une balle dorée se cache sous un gobelet — suis-la des yeux sans cligner !",cupsWatch:"La balle est sous le gobelet {n}… concentre-toi",
cupsShuffle:"Suis le gobelet des yeux…",cupsPick:"Où est la balle ? Choisis le numéro",cupsFound:"Trouvée ! Œil de faucon 🦅",
cupsMissed:"Elle était sous le gobelet {n}",cupsTier:"Palier {a}/6",impossible:"IMPOSSIBLE 🔥",cupsCount:"{n} gobelets",
countHint:"Concentre-toi sur une seule couleur, compte-la… ignore le reste",countWatch:"Compte les balles {color}",
countHowMany:"Combien de balles {color} ?",countAnswer:"Il y en avait {n}",
deckLearn:"Apprends ceci — révisions espacées à venir",deckRecall:"Tu te souviens du sens ?",reveal:"Révéler",
gradeForgot:"Oublié",gradeHard:"Difficile",gradeGood:"Bien",gradeEasy:"Facile",
deckDone:"Révisions terminées",nextReview:"Prochaine révision dans {n} j",dueToday:"due aujourd'hui",
lociTitle:"Palais de mémoire",lociHint:"Place chaque mot dans un lieu, puis parcours le chemin en tête",
lociRecall:"Parcours le chemin : mots dans l'ordre",addOwn:"Ajoute ton propre mot",
cuePh:"Mot / question",ansPh:"Sens / réponse",addBtn:"Ajouter aux révisions",added:"Ajouté ! Révision aujourd'hui puis espacée",
whyRule:"La règle",ruleCount:"Le nombre de points augmente à chaque pas",ruleSize:"La taille grandit à chaque pas",
ruleShade:"L'ombrage progresse à chaque pas",ruleRotate:"La forme tourne à chaque pas",ruleShape:"Chaque ligne contient les 3 formes",
seqNext:"Quel est le nombre suivant ?",mathQ:"Calcule vite",trueQ:"Vrai ou faux ?",isTrue:"Vrai",isFalse:"Faux",
achFirst:"Premier pas",achFirstD:"Terminer un premier jeu",achStreak3:"Trois jours",achStreak3D:"Jouer 3 jours de suite",
achStreak7:"Semaine complète",achStreak7D:"Jouer 7 jours de suite",achXp500:"500 XP",achXp500D:"Gagner 500 XP",
achXp2000:"2000 XP",achXp2000D:"Gagner 2000 XP",achPerfect:"Précision parfaite",achPerfectD:"Un jeu à 100 %",
achSchulte:"Œil rapide",achSchulteD:"Schulte en moins de 45 s",achDeck:"Longue rétention",achDeckD:"Réviser 20 cartes",
achAll:"Explorateur",achAllD:"Jouer aux 14 jeux",achCups:"Chasseur d'or",achCupsD:"Trouver la balle dorée au niveau 9+",achLevel5:"Niveau 5",achLevel5D:"Atteindre le niveau 5",
unlocked:"Succès débloqué : {n}",goalDone:"Objectif du jour atteint !",perGame:"Résultats des jeux",
g_schulte:"Nombres Schulte",g_schulte_d:"Trouve 1 puis 2 puis 3… dans l'ordre, vite",
g_numbers:"Mémoire des nombres",g_numbers_d:"Mémorise par petits groupes et rappelle",
g_words:"Mémoire des mots",g_words_d:"Mémorise les mots, choisis-les dans l'ordre",
g_visual:"Grille visuelle",g_visual_d:"Les cases brillent… touche les mêmes",
g_sequence:"Séquence d'étoiles",g_sequence_d:"Observe la séquence et répète-la",
g_nback:"N-Back",g_nback_d:"Même position qu'il y a combien de pas ?",
g_stroop:"Stroop",g_stroop_d:"La couleur te trompe — concentre-toi",
g_odd:"Œil de faucon",g_odd_d:"Une tuile diffère par un petit détail… trouve-la",
g_cups:"Gobelet doré",g_cups_d:"25 gobelets, une balle dorée — suis-la et choisis",
g_count:"Compte la couleur",g_count_d:"Compte une couleur parmi les balles, ignore le gris",
g_matrix:"Puzzle de motifs",g_matrix_d:"Découvre la règle et la pièce manquante",
g_logic:"Cerveau en marche",g_logic_d:"Suites, calcul mental et logique rapide",
g_cards:"Paires de cartes",g_cards_d:"Retourne et apparie de mémoire",
g_deck:"Rétention longue",g_deck_d:"Répétition espacée + palais de mémoire",
catMemory:"Mémoire",catFocus:"Focus et détails",catLogic:"Logique et puzzles",catRetention:"Rétention longue"},
en:{tabHome:"Home",tabGames:"Games",tabProgress:"Progress",tabSettings:"Settings",
level:"Level",xp:"XP",streak:"day streak",todayXp:"XP today",dueReviews:"reviews due",
dailyTitle:"Today's session",dailyDesc:"Memory, focus, detail, logic and retention — length chosen by you.",
minutes:"min",startDaily:"Start today's session",freePlay:"Free play",gamesTitle:"All games",
skillMemory:"Memory",skillFocus:"Focus",skillDetail:"Detail",skillLogic:"Logic",skillSpeed:"Speed",skillRetention:"Retention",
best:"Best",plays:"plays",newGame:"New",dueNow:"{n} reviews due — long-term memory starts here",
reviewNow:"Review now",restDay:"Rest day? Fine — we continue tomorrow, no pressure.",
progressTitle:"Your progress",last7:"XP last 7 days",accuracyTrend:"Accuracy across sessions",
calendar:"Play calendar",achievements:"Achievements",history:"History",noHistory:"Play your first session and progress appears here",
weekly:"Weekly summary",weekSessions:"sessions",weekXp:"XP",weekAcc:"avg accuracy",
settingsTitle:"Settings",setLang:"Language",setSession:"Daily session length",setGoal:"Daily XP goal",
setSound:"Sound",setSoundD:"Soft success tones",setHaptics:"Haptics",setStars:"Living stars",
setStarsD:"Background star density and motion",setDiff:"Difficulty",diffAuto:"Auto-adaptive",diffManual:"Manual",
setManualLevel:"Manual level",dataTitle:"Your data",exportBtn:"Export progress",importBtn:"Import",
resetBtn:"Reset all progress",resetAsk:"Sure? All progress and settings will be erased forever.",
yes:"Yes",no:"No",exported:"Data copied — paste it somewhere safe",imported:"Import successful",
importBad:"Invalid data, nothing changed",about:"Training improves the skill you actually train. Progress stays on your device.",
exit:"Exit",pause:"Pause",resume:"Resume",quit:"Quit game",paused:"Paused",
score:"Score",combo:"Combo",time:"Time",round:"Round",correct:"Correct!",wrong:"Wrong",great:"Great!",
good:"Good",tryAgain:"Try again",next:"Next",again:"Play again",home:"Home",
finish:"Finished!",accuracy:"Accuracy",earnedXp:"+{n} XP",levelUp:"Level up! You are level {n}",
gameLevelUp:"Harder now — level {n}",gameLevelDown:"Eased a little — level {n}",
sessionDone:"Today's session complete!",sessionDoneD:"The secret: a little every day, steadily.",
sessionOf:"Game {a} of {b}",memorize:"Memorize…",recallNow:"Now recall!",watch:"Watch…",yourTurn:"Your turn!",
tapInOrder:"Tap in order",findNext:"Find number",mistakes:"mistakes",
typeNumber:"Type the number you memorized",check:"Check",clear:"Clear",
wordsInOrder:"Pick the words in the same order",tilesTap:"Tap the tiles that lit up",
seqRepeat:"Repeat the same sequence",matchBtn:"Same as before? MATCH",nbackHint:"Tap MATCH if position matches {n} step(s) ago",
stroopHint:"Tap the ink color, not the word!",oddHint:"One tile is different… eagle eye!",
matrixHint:"Which piece is missing?",logicHint:"Switch your brain on — pick the right answer",
cardsHint:"Match every pair",moves:"moves",pairs:"pairs",
cupsHint:"One golden ball hides under a cup — track it, no blinking!",cupsWatch:"Ball under cup {n}… focus",
cupsShuffle:"Track the cup with your eyes…",cupsPick:"Where is the ball? Pick the cup number",cupsFound:"Found it! Eagle eye 🦅",
cupsMissed:"It was under cup {n}",cupsTier:"Tier {a}/6",impossible:"IMPOSSIBLE 🔥",cupsCount:"{n} cups",
countHint:"Focus on one color only, count it… ignore the rest",countWatch:"Count the {color} balls",
countHowMany:"How many {color} balls were there?",countAnswer:"There were {n}",
deckLearn:"Learn this — spaced reviews will bring it back",deckRecall:"Remember its meaning?",reveal:"Reveal",
gradeForgot:"Forgot",gradeHard:"Hard",gradeGood:"Good",gradeEasy:"Easy",
deckDone:"Reviews done",nextReview:"Next review in {n} day(s)",dueToday:"due today",
lociTitle:"Memory palace",lociHint:"Place each word in a spot, then walk the route in your mind",
lociRecall:"Walk the route: pick words in order",addOwn:"Add your own word",
cuePh:"Word / question",ansPh:"Meaning / answer",addBtn:"Add to reviews",added:"Added! Review today, then spaced out",
whyRule:"The rule",ruleCount:"Dot count grows each step",ruleSize:"Size grows each step",
ruleShade:"Shading deepens each step",ruleRotate:"The shape rotates each step",ruleShape:"Each row holds all 3 shapes",
seqNext:"What number comes next?",mathQ:"Calculate fast",trueQ:"True or false?",isTrue:"True",isFalse:"False",
achFirst:"First step",achFirstD:"Finish a first game",achStreak3:"Three days",achStreak3D:"Play 3 days in a row",
achStreak7:"Full week",achStreak7D:"Play 7 days in a row",achXp500:"500 XP",achXp500D:"Earn 500 XP",
achXp2000:"2000 XP",achXp2000D:"Earn 2000 XP",achPerfect:"Perfect accuracy",achPerfectD:"A game at 100%",
achSchulte:"Fast eye",achSchulteD:"Schulte under 45 seconds",achDeck:"Long memory",achDeckD:"Review 20 cards",
achAll:"Explorer",achAllD:"Play all 14 games",achCups:"Gold hunter",achCupsD:"Find the golden ball at level 9+",achLevel5:"Level 5",achLevel5D:"Reach level 5",
unlocked:"Achievement: {n}",goalDone:"Daily goal complete!",perGame:"Game results",
g_schulte:"Schulte numbers",g_schulte_d:"Find 1 then 2 then 3… in order, fast",
g_numbers:"Number memory",g_numbers_d:"Memorize in small chunks and recall",
g_words:"Word memory",g_words_d:"Memorize words, pick them in order",
g_visual:"Visual grid",g_visual_d:"Tiles flash… tap the same spots",
g_sequence:"Star sequence",g_sequence_d:"Watch the sequence and repeat it",
g_nback:"N-Back",g_nback_d:"Same spot how many steps ago? Deep focus",
g_stroop:"Stroop",g_stroop_d:"Ink color tricks you — focus and pick right",
g_odd:"Eagle eye",g_odd_d:"One tile differs by a tiny detail… find it",
g_cups:"Golden Cup",g_cups_d:"25 cups, one golden ball — track it, pick the number",
g_count:"Count the Color",g_count_d:"Count one color among the balls, ignore the gray",
g_matrix:"Pattern puzzle",g_matrix_d:"Find the grid rule and missing piece",
g_logic:"Brain switch-on",g_logic_d:"Sequences, mental math, quick logic",
g_cards:"Card match",g_cards_d:"Flip and match pairs from memory",
g_deck:"Long-term memory",g_deck_d:"Spaced repetition + memory palace — it stays",
catMemory:"Memory",catFocus:"Focus & detail",catLogic:"Logic & puzzles",catRetention:"Long-term retention"}};

/* ================= banks ================= */
const WORDS={
ar:["نجمة","قمر","بحر","جبل","نهر","شجرة","باب","مفتاح","كتاب","قلم","سيارة","طائرة","بيت","حديقة","وردة","شمس","غيمة","مطر","ثلج","نار","حجر","ذهب","فضة","جسر","برج","ساعة","مرآة","خريطة","بوصلة","سفينة","قطار","دراجة","كرة","صقر","ذئب","حصان"],
fr:["étoile","lune","mer","montagne","rivière","arbre","porte","clé","livre","stylo","voiture","avion","maison","jardin","rose","soleil","nuage","pluie","neige","feu","pierre","or","argent","pont","tour","montre","miroir","carte","boussole","bateau","train","vélo","ballon","faucon","loup","cheval"],
en:["star","moon","sea","mountain","river","tree","door","key","book","pen","car","plane","house","garden","rose","sun","cloud","rain","snow","fire","stone","gold","silver","bridge","tower","clock","mirror","map","compass","ship","train","bike","ball","falcon","wolf","horse"]};
const DECK_BANK=[["focus","تركيز","concentration"],["memory","ذاكرة","mémoire"],["challenge","تحدي","défi"],
["bridge","جسر","pont"],["window","نافذة","fenêtre"],["journey","رحلة","voyage"],["strength","قوة","force"],
["balance","توازن","équilibre"],["pattern","نمط","motif"],["detail","تفصيل","détail"],["patience","صبر","patience"],
["energy","طاقة","énergie"],["victory","نصر","victoire"],["secret","سر","secret"],["future","مستقبل","avenir"],
["skill","مهارة","compétence"],["habit","عادة","habitude"],["courage","شجاعة","courage"],["wisdom","حكمة","sagesse"],
["speed","سرعة","vitesse"],["silence","صمت","silence"],["thunder","رعد","tonnerre"],["harbor","ميناء","port"],
["lantern","فانوس","lanterne"],["compass","بوصلة","boussole"],["mirror","مرآة","miroir"],["garden","حديقة","jardin"],
["falcon","صقر","faucon"],["diamond","ألماس","diamant"],["horizon","أفق","horizon"]].map(a=>({en:a[0],ar:a[1],fr:a[2]}));
const ROOMS={ar:["باب البيت","المطبخ","الصالون","غرفتك","الحمام","الشرفة","السلالم","السطح"],
fr:["Porte d'entrée","Cuisine","Salon","Ta chambre","Salle de bain","Balcon","Escaliers","Toit"],
en:["Front door","Kitchen","Living room","Your room","Bathroom","Balcony","Stairs","Roof"]};
const COLORS=[{id:"red",hex:"#e5484d",ar:"أحمر",fr:"Rouge",en:"Red"},
{id:"blue",hex:"#3e8ef7",ar:"أزرق",fr:"Bleu",en:"Blue"},
{id:"yellow",hex:"#f5c518",ar:"أصفر",fr:"Jaune",en:"Yellow"},
{id:"purple",hex:"#9b5de5",ar:"بنفسجي",fr:"Violet",en:"Purple"},
{id:"orange",hex:"#f07f13",ar:"برتقالي",fr:"Orange",en:"Orange"},
{id:"pink",hex:"#ef6fb0",ar:"وردي",fr:"Rose",en:"Pink"}];
const GAMES=[
{id:"schulte",ico:"🔢",cat:"focus",skill:"focus"},{id:"odd",ico:"🦅",cat:"focus",skill:"detail"},{id:"cups",ico:"🏆",cat:"focus",skill:"detail"},{id:"count",ico:"🟣",cat:"focus",skill:"detail"},
{id:"stroop",ico:"🎨",cat:"focus",skill:"focus"},{id:"nback",ico:"🧭",cat:"focus",skill:"focus"},
{id:"numbers",ico:"🧩",cat:"memory",skill:"memory"},{id:"words",ico:"📝",cat:"memory",skill:"memory"},
{id:"visual",ico:"▦",cat:"memory",skill:"memory"},{id:"sequence",ico:"✦",cat:"memory",skill:"memory"},
{id:"cards",ico:"🂡",cat:"memory",skill:"memory"},
{id:"matrix",ico:"◈",cat:"logic",skill:"logic"},{id:"logic",ico:"⚡",cat:"logic",skill:"logic"},
{id:"deck",ico:"♾️",cat:"retention",skill:"retention"}];
const SKILLS=["memory","focus","detail","logic","speed","retention"];
const SKILL_ICO={memory:"🧠",focus:"◎",detail:"🦅",logic:"◈",speed:"⚡",retention:"♾️"};
const INTERVALS=[0,1,3,7,14,30,60]; // days, expanding (spaced repetition)
const ACH=[{id:"first",ico:"🌱",k:"achFirst"},{id:"streak3",ico:"🔥",k:"achStreak3"},
{id:"streak7",ico:"🏆",k:"achStreak7"},{id:"xp500",ico:"⭐",k:"achXp500"},
{id:"xp2000",ico:"💎",k:"achXp2000"},{id:"perfect",ico:"🎯",k:"achPerfect"},
{id:"schulte",ico:"👁️",k:"achSchulte"},{id:"deck",ico:"♾️",k:"achDeck"},
{id:"all",ico:"🗺️",k:"achAll"},{id:"level5",ico:"👑",k:"achLevel5"},
{id:"cups",ico:"🥇",k:"achCups"}];

/* ================= state ================= */
const KEY="ng7mind.v1";
function defaultState(){
  const lang=(navigator.language||"ar").slice(0,2);
  return {v:1,settings:{lang:["ar","fr","en"].includes(lang)?lang:"ar",sessionMin:10,goalXp:120,
    sound:false,haptics:true,stars:2,diffMode:"auto",manualLevel:3},
    xp:0,games:{},skills:{},days:{},history:[],ach:{},deck:[],deckSeed:0,reviews:0,restDays:[]};
}
let S=defaultState();
function load(){
  try{const raw=localStorage.getItem(KEY);if(!raw)return;
    const d=JSON.parse(raw);if(!d||typeof d!=="object")return;
    const def=defaultState();
    S={...def,...d,settings:{...def.settings,...(d.settings||{})},
      games:d.games||{},skills:d.skills||{},days:d.days||{},history:Array.isArray(d.history)?d.history:[],
      ach:d.ach||{},deck:Array.isArray(d.deck)?d.deck:[],restDays:Array.isArray(d.restDays)?d.restDays:[]};
    if(!["ar","fr","en"].includes(S.settings.lang))S.settings.lang="ar";
    S.settings.sessionMin=clamp(+S.settings.sessionMin||10,1,60);
    S.xp=Math.max(0,+S.xp||0);
  }catch(e){S=defaultState()}
}
let saveT=null;
function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},120)}
function saveNow(){clearTimeout(saveT);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const t=(k,vars)=>{let s=(I18N[S.settings.lang]||I18N.ar)[k]||I18N.ar[k]||k;
  if(vars)for(const x in vars)s=s.replace("{"+x+"}",vars[x]);return s};
const gameState=id=>S.games[id]||(S.games[id]={level:1,best:0,plays:0,correct:0,total:0,last:0});
const effLevel=id=>S.settings.diffMode==="manual"?clamp(S.settings.manualLevel,1,10):clamp(gameState(id).level,1,10);
const overallLevel=()=>Math.floor(Math.sqrt(S.xp/120))+1;
const xpForLevel=l=>120*(l-1)*(l-1);
function skillXp(skill){return S.skills[skill]||0}
function streak(){
  let n=0;const d=new Date();
  if(!S.days[todayKey(d)])d.setDate(d.getDate()-1); // today not played yet: streak still alive
  while(true){const k=todayKey(d);
    if(S.days[k]&&S.days[k].xp>0){n++;d.setDate(d.getDate()-1)}
    else if(S.restDays.includes(k)&&n>0){d.setDate(d.getDate()-1)} // gentle freeze
    else break;
    if(n>999)break}
  return n;
}
function dueDeck(){const now=Date.now();return S.deck.filter(c=>c.due<=now)}
function seedDeck(n){
  let added=0;
  while(added<n&&S.deckSeed<DECK_BANK.length){
    const b=DECK_BANK[S.deckSeed++];
    if(!S.deck.some(c=>c.bank===b.en)){S.deck.push({id:"b"+b.en,bank:b.en,step:-1,due:Date.now(),reviews:0});added++}
  }
  return added;
}
function cardText(c){
  if(c.bank){const b=DECK_BANK.find(x=>x.en===c.bank);if(b){
    const lang=S.settings.lang;
    return lang==="en"?{cue:b.fr,ans:b.en}:{cue:b.en,ans:b[lang]};}}
  return {cue:c.cue||"?",ans:c.ans||"?"};
}

/* ================= feedback: sound / haptics / burst ================= */
let audioCtx=null;
function tone(freq,dur=0.12,vol=0.05){
  if(!S.settings.sound)return;
  try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const o=audioCtx.createOscillator(),g=audioCtx.createGain();
    o.type="sine";o.frequency.setValueAtTime(freq,audioCtx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq*1.6,audioCtx.currentTime+dur);
    g.gain.setValueAtTime(vol,audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+dur);
    o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+dur);
  }catch(e){}
}
const sndGood=()=>tone(740,.14,.045), sndBad=()=>tone(210,.16,.04),
      sndWin=()=>{tone(620,.16,.05);setTimeout(()=>tone(930,.22,.05),110)};
function buzz(ms=18){if(S.settings.haptics&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
function burst(x,y,n=16){
  const box=$("#burst");if(!box)return;
  for(let i=0;i<n;i++){const d=document.createElement("div");d.className="burstDot";
    const a=(i/n)*Math.PI*2+Math.random()*.4,r=44+Math.random()*66;
    d.style.left=x+"px";d.style.top=y+"px";
    d.style.setProperty("--dx",Math.cos(a)*r+"px");d.style.setProperty("--dy",Math.sin(a)*r+"px");
    d.style.animationDelay=(i*14)+"ms";box.appendChild(d);
    setTimeout(()=>d.remove(),950)}
}
function burstAtEl(el,n){if(!el)return;const r=el.getBoundingClientRect();
  burst(r.left+r.width/2,r.top+r.height/2,n)}
let toastT=null;
function toast(msg){const el=$("#toast");el.textContent=msg;el.hidden=false;
  clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,2600)}
let confirmCb=null;
function askConfirm(msg,cb){$("#confirmText").textContent=msg;
  $("#confirmNo").textContent=t("no");$("#confirmYes").textContent=t("yes");
  $("#confirmWrap").hidden=false;confirmCb=cb}
$("#confirmNo").onclick=()=>{$("#confirmWrap").hidden=true;confirmCb=null};
$("#confirmYes").onclick=()=>{$("#confirmWrap").hidden=true;const cb=confirmCb;confirmCb=null;if(cb)cb()};

/* ================= living stars (chained flow, calm in game) ================= */
const starCv=$("#stars"),sctx=starCv.getContext("2d");
let stars=[],starW=0,starH=0,starRun=false,lastStarT=0,starEnergy=1,pointer={x:-999,y:-999},lastInteract=Date.now();
function initStars(){
  const dpr=Math.min(1.5,window.devicePixelRatio||1); // cap: 90fps headroom
  starW=innerWidth;starH=innerHeight;
  starCv.width=starW*dpr;starCv.height=starH*dpr;sctx.setTransform(dpr,0,0,dpr,0,0);
  const density=[0,55,110,180][clamp(S.settings.stars,0,3)]||0;
  const n=Math.round(density*Math.min(1.6,(starW*starH)/(412*915)));
  stars=Array.from({length:n},()=>({x:Math.random()*starW,y:Math.random()*starH,
    r:.5+Math.random()*1.5,ph:Math.random()*6.28,sp:.25+Math.random()*.7,
    vx:0,vy:0,depth:.35+Math.random()*.65}));
}
function starFrame(ts){
  if(!starRun)return;
  requestAnimationFrame(starFrame);
  // rAF-synced to display refresh (90Hz target); sleep to ~30fps after 25s idle
  const idle=Date.now()-lastInteract>25000;
  if(idle&&ts-lastStarT<33)return;
  const dt=Math.min(50,ts-lastStarT||16.7)/16.7;lastStarT=ts;
  sctx.clearRect(0,0,starW,starH);
  const tt=ts/1000;
  for(const st of stars){
    // chained drift: each star flows on a slow linked sine path
    const flowX=Math.sin(tt*.14*st.sp+st.ph)*.16*st.depth*starEnergy;
    const flowY=Math.cos(tt*.11*st.sp+st.ph*1.3)*.13*st.depth*starEnergy;
    const dx=st.x-pointer.x,dy=st.y-pointer.y,d2=dx*dx+dy*dy;
    if(d2<110*110&&d2>1){const f=(1-Math.sqrt(d2)/110)*.55*starEnergy;
      st.vx+=dx/Math.sqrt(d2)*f;st.vy+=dy/Math.sqrt(d2)*f}
    st.vx*=.90;st.vy*=.90; // critically damped return, no rebound
    st.x+= (flowX+st.vx)*dt;st.y+=(flowY+st.vy)*dt;
    if(st.x<-4)st.x=starW+4;if(st.x>starW+4)st.x=-4;
    if(st.y<-4)st.y=starH+4;if(st.y>starH+4)st.y=-4;
    const tw=.45+.55*Math.abs(Math.sin(tt*st.sp+st.ph));
    sctx.globalAlpha=tw*.9;sctx.fillStyle="#e9edf6";
    sctx.beginPath();sctx.arc(st.x,st.y,st.r,0,6.283);sctx.fill();
  }
  sctx.globalAlpha=1;
}
function starsOn(){if(starRun||!stars.length)return;starRun=true;lastStarT=0;requestAnimationFrame(starFrame)}
function starsOff(){starRun=false;sctx.clearRect(0,0,starW,starH)}
document.addEventListener("visibilitychange",()=>{document.hidden?starsOff():starsOn()});
addEventListener("resize",()=>{initStars();positionPill(false)});
addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;lastInteract=Date.now()},{passive:true});
document.addEventListener("pointerdown",e=>{
  lastInteract=Date.now();
  pointer.x=e.clientX;pointer.y=e.clientY;
  if(e.target.closest("button,input,textarea,select,a,#pillbar"))return;
  const s=document.createElement("div");s.className="tapStar";
  s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
  $("#tapStars").appendChild(s);setTimeout(()=>s.remove(),2400);
  // neighbours ripple outward in sequence — chained
  const near=stars.map(st=>({st,d:Math.hypot(st.x-e.clientX,st.y-e.clientY)}))
    .filter(o=>o.d<170).sort((a,b)=>a.d-b.d).slice(0,14);
  near.forEach((o,i)=>setTimeout(()=>{const dx=o.st.x-e.clientX,dy=o.st.y-e.clientY,
    m=Math.hypot(dx,dy)||1;o.st.vx+=dx/m*1.5;o.st.vy+=dy/m*1.5},i*26));
},{passive:true});

/* ================= navigation + finger-drag pill =================
   v3 (Nabil video 22:55 «القائمة ما تروح للمكان بسلاسة»): one rAF
   animator drives the pill (transform only, interruptible from its
   current position, smootherstep = chained grow/shrink feel, no
   rebound); content chains out/in on the same clock (~380ms). No CSS
   width/transform transition, no backdrop-blur repaint, geometry
   cached per gesture. Tap glides to the NEAREST tab and settles
   exactly centered; drag tracks 1:1 then snaps nearest to finger. */
let curView="home",leaveTimer=0;
let pillX=null,pillAnim=0,pillW=0;
function setPillX(x){pillX=x;$("#pill").style.transform=`translateX(${x}px)`}
function glidePill(target){
  cancelAnimationFrame(pillAnim);
  const from=pillX==null?target:pillX,dist=target-from;
  if(Math.abs(dist)<.5){setPillX(target);return}
  const dur=clamp(240+Math.abs(dist)*.55,260,420),t0=performance.now();
  const step=now=>{const t=Math.min(1,(now-t0)/dur);
    const e=t*t*t*(t*(t*6-15)+10); // smootherstep, direct, no overshoot
    setPillX(from+dist*e);
    if(t<1)pillAnim=requestAnimationFrame(step);else setPillX(target)};
  pillAnim=requestAnimationFrame(step);
}
function positionPill(animate){
  const bar=$("#pillbar"),pill=$("#pill"),tab=bar.querySelector(".tab.active");
  if(!tab||bar.style.display==="none")return;
  if(tab.offsetWidth!==pillW){pillW=tab.offsetWidth;pill.style.width=pillW+"px"}
  const target=tab.offsetLeft-6;
  if(animate)glidePill(target);
  else{cancelAnimationFrame(pillAnim);setPillX(target)}
}
function showView(name){
  const prev=$(".view.active"),next=$("#view-"+name);
  curView=name;
  /* render while still hidden: no visible layout churn mid-glide */
  if(name==="home")renderHome();
  if(name==="games")renderGames();
  if(name==="progress")renderProgress();
  if(name==="settings")renderSettings();
  $$("#pillbar .tab").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  $("#pillbar").style.display=name==="game"?"none":"flex";
  starEnergy=name==="game"?.35:1; // calm during gameplay
  scrollTo({top:0,behavior:"instant"});
  clearTimeout(leaveTimer);
  $$(".view.leaving").forEach(v=>v.classList.remove("leaving"));
  if(prev&&prev!==next&&name!=="game"&&prev.id!=="view-game"){
    prev.classList.remove("active");prev.classList.add("leaving");
    leaveTimer=setTimeout(()=>prev.classList.remove("leaving"),190);
  }else if(prev&&prev!==next)prev.classList.remove("active");
  next.classList.remove("leaving");next.classList.add("active");
  positionPill(true); // same frame as content: one chained motion
}
(function pillDrag(){
  const bar=$("#pillbar");
  let down=false,moved=false,startX=0,startPillX=0,offs=[],barLeft=0,tabW=0;
  bar.addEventListener("pointerdown",e=>{down=true;moved=false;startX=e.clientX;
    /* FOCUS lesson: a tap must GLIDE to the nearest tab, never teleport
       under the finger. Cache geometry once; only a real drag moves
       the pill, 1:1 relative to where it is right now. */
    const tabs=$$("#pillbar .tab");
    offs=tabs.map(tb=>tb.offsetLeft-6);tabW=tabs[0].offsetWidth;
    barLeft=bar.getBoundingClientRect().left;
    startPillX=pillX==null?offs[0]:pillX;
    try{bar.setPointerCapture(e.pointerId)}catch(_){}});
  bar.addEventListener("pointermove",e=>{
    if(!down||Math.abs(e.clientX-startX)<=7)return; // still a tap
    if(!moved){moved=true;cancelAnimationFrame(pillAnim);
      startX=e.clientX;startPillX=pillX==null?offs[0]:pillX;
      $("#views").classList.add("pillPull")}
    setPillX(clamp(startPillX+(e.clientX-startX),
      Math.min(...offs),Math.max(...offs)));
  });
  function end(e){
    if(!down)return;down=false;
    $("#views").classList.remove("pillPull");
    const tabs=$$("#pillbar .tab");
    let best=tabs[0],bd=1e9;
    tabs.forEach((tb,i)=>{const c=barLeft+offs[i]+6+tabW/2;
      const d=Math.abs(c-e.clientX);if(d<bd){bd=d;best=tb}});
    if(best.dataset.view!==curView||moved)showView(best.dataset.view);
    else positionPill(true);
  }
  bar.addEventListener("pointerup",end);
  bar.addEventListener("pointercancel",end);
  $$("#pillbar .tab").forEach(b=>b.addEventListener("click",e=>{
    if(moved){e.preventDefault();return}
    if(b.dataset.view!==curView)showView(b.dataset.view)}));
})();

/* ================= shared render helpers ================= */
function applyLang(){
  document.documentElement.lang=S.settings.lang;
  document.documentElement.dir=S.settings.lang==="ar"?"rtl":"ltr";
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  $("#xpChip").textContent="Lv "+overallLevel()+" · "+S.xp+" XP";
}
function gameCard(g){
  const gs=S.games[g.id],lvl=effLevel(g.id);
  const meta=gs&&gs.plays?`<span class="metaChip">${t("level")} ${lvl}</span>
    <span class="metaChip">${t("best")} ${gs.best}</span>
    <span class="metaChip">${gs.plays} ${t("plays")}</span>`
    :`<span class="metaChip">${t("newGame")}</span><span class="metaChip">${t("level")} ${lvl}</span>`;
  return `<button class="gameCard glass" data-game="${g.id}" type="button">
    <div class="gIco">${g.ico}</div><div class="gName">${t("g_"+g.id)}</div>
    <div class="gDesc">${t("g_"+g.id+"_d")}</div><div class="gMeta">${meta}</div></button>`;
}
function bindGameCards(root){
  root.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>{
    if(b.classList.contains("launching"))return;
    b.classList.add("launching");buzz(12);burstAtEl(b,10);
    setTimeout(()=>startGame(b.dataset.game,{free:true}),190);
  });
}
function skillCards(){
  return `<div class="skillGrid">${SKILLS.map(sk=>{
    const xp=skillXp(sk),lvl=Math.floor(Math.sqrt(xp/80))+1;
    const cur=xp-80*(lvl-1)*(lvl-1),need=80*(2*lvl-1);
    return `<div class="skillCard glass"><div class="sIco">${SKILL_ICO[sk]}</div>
      <div class="sName">${t("skill"+sk[0].toUpperCase()+sk.slice(1))}</div>
      <div class="sLvl">${lvl}</div>
      <div class="xpTrack"><div class="xpFill" style="width:${clamp(cur/need*100,0,100)}%"></div></div></div>`;
  }).join("")}</div>`;
}

/* ================= HOME ================= */
function renderHome(){
  applyLang();
  const lvl=overallLevel(),cur=S.xp-xpForLevel(lvl),need=xpForLevel(lvl+1)-xpForLevel(lvl);
  const today=S.days[todayKey()]||{xp:0};
  const due=dueDeck().length+(S.deckSeed<DECK_BANK.length?0:0);
  const mins=[3,5,10,15,20];
  $("#view-home").innerHTML=`
  <div class="hero glass">
    <div class="heroLevel">${t("level")}</div>
    <div class="heroNum">${lvl}</div>
    <div class="xpTrack"><div class="xpFill" style="width:${clamp(cur/need*100,0,100)}%"></div></div>
    <div class="muted" dir="ltr">${S.xp} XP · ${cur}/${need}</div>
    <div class="heroStats">
      <span class="statChip glass-chip ${streak()>0?"glow":""}">🔥 <b>${streak()}</b> ${t("streak")}</span>
      <span class="statChip glass-chip">⭐ <b>${today.xp||0}</b> ${t("todayXp")}</span>
      <span class="statChip glass-chip">♾️ <b>${due}</b> ${t("dueReviews")}</span>
    </div>
  </div>
  ${due>0?`<div class="dueBanner glass"><span style="font-size:22px">♾️</span>
    <span class="grow">${t("dueNow",{n:due})}</span>
    <button class="mini glass" id="btnDue" type="button">${t("reviewNow")}</button></div>`:""}
  <div class="sessionCard glass">
    <h3>✦ ${t("dailyTitle")}</h3>
    <div class="muted">${t("dailyDesc")}</div>
    <div class="minRow" id="minRow">${mins.map(m=>
      `<button class="minChip glass ${S.settings.sessionMin===m?"on":""}" data-min="${m}" type="button">${m} ${t("minutes")}</button>`).join("")}</div>
    <input type="range" id="minSlider" min="2" max="30" step="1" value="${S.settings.sessionMin}"
      aria-label="${t("setSession")}">
    <div class="muted" id="minEcho" style="text-align:center;margin-bottom:12px">${S.settings.sessionMin} ${t("minutes")}</div>
    <button class="bigBtn glass" id="btnDaily" type="button">▶ ${t("startDaily")} · ${S.settings.sessionMin} ${t("minutes")}</button>
  </div>
  ${skillCards()}
  <div class="secTitle">${t("freePlay")}</div>
  <div class="gameGrid">${GAMES.slice(0,4).map(gameCard).join("")}</div>`;
  const dueBtn=$("#btnDue");if(dueBtn)dueBtn.onclick=()=>startGame("deck",{free:true});
  $$("#minRow .minChip").forEach(b=>b.onclick=()=>setSessionMin(+b.dataset.min));
  const slider=$("#minSlider");
  slider.oninput=()=>{S.settings.sessionMin=+slider.value;save();
    $("#minEcho").textContent=slider.value+" "+t("minutes");
    $("#btnDaily").textContent="▶ "+t("startDaily")+" · "+slider.value+" "+t("minutes");
    $$("#minRow .minChip").forEach(b=>b.classList.toggle("on",+b.dataset.min===+slider.value))};
  $("#btnDaily").onclick=e=>{burstAtEl(e.currentTarget,18);buzz(20);startDaily()};
  bindGameCards($("#view-home"));
}
function setSessionMin(m){S.settings.sessionMin=clamp(m,1,60);save();renderHome()}

/* ================= GAMES ================= */
function renderGames(){
  applyLang();
  const cats=[["memory","catMemory"],["focus","catFocus"],["logic","catLogic"],["retention","catRetention"]];
  $("#view-games").innerHTML=`<h2 class="viewTitle">${t("gamesTitle")}</h2>`+
    cats.map(([c,k])=>`<div class="secTitle">${t(k)}</div>
      <div class="gameGrid">${GAMES.filter(g=>g.cat===c).map(gameCard).join("")}</div>`).join("");
  bindGameCards($("#view-games"));
}

/* ================= PROGRESS ================= */
function drawBars(cv,data,labels){
  const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||340,h=150;
  cv.width=w*dpr;cv.height=h*dpr;const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);
  const max=Math.max(10,...data),bw=w/data.length;
  data.forEach((v,i)=>{
    const bh=(h-46)*(v/max),x=i*bw+bw*.22,y=h-24-bh;
    const grad=c.createLinearGradient(0,y,0,h-24);
    grad.addColorStop(0,"#ffffff");grad.addColorStop(1,"#7d8496");
    c.fillStyle=grad;c.beginPath();
    if(c.roundRect)c.roundRect(x,y,bw*.56,Math.max(3,bh),6);else c.rect(x,y,bw*.56,Math.max(3,bh));
    c.fill();
    c.fillStyle="#e9edf6";c.font="700 11px system-ui";c.textAlign="center";
    if(v>0)c.fillText(v,x+bw*.28,y-5);
    c.fillStyle="#8d95a7";c.font="11px system-ui";
    c.fillText(labels[i]||"",x+bw*.28,h-7);
  });
}
function drawLine(cv,data){
  const dpr=Math.min(2,devicePixelRatio||1),w=cv.clientWidth||340,h=150;
  cv.width=w*dpr;cv.height=h*dpr;const c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);
  c.strokeStyle="rgba(220,226,240,.18)";c.lineWidth=1;
  [0.25,0.5,0.75].forEach(f=>{c.beginPath();c.moveTo(8,h*f);c.lineTo(w-8,h*f);c.stroke()});
  if(data.length<2){c.fillStyle="#8d95a7";c.font="13px system-ui";c.textAlign="center";
    c.fillText("—",w/2,h/2);return}
  const px=i=>10+(w-20)*i/(data.length-1),py=v=>h-16-(h-34)*clamp(v,0,100)/100;
  c.strokeStyle="#eef1f8";c.lineWidth=2.4;c.lineJoin="round";c.beginPath();
  data.forEach((v,i)=>i?c.lineTo(px(i),py(v)):c.moveTo(px(i),py(v)));c.stroke();
  data.forEach((v,i)=>{c.fillStyle="#fff";c.beginPath();c.arc(px(i),py(v),3.4,0,6.283);c.fill()});
}
function renderProgress(){
  applyLang();
  const days7=[],labels=[];
  for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);
    days7.push((S.days[todayKey(d)]||{}).xp||0);
    labels.push(d.toLocaleDateString(S.settings.lang==="ar"?"ar":S.settings.lang,{weekday:"narrow"}))}
  const weekXp=days7.reduce((a,b)=>a+b,0);
  const weekHist=S.history.filter(h=>Date.now()-h.ts<7*864e5);
  const weekAcc=weekHist.length?Math.round(weekHist.reduce((a,h)=>a+h.acc,0)/weekHist.length):0;
  const now=new Date(),y=now.getFullYear(),mo=now.getMonth();
  const first=new Date(y,mo,1),startPad=(first.getDay()+6)%7,daysIn=new Date(y,mo+1,0).getDate();
  const heads=Array.from({length:7},(_,i)=>new Date(2024,0,1+i)
    .toLocaleDateString(S.settings.lang==="ar"?"ar":S.settings.lang,{weekday:"narrow"}));
  let cal=heads.map(h=>`<div class="calHead">${h}</div>`).join("");
  for(let i=0;i<startPad;i++)cal+="<div></div>";
  for(let d=1;d<=daysIn;d++){const k=todayKey(new Date(y,mo,d));
    const played=S.days[k]&&S.days[k].xp>0;
    cal+=`<div class="calDay ${played?"played":""} ${d===now.getDate()?"today":""}">${d}</div>`}
  $("#view-progress").innerHTML=`
  <h2 class="viewTitle">${t("progressTitle")}</h2>
  ${skillCards()}
  <div class="glass panel"><div class="panelTitle">${t("weekly")}</div>
    <div class="heroStats" style="justify-content:flex-start">
      <span class="statChip glass-chip">⭐ <b>${weekXp}</b> ${t("weekXp")}</span>
      <span class="statChip glass-chip">🎮 <b>${weekHist.length}</b> ${t("weekSessions")}</span>
      <span class="statChip glass-chip">🎯 <b>${weekAcc}%</b> ${t("weekAcc")}</span>
      <span class="statChip glass-chip ${streak()>0?"glow":""}">🔥 <b>${streak()}</b> ${t("streak")}</span>
    </div></div>
  <div class="glass panel"><div class="panelTitle">${t("last7")}</div>
    <canvas class="chart" id="chartXp"></canvas></div>
  <div class="glass panel"><div class="panelTitle">${t("accuracyTrend")}</div>
    <canvas class="chart" id="chartAcc"></canvas></div>
  <div class="glass panel"><div class="panelTitle">${t("calendar")} · ${
    now.toLocaleDateString(S.settings.lang==="ar"?"ar":S.settings.lang,{month:"long",year:"numeric"})}</div>
    <div class="calGrid">${cal}</div></div>
  <div class="glass panel"><div class="panelTitle">${t("achievements")}</div>
    <div class="achGrid">${ACH.map(a=>`<div class="ach glass ${S.ach[a.id]?"got":""}">
      <div class="aIco">${a.ico}</div><div class="aName">${t(a.k)}</div>
      <div class="muted" style="font-size:10.5px">${t(a.k+"D")}</div></div>`).join("")}</div></div>
  <div class="glass panel"><div class="panelTitle">${t("history")}</div>
    ${S.history.length?[...S.history].slice(-14).reverse().map(h=>`<div class="histRow">
      <span>${h.game==="daily"?"✦ "+t("dailyTitle"):(GAMES.find(g=>g.id===h.game)?t("g_"+h.game):h.game)}</span>
      <span class="muted">${new Date(h.ts).toLocaleDateString(S.settings.lang==="ar"?"ar":S.settings.lang)}</span>
      <b dir="ltr">+${h.xp} XP · ${h.acc}%</b></div>`).join("")
      :`<div class="muted">${t("noHistory")}</div>`}</div>`;
  requestAnimationFrame(()=>{drawBars($("#chartXp"),days7,labels);
    drawLine($("#chartAcc"),S.history.slice(-14).map(h=>h.acc))});
}

/* ================= SETTINGS ================= */
function switchRow(key,name,desc){
  return `<div class="setRow"><div class="grow"><div class="setName">${name}</div>
    ${desc?`<div class="setDesc">${desc}</div>`:""}</div>
    <button class="switch ${S.settings[key]?"on":""}" data-switch="${key}" type="button" aria-label="${name}"></button></div>`;
}
function renderSettings(){
  applyLang();const st=S.settings;
  $("#view-settings").innerHTML=`
  <h2 class="viewTitle">${t("settingsTitle")}</h2>
  <div class="glass panel">
    <div class="setRow"><div class="grow"><div class="setName">${t("setLang")}</div></div>
      <div class="segRow">${[["ar","العربية"],["fr","Français"],["en","English"]].map(([l,n])=>
        `<button class="seg glass ${st.lang===l?"on":""}" data-lang="${l}" type="button">${n}</button>`).join("")}</div></div>
    <div class="setRow"><div class="grow"><div class="setName">${t("setSession")}</div>
      <div class="setDesc" id="setMinEcho">${st.sessionMin} ${t("minutes")}</div></div></div>
    <input type="range" id="setMin" min="2" max="30" step="1" value="${st.sessionMin}">
    <div class="setRow"><div class="grow"><div class="setName">${t("setGoal")}</div>
      <div class="setDesc" id="setGoalEcho">${st.goalXp} XP</div></div></div>
    <input type="range" id="setGoal" min="40" max="400" step="10" value="${st.goalXp}">
    <div class="setRow"><div class="grow"><div class="setName">${t("setDiff")}</div></div>
      <div class="segRow">
        <button class="seg glass ${st.diffMode==="auto"?"on":""}" data-diff="auto" type="button">${t("diffAuto")}</button>
        <button class="seg glass ${st.diffMode==="manual"?"on":""}" data-diff="manual" type="button">${t("diffManual")}</button>
      </div></div>
    ${st.diffMode==="manual"?`<div class="setRow"><div class="grow"><div class="setName">${t("setManualLevel")}</div>
      <div class="setDesc" id="manEcho">${st.manualLevel}</div></div></div>
      <input type="range" id="setManual" min="1" max="10" step="1" value="${st.manualLevel}">`:""}
    ${switchRow("sound",t("setSound"),t("setSoundD"))}
    ${switchRow("haptics",t("setHaptics"),"")}
    <div class="setRow"><div class="grow"><div class="setName">${t("setStars")}</div>
      <div class="setDesc">${t("setStarsD")}</div></div>
      <div class="segRow">${[0,1,2,3].map(n=>
        `<button class="seg glass ${st.stars===n?"on":""}" data-stars="${n}" type="button">${"✦".repeat(n)||"—"}</button>`).join("")}</div></div>
  </div>
  <div class="glass panel"><div class="panelTitle">♾️ ${t("addOwn")}</div>
    <input class="textIn" id="ownCue" maxlength="60" placeholder="${esc(t("cuePh"))}">
    <div style="height:9px"></div>
    <input class="textIn" id="ownAns" maxlength="80" placeholder="${esc(t("ansPh"))}">
    <div class="btnRow"><button class="mini glass" id="btnOwn" type="button">${t("addBtn")}</button></div>
  </div>
  <div class="glass panel"><div class="panelTitle">${t("dataTitle")}</div>
    <textarea class="ioBox" id="ioBox" placeholder="NG7 MIND JSON"></textarea>
    <div class="btnRow">
      <button class="mini glass" id="btnExport" type="button">${t("exportBtn")}</button>
      <button class="mini glass" id="btnImport" type="button">${t("importBtn")}</button>
    </div>
    <div class="btnRow"><button class="mini glass danger" id="btnReset" type="button">${t("resetBtn")}</button></div>
  </div>
  <div class="glass panel" style="text-align:center">
    <img src="assets/ng7-letters.webp" alt="NG7" style="height:36px" draggable="false">
    <div style="font-weight:800;letter-spacing:3px;margin:6px 0">MIND · v1</div>
    <div class="muted">${t("about")}</div>
  </div>`;
  $$("#view-settings [data-lang]").forEach(b=>b.onclick=()=>{
    S.settings.lang=b.dataset.lang;saveNow();applyLang();renderSettings();positionPill(false)});
  $("#setMin").oninput=e=>{S.settings.sessionMin=+e.target.value;save();
    $("#setMinEcho").textContent=e.target.value+" "+t("minutes")};
  $("#setGoal").oninput=e=>{S.settings.goalXp=+e.target.value;save();
    $("#setGoalEcho").textContent=e.target.value+" XP"};
  $$("#view-settings [data-diff]").forEach(b=>b.onclick=()=>{
    S.settings.diffMode=b.dataset.diff;saveNow();renderSettings()});
  const man=$("#setManual");if(man)man.oninput=e=>{S.settings.manualLevel=+e.target.value;save();
    $("#manEcho").textContent=e.target.value};
  $$("#view-settings [data-switch]").forEach(b=>b.onclick=()=>{
    const k=b.dataset.switch;S.settings[k]=!S.settings[k];saveNow();
    b.classList.toggle("on",S.settings[k]);if(k==="sound"&&S.settings.sound)sndGood();buzz(12)});
  $$("#view-settings [data-stars]").forEach(b=>b.onclick=()=>{
    S.settings.stars=+b.dataset.stars;saveNow();initStars();
    S.settings.stars>0?starsOn():starsOff();renderSettings()});
  $("#btnOwn").onclick=()=>{
    const cue=$("#ownCue").value.trim(),ans=$("#ownAns").value.trim();
    if(!cue||!ans)return;
    S.deck.push({id:"u"+Date.now(),cue,ans,step:-1,due:Date.now(),reviews:0});
    saveNow();$("#ownCue").value="";$("#ownAns").value="";toast(t("added"));sndGood();buzz(20)};
  $("#btnExport").onclick=async()=>{
    const txt=JSON.stringify(S);$("#ioBox").value=txt;
    try{await navigator.clipboard.writeText(txt)}catch(e){}
    try{const a=document.createElement("a");
      a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));
      a.download="ng7-mind-progress.json";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),2000)}catch(e){}
    toast(t("exported"))};
  $("#btnImport").onclick=()=>{
    try{const d=JSON.parse($("#ioBox").value);
      if(!d||typeof d!=="object"||!d.settings)throw 0;
      localStorage.setItem(KEY,JSON.stringify(d));load();applyLang();
      initStars();starsOn();renderSettings();toast(t("imported"));sndWin();
    }catch(e){toast(t("importBad"));sndBad()}};
  $("#btnReset").onclick=()=>askConfirm(t("resetAsk"),()=>{
    localStorage.removeItem(KEY);S=defaultState();saveNow();applyLang();
    initStars();starsOn();renderSettings();toast(t("finish"))});
}

/* ================= game engine ================= */
let G=null;
function after(ms,fn){
  ms=ms/(window.__NG7_SPEED__||1);
  const tm={fn,remain:ms,started:Date.now(),id:null,done:false};
  tm.arm=()=>{tm.started=Date.now();
    tm.id=setTimeout(()=>{tm.done=true;if(G&&!G.dead)fn()},Math.max(0,tm.remain))};
  tm.pause=()=>{if(tm.done)return;clearTimeout(tm.id);
    tm.remain=Math.max(0,tm.remain-(Date.now()-tm.started))};
  tm.resume=()=>{if(!tm.done)tm.arm()};
  tm.kill=()=>{tm.done=true;clearTimeout(tm.id)};
  if(G){G.timers.push(tm);if(!G.paused)tm.arm()}
  return tm;
}
function every(ms,fn){
  const tm={done:false,id:setInterval(()=>{if(G&&!G.dead&&!G.paused)fn()},Math.max(30,ms/(window.__NG7_SPEED__||1)))};
  tm.pause=()=>{};tm.resume=()=>{};tm.kill=()=>{tm.done=true;clearInterval(tm.id)};
  if(G)G.timers.push(tm);
  return tm;
}
function killTimers(){if(G)G.timers.forEach(tm=>tm.kill&&tm.kill());if(G)G.timers=[]}
function stage(html){$("#gameStage").innerHTML=html}
function hud(chips){$("#gameHud").innerHTML=chips.map(c=>
  `<span class="hudChip glass ${c.cls||""}" ${c.id?`id="${c.id}"`:""}>${c.txt}</span>`).join("")}
function setHud(id,txt,bump){
  const el=document.getElementById(id);if(!el)return;el.textContent=txt;
  if(bump){el.classList.add("bump","combo");setTimeout(()=>el.classList.remove("bump"),260)}
}
function rippleFrom(el){
  if(!el||!el.parentElement)return;
  const sibs=[...el.parentElement.children],i=sibs.indexOf(el);
  sibs.forEach((s,j)=>{const d=Math.abs(j-i);
    if(d>0&&d<=4)setTimeout(()=>{s.classList.remove("ripple");void s.offsetWidth;
      s.classList.add("ripple")},d*55)});
}
function stagger(root,sel){
  root.querySelectorAll(sel).forEach((el,i)=>el.style.animationDelay=(i*34)+"ms");
}
function startGame(id,opts={}){
  killTimers();
  const session=opts.session||null;
  G={id,level:effLevel(id),session,timers:[],paused:false,dead:false,finished:false,
     startedAt:Date.now(),combo:0,mode:opts.mode||null};
  showView("game");
  $("#gameTitle").textContent=t("g_"+id);
  $("#gameExit").textContent="✕ "+t("exit");
  $("#gamePause").hidden=false;$("#gamePause").textContent="❚❚ "+t("pause");
  $("#pauseOverlay").hidden=true;
  const bar=$("#sessionBar");
  if(session){bar.hidden=false;
    $("#sessionFill").style.width=(session.idx/session.list.length*100)+"%";
    $("#gameSub").textContent=t("sessionOf",{a:session.idx+1,b:session.list.length})+
      " · "+t("level")+" "+G.level;
  }else{bar.hidden=true;$("#gameSub").textContent=t("level")+" "+G.level}
  hud([]);
  GAME_FN[id]();
}
function seededRand(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;
  let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;
  return((x^x>>>14)>>>0)/4294967296}}
function buildPlaylist(minutes){
  const count=minutes<=3?3:minutes<=5?4:minutes<=10?6:minutes<=15?8:9;
  const seed=[...todayKey()].reduce((a,c)=>a*31+c.charCodeAt(0),7)+S.history.length;
  const rnd=seededRand(seed);
  const cats={memory:[],focus:[],logic:[],retention:[]};
  GAMES.forEach(g=>cats[g.cat].push(g.id));
  for(const c in cats)cats[c].sort((a,b)=>{
    const ga=S.games[a],gb=S.games[b];
    const sa=(ga?ga.level:0)+(ga&&Date.now()-ga.last<864e5?2:0)+rnd()*1.6;
    const sb=(gb?gb.level:0)+(gb&&Date.now()-gb.last<864e5?2:0)+rnd()*1.6;
    return sa-sb});
  const list=[];
  if(dueDeck().length>0||S.deckSeed<DECK_BANK.length)list.push("deck");
  const order=["focus","memory","logic","memory","focus","logic","retention","memory","focus"];
  let oi=0;
  while(list.length<count&&oi<40){
    const cat=order[oi++%order.length];
    const next=cats[cat].find(id=>!list.includes(id));
    if(next)list.push(next);
    else{const any=GAMES.map(g=>g.id).find(id=>!list.includes(id));if(any)list.push(any);else break}
  }
  return list.slice(0,count);
}
function startDaily(){
  const list=buildPlaylist(S.settings.sessionMin);
  const session={list,idx:0,results:[],xp:0,startedAt:Date.now(),
    minutes:S.settings.sessionMin};
  startGame(list[0],{session});
}
function checkAchievements(ctx={}){
  const got=[];
  const unlock=id=>{if(!S.ach[id]){S.ach[id]=Date.now();got.push(id)}};
  const totalPlays=Object.values(S.games).reduce((a,g)=>a+(g.plays||0),0);
  if(totalPlays>=1)unlock("first");
  if(streak()>=3)unlock("streak3");
  if(streak()>=7)unlock("streak7");
  if(S.xp>=500)unlock("xp500");
  if(S.xp>=2000)unlock("xp2000");
  if(ctx.acc>=100)unlock("perfect");
  if(ctx.game==="schulte"&&ctx.sec>0&&ctx.sec<45)unlock("schulte");
  if(S.reviews>=20)unlock("deck");
  if(GAMES.every(g=>S.games[g.id]&&S.games[g.id].plays>0))unlock("all");
  if(overallLevel()>=5)unlock("level5");
  if(ctx.game==="cups"&&ctx.cupsLevel>=9&&ctx.acc>=67)unlock("cups");
  return got;
}
function finishGame(res){
  if(!G||G.finished)return;G.finished=true;killTimers();
  const id=G.id,level=G.level,session=G.session;
  const acc=clamp(Math.round(res.acc??0),0,100);
  const score=Math.max(0,Math.round(res.score||0));
  const sec=Math.max(1,Math.round((Date.now()-G.startedAt)/1000));
  const xp=Math.max(4,Math.round((12+level*4)*(.35+acc/100*.95)));
  const beforeLevel=overallLevel();
  const gs=gameState(id);
  gs.plays++;gs.last=Date.now();gs.best=Math.max(gs.best,score);
  gs.correct+=(res.correct||0);gs.total+=(res.total||0);
  let lvlMsg="";
  if(S.settings.diffMode==="auto"){
    if(acc>=85&&gs.level<10){gs.level++;lvlMsg=t("gameLevelUp",{n:gs.level})}
    else if(acc<42&&gs.level>1){gs.level--;lvlMsg=t("gameLevelDown",{n:gs.level})}
  }
  S.xp+=xp;
  const skill=GAMES.find(g=>g.id===id).skill;
  S.skills[skill]=(S.skills[skill]||0)+xp;
  if(["schulte","stroop","odd","logic","cups","count"].includes(id))
    S.skills.speed=(S.skills.speed||0)+Math.round(xp*.5);
  const dk=todayKey(),day=S.days[dk]||(S.days[dk]={xp:0,sec:0,sessions:0});
  const goalBefore=day.xp;day.xp+=xp;day.sec+=sec;day.sessions++;
  S.history.push({ts:Date.now(),game:id,xp,acc,score,sec});
  if(S.history.length>400)S.history=S.history.slice(-400);
  const newAch=checkAchievements({acc,game:id,sec:res.sec||sec,cupsLevel:res.cupsLevel||0});
  saveNow();applyLang();
  sndWin();buzz([25,40,25]);
  const isLast=session&&session.idx>=session.list.length-1;
  if(session){session.results.push({id,score,acc,xp});session.xp+=xp;
    $("#sessionFill").style.width=((session.idx+1)/session.list.length*100)+"%";}
  const msgs=[];
  if(overallLevel()>beforeLevel)msgs.push("👑 "+t("levelUp",{n:overallLevel()}));
  if(lvlMsg)msgs.push("✦ "+lvlMsg);
  if(goalBefore<S.settings.goalXp&&day.xp>=S.settings.goalXp)msgs.push("🎯 "+t("goalDone"));
  newAch.forEach(a=>msgs.push("🏆 "+t("unlocked",{n:t(ACH.find(x=>x.id===a).k)})));
  hud([{txt:"⭐ "+t("earnedXp",{n:xp}),cls:"combo"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${acc>=85?"🏆 "+t("great"):acc>=55?"✦ "+t("good"):t("finish")}</div>
    <div class="resultScore">${score}</div>
    <div class="muted">${t("score")} · ${t("accuracy")} ${acc}% · ${fmtTime(sec)}</div>
    ${res.detail?`<div class="feedback">${esc(res.detail)}</div>`:""}
    ${msgs.map(m=>`<div class="feedback">${esc(m)}</div>`).join("")}
    <div style="height:14px"></div>
    ${session&&!isLast?`<button class="bigBtn glass" id="btnNext" type="button">${t("next")} ▶ ${t("g_"+session.list[session.idx+1])}</button>`
      :session?`<button class="bigBtn glass" id="btnNext" type="button">✦ ${t("finish")}</button>`
      :`<button class="bigBtn glass" id="btnAgain" type="button">↻ ${t("again")}</button>`}
    <div class="btnRow">
      ${session?`<button class="mini glass" id="btnAgain" type="button">↻ ${t("again")}</button>`:""}
      <button class="mini glass" id="btnHome" type="button">${t("home")}</button>
    </div></div>`);
  burstAtEl($(".resultScore"),22);
  {const el=$(".resultScore"),t0=performance.now(),dur=650;
   const tick=ts=>{const f=clamp((ts-t0)/dur,0,1),e=1-Math.pow(1-f,3);
     el.textContent=Math.round(score*e);
     if(f<1&&document.body.contains(el))requestAnimationFrame(tick)};
   requestAnimationFrame(tick)}
  const again=$("#btnAgain");
  if(again)again.onclick=()=>startGame(id,{session:session?{...session,results:session.results}:null});
  $("#btnHome").onclick=()=>{G.dead=true;showView("home")};
  const next=$("#btnNext");
  if(next)next.onclick=()=>{
    if(isLast)showSessionDone(session);
    else{session.idx++;startGame(session.list[session.idx],{session})}};
}
function showSessionDone(session){
  killTimers();if(G)G.finished=true;
  const acc=session.results.length?
    Math.round(session.results.reduce((a,r)=>a+r.acc,0)/session.results.length):0;
  const sec=Math.round((Date.now()-session.startedAt)/1000);
  $("#sessionFill").style.width="100%";
  hud([{txt:"⭐ +"+session.xp+" XP",cls:"combo"},{txt:"🎯 "+acc+"%"}]);
  stage(`<div class="stageCard glass">
    <div style="font-size:52px">🏆</div>
    <div class="bigPrompt">${t("sessionDone")}</div>
    <div class="muted">${t("sessionDoneD")}</div>
    <div class="resultScore">+${session.xp} XP</div>
    <div class="muted">${t("accuracy")} ${acc}% · ${fmtTime(sec)}</div>
    <div class="resultRows">${session.results.map(r=>`<div class="histRow">
      <span>${GAMES.find(g=>g.id===r.id).ico} ${t("g_"+r.id)}</span>
      <b dir="ltr">${r.score} · ${r.acc}% · +${r.xp} XP</b></div>`).join("")}</div>
    <button class="bigBtn glass" id="btnDoneHome" type="button">${t("home")}</button>
    <div class="btnRow"><button class="mini glass" id="btnDoneProgress" type="button">${t("tabProgress")}</button></div>
  </div>`);
  burst(innerWidth/2,innerHeight*.35,30);sndWin();buzz([30,50,30,50,60]);
  $("#btnDoneHome").onclick=()=>showView("home");
  $("#btnDoneProgress").onclick=()=>showView("progress");
}
$("#gameExit").onclick=()=>{if(G){G.dead=true;killTimers()}showView("games")};
$("#gamePause").onclick=()=>{
  if(!G||G.finished)return;
  G.paused=true;G.timers.forEach(tm=>tm.pause&&tm.pause());
  $("#pauseTitle").textContent="❚❚ "+t("paused");
  $("#btnResume").textContent="▶ "+t("resume");
  $("#btnQuitGame").textContent=t("quit");
  $("#pauseOverlay").hidden=false;
};
$("#btnResume").onclick=()=>{
  $("#pauseOverlay").hidden=true;
  if(G){G.paused=false;G.timers.forEach(tm=>tm.resume&&tm.resume())}
};
$("#btnQuitGame").onclick=()=>{
  $("#pauseOverlay").hidden=true;
  if(G){G.dead=true;killTimers()}showView("games")};
$("#logoBtn").onclick=e=>{burstAtEl(e.currentTarget,14);buzz(12);
  if(curView!=="game")showView("home")};

/* ================= GAMES ================= */
const GAME_FN={};
/* --- 1 Schulte (reel: 1→40 in order) --- */
GAME_FN.schulte=()=>{
  const counts=[16,25,25,36,36,40,40,49,49,64];
  const count=counts[G.level-1],cols=Math.ceil(Math.sqrt(count));
  const nums=shuffle(Array.from({length:count},(_,i)=>i+1));
  let next=1,mistakes=0,combo=0,start=Date.now(),pauseAcc=0,lastTick=Date.now();
  hud([{txt:t("findNext")+" 1",id:"hudNext",cls:"combo"},
       {txt:"⏱ 0:00",id:"hudTime"},{txt:"✕ 0 "+t("mistakes"),id:"hudMis"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${t("tapInOrder")} · 1 → ${count}</div>
    <div class="gridBoard" id="board" dir="ltr" style="grid-template-columns:repeat(${cols},1fr)">
    ${nums.map(n=>`<button class="tile" data-n="${n}" type="button">${n}</button>`).join("")}
    </div></div>`);
  stagger($("#board"),".tile");
  every(250,()=>{const now=Date.now();
    if(!G.paused)pauseAcc+=now-lastTick;lastTick=now;
    setHud("hudTime","⏱ "+fmtTime(pauseAcc/1000))});
  $$("#board .tile").forEach(tile=>tile.onclick=()=>{
    if(G.paused||G.finished||tile.classList.contains("done"))return;
    const n=+tile.dataset.n;
    if(n===next){tile.classList.add("done","hit");combo++;sndGood();buzz(10);
      rippleFrom(tile);next++;
      if(next>count){const sec=pauseAcc/1000;
        const par=count*1.15,acc=clamp(100-mistakes*4,35,100);
        const score=Math.round(count*14*Math.max(.35,par/Math.max(sec,1))*(acc/100));
        finishGame({score,acc,correct:count,total:count+mistakes,sec,
          detail:"⏱ "+fmtTime(sec)+" · ✕ "+mistakes});
      }else setHud("hudNext",t("findNext")+" "+next,combo>=5);
    }else{mistakes++;combo=0;sndBad();buzz(35);
      tile.classList.remove("shake");void tile.offsetWidth;tile.classList.add("shake","miss");
      setTimeout(()=>tile.classList.remove("miss"),420);
      setHud("hudMis","✕ "+mistakes+" "+t("mistakes"))}
  });
};
/* --- 2 Number memory (chunking) --- */
GAME_FN.numbers=()=>{
  const span=3+G.level;let round=0,correctRounds=0,score=0;
  const rounds=3;
  function playRound(){
    round++;
    const digits=Array.from({length:span},()=>ri(0,9)).join("");G.debugDigits=digits;
    const chunks=digits.match(/.{1,3}/g);
    hud([{txt:t("round")+" "+round+"/"+rounds},{txt:"🔢 "+span,id:"hudSpan"}]);
    stage(`<div class="stageCard glass">
      <div class="bigPrompt">${t("memorize")}</div>
      <div class="muted" style="margin-bottom:12px">3 · 3 · 3</div>
      <div class="digitShow">${chunks.map(c=>`<span class="chunk">${c}</span>`).join("")}</div>
      <div class="timerBar" style="margin-top:22px"><div class="timerFill" id="tFill" style="width:100%"></div></div>
    </div>`);
    const showMs=1400+span*620,t0=Date.now();
    every(60,()=>{const f=$("#tFill");if(f)f.style.width=
      clamp(100-(Date.now()-t0)/showMs*100,0,100)+"%"});
    after(showMs,()=>{
      let entry="";
      stage(`<div class="stageCard glass">
        <div class="bigPrompt">${t("typeNumber")}</div>
        <div class="entryShow" id="entry">·</div>
        <div class="keypad" dir="ltr">
          ${[1,2,3,4,5,6,7,8,9].map(d=>`<button class="key glass" data-k="${d}" type="button">${d}</button>`).join("")}
          <button class="key glass" data-k="del" type="button">⌫</button>
          <button class="key glass" data-k="0" type="button">0</button>
          <button class="key glass" data-k="ok" type="button">✓</button>
        </div>
        <div class="feedback" id="fb"></div></div>`);
      stagger($(".keypad"),".key");
      $$(".keypad .key").forEach(k=>k.onclick=()=>{
        if(G.paused||G.finished)return;buzz(8);
        const v=k.dataset.k;
        if(v==="del")entry=entry.slice(0,-1);
        else if(v==="ok"){if(entry.length<span)return;judge();return}
        else if(entry.length<span)entry+=v;
        $("#entry").textContent=entry||"·";
        if(entry.length===span)judge();
      });
      let judged=false;
      function judge(){
        if(judged)return;judged=true;
        const ok=entry===digits;
        let pos=0;for(let i=0;i<span;i++)if(entry[i]===digits[i])pos++;
        if(ok){correctRounds++;score+=span*22;sndGood();buzz(25);burstAtEl($("#entry"),16)}
        else{score+=pos*6;sndBad();buzz(40)}
        $("#fb").innerHTML=(ok?"🏆 "+t("correct"):t("wrong")+" · <span dir='ltr'>"+digits+"</span>");
        after(1250,()=>{
          if(round<rounds)playRound();
          else finishGame({score,acc:correctRounds/rounds*100,
            correct:correctRounds,total:rounds});
        });
      }
    });
  }
  playRound();
};
/* --- 3 Word memory --- */
GAME_FN.words=()=>{
  const count=3+Math.ceil(G.level/2),bank=WORDS[S.settings.lang]||WORDS.ar;
  const words=sample(bank,count);G.debugWords=words;
  hud([{txt:"📝 "+count},{txt:t("memorize"),id:"hudPhase"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${t("memorize")}</div>
    <div class="wordList">${words.map((w,i)=>
      `<span class="wordChip glass"><b>${i+1}</b> · ${esc(w)}</span>`).join("")}</div>
    <div class="timerBar" style="margin-top:16px"><div class="timerFill" id="tFill" style="width:100%"></div></div>
  </div>`);
  stagger($(".wordList"),".wordChip");
  const showMs=1800+count*850,t0=Date.now();
  every(60,()=>{const f=$("#tFill");if(f)f.style.width=
    clamp(100-(Date.now()-t0)/showMs*100,0,100)+"%"});
  after(showMs,()=>{
    const distract=sample(bank.filter(w=>!words.includes(w)),Math.min(5,count+1));
    const opts=shuffle([...words,...distract]);
    let idx=0,mistakes=0;
    setHud("hudPhase",t("recallNow"));
    stage(`<div class="stageCard glass">
      <div class="bigPrompt">${t("wordsInOrder")}</div>
      <div class="muted" id="prog" style="margin-bottom:12px">1 / ${count}</div>
      <div class="wordList" id="opts">${opts.map(w=>
        `<button class="wordChip glass" data-w="${esc(w)}" type="button">${esc(w)}</button>`).join("")}</div>
      <div class="feedback" id="fb"></div></div>`);
    stagger($("#opts"),".wordChip");
    $$("#opts .wordChip").forEach(ch=>ch.onclick=()=>{
      if(G.paused||G.finished||ch.classList.contains("picked"))return;
      if(ch.dataset.w===words[idx]){ch.classList.add("picked");idx++;sndGood();buzz(12);
        rippleFrom(ch);burstAtEl(ch,7);
        $("#prog").textContent=Math.min(idx+1,count)+" / "+count;
        if(idx>=count){const acc=clamp(100-mistakes*14,30,100);
          after(450,()=>finishGame({score:count*34-mistakes*18,acc,
            correct:count,total:count+mistakes}))}
      }else{mistakes++;sndBad();buzz(35);ch.classList.add("wrong","shake");
        setTimeout(()=>ch.classList.remove("wrong"),450)}
    });
  });
};
/* --- 4 Visual grid --- */
GAME_FN.visual=()=>{
  const size=G.level<=2?3:G.level<=5?4:G.level<=8?5:6;
  const tiles=Math.min(size*size-2,2+G.level);
  let round=0,score=0,correctRounds=0;const rounds=3;
  function playRound(){
    round++;
    const target=new Set(sample(Array.from({length:size*size},(_,i)=>i),tiles));
    G.debugTarget=[...target];hud([{txt:t("round")+" "+round+"/"+rounds},{txt:"▦ "+tiles+" / "+(size*size)}]);
    stage(`<div class="stageCard glass">
      <div class="bigPrompt" id="vp">${t("watch")}</div>
      <div class="gridBoard" id="board" dir="ltr" style="grid-template-columns:repeat(${size},1fr)">
      ${Array.from({length:size*size},(_,i)=>
        `<button class="tile" data-i="${i}" type="button" aria-label="tile ${i+1}"></button>`).join("")}
      </div><div class="feedback" id="fb"></div></div>`);
    stagger($("#board"),".tile");
    const cells=$$("#board .tile");
    after(650,()=>{cells.forEach((c,i)=>{if(target.has(i))c.classList.add("lit")});sndGood()});
    after(650+1250,()=>{
      cells.forEach(c=>c.classList.remove("lit"));
      $("#vp").textContent=t("tilesTap");
      const picked=new Set();let locked=false;
      cells.forEach(c=>c.onclick=()=>{
        if(G.paused||G.finished||locked)return;
        const i=+c.dataset.i;
        if(picked.has(i)){picked.delete(i);c.classList.remove("sel")}
        else{picked.add(i);c.classList.add("sel");buzz(9)}
        if(picked.size===tiles){locked=true;
          let hits=0;picked.forEach(i=>{if(target.has(i))hits++});
          cells.forEach((cc,i)=>{
            if(target.has(i)&&picked.has(i))cc.classList.add("hit");
            else if(target.has(i))cc.classList.add("lit");
            else if(picked.has(i))cc.classList.add("miss")});
          const perfect=hits===tiles;
          if(perfect){correctRounds++;score+=tiles*26;sndGood();buzz(25);burstAtEl($("#board"),16)}
          else{score+=hits*9;sndBad();buzz(35)}
          $("#fb").textContent=perfect?"🏆 "+t("correct"):hits+" / "+tiles;
          after(1400,()=>{
            if(round<rounds)playRound();
            else finishGame({score,acc:correctRounds/rounds*100,
              correct:correctRounds,total:rounds})});
        }
      });
    });
  }
  playRound();
};
/* --- 5 Sequence stars --- */
GAME_FN.sequence=()=>{
  const icons=["✦","●","▲","◆"];
  const len=3+G.level;
  const seq=Array.from({length:len},()=>ri(0,3));G.debugSeq=seq;
  hud([{txt:"✦ "+len},{txt:t("watch"),id:"hudPhase"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt" id="sp">${t("watch")}</div>
    <div class="seqPads" dir="ltr">${icons.map((ic,i)=>
      `<button class="seqPad glass" data-i="${i}" type="button">${ic}</button>`).join("")}</div>
    <div class="feedback" id="fb"></div></div>`);
  stagger($(".seqPads"),".seqPad");
  const pads=$$(".seqPad"),stepMs=clamp(720-G.level*38,380,720);
  let input=false,idx=0,mistakes=0;
  seq.forEach((p,i)=>{
    after(700+i*stepMs,()=>{pads[p].classList.add("lit");tone(520+p*130,.16,.04);buzz(8)});
    after(700+i*stepMs+stepMs*.62,()=>pads[p].classList.remove("lit"));
  });
  after(700+len*stepMs+250,()=>{
    input=true;setHud("hudPhase",t("yourTurn"));
    $("#sp").textContent=t("seqRepeat")+" · 1/"+len;
  });
  pads.forEach(pad=>pad.onclick=()=>{
    if(!input||G.paused||G.finished)return;
    const i=+pad.dataset.i;
    pad.classList.add("lit");tone(520+i*130,.15,.04);buzz(12);
    setTimeout(()=>pad.classList.remove("lit"),240);
    if(i===seq[idx]){idx++;rippleFrom(pad);
      $("#sp").textContent=t("seqRepeat")+" · "+Math.min(idx+1,len)+"/"+len;
      if(idx>=len){input=false;
        const acc=clamp(100-mistakes*16,30,100);
        after(500,()=>finishGame({score:len*30-mistakes*20,acc,
          correct:len,total:len+mistakes}))}
    }else{mistakes++;sndBad();buzz(45);pad.classList.add("shake");
      setTimeout(()=>pad.classList.remove("shake"),320);
      $("#fb").textContent=t("wrong")+" · "+mistakes;
      if(mistakes>=3){input=false;
        after(600,()=>finishGame({score:idx*16,acc:idx/len*70,
          correct:idx,total:len}))}
    }
  });
};
/* --- 6 Card match --- */
GAME_FN.cards=()=>{
  const pairCount=G.level<=2?4:G.level<=4?6:G.level<=7?8:10;
  const cols=pairCount<=4?4:pairCount<=6?4:pairCount<=8?4:5;
  const symbols=sample(["✦","●","▲","◆","★","☾","♞","⚑","✿","♜"],pairCount);
  const deck=shuffle(symbols.flatMap((s,i)=>[{s,p:i},{s,p:i}]));
  G.debugDeck=deck;let open=[],matched=0,moves=0,lock=false,start=Date.now();
  hud([{txt:"🂡 0/"+pairCount,id:"hudPairs"},{txt:t("moves")+" 0",id:"hudMoves"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${t("cardsHint")}</div>
    <div class="cardGrid" id="board" dir="ltr" style="grid-template-columns:repeat(${cols},1fr)">
    ${deck.map((c,i)=>`<button class="flipCard glass" data-i="${i}" type="button">
      <span class="back">NG7</span></button>`).join("")}
    </div></div>`);
  stagger($("#board"),".flipCard");
  const cards=$$("#board .flipCard");
  cards.forEach(card=>card.onclick=()=>{
    if(G.paused||G.finished||lock)return;
    const i=+card.dataset.i;
    if(card.classList.contains("face"))return;
    card.classList.add("face");card.textContent=deck[i].s;buzz(10);tone(600,.08,.03);
    open.push(i);
    if(open.length===2){moves++;setHud("hudMoves",t("moves")+" "+moves);
      const[a,b]=open;open=[];
      if(deck[a].p===deck[b].p){matched++;sndGood();buzz(22);
        cards[a].classList.add("matched");cards[b].classList.add("matched");
        burstAtEl(cards[b],10);rippleFrom(cards[b]);
        setHud("hudPairs","🂡 "+matched+"/"+pairCount,true);
        if(matched>=pairCount){const sec=(Date.now()-start)/1000;
          const acc=clamp(Math.round(pairCount/Math.max(moves,1)*130),25,100);
          after(550,()=>finishGame({score:pairCount*36-Math.max(0,moves-pairCount)*7,acc,
            correct:pairCount,total:moves,sec,detail:t("moves")+" "+moves+" · ⏱ "+fmtTime(sec)}))}
      }else{lock=true;sndBad();
        after(720,()=>{cards[a].classList.remove("face");cards[a].innerHTML='<span class="back">NG7</span>';
          cards[b].classList.remove("face");cards[b].innerHTML='<span class="back">NG7</span>';lock=false});
      }
    }
  });
};

/* --- 7 N-back --- */
GAME_FN.nback=()=>{
  const n=G.level<=3?1:G.level<=6?2:3;
  const trials=12+G.level*2,stepMs=clamp(2400-G.level*110,1350,2400);
  const seq=[];let prev=ri(0,8);
  for(let i=0;i<trials;i++){
    if(i>=n&&Math.random()<.32)seq.push(seq[i-n]);
    else{let v=ri(0,8);if(i>=n&&v===seq[i-n])v=(v+ri(1,8))%9;seq.push(v)}
  }
  G.debugSeq=seq;let idx=-1,pressed=false,hits=0,misses=0,falseAlarms=0,correctRejects=0,targets=0;
  hud([{txt:"N = "+n,cls:"combo"},{txt:t("round")+" 0/"+trials,id:"hudRound"},
       {txt:"🎯 0",id:"hudHits"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${t("nbackHint",{n})}</div>
    <div class="gridBoard" id="board" dir="ltr" style="grid-template-columns:repeat(3,1fr);max-width:320px">
    ${Array.from({length:9},()=>`<div class="tile nbackCell"></div>`).join("")}
    </div>
    <button class="matchBtn glass" id="btnMatch" type="button">${t("matchBtn")}</button>
  </div>`);
  stagger($("#board"),".nbackCell");
  const cells=$$("#board .nbackCell"),btn=$("#btnMatch");
  btn.onclick=()=>{
    if(G.paused||G.finished||idx<n||pressed)return;
    pressed=true;btn.classList.add("pressed");buzz(16);tone(700,.1,.04);
    setTimeout(()=>btn.classList.remove("pressed"),260);
  };
  function step(){
    if(idx>=0){ // judge previous trial
      const wasTarget=idx>=n&&seq[idx]===seq[idx-n];
      if(wasTarget){targets++;pressed?hits++:misses++}
      else pressed?falseAlarms++:correctRejects++;
      setHud("hudHits","🎯 "+hits,true);
    }
    idx++;pressed=false;
    if(idx>=trials){
      const total=targets+(trials-Math.max(n,0)-targets);
      const acc=clamp(Math.round((hits+correctRejects)/Math.max(1,trials-n)*100),0,100);
      finishGame({score:hits*42+correctRejects*7-falseAlarms*18,acc,
        correct:hits+correctRejects,total:trials-n,
        detail:"🎯 "+hits+"/"+targets+" · ✕ "+falseAlarms});
      return;
    }
    setHud("hudRound",t("round")+" "+(idx+1)+"/"+trials);
    cells.forEach(c=>c.classList.remove("lit"));
    const cell=cells[seq[idx]];
    cell.classList.add("lit");tone(560,.12,.035);
    rippleFrom(cell);
    after(stepMs*.62,()=>cell.classList.remove("lit"));
    after(stepMs,step);
  }
  after(800,step);
};
/* --- 8 Stroop --- */
GAME_FN.stroop=()=>{
  const rounds=10+G.level*2;
  let round=0,correct=0,score=0,combo=0,start=Date.now();
  hud([{txt:t("round")+" 1/"+rounds,id:"hudRound"},{txt:"🎯 0",id:"hudHits"},
       {txt:"🔥 x0",id:"hudCombo"}]);
  function playRound(){
    round++;setHud("hudRound",t("round")+" "+round+"/"+rounds);
    const word=sample(COLORS,1)[0];
    let ink=sample(COLORS.filter(c=>c.id!==word.id),1)[0];
    if(Math.random()<.16)ink=word; // occasional congruent
    G.debugInk=ink.id;const opts=shuffle([ink,...sample(COLORS.filter(c=>c.id!==ink.id),3)]);
    stage(`<div class="stageCard glass">
      <div class="muted">${t("stroopHint")}</div>
      <div class="stroopWord" style="color:${ink.hex}">${esc(word[S.settings.lang]||word.en)}</div>
      <div class="colorOpts">${opts.map(c=>
        `<button class="colorOpt" data-id="${c.id}" type="button"
          style="background:linear-gradient(145deg,${c.hex},${c.hex}cc)">${esc(c[S.settings.lang]||c.en)}</button>`).join("")}
      </div><div class="feedback" id="fb"></div></div>`);
    stagger($(".colorOpts"),".colorOpt");
    const t0=Date.now();let locked=false;
    $$(".colorOpt").forEach(b=>b.onclick=()=>{
      if(locked||G.paused||G.finished)return;locked=true;
      const ok=b.dataset.id===ink.id,dt=(Date.now()-t0)/1000;
      if(ok){correct++;combo++;score+=Math.round(30+Math.max(0,22-dt*9))+combo*2;
        sndGood();buzz(14);burstAtEl(b,8);rippleFrom(b)}
      else{combo=0;sndBad();buzz(40);b.classList.add("shake")}
      setHud("hudHits","🎯 "+correct);setHud("hudCombo","🔥 x"+combo,combo>=3);
      after(340,()=>{
        if(round<rounds)playRound();
        else finishGame({score,acc:correct/rounds*100,correct,total:rounds,
          sec:(Date.now()-start)/1000})});
    });
  }
  playRound();
};
/* --- 9 Odd-one-out (عين الصقر) --- */
function oddRound(level){
  const size=level<=2?3:level<=4?4:level<=7?5:6;
  const kinds=["shape","rotate","shade","twin","size","mirror"];
  const kind=kinds[ri(0,Math.min(kinds.length-1,1+Math.ceil(level/1.6)))-1]||"shape";
  const shapes=["●","▲","◆","■","★","✦"];
  const base=sample(shapes,1)[0];
  let other=sample(shapes.filter(s=>s!==base),1)[0];
  const subtle=clamp(1-(level-1)*.07,.3,1); // higher level = subtler
  const twins=[["6","9"],["O","0"],["b","d"],["p","q"],["E","F"],["M","W"]];
  const twin=sample(twins,1)[0];
  const mk=(isOdd)=>{
    switch(kind){
      case "shape":return{txt:isOdd?other:base,style:""};
      case "rotate":{const deg=isOdd?Math.round(38*subtle)+12:0;
        return{txt:"▲",style:`transform:rotate(${deg}deg)`}}
      case "shade":{const l=isOdd?Math.round(88-26*subtle):88;
        return{txt:base,style:`color:hsl(220,14%,${l}%)`}}
      case "twin":return{txt:isOdd?twin[1]:twin[0],style:"font-family:Georgia,serif"};
      case "size":{const s=isOdd?(1-.34*subtle):1;
        return{txt:base,style:`font-size:calc(clamp(17px,5.4vw,25px)*${s.toFixed(2)})`}}
      case "mirror":return{txt:"◐",style:isOdd?"transform:scaleX(-1)":""};
      default:return{txt:base,style:""};
    }
  };
  const oddIdx=ri(0,size*size-1);
  const tiles=Array.from({length:size*size},(_,i)=>({...mk(i===oddIdx),odd:i===oddIdx}));
  return{size,tiles,oddIdx,kind};
}
GAME_FN.odd=()=>{
  const rounds=6+Math.ceil(G.level/2);
  let round=0,correct=0,score=0,combo=0,start=Date.now();
  hud([{txt:t("round")+" 1/"+rounds,id:"hudRound"},{txt:"🦅 0",id:"hudHits"},
       {txt:"🔥 x0",id:"hudCombo"}]);
  function playRound(){
    round++;setHud("hudRound",t("round")+" "+round+"/"+rounds);
    const r=oddRound(G.level);G.debugOdd=r.oddIdx;
    stage(`<div class="stageCard glass">
      <div class="bigPrompt">${t("oddHint")}</div>
      <div class="gridBoard" id="board" dir="ltr"
        style="grid-template-columns:repeat(${r.size},1fr)">
      ${r.tiles.map((tl,i)=>`<button class="tile" data-i="${i}" type="button">
        <span class="shapeSpan" style="${tl.style}">${tl.txt}</span></button>`).join("")}
      </div></div>`);
    stagger($("#board"),".tile");
    const t0=Date.now();let locked=false;
    $$("#board .tile").forEach(tile=>tile.onclick=()=>{
      if(locked||G.paused||G.finished)return;locked=true;
      const ok=+tile.dataset.i===r.oddIdx,dt=(Date.now()-t0)/1000;
      if(ok){correct++;combo++;score+=Math.round(34+Math.max(0,26-dt*8))+combo*3;
        tile.classList.add("hit");sndGood();buzz(16);burstAtEl(tile,12);rippleFrom(tile)}
      else{combo=0;sndBad();buzz(42);tile.classList.add("miss","shake");
        $$("#board .tile")[r.oddIdx].classList.add("hit")}
      setHud("hudHits","🦅 "+correct);setHud("hudCombo","🔥 x"+combo,combo>=3);
      after(ok?520:950,()=>{
        if(round<rounds)playRound();
        else finishGame({score,acc:correct/rounds*100,correct,total:rounds,
          sec:(Date.now()-start)/1000})});
    });
  }
  playRound();
};
/* --- 10 Pattern matrix --- */
function matrixRound(level){
  const rules=level<=2?["count","size"]:level<=4?["count","size","shade","shape"]
    :["count","size","shade","shape","rotate"];
  const rule=sample(rules,1)[0];
  const shapes=["●","▲","◆"];
  const cell=(row,col)=>{
    switch(rule){
      case "count":return{txt:"●".repeat(col+1),style:"font-size:.85em;letter-spacing:5px",key:"c"+col};
      case "size":{const s=.55+col*.3;return{txt:shapes[row],
        style:`transform:scale(${s.toFixed(2)})`,key:"s"+row+"_"+col}}
      case "shade":{const l=34+col*26;return{txt:shapes[row],
        style:`color:hsl(220,14%,${l}%)`,key:"h"+row+"_"+col}}
      case "rotate":{const d=col*40;return{txt:"▲",
        style:`transform:rotate(${d}deg)`,key:"r"+col}}
      case "shape":{const s=shapes[(row+col)%3];return{txt:s,style:"",key:"f"+s}}
      default:return{txt:"●",style:"",key:"x"};
    }
  };
  const grid=[];
  for(let r=0;r<3;r++)for(let c=0;c<3;c++)grid.push(cell(r,c));
  const answer=grid[8];
  const optKeys=new Set([answer.key]),options=[answer];
  let guard=0;
  while(options.length<4&&guard++<80){
    const cand=cell(ri(0,2),ri(0,2));
    if(!optKeys.has(cand.key)){optKeys.add(cand.key);options.push(cand)}
  }
  while(options.length<4)options.push({txt:"✦",style:"",key:"pad"+options.length});
  return{grid,options:shuffle(options),answerKey:answer.key,rule};
}
GAME_FN.matrix=()=>{
  const rounds=5+Math.ceil(G.level/2);
  let round=0,correct=0,score=0;
  hud([{txt:t("round")+" 1/"+rounds,id:"hudRound"},{txt:"◈ 0",id:"hudHits"}]);
  function playRound(){
    round++;setHud("hudRound",t("round")+" "+round+"/"+rounds);
    const r=matrixRound(G.level);G.debugAnswer=r.answerKey;
    stage(`<div class="stageCard glass">
      <div class="bigPrompt">${t("matrixHint")}</div>
      <div class="matrix" dir="ltr">${r.grid.map((c,i)=>i===8
        ?`<div class="mCell glass missing">?</div>`
        :`<div class="mCell glass"><span class="shapeSpan" style="${c.style}">${c.txt}</span></div>`).join("")}
      </div>
      <div class="mOpts" dir="ltr">${r.options.map(o=>
        `<button class="mOpt glass" data-key="${o.key}" type="button">
          <span class="shapeSpan" style="${o.style}">${o.txt}</span></button>`).join("")}
      </div>
      <div class="feedback" id="fb"></div></div>`);
    stagger($(".matrix"),".mCell");stagger($(".mOpts"),".mOpt");
    let locked=false;
    $$(".mOpt").forEach(b=>b.onclick=()=>{
      if(locked||G.paused||G.finished)return;locked=true;
      const ok=b.dataset.key===r.answerKey;
      if(ok){correct++;score+=46;sndGood();buzz(18);burstAtEl(b,12);
        b.classList.add("right");rippleFrom(b)}
      else{sndBad();buzz(42);b.classList.add("wrong","shake");
        $$(".mOpt").forEach(x=>{if(x.dataset.key===r.answerKey)x.classList.add("right")})}
      setHud("hudHits","◈ "+correct,true);
      const ruleKey={count:"ruleCount",size:"ruleSize",shade:"ruleShade",
        rotate:"ruleRotate",shape:"ruleShape"}[r.rule];
      $("#fb").textContent=t("whyRule")+": "+t(ruleKey);
      after(1500,()=>{
        if(round<rounds)playRound();
        else finishGame({score,acc:correct/rounds*100,correct,total:rounds})});
    });
  }
  playRound();
};
/* --- 11 Logic & mental math --- */
function logicQuestion(level){
  const type=sample(["seq","seq","math","math","chain","true"],1)[0];
  const mkOpts=ans=>{
    const set=new Set([ans]);let g=0;
    while(set.size<4&&g++<60){const d=sample([-10,-5,-3,-2,-1,1,2,3,5,10],1)[0];
      if(ans+d!==ans)set.add(ans+d)}
    return shuffle([...set]);
  };
  if(type==="seq"){
    const kind=sample(["add","mul","add2","fib","square"],1)[0];
    let seq=[],ans=0;
    if(kind==="add"){const a=ri(2,30),d=ri(2,4+level);seq=[a,a+d,a+2*d,a+3*d];ans=a+4*d}
    else if(kind==="mul"){const a=ri(2,6),m=ri(2,3);seq=[a,a*m,a*m*m,a*m*m*m];ans=a*m*m*m*m}
    else if(kind==="add2"){const a=ri(1,12);seq=[a];let d=ri(1,3);
      for(let i=0;i<4;i++){seq.push(seq[i]+d);d+=ri(1,2)}ans=seq.pop()}
    else if(kind==="fib"){const a=ri(1,5),b=ri(2,7);seq=[a,b,a+b,a+2*b];ans=2*a+3*b}
    else{const a=ri(2,4+Math.ceil(level/2));seq=[a*a,(a+1)**2,(a+2)**2,(a+3)**2];ans=(a+4)**2}
    return{prompt:seq.join(" · ")+" · ?",label:"seqNext",ans,options:mkOpts(ans)};
  }
  if(type==="math"){
    const ops=level<=3?["+","−"]:["+","−","×"];
    const op=sample(ops,1)[0];let a,b,ans;
    if(op==="+"){a=ri(12,40+level*14);b=ri(9,60+level*10);ans=a+b}
    else if(op==="−"){a=ri(30,90+level*12);b=ri(7,a-5);ans=a-b}
    else{a=ri(3,6+level);b=ri(3,9);ans=a*b}
    return{prompt:`${a} ${op} ${b} = ?`,label:"mathQ",ans,options:mkOpts(ans)};
  }
  if(type==="chain"){
    let v=ri(4,20);const steps=[v];const n=2+(level>5?1:0);
    for(let i=0;i<n;i++){const op=sample(["+","−","×"],1)[0];
      const x=op==="×"?ri(2,3):ri(3,15);
      steps.push(op+" "+x);v=op==="+"?v+x:op==="−"?v-x:v*x}
    return{prompt:steps.join(" ")+" = ?",label:"mathQ",ans:v,options:mkOpts(v)};
  }
  const a=ri(6,30+level*6),b=ri(4,25),real=a+b;
  const shown=Math.random()<.5?real:real+sample([-3,-2,-1,1,2,3],1)[0];
  return{prompt:`${a} + ${b} = ${shown}`,label:"trueQ",ans:shown===real?1:0,
    options:[1,0],trueFalse:true};
}
GAME_FN.logic=()=>{
  const rounds=8+G.level;
  let round=0,correct=0,score=0,combo=0,start=Date.now();
  hud([{txt:t("round")+" 1/"+rounds,id:"hudRound"},{txt:"⚡ 0",id:"hudHits"},
       {txt:"🔥 x0",id:"hudCombo"}]);
  function playRound(){
    round++;setHud("hudRound",t("round")+" "+round+"/"+rounds);
    const q=logicQuestion(G.level);G.debugQ=q;
    stage(`<div class="stageCard glass">
      <div class="muted">${t("logicHint")}</div>
      <div class="bigPrompt" style="margin-top:10px">${t(q.label)}</div>
      <div class="digitShow" style="font-size:clamp(30px,9vw,46px)">${esc(q.prompt)}</div>
      <div class="optGrid" dir="ltr">${q.options.map(o=>
        `<button class="opt glass" data-v="${o}" type="button">${
          q.trueFalse?(o===1?t("isTrue"):t("isFalse")):o}</button>`).join("")}
      </div><div class="feedback" id="fb"></div></div>`);
    stagger($(".optGrid"),".opt");
    const t0=Date.now();let locked=false;
    $$(".optGrid .opt").forEach(b=>b.onclick=()=>{
      if(locked||G.paused||G.finished)return;locked=true;
      const ok=+b.dataset.v===q.ans,dt=(Date.now()-t0)/1000;
      if(ok){correct++;combo++;score+=Math.round(34+Math.max(0,20-dt*6))+combo*2;
        b.classList.add("right");sndGood();buzz(15);burstAtEl(b,10);rippleFrom(b)}
      else{combo=0;sndBad();buzz(42);b.classList.add("wrong","shake");
        $$(".optGrid .opt").forEach(x=>{if(+x.dataset.v===q.ans)x.classList.add("right")})}
      setHud("hudHits","⚡ "+correct);setHud("hudCombo","🔥 x"+combo,combo>=3);
      after(ok?560:1050,()=>{
        if(round<rounds)playRound();
        else finishGame({score,acc:correct/rounds*100,correct,total:rounds,
          sec:(Date.now()-start)/1000})});
    });
  }
  playRound();
};

/* --- 13 Golden Cup (reel DhIRUF7ODyT: 25 cups, 1 golden ball,
   6 difficulty tiers, pick the cup number before the reveal) ---
   Slot numbers are FIXED to positions (numbers moving with cups would
   make tracking trivial). Ball identity is tracked logically through
   every swap; reveal always matches the logical position. */
function cupConfig(level){
  const cups=[6,9,9,12,12,16,16,20,20,25][level-1];
  const cols=cups<=9?3:cups<=16?4:5;
  return {cups,cols,rows:Math.ceil(cups/cols),
    swaps:[5,7,9,11,13,16,19,23,27,34][level-1],
    dur:[620,560,520,480,440,400,360,320,285,240][level-1],
    simul:level>=7,tier:Math.ceil(level*6/10)};
}
function cupPlan(cups,cols,swaps,simul,rnd){
  rnd=rnd||Math.random;
  const at=Array.from({length:cups},(_,i)=>i); // at[slot]=cup id
  const dist=(a,b)=>Math.abs(a%cols-b%cols)+
    Math.abs(Math.floor(a/cols)-Math.floor(b/cols));
  const steps=[];let prevKey="";
  const pickPair=used=>{
    for(let tries=0;tries<24;tries++){
      const a=Math.floor(rnd()*cups);if(used.has(a))continue;
      const near=Array.from({length:cups},(_,i)=>i)
        .filter(i=>i!==a&&!used.has(i))
        .sort((x,y)=>dist(a,x)-dist(a,y)).slice(0,6);
      if(!near.length)continue;
      const b=near[Math.floor(rnd()*near.length)];
      const key=Math.min(a,b)+"-"+Math.max(a,b);
      if(key===prevKey&&tries<18)continue;
      return [a,b,key];
    }
    return null;
  };
  let done=0;
  while(done<swaps){
    const used=new Set(),step=[];
    const p1=pickPair(used);if(!p1)break;
    step.push([p1[0],p1[1]]);used.add(p1[0]);used.add(p1[1]);prevKey=p1[2];done++;
    if(simul&&done<swaps&&steps.length%2===1){
      const p2=pickPair(used);
      if(p2){step.push([p2[0],p2[1]]);prevKey=p2[2];done++}
    }
    step.forEach(([a,b])=>{[at[a],at[b]]=[at[b],at[a]]});
    steps.push(step);
  }
  return {steps,at};
}
GAME_FN.cups=()=>{
  const cfg=cupConfig(G.level),rounds=3;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let round=0,hits=0,score=0,combo=0;
  const tierTxt=G.level>=10?t("impossible"):t("cupsTier",{a:cfg.tier});
  function playRound(){
    round++;
    const ballCup=ri(0,cfg.cups-1);
    const cupAt=Array.from({length:cfg.cups},(_,i)=>i);
    const slotOf=Array.from({length:cfg.cups},(_,i)=>i);
    let phase="show",chosen=-1;
    G.debugPhase=phase;G.debugBallSlot=slotOf[ballCup];
    G.debugCups={cups:cfg.cups,swaps:cfg.swaps,level:G.level,tier:cfg.tier};
    hud([{txt:t("round")+" "+round+"/"+rounds,id:"hudRound"},
         {txt:"🏆 "+t("cupsCount",{n:cfg.cups})+" · "+tierTxt},
         {txt:"🎯 "+hits,id:"hudHits"}]);
    const cellW=100/cfg.cols,cellH=100/cfg.rows;
    stage(`<div class="stageCard glass">
      <div class="muted" style="margin-bottom:6px">${t("cupsHint")}</div>
      <div class="bigPrompt" id="cupPrompt" style="min-height:34px"></div>
      <div class="cupBoard" id="cupBoard" dir="ltr"
        style="aspect-ratio:${cfg.cols}/${cfg.rows}">
        <div class="goldBall" id="goldBall" style="width:${cellW}%;height:${cellH}%">
          <div class="goldBallIn"></div></div>
        ${Array.from({length:cfg.cups},(_,i)=>`
        <button class="cup" type="button" data-cup="${i}" data-slot="${i}"
          style="width:${cellW}%;height:${cellH}%">
          <span class="cupInner"><span class="cupRim"></span><span class="cupBody"></span></span>
        </button>`).join("")}
        ${Array.from({length:cfg.cups},(_,i)=>`
        <span class="slotNum" style="width:${cellW}%;height:${cellH}%;
          transform:translate(${(i%cfg.cols)*100}%,${Math.floor(i/cfg.cols)*100}%)">${i+1}</span>`).join("")}
      </div></div>`);
    const board=$("#cupBoard"),prompt=$("#cupPrompt"),ball=$("#goldBall");
    const cupEls=$$("#cupBoard .cup");
    const pos=slot=>[slot%cfg.cols,Math.floor(slot/cfg.cols)];
    const place=(el,col,row)=>{el.style.transform=
      `translate(${col*100}%,${row*100}%)`};
    cupEls.forEach((el,i)=>place(el,...pos(i)));
    const placeBall=()=>place(ball,...pos(slotOf[ballCup]));
    placeBall();
    const setPhase=p=>{phase=p;G.debugPhase=p};
    const promptTo=txt=>{prompt.textContent=txt};
    /* show: ball revealed under its cup, then cup lowers over it */
    promptTo(t("cupsWatch",{n:slotOf[ballCup]+1}));
    cupEls[ballCup].classList.add("lifted");
    after(1600,()=>{
      cupEls[ballCup].classList.remove("lifted");
      after(560,()=>{
        ball.classList.add("hiddenBall");
        setPhase("shuffle");promptTo(t("cupsShuffle"));
        shuffleCups();
      });
    });
    function shuffleCups(){
      const plan=cupPlan(cfg.cups,cfg.cols,cfg.swaps,cfg.simul);
      const speed=window.__NG7_SPEED__||1;
      const dur=cfg.dur*(reduced?1.55:1)/speed;
      let stepI=0,stepT=0,last=performance.now();
      const arcAmp=reduced?.1:.3;
      function frame(now){
        if(G.dead||G.finished||!document.body.contains(board))return;
        const dt=Math.min(64,now-last);last=now;
        if(G.paused){requestAnimationFrame(frame);return}
        stepT+=dt;
        const step=plan.steps[stepI];
        const f=clamp(stepT/dur,0,1);
        const e=f*f*f*(f*(f*6-15)+10); // smootherstep, no rebound
        const arc=Math.sin(Math.PI*f)*arcAmp;
        step.forEach(([sa,sb],pi)=>{
          const ca=cupAt[sa],cb=cupAt[sb];
          const [ax,ay]=pos(sa),[bx,by]=pos(sb);
          const dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1;
          const px=-dy/len*arc,py=dx/len*arc;
          const elA=cupEls[ca],elB=cupEls[cb];
          place(elA,ax+dx*e+px,ay+dy*e+py);
          place(elB,bx-dx*e-px,by-dy*e-py);
          const lift=Math.sin(Math.PI*f);
          elA.firstElementChild.style.transform=`scale(${1+.1*lift})`;
          elB.firstElementChild.style.transform=`scale(${1-.07*lift})`;
          elA.style.zIndex=5+pi;elB.style.zIndex=4;
        });
        if(f>=1){
          step.forEach(([sa,sb])=>{
            const ca=cupAt[sa],cb=cupAt[sb];
            cupAt[sa]=cb;cupAt[sb]=ca;slotOf[ca]=sb;slotOf[cb]=sa;
            cupEls[ca].dataset.slot=sb;cupEls[cb].dataset.slot=sa;
            place(cupEls[ca],...pos(sb));place(cupEls[cb],...pos(sa));
            cupEls[ca].firstElementChild.style.transform="";
            cupEls[cb].firstElementChild.style.transform="";
            cupEls[ca].style.zIndex="";cupEls[cb].style.zIndex="";
          });
          G.debugBallSlot=slotOf[ballCup];
          stepI++;stepT=0;
          if(stepI>=plan.steps.length){
            setPhase("pick");promptTo(t("cupsPick"));
            board.classList.add("picking");buzz(14);
            return;
          }
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    cupEls.forEach(el=>el.onclick=()=>{
      if(phase!=="pick"||G.paused||G.finished||chosen>=0)return;
      chosen=+el.dataset.slot;setPhase("reveal");
      board.classList.remove("picking");
      const ballSlot=slotOf[ballCup],ok=chosen===ballSlot;
      placeBall();ball.classList.remove("hiddenBall");
      el.classList.add("lifted");
      if(ok){
        hits++;combo++;score+=60+G.level*26+combo*15;
        promptTo(t("cupsFound"));sndGood();buzz([18,40,18]);
        ball.classList.add("glow");burstAtEl(el,20);
        setHud("hudHits","🎯 "+hits,true);
      }else{
        combo=0;promptTo(t("cupsMissed",{n:ballSlot+1}));
        sndBad();buzz(42);el.classList.add("wrongCup");
        after(520,()=>{cupEls[ballCup].classList.add("lifted");
          ball.classList.add("glow")});
      }
      after(ok?1250:1750,()=>{
        if(round<rounds)playRound();
        else finishGame({score,acc:hits/rounds*100,correct:hits,total:rounds,
          cupsLevel:G.level,
          detail:"🏆 "+hits+"/"+rounds+" · "+t("cupsCount",{n:cfg.cups})+" · "+tierTxt});
      });
    });
  }
  playRound();
};

/* --- 14 Count the Color (reel DhN3MXFxWtp, Sukun: among many balls
   focus on ONE color — count the purple, ignore the gray) ---
   Selective-attention counting: fixed set of drifting glass balls in
   an arena for a timed window, then they fade and you answer how
   many of the target color there were. Reveal chains through them. */
function countConfig(level){
  return {total:[14,18,22,26,30,34,38,42,46,52][level-1],
    speed:[42,54,66,78,90,102,114,128,142,158][level-1], // px/s
    observe:[9000,9000,8500,8500,8000,8000,7500,7500,7000,6500][level-1],
    otherColors:level<=3?0:level<=6?2:level<=8?3:4,
    nearShade:level>=7};
}
const COUNT_NEAR={red:"#e5737a",blue:"#6aa9f5",yellow:"#f7d354",
  purple:"#b07fe8",orange:"#f59a4a",pink:"#f28fc0"};
function countRoundGen(level,rnd){
  rnd=rnd||Math.random;
  const cfg=countConfig(level);
  const target=COLORS[Math.floor(rnd()*COLORS.length)];
  const minT=Math.max(3,Math.round(cfg.total*.22));
  const maxT=Math.round(cfg.total*.45);
  const targetCount=minT+Math.floor(rnd()*(maxT-minT+1));
  const others=shuffle(COLORS.filter(c=>c.id!==target.id))
    .slice(0,cfg.otherColors);
  const balls=[];
  for(let i=0;i<cfg.total;i++){
    if(i<targetCount)balls.push({colorId:target.id,isTarget:true});
    else if(others.length&&rnd()<.55){
      const c=others[Math.floor(rnd()*others.length)];
      balls.push({colorId:c.id,isTarget:false});
    }else if(cfg.nearShade&&rnd()<.4){
      balls.push({colorId:target.id+"-near",isTarget:false});
    }else balls.push({colorId:"gray",isTarget:false});
  }
  return {cfg,target,targetCount,balls:shuffle(balls)};
}
GAME_FN.count=()=>{
  const rounds=3,reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let round=0,hits=0,score=0,combo=0;
  const colorName=c=>c[S.settings.lang]||c.en;
  const hexOf=id=>id==="gray"?"#9aa2b5":id.endsWith("-near")?
    COUNT_NEAR[id.slice(0,-5)]:(COLORS.find(c=>c.id===id)||{}).hex||"#ccc";
  function playRound(){
    round++;
    const gen=countRoundGen(G.level);
    const {cfg,target,targetCount}=gen;
    let phase="watch",answered=false;
    G.debugPhase=phase;G.debugCount=targetCount;G.debugColor=target.id;
    hud([{txt:t("round")+" "+round+"/"+rounds,id:"hudRound"},
         {txt:"🎨 "+colorName(target),cls:"combo"},
         {txt:"🎯 "+hits,id:"hudHits"}]);
    stage(`<div class="stageCard glass">
      <div class="muted" style="margin-bottom:6px">${t("countHint")}</div>
      <div class="bigPrompt" id="countPrompt" style="min-height:34px"></div>
      <div class="timerBar"><div class="timerFill" id="tFill" style="width:100%"></div></div>
      <div class="ballArena" id="ballArena" dir="ltr"></div>
      <div id="countOpts"></div>
    </div>`);
    const arena=$("#ballArena"),prompt=$("#countPrompt");
    prompt.innerHTML=`${esc(t("countWatch",{color:colorName(target)}))}
      <span class="colorDot" style="background:${target.hex}"></span>`;
    const W=arena.clientWidth||340,H=arena.clientHeight||360;
    const speedScale=(reduced?.45:1)*(window.__NG7_SPEED__||1);
    const balls=gen.balls.map((b,i)=>{
      const el=document.createElement("div");
      el.className="driftBall"+(b.isTarget?" isTarget":"");
      const r=13+Math.random()*7; // radius px
      el.style.width=el.style.height=(r*2)+"px";
      el.style.background=`radial-gradient(circle at 34% 28%,
        rgba(255,255,255,.92),${hexOf(b.colorId)} 42%,rgba(0,0,0,.42) 115%)`;
      el.innerHTML=`<span class="ballNum"></span>`;
      arena.appendChild(el);
      const ang=Math.random()*Math.PI*2;
      const sp=cfg.speed*(0.75+Math.random()*.5)*speedScale;
      return {...b,el,r,
        x:r+Math.random()*(W-2*r),y:r+Math.random()*(H-2*r),
        vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp};
    });
    const draw=()=>balls.forEach(b=>{b.el.style.transform=
      `translate(${b.x-b.r}px,${b.y-b.r}px)`});
    draw();
    let last=performance.now(),elapsed=0;
    const observeMs=cfg.observe/(window.__NG7_SPEED__||1);
    function frame(now){
      if(G.dead||G.finished||!document.body.contains(arena))return;
      const dtMs=Math.min(50,now-last);last=now;
      if(G.paused){requestAnimationFrame(frame);return}
      const dt=dtMs/1000;
      if(phase==="watch"){
        elapsed+=dtMs;
        const f=$("#tFill");
        if(f)f.style.width=clamp(100-elapsed/observeMs*100,0,100)+"%";
        for(const b of balls){
          b.x+=b.vx*dt;b.y+=b.vy*dt;
          if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)}
          if(b.x>W-b.r){b.x=W-b.r;b.vx=-Math.abs(b.vx)}
          if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)}
          if(b.y>H-b.r){b.y=H-b.r;b.vy=-Math.abs(b.vy)}
        }
        /* gentle elastic separation: balls never merge into one blob,
           so the count stays humanly readable */
        for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){
          const a=balls[i],b=balls[j];
          let dx=b.x-a.x,dy=b.y-a.y;
          const min=a.r+b.r,d2=dx*dx+dy*dy;
          if(d2>0&&d2<min*min){
            const d=Math.sqrt(d2),push=(min-d)/2;dx/=d;dy/=d;
            a.x-=dx*push;a.y-=dy*push;b.x+=dx*push;b.y+=dy*push;
            const rvx=b.vx-a.vx,rvy=b.vy-a.vy,dot=rvx*dx+rvy*dy;
            if(dot<0){a.vx+=dot*dx;a.vy+=dot*dy;b.vx-=dot*dx;b.vy-=dot*dy}
          }
        }
        draw();
        if(elapsed>=observeMs){askCount();return}
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    function askCount(){
      phase="answer";G.debugPhase=phase;
      arena.classList.add("faded");
      prompt.innerHTML=`${esc(t("countHowMany",{color:colorName(target)}))}
        <span class="colorDot" style="background:${target.hex}"></span>`;
      const opts=new Set([targetCount]);
      while(opts.size<4){
        const d=targetCount+ri(-4,4);
        if(d>=1&&d<=cfg.total)opts.add(d);
      }
      $("#countOpts").innerHTML=`<div class="optGrid" id="opts">
        ${shuffle([...opts]).map(n=>
          `<button class="opt glass" data-v="${n}" type="button">${n}</button>`).join("")}
      </div>`;
      stagger($("#opts"),".opt");
      $$("#opts .opt").forEach(btn=>btn.onclick=()=>{
        if(answered||G.paused||G.finished)return;answered=true;
        phase="reveal";G.debugPhase=phase;
        const ok=+btn.dataset.v===targetCount;
        btn.classList.add(ok?"right":"wrong");
        $$("#opts .opt").forEach(x=>{
          if(+x.dataset.v===targetCount)x.classList.add("right")});
        arena.classList.remove("faded");arena.classList.add("revealed");
        /* chain through target balls in sequence, numbering them */
        let n=0;
        balls.forEach(b=>{
          if(b.isTarget){n++;const num=n;
            setTimeout(()=>{b.el.classList.add("counted");
              b.el.querySelector(".ballNum").textContent=num},
              reduced?0:num*95);
          }else b.el.classList.add("dimmed");
        });
        if(ok){hits++;combo++;score+=55+G.level*24+combo*14;
          prompt.textContent=t("correct")+" "+t("countAnswer",{n:targetCount});
          sndGood();buzz([18,40,18]);burstAtEl(arena,18);
          setHud("hudHits","🎯 "+hits,true);
        }else{combo=0;
          prompt.textContent=t("wrong")+" — "+t("countAnswer",{n:targetCount});
          sndBad();buzz(42)}
        after(1900,()=>{
          if(round<rounds)playRound();
          else finishGame({score,acc:hits/rounds*100,correct:hits,total:rounds,
            detail:"🎨 "+hits+"/"+rounds+" · "+colorName(target)});
        });
      });
    }
  }
  playRound();
};

/* --- 15 Spaced deck + memory palace --- */
function gradeCard(card,grade){
  const day=864e5;let days;
  if(grade==="forgot"){card.step=0;days=0}
  else if(grade==="hard"){card.step=Math.max(0,card.step);days=Math.max(1,INTERVALS[card.step])}
  else if(grade==="good"){card.step=clamp(Math.max(1,card.step+1),1,6);days=INTERVALS[card.step]}
  else{card.step=clamp(Math.max(2,card.step+2),2,6);days=INTERVALS[card.step]}
  card.due=Date.now()+days*day;card.reviews=(card.reviews||0)+1;
  return days;
}
GAME_FN.deck=()=>{
  if(G.mode==="loci")return lociGame();
  if(!G.session&&!G.mode){
    const due=dueDeck().length;
    hud([{txt:"♾️ "+due+" "+t("dueReviews")}]);
    stage(`<div class="stageCard glass">
      <div style="font-size:46px">♾️</div>
      <div class="bigPrompt">${t("g_deck")}</div>
      <div class="muted" style="margin-bottom:18px">${t("g_deck_d")}</div>
      <button class="bigBtn glass" id="btnReviews" type="button">▶ ${t("reviewNow")} (${due})</button>
      <div class="btnRow"><button class="mini glass" id="btnLoci" type="button">🏛️ ${t("lociTitle")}</button></div>
    </div>`);
    $("#btnReviews").onclick=()=>{G.mode="reviews";deckReviews()};
    $("#btnLoci").onclick=()=>lociGame();
    return;
  }
  deckReviews();
};
function deckReviews(){
  if(dueDeck().length<4)seedDeck(4-dueDeck().length);
  let queue=dueDeck().sort((a,b)=>a.step-b.step).slice(0,8);
  if(!queue.length)return lociGame();
  const learnQueue=queue.filter(c=>c.step<0);
  let score=0,graded=0,goodGrades=0;const requeued=new Set();
  hud([{txt:"♾️ 0/"+queue.length,id:"hudDeck"}]);
  function learnStep(i){
    if(i>=learnQueue.length)return reviewStep(0);
    const card=learnQueue[i],txt=cardText(card);
    const rooms=ROOMS[S.settings.lang]||ROOMS.ar;
    stage(`<div class="stageCard glass">
      <div class="muted">${t("deckLearn")}</div>
      <div class="lociRoom" style="margin-top:14px">🏛️ ${esc(rooms[i%rooms.length])}</div>
      <div class="deckCue" dir="auto">${esc(txt.cue)}</div>
      <div class="deckAns" dir="auto">= ${esc(txt.ans)}</div>
      <button class="bigBtn glass" id="btnLearnNext" type="button">${t("next")} ▶</button>
    </div>`);
    $("#btnLearnNext").onclick=()=>{buzz(10);learnStep(i+1)};
  }
  queue=shuffle(queue);
  function reviewStep(i){
    if(i>=queue.length){
      saveNow();
      const acc=graded?goodGrades/graded*100:100;
      return finishGame({score,acc,correct:goodGrades,total:graded,
        detail:t("deckDone")+" ♾️"});
    }
    const card=queue[i],txt=cardText(card);
    setHud("hudDeck","♾️ "+i+"/"+queue.length);
    stage(`<div class="stageCard glass">
      <div class="muted">${t("deckRecall")}</div>
      <div class="deckCue" dir="auto">${esc(txt.cue)}</div>
      <div id="ansBox" style="min-height:64px"></div>
      <button class="bigBtn glass" id="btnReveal" type="button">👁 ${t("reveal")}</button>
    </div>`);
    $("#btnReveal").onclick=()=>{
      buzz(10);
      $("#ansBox").innerHTML=`<div class="deckAns" dir="auto">= ${esc(txt.ans)}</div>`;
      $("#btnReveal").outerHTML=`<div class="gradeRow">
        <button class="grade glass" data-g="forgot" type="button">✕ ${t("gradeForgot")}</button>
        <button class="grade glass" data-g="hard" type="button">${t("gradeHard")}</button>
        <button class="grade glass" data-g="good" type="button">✓ ${t("gradeGood")}</button>
        <button class="grade glass" data-g="easy" type="button">★ ${t("gradeEasy")}</button></div>`;
      stagger($(".gradeRow"),".grade");
      $$(".gradeRow .grade").forEach(b=>b.onclick=()=>{
        if(G.paused||G.finished)return;
        const g=b.dataset.g;graded++;S.reviews++;
        if(g==="good"||g==="easy"){goodGrades++;score+=g==="easy"?44:34;sndGood();burstAtEl(b,9)}
        else if(g==="hard"){score+=16;tone(520,.1,.035)}
        else{sndBad();buzz(30)}
        const days=gradeCard(card,g);
        if(g==="forgot"&&!requeued.has(card.id)){
          requeued.add(card.id);queue.push(card); // delayed recall again this session
        }else if(g==="forgot"){card.due=Date.now()+864e5}
        saveNow();
        toast(days===0?t("dueToday"):t("nextReview",{n:days}));
        after(420,()=>reviewStep(i+1));
      });
    };
  }
  learnStep(0);
}
function lociGame(){
  const count=clamp(4+Math.ceil(G.level/2),5,8);
  const bank=WORDS[S.settings.lang]||WORDS.ar;
  const words=sample(bank,count),rooms=ROOMS[S.settings.lang]||ROOMS.ar;G.debugWords=words;
  hud([{txt:"🏛️ "+count},{txt:t("memorize"),id:"hudPhase"}]);
  stage(`<div class="stageCard glass">
    <div class="bigPrompt">${t("lociTitle")}</div>
    <div class="muted" style="margin-bottom:14px">${t("lociHint")}</div>
    <div class="resultRows">${words.map((w,i)=>`<div class="histRow">
      <span class="lociRoom">${i+1}. ${esc(rooms[i%rooms.length])}</span>
      <b style="font-size:17px">${esc(w)}</b></div>`).join("")}</div>
    <div class="timerBar"><div class="timerFill" id="tFill" style="width:100%"></div></div>
    <button class="bigBtn glass" id="btnLociGo" type="button">${t("recallNow")} ▶</button>
  </div>`);
  const showMs=6000+count*1600,t0=Date.now();let gone=false;
  every(80,()=>{const f=$("#tFill");if(f)f.style.width=
    clamp(100-(Date.now()-t0)/showMs*100,0,100)+"%"});
  const go=()=>{if(gone)return;gone=true;
    const opts=shuffle([...words,...sample(bank.filter(w=>!words.includes(w)),3)]);
    let idx=0,mistakes=0;
    setHud("hudPhase",t("recallNow"));
    stage(`<div class="stageCard glass">
      <div class="bigPrompt">${t("lociRecall")}</div>
      <div class="lociRoom" id="roomEcho" style="margin-bottom:12px">1. ${esc(rooms[0])}</div>
      <div class="wordList" id="opts">${opts.map(w=>
        `<button class="wordChip glass" data-w="${esc(w)}" type="button">${esc(w)}</button>`).join("")}</div>
    </div>`);
    stagger($("#opts"),".wordChip");
    $$("#opts .wordChip").forEach(ch=>ch.onclick=()=>{
      if(G.paused||G.finished||ch.classList.contains("picked"))return;
      if(ch.dataset.w===words[idx]){ch.classList.add("picked");idx++;sndGood();buzz(12);
        rippleFrom(ch);burstAtEl(ch,7);
        if(idx<count)$("#roomEcho").textContent=(idx+1)+". "+rooms[idx%rooms.length];
        else after(450,()=>finishGame({score:count*38-mistakes*16,
          acc:clamp(100-mistakes*14,30,100),correct:count,total:count+mistakes}));
      }else{mistakes++;sndBad();buzz(35);ch.classList.add("wrong","shake");
        setTimeout(()=>ch.classList.remove("wrong"),450)}
    });
  };
  $("#btnLociGo").onclick=go;
  after(showMs,go);
}

/* ================= init ================= */
load();
applyLang();
initStars();
if(S.settings.stars>0)starsOn();
showView("home");
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  navigator.serviceWorker.register("sw.js").catch(()=>{});
}
window.__NG7MIND_TEST__={
  state:()=>S,I18N,GAMES,INTERVALS,startGame,startDaily,buildPlaylist,logicQuestion,matrixRound,oddRound,
  gradeCard,finishGame,showView,cupConfig,cupPlan,countConfig,countRoundGen,
  setSetting:(k,v)=>{S.settings[k]=v;saveNow();applyLang()},
  game:()=>G
};
