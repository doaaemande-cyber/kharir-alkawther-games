
/* Kharir Alkawther Academy - Games App */

const $ = id => document.getElementById(id);

let lang = localStorage.getItem("ka_lang") || "ar";
let points = Number(localStorage.getItem("ka_points") || 0);
let played = Number(localStorage.getItem("ka_played") || 0);
let currentDepartment = "";
let currentGame = "";
let questions = [];
let questionIndex = 0;
let correctCount = 0;
let answered = false;

const departments = [
  {id:"quran",icon:"📖",ar:"القرآن الكريم وعلوم التجويد",en:"Quran and Tajweed"},
  {id:"arabic",icon:"🔤",ar:"اللغة العربية",en:"Arabic Language"},
  {id:"islamic",icon:"🌙",ar:"العلوم الشرعية",en:"Islamic Studies"},
  {id:"languages",icon:"🌍",ar:"اللغات والترجمة",en:"Languages and Translation"},
  {id:"curricula",icon:"🎓",ar:"المناهج الدراسية",en:"School Curricula"}
];

const games = {
  quran:[
    ["noon","أحكام النون الساكنة والتنوين","Noon Sakinah Rules"],
    ["meem","أحكام الميم الساكنة","Meem Sakinah Rules"],
    ["madd","أحكام المدود","Madd Rules"],
    ["qalqalah","لعبة القلقلة","Qalqalah Game"],
    ["tajweed","اختبار التجويد الشامل","Tajweed Quiz"]
  ],
  arabic:[
    ["grammar","تحدي النحو","Grammar Challenge"],
    ["words","معاني الكلمات","Word Meanings"]
  ],
  islamic:[
    ["belief","معلومات في العقيدة","Islamic Beliefs"],
    ["worship","فقه العبادات","Islamic Worship"]
  ],
  languages:[
    ["english","مفردات اللغة الإنجليزية","English Vocabulary"],
    ["translation","تحدي الترجمة","Translation Challenge"]
  ],
  curricula:[
    ["general","معلومات عامة","General Knowledge"],
    ["math","تحدي الحساب","Math Challenge"]
  ]
};

function Q(ar,correct,wrong,en,correctEn,wrongEn){
  return {ar,correct,wrong,en,correctEn,wrongEn};
}

