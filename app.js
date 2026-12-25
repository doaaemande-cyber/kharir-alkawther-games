
const $ = id => document.getElementById(id);

let lang = localStorage.getItem("ka_lang") || "ar";
let points = Number(localStorage.getItem("ka_points") || 0);
let played = Number(localStorage.getItem("ka_played") || 0);
let department = "";
let game = "";
let questions = [];
let index = 0;
let score = 0;
let answered = false;

const sections = [
  {id:"quran",icon:"📖",ar:"القرآن الكريم وعلوم التجويد",en:"Quran and Tajweed"},
  {id:"arabic",icon:"🔤",ar:"اللغة العربية",en:"Arabic Language"},
  {id:"islamic",icon:"🌙",ar:"العلوم الشرعية",en:"Islamic Studies"},
  {id:"languages",icon:"🌍",ar:"اللغات والترجمة",en:"Languages and Translation"},
  {id:"curricula",icon:"🎓",ar:"المناهج الدراسية",en:"School Curricula"}
];

const games = {
  quran:[["noon","أحكام النون الساكنة","Noon Sakinah Rules"],["meem","أحكام الميم الساكنة","Meem Sakinah Rules"],["madd","أحكام المدود","Madd Rules"],["qalqalah","القلقلة","Qalqalah"],["tajweed","اختبار التجويد الشامل","Tajweed Quiz"]],
  arabic:[["grammar","تحدي النحو","Grammar Challenge"],["words","معاني الكلمات","Word Meanings"]],
  islamic:[["belief","العقيدة","Islamic Beliefs"],["worship","العبادات","Worship"]],
  languages:[["english","مفردات الإنجليزية","English Vocabulary"],["translation","تحدي الترجمة","Translation Challenge"]],
  curricula:[["math","تحدي الحساب","Math Challenge"],["general","معلومات عامة","General Knowledge"]]
};

function q(ar,correct,wrong,en,correctEn,wrongEn){
  return {ar,correct,wrong,en,correctEn,wrongEn};
}

