/* =========================================
   Kharir Alkawther Educational Games
   Complete app.js
========================================= */

const $ = (id) => document.getElementById(id);

let lang = localStorage.getItem("ka_lang") || "ar";
let points = Number(localStorage.getItem("ka_points") || 0);
let played = Number(localStorage.getItem("ka_played") || 0);

let currentDepartment = "";
let currentGame = "";
let currentQuestions = [];
let questionIndex = 0;
let correctAnswers = 0;
let answered = false;

const departments = [
  {
    id: "quran",
    icon: "📖",
    ar: "القرآن الكريم وعلوم التجويد",
    en: "Quran and Tajweed"
  },
  {
    id: "arabic",
    icon: "🔤",
    ar: "اللغة العربية",
    en: "Arabic Language"
  },
  {
    id: "islamic",
    icon: "🌙",
    ar: "العلوم الشرعية",
    en: "Islamic Studies"
  },
  {
    id: "languages",
    icon: "🌍",
    ar: "اللغات والترجمة",
    en: "Languages and Translation"
  },
  {
    id: "curricula",
    icon: "🎓",
    ar: "المناهج الدراسية",
    en: "School Curricula"
  }
];

const games = {
  quran: [
    { id: "noon", ar: "أحكام النون الساكنة والتنوين", en: "Noon Sakinah and Tanween" },
    { id: "meem", ar: "أحكام الميم الساكنة", en: "Meem Sakinah Rules" },
    { id: "madd", ar: "تحدي المدود", en: "Madd Challenge" },
    { id: "qalqalah", ar: "لعبة القلقلة", en: "Qalqalah Game" },
    { id: "makharij", ar: "مخارج الحروف", en: "Articulation Points" },
    { id: "tafkhim", ar: "التفخيم والترقيق", en: "Tafkhim and Tarqiq" },
    { id: "tajweed", ar: "اختبار التجويد الشامل", en: "Complete Tajweed Quiz" }
  ],
  arabic: [
    { id: "grammar", ar: "تحدي النحو", en: "Grammar Challenge" },
    { id: "words", ar: "معاني الكلمات", en: "Word Meanings" }
  ],
  islamic: [
    { id: "belief", ar: "معلومات في العقيدة", en: "Islamic Beliefs" },
    { id: "worship", ar: "فقه العبادات", en: "Worship and Fiqh" }
  ],
  languages: [
    { id: "english", ar: "مفردات اللغة الإنجليزية", en: "English Vocabulary" },
    { id: "translation", ar: "تحدي الترجمة", en: "Translation Challenge" }
  ],
  curricula: [
    { id: "general", ar: "المعلومات العامة", en: "General Knowledge" },
    { id: "math", ar: "تحدي الحساب", en: "Math Challenge" }
  ]
};

/* بنك الأسئلة */