const bank = {
  noon:[
    Q("ما حروف الإظهار الحلقي؟","ء هـ ع ح غ خ",["ي ر م ل و ن","ب م","ق ط ب ج د"],"What are the throat letters of Izhar?","ء هـ ع ح غ خ",["Y R M L W N","B M","Q T B J D"]),
    Q("ما حكم النون الساكنة قبل الباء؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule before Baa?","Iqlab",["Izhar","Idgham","Ikhfa"])
  ],
  meem:[
    Q("ما حكم الميم الساكنة قبل الباء؟","الإخفاء الشفوي",["الإظهار الشفوي","الإدغام الشفوي","الإقلاب"],"What is the rule before Baa?","Ikhfa Shafawi",["Izhar Shafawi","Idgham Shafawi","Iqlab"]),
    Q("ما حكم الميم الساكنة قبل الميم؟","الإدغام الشفوي",["الإظهار الشفوي","الإخفاء الشفوي","الإظهار الحلقي"],"What is the rule before Meem?","Idgham Shafawi",["Izhar Shafawi","Ikhfa Shafawi","Izhar Halqi"])
  ],
  madd:[
    Q("كم مقدار المد الطبيعي؟","حركتان",["أربع حركات","ست حركات","حركة واحدة"],"How long is natural Madd?","Two counts",["Four counts","Six counts","One count"]),
    Q("ما حروف المد؟","الألف والواو والياء",["الباء والتاء والثاء","اللام والراء والنون","الجيم والحاء والخاء"],"What are the Madd letters?","Alif, Waw and Ya",["Baa, Taa and Thaa","Lam, Raa and Noon","Jeem, Haa and Khaa"])
  ],
  qalqalah:[
    Q("ما حروف القلقلة؟","ق ط ب ج د",["ء هـ ع ح غ خ","ي ر م ل و ن","س ش ص ض"],"What are the Qalqalah letters?","Q T B J D",["ء هـ ع ح غ خ","Y R M L W N","S SH SAD DAD"]),
    Q("كم عدد حروف القلقلة؟","خمسة",["ثلاثة","ستة","سبعة"],"How many Qalqalah letters are there?","Five",["Three","Six","Seven"])
  ],
  tajweed:[
    Q("ما حروف القلقلة؟","ق ط ب ج د",["ء هـ ع ح غ خ","ي ر م ل و ن","س ش ص ض"],"What are the Qalqalah letters?","Q T B J D",["ء هـ ع ح غ خ","Y R M L W N","S SH SAD DAD"]),
    Q("كم مقدار المد الطبيعي؟","حركتان",["أربع حركات","ست حركات","حركة واحدة"],"How long is natural Madd?","Two counts",["Four counts","Six counts","One count"])
  ],
  grammar:[
    Q("ما نوع كلمة يكتب؟","فعل مضارع",["اسم","فعل ماض","حرف"],"What type of word is Yaktubu?","Present verb",["Noun","Past verb","Particle"]),
    Q("ما علامة رفع المبتدأ المفرد؟","الضمة",["الفتحة","الكسرة","السكون"],"What is the usual sign of a singular subject?","Dammah",["Fathah","Kasrah","Sukoon"])
  ],
  words:[
    Q("ما جمع كلمة كتاب؟","كتب",["كاتبون","مكتبات","كتابات"],"What is the plural of Kitab?","Kutub",["Katiboon","Maktabat","Kitabat"]),
    Q("ما مضاد كلمة قريب؟","بعيد",["سريع","جميل","كبير"],"What is the opposite of near?","Far",["Fast","Beautiful","Big"])
  ],
  belief:[
    Q("كم عدد أركان الإيمان؟","ستة",["خمسة","أربعة","سبعة"],"How many pillars of faith are there?","Six",["Five","Four","Seven"]),
    Q("من خاتم الأنبياء؟","محمد صلى الله عليه وسلم",["موسى عليه السلام","عيسى عليه السلام","إبراهيم عليه السلام"],"Who is the final prophet?","Muhammad",["Musa","Isa","Ibrahim"])
  ],
  worship:[
    Q("كم عدد الصلوات المفروضة؟","خمس صلوات",["ثلاث صلوات","أربع صلوات","ست صلوات"],"How many obligatory prayers are there?","Five",["Three","Four","Six"]),
    Q("ما العبادة التي تكون في رمضان؟","الصيام",["الحج","الأضحية","الزكاة فقط"],"Which act of worship is observed in Ramadan?","Fasting",["Hajj","Sacrifice","Zakat only"])
  ],
  english:[
    Q("ما معنى كلمة Book؟","كتاب",["قلم","مدرسة","باب"],"What does Book mean?","كتاب",["قلم","مدرسة","باب"]),
    Q("ما معنى كلمة Teacher؟","معلم",["طالب","طبيب","مهندس"],"What does Teacher mean?","معلم",["طالب","طبيب","مهندس"])
  ],
  translation:[
    Q("ما ترجمة Water؟","ماء",["هواء","نار","تراب"],"Translate Water.","ماء",["هواء","نار","تراب"]),
    Q("ما ترجمة School؟","مدرسة",["مستشفى","مكتبة","منزل"],"Translate School.","مدرسة",["مستشفى","مكتبة","منزل"])
  ],
  general:[
    Q("كم عدد أيام الأسبوع؟","سبعة أيام",["خمسة أيام","ستة أيام","ثمانية أيام"],"How many days are in a week?","Seven",["Five","Six","Eight"]),
    Q("ما عاصمة مصر؟","القاهرة",["الإسكندرية","الأقصر","أسوان"],"What is the capital of Egypt?","Cairo",["Alexandria","Luxor","Aswan"])
  ],
  math:[
    Q("ما ناتج 5 + 3؟","8",["6","7","9"],"What is 5 + 3?","8",["6","7","9"]),
    Q("ما ناتج 10 - 4؟","6",["5","7","8"],"What is 10 - 4?","6",["5","7","8"])
  ]
};

function save(){
  localStorage.setItem("ka_points",points);
  localStorage.setItem("ka_played",played);
  localStorage.setItem("ka_lang",lang);
  updateStats();
}

function updateStats(){
  if($("score")) $("score").textContent=points;
  if($("played")) $("played").textContent=played;
  if($("year")) $("year").textContent=new Date().getFullYear();
}

function shuffle(arr){
  return [...arr].sort(()=>Math.random()-0.5);
}

function renderDepartments(){
  const grid=$("departmentGrid");
  if(!grid) return;

  grid.innerHTML="";
  departments.forEach(d=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="department";
    b.innerHTML=`<span class="dept-icon">${d.icon}</span><span>${d[lang]}</span>`;
    b.addEventListener("click",()=>startDepartment(d.id));
    grid.appendChild(b);
  });

  const area=$("gameArea");
  const section=$("departments");
  if(area) area.classList.add("hidden");
  if(section) section.classList.remove("hidden");

  updateStats();
}

function startDepartment(id){
  currentDepartment=id;
  const section=$("departments");
  const area=$("gameArea");
  if(section) section.classList.add("hidden");
  if(!area) return;
  area.classList.remove("hidden");
  renderGameMenu();
}