const bank = {
  noon:[
    q("ما حروف الإظهار الحلقي؟","ء هـ ع ح غ خ",["ي ر م ل و ن","ب م","ق ط ب ج د"],"What are the throat letters of Izhar?","ء هـ ع ح غ خ",["Y R M L W N","B M","Q T B J D"]),
    q("ما حكم النون الساكنة قبل الباء؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule before Baa?","Iqlab",["Izhar","Idgham","Ikhfa"])
  ],
  meem:[
    q("ما حكم الميم الساكنة قبل الباء؟","الإخفاء الشفوي",["الإظهار الشفوي","الإدغام الشفوي","الإقلاب"],"What is the rule before Baa?","Ikhfa Shafawi",["Izhar Shafawi","Idgham Shafawi","Iqlab"]),
    q("ما حكم الميم الساكنة قبل الميم؟","الإدغام الشفوي",["الإظهار الشفوي","الإخفاء الشفوي","الإظهار الحلقي"],"What is the rule before Meem?","Idgham Shafawi",["Izhar Shafawi","Ikhfa Shafawi","Izhar Halqi"])
  ],
  madd:[
    q("كم مقدار المد الطبيعي؟","حركتان",["أربع حركات","ست حركات","حركة واحدة"],"How long is natural Madd?","Two counts",["Four counts","Six counts","One count"]),
    q("ما حروف المد؟","الألف والواو والياء",["الباء والتاء والثاء","اللام والراء والنون","الجيم والحاء والخاء"],"What are the Madd letters?","Alif, Waw and Ya",["Baa, Taa and Thaa","Lam, Raa and Noon","Jeem, Haa and Khaa"])
  ],
  qalqalah:[
    q("ما حروف القلقلة؟","ق ط ب ج د",["ء هـ ع ح غ خ","ي ر م ل و ن","س ش ص ض"],"What are the Qalqalah letters?","Q T B J D",["ء هـ ع ح غ خ","Y R M L W N","S SH SAD DAD"]),
    q("متى تظهر القلقلة؟","عند سكون حرف من حروف القلقلة",["عند فتح الحرف","عند كسره فقط","عند ضمه فقط"],"When does Qalqalah occur?","When a Qalqalah letter is sakin",["When opened","When kasrah","When dammah"])
  ],
  grammar:[
    q("ما نوع كلمة يكتب؟","فعل مضارع",["اسم","فعل ماض","حرف"],"What type of word is Yaktubu?","Present verb",["Noun","Past verb","Particle"]),
    q("ما علامة رفع المبتدأ المفرد؟","الضمة",["الفتحة","الكسرة","السكون"],"What is the sign of a nominative singular subject?","Dammah",["Fathah","Kasrah","Sukoon"])
  ],
  words:[
    q("ما جمع كلمة كتاب؟","كتب",["كاتبون","مكتبات","كتابات"],"What is the plural of Kitab?","Kutub",["Katiboon","Maktabat","Kitabat"]),
    q("ما مضاد كلمة قريب؟","بعيد",["سريع","جميل","كبير"],"What is the opposite of near?","Far",["Fast","Beautiful","Big"])
  ],
  belief:[
    q("كم عدد أركان الإيمان؟","ستة",["خمسة","أربعة","سبعة"],"How many pillars of faith are there?","Six",["Five","Four","Seven"]),
    q("من خاتم الأنبياء؟","محمد صلى الله عليه وسلم",["موسى عليه السلام","عيسى عليه السلام","إبراهيم عليه السلام"],"Who is the final prophet?","Muhammad",["Musa","Isa","Ibrahim"])
  ],
  worship:[
    q("كم عدد الصلوات المفروضة؟","خمس صلوات",["ثلاث صلوات","أربع صلوات","ست صلوات"],"How many obligatory prayers are there?","Five",["Three","Four","Six"]),
    q("ما العبادة التي تكون في رمضان؟","الصيام",["الحج","الأضحية","الاعتكاف فقط"],"Which act of worship is observed in Ramadan?","Fasting",["Hajj","Sacrifice","I'tikaf"])
  ],
  english:[
    q("ما معنى كلمة Book؟","كتاب",["قلم","مدرسة","باب"],"What does Book mean?","A book",["Pen","School","Door"]),
    q("ما معنى كلمة Teacher؟","معلم",["طالب","طبيب","مهندس"],"What does Teacher mean?","Teacher",["Student","Doctor","Engineer"])
  ],
  translation:[
    q("ما ترجمة Water؟","ماء",["هواء","نار","تراب"],"Translate Water.","Water",["Air","Fire","Soil"]),
    q("ما ترجمة School؟","مدرسة",["مستشفى","مكتبة","منزل"],"Translate School.","School",["Hospital","Library","Home"])
  ],
  math:[
    q("ما ناتج 5 + 3؟","8",["6","7","9"],"What is 5 + 3?","8",["6","7","9"]),
    q("ما ناتج 10 - 4؟","6",["5","7","8"],"What is 10 - 4?","6",["5","7","8"])
  ],
  general:[
    q("كم عدد أيام الأسبوع؟","سبعة أيام",["خمسة أيام","ستة أيام","ثمانية أيام"],"How many days are in a week?","Seven",["Five","Six","Eight"]),
    q("ما عاصمة مصر؟","القاهرة",["الإسكندرية","الأقصر","أسوان"],"What is the capital of Egypt?","Cairo",["Alexandria","Luxor","Aswan"])
  ]
};

const words = {
  ar:{back:"العودة إلى الأقسام",choose:"اختاري لعبة للبدء",question:"السؤال",of:"من",next:"السؤال التالي",finish:"عرض النتيجة",correct:"إجابة صحيحة، أحسنت!",wrong:"إجابة غير صحيحة. الإجابة الصحيحة: ",result:"انتهت اللعبة!",points:"النقاط",played:"الألعاب المكتملة",retry:"العب مرة أخرى",home:"الأقسام الرئيسية"},
  en:{back:"Back to Departments",choose:"Choose a game to begin",question:"Question",of:"of",next:"Next Question",finish:"Show Result",correct:"Correct! Well done!",wrong:"Incorrect. Correct answer: ",result:"Game completed!",points:"Points",played:"Games completed",retry:"Play Again",home:"Departments"}
};

function t(key){return words[lang][key] || key;}

function save(){
  localStorage.setItem("ka_points",points);
  localStorage.setItem("ka_played",played);
  localStorage.setItem("ka_lang",lang);
  if($("score")) $("score").textContent=points;
  if($("played")) $("played").textContent=played;
  if($("year")) $("year").textContent=new Date().getFullYear();
}

function shuffle(list){
  return [...list].sort(()=>Math.random()-0.5);
}

function showDepartments(){
  $("departments").classList.remove("hidden");
  $("gameArea").classList.add("hidden");
  $("gameArea").innerHTML="";
  const grid=$("departmentGrid");
  grid.innerHTML="";
  sections.forEach(s=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="department";
    b.innerHTML=`<span class="dept-icon">${s.icon}</span><span>${s[lang]}</span>`;
    b.onclick=()=>showGames(s.id);
    grid.appendChild(b);
  });
  save();
}