const bank = {
  noon: [
    Q("ما حروف الإظهار الحلقي؟", "ء هـ ع ح غ خ", ["ي ر م ل و ن", "ص ذ ث ك ج ش", "ب م"], "What are the throat letters of Izhar?", "ء هـ ع ح غ خ"),
    Q("ما حكم النون الساكنة إذا جاء بعدها حرف الباء؟", "الإقلاب", ["الإظهار", "الإدغام", "الإخفاء"], "What is the rule when Noon Sakinah is followed by Baa?", "Iqlab"),
    Q("ما حروف الإدغام بغنة؟", "ي ن م و", ["ل ر", "ء هـ ع ح غ خ", "ب"], "Which letters cause Idgham with Ghunnah?", "Y N M W"),
    Q("ما حروف الإدغام بغير غنة؟", "ل ، ر", ["ي ، ن", "م ، و", "ء ، هـ"], "Which letters cause Idgham without Ghunnah?", "L and R"),
    Q("ما حكم النون الساكنة إذا جاء بعدها حرف من حروف الإظهار؟", "الإظهار", ["الإقلاب", "الإدغام", "الإخفاء"], "What is the rule when a throat letter follows Noon Sakinah?", "Izhar"),
    Q("كم عدد حروف الإخفاء الحقيقي؟", "خمسة عشر حرفا", ["ستة أحرف", "أربعة أحرف", "حرفان"], "How many letters are used for Ikhfa Haqiqi?", "Fifteen letters")
  ],

  meem: [
    Q("ما حكم الميم الساكنة إذا جاء بعدها حرف الباء؟", "الإخفاء الشفوي", ["الإظهار الشفوي", "الإدغام الشفوي", "الإقلاب"], "What is the rule when Baa follows Meem Sakinah?", "Ikhfa Shafawi"),
    Q("ما حكم الميم الساكنة إذا جاء بعدها حرف الميم؟", "الإدغام الشفوي", ["الإظهار الشفوي", "الإخفاء الشفوي", "الإظهار الحلقي"], "What is the rule when Meem follows Meem Sakinah?", "Idgham Shafawi"),
    Q("كم عدد حروف الإخفاء الشفوي؟", "حرف واحد وهو الباء", ["حرفان", "ستة أحرف", "خمسة عشر حرفا"], "How many letters cause Ikhfa Shafawi?", "One: Baa"),
    Q("ما حكم الميم الساكنة مع بقية الحروف عدا الباء والميم؟", "الإظهار الشفوي", ["الإدغام الشفوي", "الإخفاء الشفوي", "الإقلاب"], "What is the rule for Meem Sakinah with other letters except Baa and Meem?", "Izhar Shafawi")
  ],

  madd: [
    Q("كم مقدار المد الطبيعي؟", "حركتان", ["أربع حركات", "ست حركات", "حركة واحدة"], "How long is Madd Tabee'i?", "Two counts"),
    Q("متى يكون المد المتصل؟", "عندما يأتي الهمز بعد حرف المد في الكلمة نفسها", ["عندما يأتي الهمز في كلمة أخرى", "عندما يأتي السكون الأصلي", "عند عدم وجود همز"], "When does Madd Muttasil occur?", "When Hamzah follows the Madd letter in the same word"),
    Q("متى يكون المد المنفصل؟", "عندما يأتي حرف المد في آخر كلمة والهمز في أول الكلمة التالية", ["عندما يجتمع المد والهمز في كلمة واحدة", "عند وجود الشدة", "عند الوقف فقط"], "When does Madd Munfasil occur?", "When the Madd letter is at the end of a word and Hamzah begins the next"),
    Q("ما مقدار المد اللازم؟", "ست حركات", ["حركتان", "ثلاث حركات", "أربع حركات"], "How long is Madd Lazim?", "Six counts"),
    Q("ما حروف المد؟", "الألف والواو والياء", ["الباء والتاء والثاء", "اللام والراء والنون", "الجيم والحاء والخاء"], "What are the Madd letters?", "Alif, Waw and Ya")
  ],

  qalqalah: [
    Q("ما حروف القلقلة؟", "ق ط ب ج د", ["ء هـ ع ح غ خ", "ي ر م ل و ن", "س ش ص ض"], "What are the Qalqalah letters?", "Q T B J D"),
    Q("متى تظهر القلقلة؟", "عند سكون حرف من حروف القلقلة", ["عند فتح الحرف دائما", "عند كسر الحرف فقط", "عند ضم الحرف فقط"], "When does Qalqalah occur?", "When a Qalqalah letter is sakin"),
    Q("كم عدد حروف القلقلة؟", "خمسة", ["ثلاثة", "ستة", "سبعة"], "How many Qalqalah letters are there?", "Five"),
    Q("من حروف القلقلة:", "القاف", ["السين", "الميم", "النون"], "Which of these is a Qalqalah letter?", "Qaf")
  ],

  makharij: [
    Q("كم عدد المخارج العامة للحروف؟", "خمسة", ["ثلاثة", "أربعة", "سبعة"], "How many general articulation areas are there?", "Five"),
    Q("من المخارج العامة للحروف:", "الجوف", ["اللسان فقط", "الشفتان فقط", "الأسنان فقط"], "Which is a general articulation area?", "Al-Jawf"),
    Q("من أين تخرج حروف الفاء والباء والميم؟", "الشفتان", ["الحلق", "الجوف", "الخيشوم"], "Where are Faa, Baa and Meem articulated?", "The lips"),
    Q("من أين يخرج صوت الغنة؟", "الخيشوم", ["الجوف", "الشفتان", "الحلق"], "Where does Ghunnah resonate?", "The nasal passage")
  ],

  tafkhim: [
    Q("ما المقصود بالتفخيم؟", "تسمين صوت الحرف", ["ترقيق صوت الحرف", "إخفاء الحرف", "مد الصوت"], "What does Tafkhim mean?", "Making the letter sound heavy"),
    Q("ما حروف الاستعلاء؟", "خ ص ض غ ط ق ظ", ["ء هـ ع ح غ خ", "ي ر م ل و ن", "ب ت ث"], "What are the Isti'la letters?", "Kha Sad Dad Ghayn Ta Qaf Zha"),
    Q("متى ترقق لام لفظ الجلالة؟", "إذا سبقها كسر", ["إذا سبقها فتح", "إذا سبقها ضم", "في كل الأحوال"], "When is the Lam in Allah pronounced lightly?", "When preceded by a kasrah"),
    Q("متى تفخم لام لفظ الجلالة؟", "إذا سبقها فتح أو ضم", ["إذا سبقها كسر", "في كل الأحوال", "عند السكون فقط"], "When is the Lam in Allah pronounced heavily?", "When preceded by Fathah or Dammah")
  ],

  grammar: [
    Q("ما نوع كلمة (يكتب)؟", "فعل مضارع", ["اسم", "فعل ماض", "حرف"], "What type of word is Yaktubu?", "Present tense verb"),
    Q("ما علامة رفع المبتدأ المفرد؟", "الضمة", ["الفتحة", "الكسرة", "السكون"], "What is the usual nominative sign of a singular subject?", "Dammah"),
    Q("ما نوع كلمة (في)؟", "حرف جر", ["اسم", "فعل", "صفة"], "What type of word is Fi?", "Preposition"),
    Q("ما إعراب كلمة (الطالب) في: حضر الطالب؟", "فاعل مرفوع", ["مفعول به", "مبتدأ", "مضاف إليه"], "What is the grammatical role of the student in 'The student came'?", "Subject / Fa'il")
  ],

  words: [
    Q("ما جمع كلمة كتاب؟", "كتب", ["كاتبون", "مكتبات", "كتابات"], "What is the plural of Kitab?", "Kutub"),
    Q("ما مضاد كلمة قريب؟", "بعيد", ["سريع", "جميل", "كبير"], "What is the opposite of near?", "Far"),
    Q("ما مرادف كلمة سعيد؟", "فرح", ["حزين", "غاضب", "متعب"], "What is a synonym of happy?", "Joyful"),
    Q("ما مفرد كلمة أقلام؟", "قلم", ["قلمان", "قلام", "قلمة"], "What is the singular of pens?", "Pen")
  ],

  belief: [
    Q("كم عدد أركان الإيمان؟", "ستة", ["خمسة", "أربعة", "سبعة"], "How many pillars of faith are there?", "Six"),
    Q("ما أول أركان الإسلام؟", "الشهادتان", ["الصلاة", "الزكاة", "الصوم"], "What is the first pillar of Islam?", "The two testimonies of faith"),
    Q("ما الكتاب الذي أنزل على النبي محمد صلى الله عليه وسلم؟", "القرآن الكريم", ["التوراة", "الإنجيل", "الزبور"], "Which book was revealed to Prophet Muhammad?", "The Holy Quran"),
    Q("من هو خاتم الأنبياء؟", "محمد صلى الله عليه وسلم", ["موسى عليه السلام", "عيسى عليه السلام", "إبراهيم عليه السلام"], "Who is the final prophet?", "Muhammad, peace be upon him")
  ],

  worship: [
    Q("كم عدد الصلوات المفروضة في اليوم والليلة؟", "خمس صلوات", ["ثلاث صلوات", "أربع صلوات", "ست صلوات"], "How many obligatory prayers are there each day?", "Five"),
    Q("ما العبادة التي تكون في شهر رمضان؟", "الصيام", ["الحج", "الأضحية", "الاعتكاف فقط"], "Which act of worship is observed during Ramadan?", "Fasting"),
    Q("بماذا يبدأ الوضوء؟", "النية والتسمية", ["غسل القدمين", "مسح الرأس", "غسل الوجه فقط"], "What does a Muslim begin with when making Wudu?", "Intention and saying Bismillah"),
    Q("ما قبلة المسلمين في الصلاة؟", "الكعبة المشرفة", ["المسجد النبوي", "المسجد الأقصى", "جبل عرفات"], "What is the direction of prayer for Muslims?", "The Kaaba")
  ],

  english: [
    Q("ما معنى كلمة Book؟", "كتاب", ["قلم", "مدرسة", "باب"], "What does the word Book mean?", "A book"),
    Q("ما معنى كلمة Teacher؟", "معلم", ["طالب", "طبيب", "مهندس"], "What does Teacher mean?", "Teacher"),
    Q("ما جمع كلمة Child؟", "Children", ["Childs", "Childes", "Childrens"], "What is the plural of Child?", "Children"),
    Q("ما معنى كلمة Beautiful؟", "جميل", ["سريع", "صغير", "قديم"], "What does Beautiful mean?", "Beautiful")
  ],

  translation: [
    Q("ما ترجمة كلمة Water؟", "ماء", ["هواء", "نار", "تراب"], "Translate the word Water.", "Water"),
    Q("ما ترجمة كلمة School؟", "مدرسة", ["مستشفى", "مكتبة", "منزل"], "Translate the word School.", "School"),
    Q("ما معنى كلمة Knowledge؟", "معرفة", ["صداقة", "رحلة", "طعام"], "What does Knowledge mean?", "Knowledge"),
    Q("ما ترجمة كلمة Language؟", "لغة", ["كتاب", "قلم", "مدينة"], "Translate the word Language.", "Language")
  ],

  general: [
    Q("كم عدد أيام الأسبوع؟", "سبعة أيام", ["خمسة أيام", "ستة أيام", "ثمانية أيام"], "How many days are in a week?", "Seven days"),
    Q("ما الكوكب الذي نعيش عليه؟", "الأرض", ["المريخ", "الزهرة", "المشتري"], "Which planet do we live on?", "Earth"),
    Q("ما عاصمة مصر؟", "القاهرة", ["الإسكندرية", "الأقصر", "أسوان"], "What is the capital of Egypt?", "Cairo"),
    Q("كم عدد فصول السنة؟", "أربعة", ["ثلاثة", "خمسة", "ستة"], "How many seasons are there?", "Four")
  ],

  math: [
    Q("ما ناتج 5 + 3؟", "8", ["6", "7", "9"], "What is 5 + 3?", "8"),
    Q("ما ناتج 10 - 4؟", "6", ["5", "7", "8"], "What is 10 - 4?", "6"),
    Q("ما ناتج 3 × 4؟", "12", ["7", "10", "14"], "What is 3 × 4?", "12"),
    Q("ما ناتج 20 ÷ 5؟", "4", ["2", "5", "6"], "What is 20 ÷ 5?", "4")
  ]
};