function renderGameMenu(){
  const area=$("gameArea");
  if(!area) return;

  const list=games[currentDepartment] || [];
  const title=departments.find(d=>d.id===currentDepartment);
  area.innerHTML=`
    <div class="game-card">
      <button class="back" id="backDepartments" type="button">${lang==="ar"?"العودة إلى الأقسام":"Back to Departments"}</button>
      <h2>${title ? title[lang] : ""}</h2>
      <p>${lang==="ar"?"اختاري لعبة للبدء":"Choose a game to begin"}</p>
      <div class="department-grid" id="gameList"></div>
    </div>`;

  $("backDepartments").onclick=renderDepartments;
  const gameList=$("gameList");

  list.forEach(g=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="department";
    b.innerHTML=`<span class="dept-icon">🎮</span><span>${g[lang==="ar"?1:2]}</span>`;
    b.onclick=()=>startQuiz(g[0]);
    gameList.appendChild(b);
  });
}

function startQuiz(id){
  currentGame=id;
  questions=bank[id] || [];
  if(id==="tajweed"){
    questions=[...bank.noon,...bank.meem,...bank.madd,...bank.qalqalah];
  }
  questions=shuffle(questions);
  questionIndex=0;
  correctCount=0;
  renderQuestion();
}

function renderQuestion(){
  const area=$("gameArea");
  if(!area) return;

  const q=questions[questionIndex];
  if(!q){showResult();return;}
  answered=false;

  const isAr=lang==="ar";
  const correct=isAr?q.correct:q.correctEn;
  const options=shuffle(isAr?[q.correct,...q.wrong]:[q.correctEn,...q.wrongEn]);

  area.innerHTML=`
    <div class="game-card">
      <button class="back" id="backMenu" type="button">${isAr?"العودة إلى الألعاب":"Back to Games"}</button>
      <h2>${games[currentDepartment].find(g=>g[0]===currentGame)?.[isAr?1:2] || ""}</h2>
      <p class="question-number">${isAr?"السؤال":"Question"} ${questionIndex+1} ${isAr?"من":"of"} ${questions.length}</p>
      <div class="question" id="questionText"></div>
      <div class="answers" id="answers"></div>
      <div class="feedback" id="feedback"></div>
      <button class="primary hidden" id="nextBtn" type="button">${questionIndex===questions.length-1?(isAr?"عرض النتيجة":"Show Result"):(isAr?"السؤال التالي":"Next Question")}</button>
    </div>`;

  $("backMenu").onclick=renderGameMenu;
  $("questionText").textContent=isAr?q.ar:q.en;

  options.forEach(option=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="answer";
    b.textContent=option;
    b.onclick=()=>{
      if(answered) return;
      answered=true;
      const all=document.querySelectorAll(".answer");
      all.forEach(a=>{
        a.disabled=true;
        if(a.textContent===correct) a.classList.add("correct");
      });
      if(option===correct){
        correctCount++;
        points+=10;
        $("feedback").textContent=isAr?"إجابة صحيحة! أحسنت!":"Correct answer! Well done!";
      }else{
        $("feedback").textContent=(isAr?"الإجابة الصحيحة: ":"Correct answer: ")+correct;
        b.classList.add("wrong");
      }
      save();
      $("nextBtn").classList.remove("hidden");
    };
    $("answers").appendChild(b);
  });

  $("nextBtn").onclick=()=>{
    questionIndex++;
    if(questionIndex>=questions.length) showResult();
    else renderQuestion();
  };
}

function showResult(){
  const area=$("gameArea");
  if(!area) return;
  played++;
  save();

  const percent=Math.round(correctCount/questions.length*100);
  const message=percent>=80
    ?(lang==="ar"?"ممتاز! أحسنت!":"Excellent!")
    :(lang==="ar"?"أحسنت، واصلي التعلم!":"Good work! Keep learning!");

  area.innerHTML=`
    <div class="game-card">
      <h2>${lang==="ar"?"انتهت اللعبة!":"Game completed!"}</h2>
      <h3>${message}</h3>
      <p>${lang==="ar"?"إجاباتك الصحيحة":"Correct answers"}: ${correctCount} / ${questions.length}</p>
      <p>${lang==="ar"?"النسبة":"Score"}: ${percent}%</p>
      <button class="primary" id="retryBtn" type="button">${lang==="ar"?"العب مرة أخرى":"Play Again"}</button>
      <button class="back" id="menuBtn" type="button">${lang==="ar"?"العودة إلى الألعاب":"Back to Games"}</button>
      <button class="back" id="homeBtn" type="button">${lang==="ar"?"الأقسام الرئيسية":"Departments"}</button>
    </div>`;

  $("retryBtn").onclick=()=>startQuiz(currentGame);
  $("menuBtn").onclick=renderGameMenu;
  $("homeBtn").onclick=renderDepartments;
}

function setLanguage(){
  lang=lang==="ar"?"en":"ar";
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  const btn=$("langBtn");
  if(btn) btn.textContent=lang==="ar"?"English":"العربية";
  save();
  renderDepartments();
}

function startApp(){
  const btn=$("langBtn");
  if(btn) btn.onclick=setLanguage;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  if(btn) btn.textContent=lang==="ar"?"English":"العربية";
  renderDepartments();
}

if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",startApp);
}else{
  startApp();
}