function showGames(id){
  department=id;
  $("departments").classList.add("hidden");
  const area=$("gameArea");
  area.classList.remove("hidden");
  area.innerHTML=`
    <div class="game-card">
      <button class="back" id="backHome">← ${t("back")}</button>
      <h2>${sections.find(s=>s.id===id)[lang]}</h2>
      <p>${t("choose")}</p>
      <div class="department-grid" id="gameList"></div>
    </div>`;
  $("backHome").onclick=showDepartments;
  games[id].forEach(g=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="department";
    b.innerHTML=`<span class="dept-icon">🎮</span><span>${g[lang==="ar"?1:2]}</span>`;
    b.onclick=()=>startGame(g[0]);
    $("gameList").appendChild(b);
  });
}

function startGame(id){
  game=id;
  questions=id==="tajweed"
    ? [...bank.noon,...bank.meem,...bank.madd,...bank.qalqalah]
    : [...(bank[id]||[])];
  if(!questions.length){
    alert("هذه اللعبة قيد الإعداد");
    return;
  }
  questions=shuffle(questions);
  index=0;
  score=0;
  showQuestion();
}

function showQuestion(){
  answered=false;
  const item=questions[index];
  const area=$("gameArea");
  const correct=lang==="ar"?item.correct:item.correctEn;
  const options=shuffle(lang==="ar"?[item.correct,...item.wrong]:[item.correctEn,...item.wrongEn]);

  area.innerHTML=`
    <div class="game-card">
      <button class="back" id="backGames">← ${t("back")}</button>
      <h2>${games[department].find(g=>g[0]===game)[lang==="ar"?1:2]}</h2>
      <p class="question-number">${t("question")} ${index+1} ${t("of")} ${questions.length}</p>
      <div class="question" id="questionText"></div>
      <div class="answers" id="answers"></div>
      <p class="feedback" id="feedback"></p>
      <button class="primary hidden" id="nextBtn">${index===questions.length-1?t("finish"):t("next")}</button>
    </div>`;

  $("backGames").onclick=()=>showGames(department);
  $("questionText").textContent=lang==="ar"?item.ar:item.en;

  options.forEach(option=>{
    const b=document.createElement("button");
    b.type="button";
    b.className="answer";
    b.textContent=option;
    b.onclick=()=>{
      if(answered)return;
      answered=true;
      document.querySelectorAll(".answer").forEach(a=>{
        a.disabled=true;
        if(a.textContent===correct)a.classList.add("correct");
      });
      if(option===correct){
        score++;
        points+=10;
        $("feedback").textContent=t("correct");
      }else{
        b.classList.add("wrong");
        $("feedback").textContent=t("wrong")+correct;
      }
      save();
      $("nextBtn").classList.remove("hidden");
    };
    $("answers").appendChild(b);
  });

  $("nextBtn").onclick=()=>{
    index++;
    if(index<questions.length)showQuestion();
    else showResult();
  };
}

function showResult(){
  played++;
  save();
  const percent=Math.round(score/questions.length*100);
  $("gameArea").innerHTML=`
    <div class="game-card">
      <h2>${t("result")}</h2>
      <h3>${score} / ${questions.length}</h3>
      <p>${percent}%</p>
      <button class="primary" id="again">${t("retry")}</button>
      <button class="back" id="home">${t("home")}</button>
    </div>`;
  $("again").onclick=()=>startGame(game);
  $("home").onclick=showDepartments;
}

function startApp(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  const languageButton=$("langBtn");
  if(languageButton){
    languageButton.textContent=lang==="ar"?"English":"العربية";
    languageButton.onclick=()=>{
      lang=lang==="ar"?"en":"ar";
      save();
      showDepartments();
      languageButton.textContent=lang==="ar"?"English":"العربية";
      document.documentElement.lang=lang;
      document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    };
  }
  showDepartments();
}

if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",startApp);
}else{
  startApp();
}
      <h2>${t("result")}</h2>
      <h3>${message}</h3>
      <p>${t("score")}: ${correctAnswers} / ${total} (${percentage}%)</p>
      <button class="primary" id="retryBtn" type="button">${t("retry")}</button>
      <button class="back" id="homeBtn" type="button">${t("back")}</button>
    </div>
  `;

  $("retryBtn").addEventListener("click", () => startQuiz(currentGame));
  $("homeBtn").addEventListener("click", backToDepartments);
}

function backToDepartments() {
  const area = $("gameArea");
  const sections = $("departments");
  if (area) {
    area.classList.add("hidden");
    area.innerHTML = "";
  }
  if (sections) sections.classList.remove("hidden");
  renderDepartments();
}

function startApp() {
  const button = $("langBtn");
  if (button) button.addEventListener("click", setLanguage);
  renderDepartments();
  updateStats();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApp);
} else {
  startApp();
}