function Q(ar, correct, wrong, en, correctEn) {
  return {
    ar,
    en,
    correct,
    correctEn,
    options: [correct, ...wrong]
  };
}

/* النصوص العامة */

const words = {
  ar: {
    subtitle: "ألعاب تعليمية تفاعلية",
    welcome: "مرحبا بك في أكاديمية خرير الكوثر",
    headline: "تعلم والعب واكتشف",
    intro: "مكتبة ألعاب تعليمية لجميع أقسام الأكاديمية",
    choose: "اختاري القسم الذي تريدين التعلم فيه",
    back: "العودة إلى الأقسام",
    next: "السؤال التالي",
    finish: "عرض النتيجة",
    points: "النقاط",
    gamesPlayed: "الألعاب المكتملة",
    correct: "إجابة صحيحة!",
    wrong: "إجابة غير صحيحة",
    result: "انتهت اللعبة!",
    score: "نتيجتك",
    retry: "العب مرة أخرى",
    selectGame: "اختاري لعبة للبدء",
    question: "السؤال",
    of: "من",
    start: "ابدئي اللعب",
    excellent: "ممتاز! أحسنت!",
    good: "أداء جيد، واصلي التعلم!",
    keepGoing: "استمري، فالتعلم رحلة ممتعة!"
  },
  en: {
    subtitle: "Interactive Educational Games",
    welcome: "Welcome to Kharir Alkawther Academy",
    headline: "Learn, Play and Discover",
    intro: "An educational games library for all academy departments",
    choose: "Choose the department you want to explore",
    back: "Back to Departments",
    next: "Next Question",
    finish: "Show Result",
    points: "Points",
    gamesPlayed: "Completed Games",
    correct: "Correct answer!",
    wrong: "Incorrect answer",
    result: "Game completed!",
    score: "Your score",
    retry: "Play Again",
    selectGame: "Choose a game to begin",
    question: "Question",
    of: "of",
    start: "Start Playing",
    excellent: "Excellent! Well done!",
    good: "Good work! Keep learning!",
    keepGoing: "Keep going! Learning is a wonderful journey!"
  }
};

function t(key) {
  return words[lang][key] || key;
}

function saveStats() {
  localStorage.setItem("ka_points", points);
  localStorage.setItem("ka_played", played);
  localStorage.setItem("ka_lang", lang);
  updateStats();
}

function updateStats() {
  if ($("score")) $("score").textContent = points;
  if ($("played")) $("played").textContent = played;
  if ($("year")) $("year").textContent = new Date().getFullYear();
}

function setLanguage() {
  lang = lang === "ar" ? "en" : "ar";
  saveStats();

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  const button = $("langBtn");
  if (button) button.textContent = lang === "ar" ? "English" : "العربية";

  renderDepartments();
}

function getDepartmentName(id) {
  const item = departments.find(d => d.id === id);
  return item ? item[lang] : "";
}

function getGameName(id) {
  const allGames = Object.values(games).flat();
  const item = allGames.find(g => g.id === id);
  return item ? item[lang] : "";
}

/* عرض الأقسام */

function renderDepartments() {
  const grid = $("departmentGrid");
  if (!grid) return;

  grid.innerHTML = "";

  departments.forEach(dept => {
    const card = document.createElement("button");
    card.className = "department";
    card.type = "button";

    card.innerHTML = `
      <span class="dept-icon">${dept.icon}</span>
      <span>${dept[lang]}</span>
    `;

    card.addEventListener("click", () => startDepartment(dept.id));
    grid.appendChild(card);
  });

  const heading = document.querySelector("[data-i18n='choose']");
  if (heading) heading.textContent = t("choose");

  const intro = document.querySelector("[data-i18n='intro']");
  if (intro) intro.textContent = t("intro");

  const headline = document.querySelector("[data-i18n='headline']");
  if (headline) headline.textContent = t("headline");

  const welcome = document.querySelector("[data-i18n='welcome']");
  if (welcome) welcome.textContent = t("welcome");

  const subtitle = document.querySelector("[data-i18n='subtitle']");
  if (subtitle) subtitle.textContent = t("subtitle");

  updateStats();

  const gameArea = $("gameArea");
  const mainDepartments = $("departments");

  if (gameArea) gameArea.classList.add("hidden");
  if (mainDepartments) mainDepartments.classList.remove("hidden");
}

/* اختيار القسم */

function startDepartment(id) {
  currentDepartment = id;

  const mainDepartments = $("departments");
  const gameArea = $("gameArea");

  if (mainDepartments) mainDepartments.classList.add("hidden");
  if (gameArea) {
    gameArea.classList.remove("hidden");
    gameArea.innerHTML = "";
  }

  renderGameMenu();
}

/* قائمة الألعاب */

function renderGameMenu() {
  const area = $("gameArea");
  if (!area) return;

  const title = getDepartmentName(currentDepartment);
  const list = games[currentDepartment] || [];

  area.innerHTML = `
    <div class="game-card">
      <button class="back" id="backToDepartments" type="button">
        ← ${t("back")}
      </button>

      <h2>${title}</h2>
      <p>${t("selectGame")}</p>

      <div class="department-grid" id="gameList"></div>
    </div>
  `;

  $("backToDepartments").addEventListener("click", backToDepartments);

  const gameList = $("gameList");

  list.forEach(game => {
    const button = document.createElement("button");
    button.className = "department";
    button.type = "button";
    button.innerHTML = `
      <span class="dept-icon">🎮</span>
      <span>${game[lang]}</span>
    `;
    button.addEventListener("click", () => startQuiz(game.id));
    gameList.appendChild(button);
  });
}

/* بدء الاختبار */

function startQuiz(id) {
  currentGame = id;

  if (id === "tajweed") {
    currentQuestions = [
      ...bank.noon,
      ...bank.meem,
      ...bank.madd,
      ...bank.qalqalah,
      ...bank.makharij,
      ...bank.tafkhim
    ];
  } else {
    currentQuestions = [...(bank[id] || [])];
  }

  if (!currentQuestions.length) return;

  currentQuestions = shuffle(currentQuestions).slice(
    0,
    Math.min(10, currentQuestions.length)
  );

  questionIndex = 0;
  correctAnswers = 0;
  answered = false;

  renderQuestion();
}

function shuffle(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/* عرض السؤال */

function renderQuestion() {
  const area = $("gameArea");
  if (!area) return;

  const item = currentQuestions[questionIndex];
  if (!item) return showResult();

  answered = false;

  const title = getGameName(currentGame);

  area.innerHTML = `
    <div class="game-card">
      <button class="back" id="backToMenu" type="button">
        ← ${t("back")}
      </button>

      <h2>${title}</h2>

      <p class="question-number">
        ${t("question")} ${questionIndex + 1} ${t("of")} ${currentQuestions.length}
      </p>

      <div class="question" id="questionText"></div>

      <div class="answers" id="answers"></div>

      <div class="feedback" id="feedback"></div>

      <button class="primary hidden" id="nextBtn" type="button">
        ${questionIndex === currentQuestions.length - 1 ? t("finish") : t("next")}
      </button>
    </div>
  `;

  $("backToMenu").addEventListener("click", renderGameMenu);

  $("questionText").textContent = item[lang];

  const correctAnswer = lang === "ar" ? item.correct : item.correctEn;
  const options = lang === "ar"
    ? item.options
    : [item.correctEn, ...item.wrongEn || []];

  const answerList = $("answers");
  const shuffledOptions = shuffle(options);

  shuffledOptions.forEach(option => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = option;

    button.addEventListener("click", () => {
      chooseAnswer(option, correctAnswer, button);
    });

    answerList.appendChild(button);
  });

  $("nextBtn").addEventListener("click", nextQuestion);
}

/* التحقق من الإجابة */

function chooseAnswer(selected, correct, button) {
  if (answered) return;

  answered = true;

  const allAnswers = document.querySelectorAll(".answer");
  allAnswers.forEach(answer => {
    answer.disabled = true;

    if (answer.textContent === correct) {
      answer.classList.add("correct");
    }
  });

  const feedback = $("feedback");

  if (selected === correct) {
    correctAnswers++;
    points += 10;

    button.classList.add("correct");
    feedback.textContent = t("correct");
  } else {
    button.classList.add("wrong");
    feedback.textContent = `${t("wrong")} - ${correct}`;
  }

  saveStats();

  const next = $("nextBtn");
  if (next) next.classList.remove("hidden");
}

/* الانتقال للسؤال التالي */

function nextQuestion() {
  if (!answered) return;

  questionIndex++;

  if (questionIndex >= currentQuestions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

/* النتيجة */

function showResult() {
  const area = $("gameArea");
  if (!area) return;

  played++;
  saveStats();

  const total = currentQuestions.length;
  const percentage = total
    ? Math.round((correctAnswers / total) * 100)
    : 0;

  let message = t("keepGoing");

  if (percentage >= 80) {
    message = t("excellent");
  } else if (percentage >= 50) {
    message = t("good");
  }

  area.innerHTML = `
    <div class="game-card">
    
function backToDepartments() {
  const area = document.getElementById("gameArea");
  const sections = document.getElementById("departments");

  if (area) {
    area.classList.add("hidden");
    area.innerHTML = "";
  }

  if (sections) sections.classList.remove("hidden");
}

function startApp() {
  renderDepartments();

  const langButton = document.getElementById("langBtn");
  if (langButton) {
    langButton.addEventListener("click", setLanguage);
  }

  updateStats();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApp);
} else {
  startApp();
}

