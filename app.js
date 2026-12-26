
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
  quran:[
    ["noon","أحكام النون الساكنة","Noon Sakinah Rules"],
    ["meem","أحكام الميم الساكنة","Meem Sakinah Rules"],
    ["madd","أحكام المدود","Madd Rules"],
    ["qalqalah","القلقلة","Qalqalah"],
    ["tajweed","اختبار التجويد الشامل","Tajweed Quiz"]
  ],
  arabic:[
    ["letters","الحروف الهجائية","Arabic Alphabet"],
    ["harakat","الحركات القصيرة","Short Vowels"],
    ["tanween","التنوين","Tanween"],
    ["shadda","الشدة","Shaddah"],
    ["grammar","تحدي النحو","Grammar Challenge"],
    ["words","معاني الكلمات","Word Meanings"]
  ],
  islamic:[
    ["belief","العقيدة","Islamic Beliefs"],
    ["worship","العبادات","Worship"]
  ],
  languages:[
    ["english","مفردات الإنجليزية","English Vocabulary"],
    ["translation","تحدي الترجمة","Translation Challenge"]
  ],
  curricula:[
    ["math","تحدي الحساب","Math Challenge"],
    ["general","معلومات عامة","General Knowledge"]
  ]
};

function q(ar,correct,wrong,en,correctEn,wrongEn){
  return {ar,correct,wrong,en,correctEn,wrongEn};
}

const bank = {
  
noon: [
q("ما أحكام النون الساكنة والتنوين؟","أربعة أحكام",["ثلاثة أحكام","خمسة أحكام","حكمان"],"How many rules apply to Noon Sakinah and Tanween?","Four",["Three","Five","Two"]),
q("ما حروف الإظهار الحلقي؟","ء هـ ع ح غ خ",["ي ر م ل و ن","ق ط ب ج د","س ش ص ض"],"What are the throat letters of Izhar?","ء هـ ع ح غ خ",["Y R M L W N","Q T B J D","S SH SAD DAD"]),
q("كم عدد حروف الإظهار؟","ستة",["خمسة","أربعة","سبعة"],"How many Izhar letters are there?","Six",["Five","Four","Seven"]),
q("ما معنى الإظهار؟","إخراج الحرف من مخرجه بوضوح",["إدخال حرف في حرف","قلب النون ميما","إخفاء النون"],"What does Izhar mean?","Pronouncing the letter clearly",["Merging one letter into another","Changing Noon into Meem","Hiding Noon"]),
q("ما حروف الإدغام؟","يرملون",["ء هـ ع ح غ خ","ق ط ب ج د","ص ذ ث ك ج"],"What are the Idgham letters?","Yarmaloon",["Throat letters","Q T B J D","SAD DHAL THA KAF JEEM"]),
q("كم عدد حروف الإدغام؟","ستة",["أربعة","خمسة","سبعة"],"How many Idgham letters are there?","Six",["Four","Five","Seven"]),
q("ما حروف الإدغام بغنة؟","ي ن م و",["ل ر","ء هـ ع ح","ق ط ب"],"Which letters cause Idgham with Ghunnah?","Y N M W",["L R","Throat letters","Q T B"]),
q("ما حروف الإدغام بغير غنة؟","ل ر",["ي ن م و","ء هـ ع ح","ق ط ب ج"],"Which letters cause Idgham without Ghunnah?","L R",["Y N M W","Throat letters","Q T B J"]),
q("ما حكم النون الساكنة قبل الباء؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule when Noon Sakinah is followed by Baa?","Iqlab",["Izhar","Idgham","Ikhfa"]),
q("ما حرف الإقلاب؟","الباء",["الميم","اللام","الراء"],"Which letter causes Iqlab?","Baa",["Meem","Lam","Raa"]),
q("كم عدد حروف الإقلاب؟","حرف واحد",["حرفان","ثلاثة","ستة"],"How many Iqlab letters are there?","One",["Two","Three","Six"]),
q("ما معنى الإقلاب؟","قلب النون الساكنة أو التنوين ميما مخفاة",["إظهار النون","إدغام النون في اللام","حذف النون"],"What does Iqlab mean?","Changing Noon into a concealed Meem",["Pronouncing Noon clearly","Merging Noon into Lam","Removing Noon"]),
q("كم عدد حروف الإخفاء الحقيقي؟","خمسة عشر",["ستة","ستة عشر","أربعة عشر"],"How many Ikhfa letters are there?","Fifteen",["Six","Sixteen","Fourteen"]),
q("ما الحكم في (مِنْ بَعْدِ)؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule in Min Ba'd?","Iqlab",["Izhar","Idgham","Ikhfa"]),
q("ما الحكم في (مِنْ هَادٍ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Min Haad?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ رَبِّهِمْ)؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Rabbihim?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ يَعْمَلْ)؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Ya'mal?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ شَرِّ)؟","الإخفاء الحقيقي",["الإظهار","الإقلاب","الإدغام"],"What is the rule in Min Sharri?","Ikhfa Haqiqi",["Izhar","Iqlab","Idgham"]),
q("ما الحكم في (سَمِيعٌ عَلِيمٌ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Samee'un Aleem?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (غَفُورٌ رَحِيمٌ)؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Ghafoorur Raheem?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (عَلِيمٌ وَاسِعٌ)؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Aleemun Wasi'?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (قَوْمًا بُورًا)؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule in Qawman Boora?","Iqlab",["Izhar","Idgham","Ikhfa"]),
q("ما الحكم في (مِنْ قَبْلُ)؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule in Min Qablu?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("هل التنوين يكون في الأسماء؟","نعم",["لا","في الأفعال فقط","في الحروف فقط"],"Does Tanween occur in nouns?","Yes",["No","Only verbs","Only particles"]),
q("هل النون الساكنة تأتي في وسط الكلمة وآخرها؟","نعم",["لا، في أولها فقط","في آخرها فقط","في وسطها فقط"],"Can Noon Sakinah occur in the middle and at the end of a word?","Yes",["Only at the beginning","Only at the end","Only in the middle"]),
q("هل التنوين يأتي في أول الكلمة؟","لا",["نعم دائما","في الأفعال فقط","في الحروف فقط"],"Can Tanween occur at the beginning of a word?","No",["Yes, always","Only in verbs","Only in particles"]),
q("ما علامة التنوين؟","تكرار الحركة",["السكون","الشدة","المد"],"What indicates Tanween?","A doubled vowel mark",["Sukoon","Shaddah","Madd"]),
q("ما نوع التنوين في (كتابٌ)؟","تنوين ضم",["تنوين فتح","تنوين كسر","لا يوجد تنوين"],"What type of Tanween is in Kitaabun?","Dammah Tanween",["Fathah Tanween","Kasrah Tanween","No Tanween"]),
q("ما نوع التنوين في (كتابًا)؟","تنوين فتح",["تنوين ضم","تنوين كسر","لا يوجد تنوين"],"What type of Tanween is in Kitaaban?","Fathah Tanween",["Dammah Tanween","Kasrah Tanween","No Tanween"]),
q("ما نوع التنوين في (كتابٍ)؟","تنوين كسر",["تنوين ضم","تنوين فتح","لا يوجد تنوين"],"What type of Tanween is in Kitaabin?","Kasrah Tanween",["Dammah Tanween","Fathah Tanween","No Tanween"]),
q("ما حكم النون الساكنة قبل العين؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule before the letter Ayn?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما حكم النون الساكنة قبل اللام؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule before Lam?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما حكم النون الساكنة قبل النون؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule before Noon?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما حكم التنوين قبل الميم؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule for Tanween before Meem?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما حكم التنوين قبل الفاء؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule for Tanween before Faa?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما حكم النون الساكنة قبل الخاء؟","الإظهار الحلقي",["الإخفاء","الإدغام","الإقلاب"],"What is the rule before Khaa?","Izhar Halqi",["Ikhfa","Idgham","Iqlab"]),
q("ما حكم النون الساكنة قبل الواو؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule before Waw?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما حكم النون الساكنة قبل الراء؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule before Raa?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ عِلْمٍ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Min Ilm?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ مَالٍ)؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Maal?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ ذَكَرٍ)؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule in Min Dhakarin?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما الحكم في (أَنْعَمْتَ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in An'amta?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ لَدُنْهُ)؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Ladunhu?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ صَلْصَالٍ)؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule in Min Salsaal?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما الحكم في (عَلِيمٌ خَبِيرٌ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Aleemun Khabeer?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (هُدًى لِلْمُتَّقِينَ)؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Hudal lil-Muttaqeen?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (يَوْمَئِذٍ تُحَدِّثُ)؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule in Yawma'idhin Tuhaddith?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما الحكم في (مِنْ جُوعٍ)؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule in Min Joo'?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما الحكم في (مِنْ هَادٍ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Min Haad?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في النون الساكنة قبل حرف القاف؟","الإخفاء الحقيقي",["الإظهار","الإدغام","الإقلاب"],"What is the rule before Qaaf?","Ikhfa Haqiqi",["Izhar","Idgham","Iqlab"]),
q("ما الحكم في التنوين قبل حرف الباء؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule for Tanween before Baa?","Iqlab",["Izhar","Idgham","Ikhfa"])
],
meem: [
q("ما أحكام الميم الساكنة؟","ثلاثة أحكام",["حكمان","أربعة أحكام","خمسة أحكام"],"How many rules apply to Meem Sakinah?","Three",["Two","Four","Five"]),
q("ما أحكام الميم الساكنة الثلاثة؟","الإخفاء الشفوي والإدغام الشفوي والإظهار الشفوي",["الإظهار والإدغام والإقلاب","المد والقصر واللين","التفخيم والترقيق والإمالة"],"What are the three rules of Meem Sakinah?","Ikhfa, Idgham and Izhar Shafawi",["Izhar, Idgham and Iqlab","Madd, Qasr and Leen","Tafkheem, Tarqeeq and Imalah"]),
q("متى يكون الإخفاء الشفوي؟","عند الباء",["عند الميم","عند الفاء","عند اللام"],"When does Ikhfa Shafawi occur?","Before Baa",["Before Meem","Before Faa","Before Lam"]),
q("ما حرف الإخفاء الشفوي؟","الباء",["الميم","الواو","الفاء"],"Which letter causes Ikhfa Shafawi?","Baa",["Meem","Waw","Faa"]),
q("متى يكون الإدغام الشفوي؟","عند الميم",["عند الباء","عند الفاء","عند النون"],"When does Idgham Shafawi occur?","Before Meem",["Before Baa","Before Faa","Before Noon"]),
q("ما حرف الإدغام الشفوي؟","الميم",["الباء","اللام","الراء"],"Which letter causes Idgham Shafawi?","Meem",["Baa","Lam","Raa"]),
q("متى يكون الإظهار الشفوي؟","عند باقي الحروف غير الباء والميم",["عند الباء فقط","عند الميم فقط","عند النون واللام فقط"],"When does Izhar Shafawi occur?","Before all letters except Baa and Meem",["Before Baa only","Before Meem only","Before Noon and Lam only"]),
q("لماذا سمي الإخفاء الشفوي بهذا الاسم؟","لأن الميم تخرج من الشفتين وتخفى عند الباء",["لأنه يحدث في الحلق","لأنه بلا غنة","لأنه خاص بالنون"],"Why is it called Ikhfa Shafawi?","Because Meem is concealed before Baa using the lips",["Because it occurs in the throat","Because it has no Ghunnah","Because it applies only to Noon"]),
q("ما الحكم في (تَرْمِيهِمْ بِحِجَارَةٍ)؟","الإخفاء الشفوي",["الإدغام الشفوي","الإظهار الشفوي","الإقلاب"],"What is the rule in Tarmeehim Bihijarah?","Ikhfa Shafawi",["Idgham Shafawi","Izhar Shafawi","Iqlab"]),
q("ما الحكم في (لَكُمْ مَا)؟","الإدغام الشفوي",["الإخفاء الشفوي","الإظهار الشفوي","الإظهار الحلقي"],"What is the rule in Lakum Ma?","Idgham Shafawi",["Ikhfa Shafawi","Izhar Shafawi","Izhar Halqi"]),
q("ما الحكم في (أَمْ لَمْ)؟","الإظهار الشفوي",["الإخفاء الشفوي","الإدغام الشفوي","الإقلاب"],"What is the rule in Am Lam?","Izhar Shafawi",["Ikhfa Shafawi","Idgham Shafawi","Iqlab"]),
q("ما مخرج الميم؟","الشفتان",["الحلق","اللسان","الخيشوم"],"Where is Meem articulated?","The two lips",["The throat","The tongue","The nasal passage"]),
q("هل تصاحب الغنة أحكام الميم الساكنة؟","نعم",["لا","في الإظهار فقط","في الإدغام فقط"],"Is Ghunnah involved in Meem Sakinah rules?","Yes",["No","Only in Izhar","Only in Idgham"]),
q("ما مقدار الغنة في الإدغام الشفوي؟","حركتان",["حركة واحدة","ثلاث حركات","أربع حركات"],"How long is Ghunnah in Idgham Shafawi?","Two counts",["One count","Three counts","Four counts"]),
q("ما مقدار الغنة في الإخفاء الشفوي؟","حركتان",["حركة واحدة","ثلاث حركات","أربع حركات"],"How long is Ghunnah in Ikhfa Shafawi?","Two counts",["One count","Three counts","Four counts"])
],
  madd: [
q("ما تعريف المد؟","إطالة الصوت بحرف من حروف المد",["تقليل الصوت","إخفاء الحرف","تكرار الحرف"],"What is Madd?","Lengthening the sound with a Madd letter",["Shortening the sound","Hiding the letter","Repeating the letter"]),
q("ما حروف المد؟","الألف والواو والياء",["الباء والتاء والثاء","اللام والراء والميم","الحاء والخاء والعين"],"What are the Madd letters?","Alif, Waw and Ya",["Ba, Ta and Tha","Lam, Ra and Meem","Ha, Kha and Ain"]),
q("كم عدد حروف المد؟","ثلاثة",["حرفان","أربعة","خمسة"],"How many Madd letters are there?","Three",["Two","Four","Five"]),
q("ما شرط الألف المدية؟","أن يكون ما قبلها مفتوحا",["أن يكون ما قبلها مضموما","أن يكون ما قبلها مكسورا","أن تكون ساكنة فقط"],"What is the condition for Madd Alif?","The preceding letter has Fatha",["The preceding letter has Damma","The preceding letter has Kasra","It is only silent"]),
q("ما شرط الواو المدية؟","أن يكون ما قبلها مضموما",["أن يكون ما قبلها مفتوحا","أن يكون ما قبلها مكسورا","أن تكون متحركة"],"What is the condition for Madd Waw?","The preceding letter has Damma",["The preceding letter has Fatha","The preceding letter has Kasra","It has a vowel"]),
q("ما شرط الياء المدية؟","أن يكون ما قبلها مكسورا",["أن يكون ما قبلها مفتوحا","أن يكون ما قبلها مضموما","أن تكون متحركة"],"What is the condition for Madd Ya?","The preceding letter has Kasra",["The preceding letter has Fatha","The preceding letter has Damma","It has a vowel"]),
q("ما مقدار المد الطبيعي؟","حركتان",["أربع حركات","ست حركات","حركة واحدة"],"How long is natural Madd?","Two counts",["Four counts","Six counts","One count"]),
q("هل يحتاج المد الطبيعي إلى همز أو سكون؟","لا",["نعم، إلى همز","نعم، إلى سكون","إلى كليهما"],"Does natural Madd require Hamzah or Sukoon?","No",["Yes, Hamzah","Yes, Sukoon","Both"]),
q("ما المد المتصل؟","أن يأتي الهمز بعد حرف المد في الكلمة نفسها",["أن يأتي الهمز قبل حرف المد","أن يأتي السكون بعد حرف المد","أن يأتي حرف المد في آخر الكلمة"],"What is connected Madd?","Hamzah follows the Madd letter in the same word",["Hamzah comes before the Madd letter","Sukoon follows the Madd letter","The Madd letter comes at the end"]),
q("ما المد المنفصل؟","أن يأتي حرف المد في آخر كلمة والهمز في أول التالية",["أن يجتمعا في كلمة واحدة","أن يأتي السكون بعد المد","أن يخلو الكلام من الهمز"],"What is separated Madd?","Madd letter at the end of a word and Hamzah at the start of the next",["Both in one word","Sukoon follows Madd","No Hamzah"]),
q("ما سبب المد اللازم؟","السكون الأصلي",["الهمز","التنوين","الشدة فقط"],"What causes obligatory Madd?","Original Sukoon",["Hamzah","Tanween","Shaddah only"]),
q("ما مقدار المد اللازم؟","ست حركات",["حركتان","أربع حركات","ثلاث حركات"],"How long is obligatory Madd?","Six counts",["Two counts","Four counts","Three counts"]),
q("ما سبب المد العارض للسكون؟","السكون العارض بسبب الوقف",["الهمز في أول الكلمة","التنوين","حرف مشدد"],"What causes temporary Madd due to stopping?","Temporary Sukoon caused by stopping",["Hamzah at the beginning","Tanween","A doubled letter"]),
q("ما أوجه المد العارض للسكون؟","القصر والتوسط والإشباع",["حركتان فقط","أربع حركات فقط","ست حركات فقط"],"What are the possible lengths of Madd Arid?","Two, four or six counts",["Two only","Four only","Six only"]),
q("ما المد البدل؟","أن تتقدم الهمزة على حرف المد",["أن يتأخر الهمز عن المد","أن يأتي السكون بعد المد","أن يأتي حرف المد بعد حرف مشدد"],"What is Madd Badal?","Hamzah comes before the Madd letter",["Hamzah comes after Madd","Sukoon follows Madd","Madd follows a doubled letter"])
],
qalqalah: [
q("ما معنى القلقلة؟","اضطراب الصوت عند النطق بالحرف الساكن",["إطالة الصوت","إخفاء الحرف","إدغام الحرف"],"What is Qalqalah?","An echoing sound when pronouncing a silent letter",["Lengthening the sound","Hiding the letter","Merging the letter"]),
q("ما حروف القلقلة؟","قطب جد",["يرملون","خص ضغط قظ","ء هـ ع ح غ خ"],"What are the Qalqalah letters?","Qutb Jad",["Yarmaloon","Kh-S-Dh-Gh-Q-Z","Throat letters"]),
q("كم عدد حروف القلقلة؟","خمسة",["ثلاثة","أربعة","ستة"],"How many Qalqalah letters are there?","Five",["Three","Four","Six"]),
q("ما الحرف الأول في حروف القلقلة؟","القاف",["الطاء","الباء","الجيم"],"What is the first Qalqalah letter?","Qaf",["Ta","Ba","Jeem"]),
q("ما الحرف الأخير في حروف القلقلة؟","الدال",["القاف","الطاء","الجيم"],"What is the last Qalqalah letter?","Dal",["Qaf","Ta","Jeem"]),
q("هل تظهر القلقلة في الحرف المتحرك؟","لا، تظهر في الحرف الساكن",["نعم دائما","في الحرف المفتوح فقط","في الحرف المكسور فقط"],"Does Qalqalah occur on a vowelled letter?","No, it occurs on a silent letter",["Yes, always","Only with Fatha","Only with Kasra"]),
q("ما سبب القلقلة؟","سكون أحد حروف قطب جد",["وجود الهمزة","وجود التنوين","وجود المد"],"What causes Qalqalah?","Sukoon on one of the Qutb Jad letters",["Hamzah","Tanween","Madd"]),
q("ما مراتب القلقلة المشهورة؟","صغرى وكبرى",["طويلة وقصيرة","ظاهرة وخفية","أصلية وفرعية"],"What are the commonly taught levels of Qalqalah?","Minor and major",["Long and short","Clear and hidden","Primary and secondary"]),
q("أين تقع القلقلة الصغرى غالبا؟","في وسط الكلمة عند سكون حرف القلقلة",["في أول الكلمة فقط","في آخر الكلمة عند الوقف فقط","بعد حرف المد"],"Where does minor Qalqalah usually occur?","In the middle of a word on a silent Qalqalah letter",["Only at the beginning","Only at the end when stopping","After a Madd letter"]),
q("متى تكون القلقلة الكبرى؟","عند الوقف على حرف قلقلة في آخر الكلمة",["عند وصل كلمتين","عند وجود التنوين","عند الابتداء بالكلمة"],"When does major Qalqalah occur?","When stopping on a Qalqalah letter at the end of a word",["When joining two words","With Tanween","When starting a word"]),
q("ما حروف القلقلة مجموعة؟","ق ط ب ج د",["ق ك ت ب ج","ي ر م ل و ن","ء هـ ع ح غ خ"],"Which set contains the Qalqalah letters?","Q T B J D",["Q K T B J","Y R M L W N","Throat letters"]),
q("أي الحروف الآتية من حروف القلقلة؟","الباء",["السين","الميم","اللام"],"Which of these is a Qalqalah letter?","Ba",["Seen","Meem","Lam"]),
q("أي الحروف الآتية ليس من حروف القلقلة؟","السين",["القاف","الطاء","الجيم"],"Which of these is not a Qalqalah letter?","Seen",["Qaf","Ta","Jeem"]),
q("هل القلقلة صفة لازمة لحروفها؟","نعم",["لا","في الباء فقط","في الدال فقط"],"Is Qalqalah an inherent quality of its letters?","Yes",["No","Only Ba","Only Dal"]),
q("ما المطلوب عند أداء القلقلة؟","إظهار نبرة للحرف الساكن دون إضافة حركة",["تحريك الحرف بفتحة","مد الصوت ست حركات","إخفاء الحرف"],"How should Qalqalah be pronounced?","Give the silent letter an echo without adding a vowel",["Add Fatha","Lengthen six counts","Hide the letter"]),
q("هل نضيف فتحة بعد حرف القلقلة؟","لا",["نعم","نضيف ضمة","نضيف كسرة"],"Do we add a Fatha after a Qalqalah letter?","No",["Yes","Add Damma","Add Kasra"]),
q("في كلمة (أَحَدْ) ما حرف القلقلة؟","الدال",["الحاء","الهمزة","الألف"],"Which letter has Qalqalah in Ahad?","Dal",["Ha","Hamzah","Alif"]),
q("في كلمة (يَجْعَلُونَ) ما حرف القلقلة الساكن؟","الجيم",["الياء","العين","اللام"],"Which letter has Qalqalah in Yaj'aloon?","Jeem",["Ya","Ain","Lam"]),
q("في كلمة (يَقْطَعُونَ) ما حرف القلقلة الساكن؟","القاف",["الطاء","العين","النون"],"Which letter has Qalqalah in Yaqta'oon?","Qaf",["Ta","Ain","Noon"]),
q("في كلمة (يَدْعُونَ) ما حرف القلقلة الساكن؟","الدال",["العين","الواو","النون"],"Which letter has Qalqalah in Yad'oon?","Dal",["Ain","Waw","Noon"]),
q("في كلمة (أَبْصَارِهِمْ) ما حرف القلقلة؟","الباء",["الصاد","الراء","الميم"],"Which letter has Qalqalah in Absarihim?","Ba",["Sad","Ra","Meem"]),
q("هل القلقلة تكون في القاف الساكنة؟","نعم",["لا","في القاف المتحركة فقط","في آخر الكلمة فقط"],"Does Qalqalah occur on a silent Qaf?","Yes",["No","Only on vowelled Qaf","Only at the end"]),
q("هل الطاء من حروف القلقلة؟","نعم",["لا","من حروف المد","من حروف الإظهار"],"Is Ta one of the Qalqalah letters?","Yes",["No","A Madd letter","An Izhar letter"]),
q("هل الجيم من حروف القلقلة؟","نعم",["لا","من حروف الغنة","من حروف المد"],"Is Jeem one of the Qalqalah letters?","Yes",["No","A Ghunnah letter","A Madd letter"]),
q("هل الباء من حروف القلقلة؟","نعم",["لا","من حروف المد","من حروف الحلق"],"Is Ba one of the Qalqalah letters?","Yes",["No","A Madd letter","A throat letter"]),
q("هل الدال من حروف القلقلة؟","نعم",["لا","من حروف المد","من حروف اللين"],"Is Dal one of the Qalqalah letters?","Yes",["No","A Madd letter","A Leen letter"]),
q("أي الكلمات الآتية تحتوي على حرف قلقلة ساكن؟","يَجْعَلُونَ",["يَكْتُبُونَ","يَسْمَعُونَ","يَلْعَبُونَ"],"Which word contains a silent Qalqalah letter?","Yaj'aloon",["Yaktuboon","Yasma'oon","Yal'aboon"]),
q("ما الفرق بين القلقلة الصغرى والكبرى؟","موضع الحرف وحالة الوقف",["عدد الحروف","مخرج الحرف","نوع المد"],"What distinguishes minor and major Qalqalah?","The letter's position and stopping",["Number of letters","Articulation point","Type of Madd"]),
q("هل تكون القلقلة الكبرى عند الوقف؟","نعم",["لا","عند الوصل فقط","عند الابتداء فقط"],"Does major Qalqalah occur when stopping?","Yes",["No","Only when joining","Only when starting"]),
q("إذا كان حرف القلقلة في وسط الكلمة ساكنا فما مرتبته غالبا؟","القلقلة الصغرى",["القلقلة الكبرى","المد الطبيعي","الإخفاء"],"What is the usual level when a silent Qalqalah letter is in the middle of a word?","Minor Qalqalah",["Major Qalqalah","Natural Madd","Ikhfa"]),
q("إذا وقفنا على كلمة آخرها حرف قلقلة ساكن فما المرتبة؟","القلقلة الكبرى",["القلقلة الصغرى","الإظهار","الإدغام"],"What level occurs when stopping on a word ending with a Qalqalah letter?","Major Qalqalah",["Minor Qalqalah","Izhar","Idgham"]),
q("هل يصح المبالغة في صوت القلقلة؟","لا",["نعم","نحولها إلى فتحة","نمدها ست حركات"],"Should Qalqalah be exaggerated?","No",["Yes","Turn it into Fatha","Lengthen it six counts"]),
q("هل القلقلة تعني إضافة حركة للحرف الساكن؟","لا",["نعم","إضافة فتحة","إضافة ضمة"],"Does Qalqalah mean adding a vowel to the silent letter?","No",["Yes","Adding Fatha","Adding Damma"]),
q("ما مخرج القاف؟","أقصى اللسان",["الشفتان","طرف اللسان","الحلق"],"Where is Qaf articulated?","Back of the tongue",["The lips","Tip of the tongue","The throat"]),
q("ما مخرج الطاء؟","طرف اللسان مع أصول الثنايا العليا",["الشفتان","أقصى الحلق","الخيشوم"],"Where is Ta articulated?","Tip of the tongue with the upper front teeth roots",["The lips","Deep throat","Nasal passage"]),
q("ما مخرج الباء؟","الشفتان",["الحلق","أقصى اللسان","الخيشوم"],"Where is Ba articulated?","The two lips",["The throat","Back of the tongue","Nasal passage"]),
q("ما مخرج الجيم؟","وسط اللسان",["الشفتان","الحلق","الخيشوم"],"Where is Jeem articulated?","Middle of the tongue",["The lips","The throat","Nasal passage"]),
q("ما مخرج الدال؟","طرف اللسان مع أصول الثنايا العليا",["الشفتان","الحلق","وسط اللسان"],"Where is Dal articulated?","Tip of the tongue with the upper front teeth roots",["The lips","The throat","Middle of the tongue"]),
q("هل القلقلة صفة لها علاقة بالسكون؟","نعم",["لا","بالمد فقط","بالغنة فقط"],"Is Qalqalah related to Sukoon?","Yes",["No","Only Madd","Only Ghunnah"]),
q("ما الحرف الذي ليس من حروف القلقلة؟","السين",["الدال","الباء","القاف"],"Which letter is not a Qalqalah letter?","Seen",["Dal","Ba","Qaf"]),
q("ما الحرف الذي يبدأ به ترتيب (قطب جد)؟","القاف",["الطاء","الباء","الجيم"],"Which letter begins the phrase Qutb Jad?","Qaf",["Ta","Ba","Jeem"]),
q("ما الحرف الذي يلي القاف في (قطب جد)؟","الطاء",["الباء","الجيم","الدال"],"Which letter follows Qaf in Qutb Jad?","Ta",["Ba","Jeem","Dal"]),
q("ما الحرف الذي يلي الطاء في (قطب جد)؟","الباء",["القاف","الجيم","الدال"],"Which letter follows Ta in Qutb Jad?","Ba",["Qaf","Jeem","Dal"]),
q("ما الحرف الذي يلي الباء في (قطب جد)؟","الجيم",["القاف","الطاء","الدال"],"Which letter follows Ba in Qutb Jad?","Jeem",["Qaf","Ta","Dal"]),
q("ما الحرف الذي يلي الجيم في (قطب جد)؟","الدال",["القاف","الطاء","الباء"],"Which letter follows Jeem in Qutb Jad?","Dal",["Qaf","Ta","Ba"]),
q("هل القلقلة من صفات الحروف؟","نعم",["لا","من أحكام النون فقط","من أحكام الميم فقط"],"Is Qalqalah one of the letter characteristics?","Yes",["No","Only a Noon rule","Only a Meem rule"]),
q("ما الهدف من القلقلة؟","بيان صوت حرف القلقلة الساكن",["إخفاء الحرف","إطالة المد","قلب الحرف"],"What is the purpose of Qalqalah?","To make the silent Qalqalah letter audible",["Hiding the letter","Lengthening Madd","Changing the letter"]),
q("ما الذي ينبغي تجنبه عند أداء القلقلة؟","توليد حركة زائدة",["إظهار الحرف","تحقيق السكون","وضوح الصوت"],"What should be avoided when pronouncing Qalqalah?","Creating an extra vowel",["Pronouncing the letter clearly","Maintaining Sukoon","Clear sound"]),
q("هل القلقلة في حروف (قطب جد) عند سكونها؟","نعم",["لا","عند فتحها فقط","عند كسرها فقط"],"Does Qalqalah occur on Qutb Jad letters when they are silent?","Yes",["No","Only with Fatha","Only with Kasra"])
],
  letters: [
q("ما أول حرف في اللغة العربية؟","الألف",["الباء","التاء","الثاء"],"What is the first Arabic letter?","Alif",["Baa","Taa","Thaa"]),
q("ما الحرف الذي يأتي بعد الألف؟","الباء",["التاء","الثاء","الجيم"],"Which letter comes after Alif?","Baa",["Taa","Thaa","Jeem"]),
q("ما الحرف الذي يأتي بعد الباء؟","التاء",["الثاء","الجيم","الحاء"],"Which letter comes after Baa?","Taa",["Thaa","Jeem","Haa"]),
q("كم عدد الحروف الهجائية العربية؟","28 حرفا",["26 حرفا","29 حرفا","30 حرفا"],"How many Arabic letters are there?","28",["26","29","30"]),
q("أي حرف يبدأ به اسم أسد؟","الألف",["الباء","السين","الدال"],"Which letter starts the word Asad?","Alif",["Baa","Seen","Dal"]),
q("أي حرف يبدأ به اسم بيت؟","الباء",["التاء","الثاء","الياء"],"Which letter starts Bayt?","Baa",["Taa","Thaa","Yaa"]),
q("أي حرف يبدأ به اسم تفاح؟","التاء",["الباء","الثاء","الفاء"],"Which letter starts Tuffah?","Taa",["Baa","Thaa","Faa"]),
q("أي حرف يبدأ به اسم ثعلب؟","الثاء",["التاء","الفاء","العين"],"Which letter starts Tha'lab?","Thaa",["Taa","Faa","Ayn"]),
q("أي حرف يبدأ به اسم جمل؟","الجيم",["الحاء","الخاء","الدال"],"Which letter starts Jamal?","Jeem",["Haa","Khaa","Dal"]),
q("أي حرف يبدأ به اسم حصان؟","الحاء",["الجيم","الخاء","السين"],"Which letter starts Hissan?","Haa",["Jeem","Khaa","Seen"]),
q("أي حرف يبدأ به اسم خروف؟","الخاء",["الحاء","الجيم","الراء"],"Which letter starts Kharouf?","Khaa",["Haa","Jeem","Raa"]),
q("أي حرف يأتي بعد الدال؟","الذال",["الراء","الزاي","السين"],"Which letter comes after Dal?","Dhal",["Raa","Zay","Seen"]),
q("أي حرف يأتي بعد الراء؟","الزاي",["السين","الشين","الدال"],"Which letter comes after Raa?","Zay",["Seen","Sheen","Dal"]),
q("ما الحرف الذي يأتي بعد السين؟","الشين",["الصاد","الضاد","الزاي"],"Which letter comes after Seen?","Sheen",["Sad","Dad","Zay"]),
q("ما الحرف الذي يأتي بعد الصاد؟","الضاد",["الطاء","الظاء","الشين"],"Which letter comes after Sad?","Dad",["Taa","Zhaa","Sheen"]),
q("ما الحرف الأخير في الحروف الهجائية؟","الياء",["الواو","الهاء","الهمزة"],"What is the last Arabic letter?","Yaa",["Waw","Haa","Hamzah"]),
q("أي الحروف له نقطة واحدة أسفل؟","الباء",["التاء","الثاء","النون"],"Which letter has one dot below?","Baa",["Taa","Thaa","Noon"]),
q("أي الحروف له نقطتان فوق؟","التاء",["الباء","النون","الياء"],"Which letter has two dots above?","Taa",["Baa","Noon","Yaa"]),
q("أي الحروف له ثلاث نقاط فوق؟","الثاء",["التاء","الباء","الجيم"],"Which letter has three dots above?","Thaa",["Taa","Baa","Jeem"]),
q("أي الحروف له نقطة واحدة فوق؟","النون",["الباء","التاء","الثاء"],"Which letter has one dot above?","Noon",["Baa","Taa","Thaa"]),
q("ما الحرف الذي يشبه الباء وله ثلاث نقاط؟","الثاء",["التاء","النون","الياء"],"Which letter resembles Baa but has three dots?","Thaa",["Taa","Noon","Yaa"]),
q("ما الحرف الذي يأتي بعد الميم؟","النون",["اللام","الهاء","الواو"],"Which letter comes after Meem?","Noon",["Lam","Haa","Waw"]),
q("ما الحرف الذي يأتي قبل الميم؟","اللام",["الكاف","النون","الهاء"],"Which letter comes before Meem?","Lam",["Kaf","Noon","Haa"]),
q("أي حرف نسمعه في بداية كلمة قمر؟","القاف",["الكاف","الميم","الراء"],"Which letter starts Qamar?","Qaf",["Kaf","Meem","Raa"]),
q("أي حرف نسمعه في بداية كلمة كتاب؟","الكاف",["القاف","التاء","الباء"],"Which letter starts Kitab?","Kaf",["Qaf","Taa","Baa"]),
q("أي حرف نسمعه في بداية كلمة ورد؟","الواو",["الراء","الدال","الزاي"],"Which letter starts Ward?","Waw",["Raa","Dal","Zay"]),
q("أي حرف نسمعه في بداية كلمة شمس؟","الشين",["السين","الصاد","الميم"],"Which letter starts Shams?","Sheen",["Seen","Sad","Meem"]),
q("أي حرف نسمعه في بداية كلمة صقر؟","الصاد",["السين","الضاد","القاف"],"Which letter starts Saqr?","Sad",["Seen","Dad","Qaf"]),
q("أي حرف نسمعه في بداية كلمة ضفدع؟","الضاد",["الصاد","الظاء","الفاء"],"Which letter starts Dufda'?","Dad",["Sad","Zhaa","Faa"]),
q("أي حرف نسمعه في بداية كلمة طائرة؟","الطاء",["التاء","الظاء","الراء"],"Which letter starts Taa'irah?","Taa",["Taa","Zhaa","Raa"]),
q("أي حرف نسمعه في بداية كلمة ظبي؟","الظاء",["الطاء","الضاد","الباء"],"Which letter starts Zaby?","Zhaa",["Taa","Dad","Baa"]),
q("أي حرف نسمعه في بداية كلمة عين؟","العين",["الغين","الألف","النون"],"Which letter starts Ayn?","Ayn",["Ghayn","Alif","Noon"]),
q("أي حرف نسمعه في بداية كلمة غزال؟","الغين",["العين","الزاي","اللام"],"Which letter starts Ghazal?","Ghayn",["Ayn","Zay","Lam"]),
q("أي حرف نسمعه في بداية كلمة فم؟","الفاء",["القاف","الميم","الباء"],"Which letter starts Fam?","Faa",["Qaf","Meem","Baa"]),
q("أي حرف نسمعه في بداية كلمة هلال؟","الهاء",["الحاء","الخاء","اللام"],"Which letter starts Hilal?","Haa",["Haa","Khaa","Lam"]),
q("أي حرف نسمعه في بداية كلمة ليمون؟","اللام",["الميم","النون","الياء"],"Which letter starts Laymoon?","Lam",["Meem","Noon","Yaa"]),
q("أي حرف نسمعه في بداية كلمة موز؟","الميم",["النون","الواو","الزاي"],"Which letter starts Mawz?","Meem",["Noon","Waw","Zay"]),
q("أي حرف نسمعه في بداية كلمة نجم؟","النون",["الميم","الجيم","الياء"],"Which letter starts Najm?","Noon",["Meem","Jeem","Yaa"]),
q("أي حرف نسمعه في بداية كلمة يد؟","الياء",["الدال","الذال","الباء"],"Which letter starts Yad?","Yaa",["Dal","Dhal","Baa"]),
q("أي حرف يأتي بعد الواو؟","الهاء",["النون","الياء","اللام"],"Which letter comes after Waw?","Haa",["Noon","Yaa","Lam"]),
q("أي حرف يأتي قبل الواو؟","النون",["الميم","الهاء","الياء"],"Which letter comes before Waw?","Noon",["Meem","Haa","Yaa"]),
q("ما الحرف الذي يأتي بعد العين؟","الغين",["الفاء","القاف","الكاف"],"Which letter comes after Ayn?","Ghayn",["Faa","Qaf","Kaf"]),
q("ما الحرف الذي يأتي بعد الفاء؟","القاف",["الغين","الكاف","اللام"],"Which letter comes after Faa?","Qaf",["Ghayn","Kaf","Lam"]),
q("ما الحرف الذي يأتي بعد القاف؟","الكاف",["اللام","الميم","النون"],"Which letter comes after Qaf?","Kaf",["Lam","Meem","Noon"]),
q("ما الحرف الذي يأتي بعد الكاف؟","اللام",["الميم","النون","القاف"],"Which letter comes after Kaf?","Lam",["Meem","Noon","Qaf"]),
q("ما الحرف الذي يأتي بعد اللام؟","الميم",["النون","الهاء","الواو"],"Which letter comes after Lam?","Meem",["Noon","Haa","Waw"]),
q("ما الحرف الذي يأتي بعد النون؟","الهاء",["الميم","الواو","الياء"],"Which letter comes after Noon?","Haa",["Meem","Waw","Yaa"]),
q("أي مجموعة تمثل الحروف الأولى بالترتيب؟","أ ب ت ث",["ب ت ث ج","أ ت ب ث","ث ت ب أ"],"Which group shows the first letters in order?","A B T Th",["B T Th J","A T B Th","Th T B A"]),
q("أي حرف يقع بين الجيم والخاء؟","الحاء",["الدال","الثاء","الراء"],"Which letter is between Jeem and Khaa?","Haa",["Dal","Thaa","Raa"]),
q("أي حرف يقع بين السين والضاد؟","الشين",["الصاد","الزاي","الطاء"],"Which letter is between Seen and Dad?","Sheen",["Sad","Zay","Taa"]),
q("أي حرف يقع بين العين والكاف؟","الغين",["الفاء","القاف","اللام"],"Which letter is between Ayn and Kaf?","Ghayn",["Faa","Qaf","Lam"])
],
harakat: [
q("ما الحركات القصيرة في اللغة العربية؟","الفتحة والكسرة والضمة",["الفتحة والسكون والمد","التنوين والشدة","الألف والواو والياء"],"What are the short vowels in Arabic?","Fatha, Kasra and Damma",["Fatha, Sukoon and Madd","Tanween and Shadda","Alif, Waw and Yaa"]),
q("ما علامة الفتحة؟","ـَ",["ـِ","ـُ","ـْ"],"What is the Fatha sign?","ـَ",["ـِ","ـُ","ـْ"]),
q("ما علامة الكسرة؟","ـِ",["ـَ","ـُ","ـْ"],"What is the Kasra sign?","ـِ",["ـَ","ـُ","ـْ"]),
q("ما علامة الضمة؟","ـُ",["ـَ","ـِ","ـْ"],"What is the Damma sign?","ـُ",["ـَ","ـِ","ـْ"]),
q("أين توضع الفتحة؟","فوق الحرف",["تحت الحرف","قبل الحرف","بعد الحرف"],"Where is Fatha placed?","Above the letter",["Below the letter","Before the letter","After the letter"]),
q("أين توضع الكسرة؟","تحت الحرف",["فوق الحرف","قبل الحرف","بعد الحرف"],"Where is Kasra placed?","Below the letter",["Above the letter","Before the letter","After the letter"]),
q("أين توضع الضمة؟","فوق الحرف",["تحت الحرف","قبل الحرف","بعد الحرف"],"Where is Damma placed?","Above the letter",["Below the letter","Before the letter","After the letter"]),
q("كيف ننطق بَ؟","بَـ",["بِـ","بُـ","بْ"],"How do we pronounce بَ?","Ba",["Bi","Bu","B"]),
q("كيف ننطق بِ؟","بِـ",["بَـ","بُـ","بْ"],"How do we pronounce بِ?","Bi",["Ba","Bu","B"]),
q("كيف ننطق بُ؟","بُـ",["بَـ","بِـ","بْ"],"How do we pronounce بُ?","Bu",["Ba","Bi","B"]),
q("أي مقطع يحتوي على فتحة؟","تَ",["تِ","تُ","تْ"],"Which syllable has Fatha?","تَ",["تِ","تُ","تْ"]),
q("أي مقطع يحتوي على كسرة؟","مِ",["مَ","مُ","مْ"],"Which syllable has Kasra?","مِ",["مَ","مُ","مْ"]),
q("أي مقطع يحتوي على ضمة؟","سُ",["سَ","سِ","سْ"],"Which syllable has Damma?","سُ",["سَ","سِ","سْ"]),
q("ما نطق كلمة كَتَبَ؟","كَتَبَ",["كُتِبَ","كِتَاب","كَاتِب"],"How is كَتَبَ pronounced?","Kataba",["Kutiba","Kitaab","Kaatib"]),
q("ما الحركة على حرف الكاف في كَتَبَ؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Kaf in كَتَبَ?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة على حرف التاء في كَتَبَ؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Taa in كَتَبَ?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة على حرف الباء في كَتَبَ؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Baa in كَتَبَ?","Fatha",["Kasra","Damma","Sukoon"]),
q("أي كلمة تبدأ بكسرة؟","كِتاب",["كَتَبَ","كُتُب","قَلَم"],"Which word begins with Kasra?","كِتاب",["كَتَبَ","كُتُب","قَلَم"]),
q("أي كلمة تبدأ بضمة؟","كُتُب",["كَتَبَ","كِتاب","قَلَم"],"Which word begins with Damma?","كُتُب",["كَتَبَ","كِتاب","قَلَم"]),
q("أي كلمة تبدأ بفتحة؟","قَلَم",["كِتاب","كُتُب","مِفتاح"],"Which word begins with Fatha?","قَلَم",["كِتاب","كُتُب","مِفتاح"]),
q("ما الحركة التي نسمع معها صوت أَ؟","الفتحة",["الكسرة","الضمة","السكون"],"Which vowel gives the sound a?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة التي نسمع معها صوت إِ؟","الكسرة",["الفتحة","الضمة","السكون"],"Which vowel gives the sound i?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة التي نسمع معها صوت أُ؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel gives the sound u?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة الموجودة على حرف الميم في مُعَلِّم؟","الضمة",["الفتحة","الكسرة","السكون"],"What vowel is on Meem in مُعَلِّم?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة الموجودة على حرف السين في سَمَك؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Seen in سَمَك?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة الموجودة على حرف اللام في لِسان؟","الكسرة",["الفتحة","الضمة","السكون"],"What vowel is on Lam in لِسان?","Kasra",["Fatha","Damma","Sukoon"]),
q("أي حرف عليه ضمة في جُبْن؟","الجيم",["الباء","النون","لا يوجد"],"Which letter has Damma in جُبْن?","Jeem",["Baa","Noon","None"]),
q("أي حرف عليه فتحة في فَتَحَ؟","الفاء والتاء والحاء",["الفاء فقط","التاء فقط","الحاء فقط"],"Which letters have Fatha in فَتَحَ?","Faa, Taa and Haa",["Faa only","Taa only","Haa only"]),
q("أي كلمة تحتوي على ثلاث فتحات؟","ذَهَبَ",["ذُهُب","ذِهْب","ذَهْب"],"Which word has three Fathas?","ذَهَبَ",["ذُهُب","ذِهْب","ذَهْب"]),
q("أي كلمة تحتوي على ضمتين؟","رُسُل",["رَسَل","رِسِل","رَسُل"],"Which word has two Damma sounds?","رُسُل",["رَسَل","رِسِل","رَسُل"]),
q("أي كلمة تحتوي على كسرتين؟","إِبِل",["أَبَل","أُبُل","إَبَل"],"Which word has two Kasra sounds?","إِبِل",["أَبَل","أُبُل","إَبَل"]),
q("ما الحركة التي تجعل صوت الحرف مفتوحا؟","الفتحة",["الكسرة","الضمة","السكون"],"Which vowel makes the letter sound open?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة التي تجعل صوت الحرف مكسورا؟","الكسرة",["الفتحة","الضمة","السكون"],"Which vowel gives the letter an i sound?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة التي تجعل الشفتين مستديرتين؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel is pronounced with rounded lips?","Damma",["Fatha","Kasra","Sukoon"]),
q("هل الفتحة توضع فوق الحرف؟","نعم",["لا","تحت الحرف","قبل الحرف"],"Is Fatha placed above the letter?","Yes",["No","Below the letter","Before the letter"]),
q("هل الكسرة توضع تحت الحرف؟","نعم",["لا","فوق الحرف","بعد الحرف"],"Is Kasra placed below the letter?","Yes",["No","Above the letter","After the letter"]),
q("هل الضمة توضع تحت الحرف؟","لا",["نعم","دائما","أحيانا"],"Is Damma placed below the letter?","No",["Yes","Always","Sometimes"]),
q("ما الحركة على حرف الراء في رُز؟","الضمة",["الفتحة","الكسرة","السكون"],"What vowel is on Raa in رُز?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة على حرف الباء في بِنت؟","الكسرة",["الفتحة","الضمة","السكون"],"What vowel is on Baa in بِنت?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة على حرف الدال في دَرَسَ؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Dal in دَرَسَ?","Fatha",["Kasra","Damma","Sukoon"]),
q("أي مقطع نطقه مَ؟","مَ",["مِ","مُ","مْ"],"Which syllable sounds like ma?","مَ",["مِ","مُ","مْ"]),
q("أي مقطع نطقه لِ؟","لِ",["لَ","لُ","لْ"],"Which syllable sounds like li?","لِ",["لَ","لُ","لْ"]),
q("أي مقطع نطقه نُ؟","نُ",["نَ","نِ","نْ"],"Which syllable sounds like nu?","نُ",["نَ","نِ","نْ"]),
q("ما الفرق بين بَ وبِ؟","الأولى بفتحة والثانية بكسرة",["الأولى بضمة والثانية بفتحة","لا فرق","الأولى بسكون والثانية بضمة"],"What is the difference between بَ and بِ?","The first has Fatha and the second Kasra",["The first has Damma and the second Fatha","No difference","The first has Sukoon and the second Damma"]),
q("ما الفرق بين تُ وتَ؟","الأولى بضمة والثانية بفتحة",["الأولى بكسرة والثانية بضمة","لا فرق","الأولى بفتحة والثانية بكسرة"],"What is the difference between تُ and تَ?","The first has Damma and the second Fatha",["The first has Kasra and the second Damma","No difference","The first has Fatha and the second Kasra"]),
q("ما الفرق بين سِ وسُ؟","الأولى بكسرة والثانية بضمة",["الأولى بفتحة والثانية بسكون","لا فرق","الأولى بضمة والثانية بفتحة"],"What is the difference between سِ and سُ?","The first has Kasra and the second Damma",["The first has Fatha and the second Sukoon","No difference","The first has Damma and the second Fatha"]),
q("هل الحركات القصيرة تطيل الصوت مثل المد؟","لا",["نعم","دائما","في كل الكلمات"],"Do short vowels lengthen the sound like Madd?","No",["Yes","Always","In every word"]),
q("أي من الآتي ليس حركة قصيرة؟","السكون",["الفتحة","الكسرة","الضمة"],"Which of these is not a short vowel?","Sukoon",["Fatha","Kasra","Damma"]),
q("كم عدد الحركات القصيرة الأساسية؟","ثلاث",["اثنتان","أربع","خمس"],"How many basic short vowels are there?","Three",["Two","Four","Five"]),
q("ما فائدة تعلم الحركات؟","قراءة الحروف والكلمات قراءة صحيحة",["حذف الحروف","تغيير ترتيب الكلمات","إطالة كل الأصوات"],"Why do we learn short vowels?","To read letters and words correctly",["To remove letters","To change word order","To lengthen every sound"])
],
  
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
  quran:[
    ["noon","أحكام النون الساكنة","Noon Sakinah Rules"],
    ["meem","أحكام الميم الساكنة","Meem Sakinah Rules"],
    ["madd","أحكام المدود","Madd Rules"],
    ["qalqalah","القلقلة","Qalqalah"],
    ["tajweed","اختبار التجويد الشامل","Tajweed Quiz"]
  ],
  arabic:[
    ["letters","الحروف الهجائية","Arabic Alphabet"],
    ["harakat","الحركات القصيرة","Short Vowels"],
    ["tanween","التنوين","Tanween"],
    ["shadda","الشدة","Shaddah"],
    ["grammar","تحدي النحو","Grammar Challenge"],
    ["words","معاني الكلمات","Word Meanings"]
  ],
  islamic:[
    ["belief","العقيدة","Islamic Beliefs"],
    ["worship","العبادات","Worship"]
  ],
  languages:[
    ["english","مفردات الإنجليزية","English Vocabulary"],
    ["translation","تحدي الترجمة","Translation Challenge"]
  ],
  curricula:[
    ["math","تحدي الحساب","Math Challenge"],
    ["general","معلومات عامة","General Knowledge"]
  ]
};

function q(ar,correct,wrong,en,correctEn,wrongEn){
  return {ar,correct,wrong,en,correctEn,wrongEn};
}

const bank = {
  
noon: [
q("ما أحكام النون الساكنة والتنوين؟","أربعة أحكام",["ثلاثة أحكام","خمسة أحكام","حكمان"],"How many rules apply to Noon Sakinah and Tanween?","Four",["Three","Five","Two"]),
q("ما حروف الإظهار الحلقي؟","ء هـ ع ح غ خ",["ي ر م ل و ن","ق ط ب ج د","س ش ص ض"],"What are the throat letters of Izhar?","ء هـ ع ح غ خ",["Y R M L W N","Q T B J D","S SH SAD DAD"]),
q("كم عدد حروف الإظهار؟","ستة",["خمسة","أربعة","سبعة"],"How many Izhar letters are there?","Six",["Five","Four","Seven"]),
q("ما معنى الإظهار؟","إخراج الحرف من مخرجه بوضوح",["إدخال حرف في حرف","قلب النون ميما","إخفاء النون"],"What does Izhar mean?","Pronouncing the letter clearly",["Merging one letter into another","Changing Noon into Meem","Hiding Noon"]),
q("ما حروف الإدغام؟","يرملون",["ء هـ ع ح غ خ","ق ط ب ج د","ص ذ ث ك ج"],"What are the Idgham letters?","Yarmaloon",["Throat letters","Q T B J D","SAD DHAL THA KAF JEEM"]),
q("كم عدد حروف الإدغام؟","ستة",["أربعة","خمسة","سبعة"],"How many Idgham letters are there?","Six",["Four","Five","Seven"]),
q("ما حروف الإدغام بغنة؟","ي ن م و",["ل ر","ء هـ ع ح","ق ط ب"],"Which letters cause Idgham with Ghunnah?","Y N M W",["L R","Throat letters","Q T B"]),
q("ما حروف الإدغام بغير غنة؟","ل ر",["ي ن م و","ء هـ ع ح","ق ط ب ج"],"Which letters cause Idgham without Ghunnah?","L R",["Y N M W","Throat letters","Q T B J"]),
q("ما حكم النون الساكنة قبل الباء؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule when Noon Sakinah is followed by Baa?","Iqlab",["Izhar","Idgham","Ikhfa"]),
q("ما حرف الإقلاب؟","الباء",["الميم","اللام","الراء"],"Which letter causes Iqlab?","Baa",["Meem","Lam","Raa"]),
q("كم عدد حروف الإقلاب؟","حرف واحد",["حرفان","ثلاثة","ستة"],"How many Iqlab letters are there?","One",["Two","Three","Six"]),
q("ما معنى الإقلاب؟","قلب النون الساكنة أو التنوين ميما مخفاة",["إظهار النون","إدغام النون في اللام","حذف النون"],"What does Iqlab mean?","Changing Noon into a concealed Meem",["Pronouncing Noon clearly","Merging Noon into Lam","Removing Noon"]),
q("كم عدد حروف الإخفاء الحقيقي؟","خمسة عشر",["ستة","ستة عشر","أربعة عشر"],"How many Ikhfa letters are there?","Fifteen",["Six","Sixteen","Fourteen"]),
q("ما الحكم في (مِنْ بَعْدِ)؟","الإقلاب",["الإظهار","الإدغام","الإخفاء"],"What is the rule in Min Ba'd?","Iqlab",["Izhar","Idgham","Ikhfa"]),
q("ما الحكم في (مِنْ هَادٍ)؟","الإظهار الحلقي",["الإدغام","الإقلاب","الإخفاء"],"What is the rule in Min Haad?","Izhar Halqi",["Idgham","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ رَبِّهِمْ)؟","الإدغام بغير غنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Rabbihim?","Idgham without Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحكم في (مِنْ يَعْمَلْ)؟","الإدغام بغنة",["الإظهار","الإقلاب","الإخفاء"],"What is the rule in Min Ya'mal?","Idgham with Ghunnah",["Izhar","Iqlab","Ikhfa"]),
q("ما الحركة التي نسمع معها صوت أُ؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel gives the sound u?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة الموجودة على حرف الميم في مُعَلِّم؟","الضمة",["الفتحة","الكسرة","السكون"],"What vowel is on Meem in مُعَلِّم?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة الموجودة على حرف السين في سَمَك؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Seen in سَمَك?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة الموجودة على حرف اللام في لِسان؟","الكسرة",["الفتحة","الضمة","السكون"],"What vowel is on Lam in لِسان?","Kasra",["Fatha","Damma","Sukoon"]),
q("أي حرف عليه ضمة في جُبْن؟","الجيم",["الباء","النون","لا يوجد"],"Which letter has Damma in جُبْن?","Jeem",["Baa","Noon","None"]),
q("أي حرف عليه فتحة في فَتَحَ؟","الفاء والتاء والحاء",["الفاء فقط","التاء فقط","الحاء فقط"],"Which letters have Fatha in فَتَحَ?","Faa, Taa and Haa",["Faa only","Taa only","Haa only"]),
q("أي كلمة تحتوي على ثلاث فتحات؟","ذَهَبَ",["ذُهُب","ذِهْب","ذَهْب"],"Which word has three Fathas?","ذَهَبَ",["ذُهُب","ذِهْب","ذَهْب"]),
q("أي كلمة تحتوي على ضمتين؟","رُسُل",["رَسَل","رِسِل","رَسُل"],"Which word has two Damma sounds?","رُسُل",["رَسَل","رِسِل","رَسُل"]),
q("أي كلمة تحتوي على كسرتين؟","إِبِل",["أَبَل","أُبُل","إَبَل"],"Which word has two Kasra sounds?","إِبِل",["أَبَل","أُبُل","إَبَل"]),
q("ما الحركة التي تجعل صوت الحرف مفتوحا؟","الفتحة",["الكسرة","الضمة","السكون"],"Which vowel makes the letter sound open?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة التي تجعل صوت الحرف مكسورا؟","الكسرة",["الفتحة","الضمة","السكون"],"Which vowel gives the letter an i sound?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة التي تجعل الشفتين مستديرتين؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel is pronounced with rounded lips?","Damma",["Fatha","Kasra","Sukoon"]),
q("هل الفتحة توضع فوق الحرف؟","نعم",["لا","تحت الحرف","قبل الحرف"],"Is Fatha placed above the letter?","Yes",["No","Below the letter","Before the letter"]),
q("هل الكسرة توضع تحت الحرف؟","نعم",["لا","فوق الحرف","بعد الحرف"],"Is Kasra placed below the letter?","Yes",["No","Above the letter","After the letter"]),
q("هل الضمة توضع تحت الحرف؟","لا",["نعم","دائما","أحيانا"],"Is Damma placed below the letter?","No",["Yes","Always","Sometimes"]),
q("ما الحركة على حرف الراء في رُز؟","الضمة",["الفتحة","الكسرة","السكون"],"What vowel is on Raa in رُز?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة على حرف الباء في بِنت؟","الكسرة",["الفتحة","الضمة","السكون"],"What vowel is on Baa in بِنت?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة على حرف الدال في دَرَسَ؟","الفتحة",["الكسرة","الضمة","السكون"],"What vowel is on Dal in دَرَسَ?","Fatha",["Kasra","Damma","Sukoon"]),
q("أي مقطع نطقه مَ؟","مَ",["مِ","مُ","مْ"],"Which syllable sounds like ma?","مَ",["مِ","مُ","مْ"]),
q("أي مقطع نطقه لِ؟","لِ",["لَ","لُ","لْ"],"Which syllable sounds like li?","لِ",["لَ","لُ","لْ"]),
q("أي مقطع نطقه نُ؟","نُ",["نَ","نِ","نْ"],"Which syllable sounds like nu?","نُ",["نَ","نِ","نْ"]),
q("ما الفرق بين بَ وبِ؟","الأولى بفتحة والثانية بكسرة",["الأولى بضمة والثانية بفتحة","لا فرق","الأولى بسكون والثانية بضمة"],"What is the difference between بَ and بِ?","The first has Fatha and the second Kasra",["The first has Damma and the second Fatha","No difference","The first has Sukoon and the second Damma"]),
q("ما الفرق بين تُ وتَ؟","الأولى بضمة والثانية بفتحة",["الأولى بكسرة والثانية بضمة","لا فرق","الأولى بفتحة والثانية بكسرة"],"What is the difference between تُ and تَ?","The first has Damma and the second Fatha",["The first has Kasra and the second Damma","No difference","The first has Fatha and the second Kasra"]),
q("ما الفرق بين سِ وسُ؟","الأولى بكسرة والثانية بضمة",["الأولى بفتحة والثانية بسكون","لا فرق","الأولى بضمة والثانية بفتحة"],"What is the difference between سِ and سُ?","The first has Kasra and the second Damma",["The first has Fatha and the second Sukoon","No difference","The first has Damma and the second Fatha"]),
q("هل الحركات القصيرة تطيل الصوت مثل المد؟","لا",["نعم","دائما","في كل الكلمات"],"Do short vowels lengthen the sound like Madd?","No",["Yes","Always","In every word"]),
q("أي من الآتي ليس حركة قصيرة؟","السكون",["الفتحة","الكسرة","الضمة"],"Which of these is not a short vowel?","Sukoon",["Fatha","Kasra","Damma"]),
q("كم عدد الحركات القصيرة الأساسية؟","ثلاث",["اثنتان","أربع","خمس"],"How many basic short vowels are there?","Three",["Two","Four","Five"]),
q("ما فائدة تعلم الحركات؟","قراءة الحروف والكلمات قراءة صحيحة",["حذف الحروف","تغيير ترتيب الكلمات","إطالة كل الأصوات"],"Why do we learn short vowels?","To read letters and words correctly",["To remove letters","To change word order","To lengthen every sound"])
],
tanween: [
q("ما التنوين؟","نون ساكنة زائدة تنطق ولا تكتب",["حرف متحرك","حرف مد","شدة"],"What is Tanween?","An extra silent Noon pronounced but not written",["A vowelled letter","A Madd letter","Shaddah"]),
q("كم نوعا للتنوين؟","ثلاثة أنواع",["نوعان","أربعة أنواع","خمسة أنواع"],"How many types of Tanween are there?","Three types",["Two","Four","Five"]),
q("ما أنواع التنوين؟","فتح وضم وكسر",["فتح وكسر فقط","ضم وسكون","مد وشدة"],"What are the types of Tanween?","Fath, Damm and Kasr",["Fath and Kasr only","Damm and Sukoon","Madd and Shaddah"]),
q("ما علامة تنوين الفتح؟","ـً",["ـٌ","ـٍ","ـْ"],"What is the Fath Tanween sign?","ـً",["ـٌ","ـٍ","ـْ"]),
q("ما علامة تنوين الضم؟","ـٌ",["ـً","ـٍ","ـْ"],"What is the Damm Tanween sign?","ـٌ",["ـً","ـٍ","ـْ"]),
q("ما علامة تنوين الكسر؟","ـٍ",["ـً","ـٌ","ـْ"],"What is the Kasr Tanween sign?","ـٍ",["ـً","ـٌ","ـْ"]),
q("أين توضع علامة تنوين الفتح غالبا؟","فوق الحرف الأخير",["تحت الحرف الأول","قبل الكلمة","وسط الكلمة"],"Where is Fath Tanween usually placed?","Above the final letter",["Below the first letter","Before the word","In the middle"]),
q("أين توضع علامة تنوين الضم؟","فوق الحرف الأخير",["تحت الحرف الأخير","قبل الكلمة","وسط الكلمة"],"Where is Damm Tanween placed?","Above the final letter",["Below the final letter","Before the word","In the middle"]),
q("أين توضع علامة تنوين الكسر؟","تحت الحرف الأخير",["فوق الحرف الأخير","قبل الكلمة","وسط الكلمة"],"Where is Kasr Tanween placed?","Below the final letter",["Above the final letter","Before the word","In the middle"]),
q("أي كلمة بها تنوين فتح؟","كتابًا",["كتابٌ","كتابٍ","الكتاب"],"Which word has Fath Tanween?","كتابًا",["كتابٌ","كتابٍ","الكتاب"]),
q("أي كلمة بها تنوين ضم؟","كتابٌ",["كتابًا","كتابٍ","الكتاب"],"Which word has Damm Tanween?","كتابٌ",["كتابًا","كتابٍ","الكتاب"]),
q("أي كلمة بها تنوين كسر؟","كتابٍ",["كتابًا","كتابٌ","الكتاب"],"Which word has Kasr Tanween?","كتابٍ",["كتابًا","كتابٌ","الكتاب"]),
q("ما التنوين في كلمة قلمٌ؟","تنوين ضم",["تنوين فتح","تنوين كسر","لا يوجد تنوين"],"What type of Tanween is in قلمٌ?","Damm Tanween",["Fath Tanween","Kasr Tanween","No Tanween"]),
q("ما التنوين في كلمة بابًا؟","تنوين فتح",["تنوين ضم","تنوين كسر","لا يوجد تنوين"],"What type of Tanween is in بابًا?","Fath Tanween",["Damm Tanween","Kasr Tanween","No Tanween"]),
q("ما التنوين في كلمة بيتٍ؟","تنوين كسر",["تنوين فتح","تنوين ضم","لا يوجد تنوين"],"What type of Tanween is in بيتٍ?","Kasr Tanween",["Fath Tanween","Damm Tanween","No Tanween"]),
q("كيف ننطق كلمة كتابٌ عند الوصل؟","كتابُن",["كتابَن","كتابِن","كتابْ"],"How is كتابٌ pronounced when continuing?","Kitaabun",["Kitaaban","Kitaabin","Kitaab"]),
q("كيف ننطق كلمة كتابًا عند الوصل؟","كتابَن",["كتابُن","كتابِن","كتابْ"],"How is كتابًا pronounced when continuing?","Kitaaban",["Kitaabun","Kitaabin","Kitaab"]),
q("كيف ننطق كلمة كتابٍ عند الوصل؟","كتابِن",["كتابُن","كتابَن","كتابْ"],"How is كتابٍ pronounced when continuing?","Kitaabin",["Kitaabun","Kitaaban","Kitaab"]),
q("ما الصوت الذي يضاف عند نطق التنوين؟","صوت النون الساكنة",["صوت الميم","صوت اللام","صوت المد"],"What sound is added when pronouncing Tanween?","The sound of silent Noon",["Meem","Lam","Madd"]),
q("هل التنوين يكتب نونا مستقلة؟","لا",["نعم","دائما","في أول الكلمة"],"Is Tanween written as a separate Noon?","No",["Yes","Always","At the beginning"]),
q("أي كلمة لا تحتوي على تنوين؟","الكتاب",["كتابٌ","كتابًا","كتابٍ"],"Which word has no Tanween?","الكتاب",["كتابٌ","كتابًا","كتابٍ"]),
q("ما نوع التنوين في كلمة طالبٌ؟","ضم",["فتح","كسر","سكون"],"What Tanween is in طالبٌ?","Damm",["Fath","Kasr","Sukoon"]),
q("ما نوع التنوين في كلمة طالبًا؟","فتح",["ضم","كسر","سكون"],"What Tanween is in طالبًا?","Fath",["Damm","Kasr","Sukoon"]),
q("ما نوع التنوين في كلمة طالبٍ؟","كسر",["فتح","ضم","سكون"],"What Tanween is in طالبٍ?","Kasr",["Fath","Damm","Sukoon"]),
q("أي علامة توضع تحت الحرف للدلالة على التنوين؟","ـٍ",["ـً","ـٌ","ـَ"],"Which sign is placed below the letter for Tanween?","ـٍ",["ـً","ـٌ","ـَ"]),
q("أي علامة تدل على صوت (ـُن)؟","ـٌ",["ـً","ـٍ","ـُ"],"Which sign represents the sound un?","ـٌ",["ـً","ـٍ","ـُ"]),
q("أي علامة تدل على صوت (ـَن)؟","ـً",["ـٌ","ـٍ","ـَ"],"Which sign represents the sound an?","ـً",["ـٌ","ـٍ","ـَ"]),
q("أي علامة تدل على صوت (ـِن)؟","ـٍ",["ـً","ـٌ","ـِ"],"Which sign represents the sound in?","ـٍ",["ـً","ـٌ","ـِ"]),
q("هل التنوين يكون في أول الكلمة؟","لا",["نعم","غالبا","دائما"],"Does Tanween occur at the beginning of a word?","No",["Yes","Usually","Always"]),
q("أين يأتي التنوين في الكلمة؟","في آخر الاسم",["في أول الفعل","في وسط كل كلمة","في أول الحرف"],"Where does Tanween occur?","At the end of a noun",["At the beginning of a verb","In the middle of every word","At the beginning of a letter"]),
q("هل تدخل أل التعريف والتنوين على الاسم نفسه معا؟","لا",["نعم","دائما","في كل الحالات"],"Can the definite article Al and Tanween occur together on the same noun?","No",["Yes","Always","In every case"]),
q("أي كلمة اسم نكرة منونة؟","قلمٌ",["القلم","هذا القلم","قلم"],"Which is an indefinite noun with Tanween?","قلمٌ",["The pen","This pen","قلم"]),
q("أي كلمة تدل على تنوين الفتح؟","ولدًا",["ولدٌ","ولدٍ","الولد"],"Which word has Fath Tanween?","ولدًا",["ولدٌ","ولدٍ","الولد"]),
q("أي كلمة تدل على تنوين الضم؟","ولدٌ",["ولدًا","ولدٍ","الولد"],"Which word has Damm Tanween?","ولدٌ",["ولدًا","ولدٍ","الولد"]),
q("أي كلمة تدل على تنوين الكسر؟","ولدٍ",["ولدًا","ولدٌ","الولد"],"Which word has Kasr Tanween?","ولدٍ",["ولدًا","ولدٌ","الولد"]),
q("ما التنوين الموجود في كلمة مسجدٍ؟","تنوين كسر",["تنوين فتح","تنوين ضم","لا يوجد"],"What Tanween is in مسجدٍ?","Kasr Tanween",["Fath Tanween","Damm Tanween","None"]),
q("ما التنوين الموجود في كلمة نورٌ؟","تنوين ضم",["تنوين فتح","تنوين كسر","لا يوجد"],"What Tanween is in نورٌ?","Damm Tanween",["Fath Tanween","Kasr Tanween","None"]),
q("ما التنوين الموجود في كلمة طريقًا؟","تنوين فتح",["تنوين ضم","تنوين كسر","لا يوجد"],"What Tanween is in طريقًا?","Fath Tanween",["Damm Tanween","Kasr Tanween","None"]),
q("هل التنوين من علامات الاسم؟","نعم",["لا","من علامات الفعل فقط","من علامات الحرف فقط"],"Is Tanween one of the signs of a noun?","Yes",["No","Only a verb sign","Only a particle sign"]),
q("أي كلمة منونة تنوين ضم؟","بابٌ",["بابًا","بابٍ","الباب"],"Which word has Damm Tanween?","بابٌ",["بابًا","بابٍ","الباب"]),
q("أي كلمة منونة تنوين فتح؟","نهرًا",["نهرٌ","نهرٍ","النهر"],"Which word has Fath Tanween?","نهرًا",["نهرٌ","نهرٍ","النهر"]),
q("أي كلمة منونة تنوين كسر؟","نهرٍ",["نهرًا","نهرٌ","النهر"],"Which word has Kasr Tanween?","نهرٍ",["نهرًا","نهرٌ","النهر"]),
q("ما الفرق بين قلمٌ وقلمٍ؟","الأول تنوين ضم والثاني تنوين كسر",["الأول فتح والثاني ضم","لا فرق","الأول كسر والثاني فتح"],"What is the difference between قلمٌ and قلمٍ?","The first has Damm Tanween and the second Kasr Tanween",["The first Fath and second Damm","No difference","The first Kasr and second Fath"]),
q("ما الفرق بين بيتًا وبيتٌ؟","الأول تنوين فتح والثاني تنوين ضم",["الأول كسر والثاني فتح","لا فرق","الأول ضم والثاني كسر"],"What is the difference between بيتًا and بيتٌ?","The first has Fath Tanween and the second Damm Tanween",["The first Kasr and second Fath","No difference","The first Damm and second Kasr"]),
q("ما الحرف الذي يظهر صوته في التنوين؟","النون",["الميم","اللام","الواو"],"Which letter sound is heard in Tanween?","Noon",["Meem","Lam","Waw"]),
q("هل يختلف شكل التنوين باختلاف نوعه؟","نعم",["لا","لا يظهر","يكون شكلا واحدا"],"Does the Tanween sign change according to its type?","Yes",["No","It is not shown","It has one form"]),
q("ماذا يحدث للتنوين عند الوقف غالبا؟","يسقط نطقه",["يتحول إلى شدة","يطول دائما","يتحول إلى كسرة"],"What generally happens to Tanween when stopping?","Its pronunciation is dropped",["It becomes Shaddah","It is always lengthened","It becomes Kasra"]),
q("أي كلمة تنتهي بتنوين ضم؟","معلّمٌ",["معلّمًا","معلّمٍ","المعلّم"],"Which word ends with Damm Tanween?","معلّمٌ",["معلّمًا","معلّمٍ","المعلّم"]),
q("أي كلمة تنتهي بتنوين كسر؟","معلّمٍ",["معلّمًا","معلّمٌ","المعلّم"],"Which word ends with Kasr Tanween?","معلّمٍ",["معلّمًا","معلّمٌ","المعلّم"]),
q("أي كلمة تنتهي بتنوين فتح؟","معلّمًا",["معلّمٌ","معلّمٍ","المعلّم"],"Which word ends with Fath Tanween?","معلّمًا",["معلّمٌ","معلّمٍ","المعلّم"]),
q("ما فائدة تعلم التنوين؟","قراءة الكلمات ونطقها بصورة صحيحة",["حذف الحروف","تغيير ترتيب الحروف","إلغاء الحركات"],"Why do we learn Tanween?","To read and pronounce words correctly",["To remove letters","To change letter order","To remove vowels"])
],
shadda: [
q("ما الشدة؟","علامة تدل على تضعيف الحرف",["علامة مد","علامة تنوين","علامة سكون"],"What is Shaddah?","A sign indicating a doubled letter",["A Madd sign","A Tanween sign","A Sukoon sign"]),
q("ما شكل علامة الشدة؟","ّ",["َ","ُ","ْ"],"What is the Shaddah sign?","ّ",["َ","ُ","ْ"]),
q("كيف ننطق الحرف المشدد؟","كأن الحرف حرفان أولهما ساكن والثاني متحرك",["كحرف ساكن فقط","كحرف مد","كحرفين متحركين"],"How do we pronounce a doubled letter?","As two letters: the first silent and the second vowelled",["As only a silent letter","As a Madd letter","As two vowelled letters"]),
q("هل الشدة تعني تكرار الحرف في النطق؟","نعم، مع إدغام الحرفين في النطق",["لا","تعني حذف الحرف","تعني إطالة الصوت"],"Does Shaddah indicate a doubled sound?","Yes, the two letters are merged in pronunciation",["No","It means deleting the letter","It means lengthening the sound"]),
q("ما الحرف المشدد في كلمة مَدَّ؟","الدال",["الميم","الألف","لا يوجد"],"Which letter is doubled in مَدَّ?","Dal",["Meem","Alif","None"]),
q("ما الحرف المشدد في كلمة رَبِّ؟","الباء",["الراء","الياء","لا يوجد"],"Which letter is doubled in رَبِّ?","Ba",["Ra","Ya","None"]),
q("ما الحرف المشدد في كلمة عَلَّمَ؟","اللام",["العين","الميم","لا يوجد"],"Which letter is doubled in عَلَّمَ?","Lam",["Ayn","Meem","None"]),
q("ما الحركة على الحرف المشدد في كلمة مَدَّ؟","الفتحة",["الكسرة","الضمة","السكون"],"Which vowel is on the doubled letter in مَدَّ?","Fatha",["Kasra","Damma","Sukoon"]),
q("ما الحركة على الحرف المشدد في كلمة رَبِّ؟","الكسرة",["الفتحة","الضمة","السكون"],"Which vowel is on the doubled letter in رَبِّ?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما الحركة على الحرف المشدد في كلمة أُمُّ؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel is on the doubled letter in أُمُّ?","Damma",["Fatha","Kasra","Sukoon"]),
q("هل يمكن أن تأتي الشدة مع الفتحة؟","نعم",["لا","في آخر الكلمة فقط","في أول الكلمة فقط"],"Can Shaddah come with Fatha?","Yes",["No","Only at the end","Only at the beginning"]),
q("هل يمكن أن تأتي الشدة مع الكسرة؟","نعم",["لا","في الأسماء فقط","في الأفعال فقط"],"Can Shaddah come with Kasra?","Yes",["No","Only in nouns","Only in verbs"]),
q("هل يمكن أن تأتي الشدة مع الضمة؟","نعم",["لا","في الحروف فقط","في الأفعال فقط"],"Can Shaddah come with Damma?","Yes",["No","Only in particles","Only in verbs"]),
q("أي كلمة تحتوي على شدة؟","قُوَّة",["قَلَم","كِتَاب","بَاب"],"Which word contains Shaddah?","قُوَّة",["قَلَم","كِتَاب","بَاب"]),
q("أي كلمة لا تحتوي على شدة؟","قَلَم",["مُعَلِّم","جَنَّة","مَدَّ"],"Which word has no Shaddah?","قَلَم",["مُعَلِّم","جَنَّة","مَدَّ"]),
q("كم حرفا ننطق عند الحرف المشدد من حيث الأصل؟","حرفين",["حرفا واحدا","ثلاثة أحرف","أربعة أحرف"],"How many letters are represented by a doubled letter?","Two",["One","Three","Four"]),
q("ما الجزء الأول من الحرف المشدد؟","حرف ساكن",["حرف متحرك","حرف مد","تنوين"],"What is the first part of a doubled letter?","A silent letter",["A vowelled letter","A Madd letter","Tanween"]),
q("ما الجزء الثاني من الحرف المشدد؟","حرف متحرك",["حرف ساكن","حرف مد","سكون فقط"],"What is the second part of a doubled letter?","A vowelled letter",["A silent letter","A Madd letter","Sukoon only"]),
q("ما الحرف المشدد في كلمة جَنَّة؟","النون",["الجيم","التاء المربوطة","لا يوجد"],"Which letter is doubled in جَنَّة?","Noon",["Jeem","Ta Marbuta","None"]),
q("ما الحرف المشدد في كلمة مُعَلِّم؟","اللام",["الميم","العين","لا يوجد"],"Which letter is doubled in مُعَلِّم?","Lam",["Meem","Ayn","None"]),
q("ما الحرف المشدد في كلمة سَيَّارَة؟","الياء",["السين","الراء","لا يوجد"],"Which letter is doubled in سَيَّارَة?","Ya",["Seen","Ra","None"]),
q("ما الحرف المشدد في كلمة حَقّ؟","القاف",["الحاء","الألف","لا يوجد"],"Which letter is doubled in حَقّ?","Qaf",["Ha","Alif","None"]),
q("أي كلمة فيها شدة على الميم؟","أُمّ",["بَاب","نُور","قَلَم"],"Which word has Shaddah on Meem?","أُمّ",["بَاب","نُور","قَلَم"]),
q("أي كلمة فيها شدة على النون؟","إِنَّ",["إِلَى","أَنَا","نُور"],"Which word has Shaddah on Noon?","إِنَّ",["إِلَى","أَنَا","نُور"]),
q("أي كلمة فيها شدة على الراء؟","مَرَّ",["مَرَح","رَجُل","قَرَأَ"],"Which word has Shaddah on Ra?","مَرَّ",["مَرَح","رَجُل","قَرَأَ"]),
q("أي كلمة فيها شدة على الباء؟","حُبّ",["بَيْت","بَحْر","كِتَاب"],"Which word has Shaddah on Ba?","حُبّ",["بَيْت","بَحْر","كِتَاب"]),
q("هل الشدة من علامات ضبط الحروف؟","نعم",["لا","علامة ترقيم","علامة استفهام"],"Is Shaddah a letter-marking sign?","Yes",["No","A punctuation mark","A question mark"]),
q("هل نكتب الحرف المشدد مرتين دائما؟","لا، نكتب حرفا واحدا وعليه شدة",["نعم، نكتبه مرتين","نحذف الحرف","نضع تنوينا"],"Do we always write a doubled letter twice?","No, one letter is written with Shaddah",["Yes, twice","We delete it","We add Tanween"]),
q("ما القراءة الصحيحة لكلمة مَدَّ؟","مَدْدَ في أصل التحليل",["مَادَ","مَدَا","مَدَ"],"How is مَدَّ analyzed?","As a silent Dal followed by a vowelled Dal",["مَادَ","مَدَا","مَدَ"]),
q("ما القراءة الصحيحة لكلمة عَلَّمَ؟","عَلْلَمَ في أصل التحليل",["عَالَمَ","عَلَمَ","عَلَّمْ"],"How is عَلَّمَ analyzed?","As a silent Lam followed by a vowelled Lam",["عَالَمَ","عَلَمَ","عَلَّمْ"]),
q("ما الفرق بين بَ وبَّ؟","الثانية فيها شدة على الباء",["الأولى فيها شدة","لا فرق","الثانية فيها مد"],"What is the difference between بَ and بَّ?","The second has Shaddah on Ba",["The first has Shaddah","No difference","The second has Madd"]),
q("ما الفرق بين نَ ونَّ؟","الثانية فيها شدة",["الأولى فيها شدة","لا فرق","الثانية ساكنة"],"What is the difference between نَ and نَّ?","The second has Shaddah",["The first has Shaddah","No difference","The second is silent"]),
q("أي علامة تدل على تضعيف الحرف؟","الشدة",["الفتحة","الضمة","التنوين"],"Which sign indicates a doubled letter?","Shaddah",["Fatha","Damma","Tanween"]),
q("هل يمكن أن تأتي الشدة في وسط الكلمة؟","نعم",["لا","في أول الكلمة فقط","في آخر الكلمة فقط"],"Can Shaddah appear in the middle of a word?","Yes",["No","Only at the beginning","Only at the end"]),
q("هل يمكن أن تأتي الشدة في آخر الكلمة؟","نعم",["لا","في وسط الكلمة فقط","في أول الكلمة فقط"],"Can Shaddah appear at the end of a word?","Yes",["No","Only in the middle","Only at the beginning"]),
q("أي كلمة تبدأ بحرف مشدد؟","الشَّمْس",["القَمَر","كِتَاب","قَلَم"],"Which word begins with a doubled letter?","الشَّمْس",["القَمَر","كِتَاب","قَلَم"]),
q("ما الحرف المشدد في كلمة الشَّمْس؟","الشين",["اللام","الميم","السين"],"Which letter is doubled in الشَّمْس?","Sheen",["Lam","Meem","Seen"]),
q("ما الحرف المشدد في كلمة الطَّالِب؟","الطاء",["اللام","الألف","الباء"],"Which letter is doubled in الطَّالِب?","Ta",["Lam","Alif","Ba"]),
q("ما الحرف المشدد في كلمة النَّاس؟","النون",["الألف","السين","لا يوجد"],"Which letter is doubled in النَّاس?","Noon",["Alif","Seen","None"]),
q("ما الحرف المشدد في كلمة الصَّبْر؟","الصاد",["الباء","الراء","لا يوجد"],"Which letter is doubled in الصَّبْر?","Sad",["Ba","Ra","None"]),
q("أي كلمة فيها شدة مع كسرة؟","رَبِّ",["مَدَّ","أُمُّ","قُوَّة"],"Which word has Shaddah with Kasra?","رَبِّ",["مَدَّ","أُمُّ","قُوَّة"]),
q("أي كلمة فيها شدة مع ضمة؟","أُمُّ",["رَبِّ","مَدَّ","حَقّ"],"Which word has Shaddah with Damma?","أُمُّ",["رَبِّ","مَدَّ","حَقّ"]),
q("أي كلمة فيها شدة مع فتحة؟","مَدَّ",["رَبِّ","أُمّ","حَقّ"],"Which word has Shaddah with Fatha?","مَدَّ",["رَبِّ","أُمّ","حَقّ"]),
q("هل الشدة تغير طريقة نطق الكلمة؟","نعم",["لا","تغير الكتابة فقط","لا تؤثر"],"Does Shaddah change pronunciation?","Yes",["No","It changes writing only","It has no effect"]),
q("ماذا يحدث إذا أهملنا الشدة في القراءة؟","قد يتغير نطق الكلمة ومعناها",["لا يحدث شيء","تصبح الكلمة أطول","تختفي الحركات"],"What may happen if Shaddah is ignored?","Pronunciation and meaning may change",["Nothing","The word becomes longer","Vowels disappear"]),
q("ما الشدة في كلمة اللّٰه؟","علامة على اللام الثانية",["علامة على الهاء","علامة مد","تنوين"],"Where is Shaddah in اللّٰه?","On the second Lam",["On Ha","A Madd sign","Tanween"]),
q("أي كلمة فيها حرف مشدد مرتين؟","الشَّدَّة",["قَلَم","بَيْت","نُور"],"Which word contains two doubled letters?","الشَّدَّة",["قَلَم","بَيْت","نُور"]),
q("كم شدة في كلمة الشَّدَّة؟","شدتان",["شدة واحدة","ثلاث شدات","لا توجد شدة"],"How many Shaddah signs are in الشَّدَّة?","Two",["One","Three","None"]),
q("ما فائدة تعلم الشدة؟","قراءة الكلمات قراءة صحيحة",["حذف الحروف","إلغاء الحركات","تغيير ترتيب الكلمات"],"Why do we learn Shaddah?","To read words correctly",["To delete letters","To remove vowels","To change word order"]),
q("أي كلمة تنطق فيها النون مشددة؟","إِنَّ",["أَنَا","نُور","مِنْ"],"In which word is Noon doubled?","إِنَّ",["أَنَا","نُور","مِنْ"]),
q("أي كلمة تنطق فيها اللام مشددة؟","مُعَلِّم",["لَعِبَ","لَبَن","قَلَم"],"In which word is Lam doubled?","مُعَلِّم",["لَعِبَ","لَبَن","قَلَم"]),
q("أي كلمة تنطق فيها القاف مشددة؟","حَقّ",["قَلَم","قَمَر","قَرَأَ"],"In which word is Qaf doubled?","حَقّ",["قَلَم","قَمَر","قَرَأَ"]),
q("ما علامة الحرف المشدد في المصحف؟","الشدة فوق الحرف",["الفتحة تحته","السكون فوقه فقط","التنوين"],"Where is the Shaddah sign placed?","Above the letter",["Below it","Only Sukoon above it","Tanween"])
],
};
const words = {
  ar:{back:"العودة إلى الأقسام",choose:"اختار لعبة للبدء",question:"السؤال",of:"من",next:"السؤال التالي",finish:"عرض النتيجة",correct:"إجابة صحيحة، أحسنت!",wrong:"إجابة غير صحيحة. الإجابة الصحيحة: ",result:"انتهت اللعبة!",points:"النقاط",played:"الألعاب المكتملة",retry:"العب مرة أخرى",home:"الأقسام الرئيسية"},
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
  (games[id] || []).forEach(g=>{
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
  if(!registerStudent()) return;

  if(id==="tajweed"){
    questions=[
      ...(bank.noon || []),
      ...(bank.meem || []),
      ...(bank.madd || []),
      ...(bank.qalqalah || [])
    ];
  }else{questions = id === "qalqalah" ? [...(bank.qalqalah || [])] : [...(bank[id] || [])];
  }

  if(!questions.length){
    alert("عدد أسئلة 0: " + (bank.qalqalah || []).length);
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

  const celebrations = [
  ["🌟 ✨ ⭐ ✨ 🌟","أحسنت! إجابة رائعة!"],
  ["🎉 🎊 🎉 🎊 🎉","ممتاز! إلى مزيد من التقدم!"],
  ["🏆 ✨ 🏆 ✨ 🏆","إنجاز متميز!"],
  ["💛 🌟 💛 🌟 💛","رائع! استمر في التألق!"],
  ["🎈 🎉 🎈 🎉 🎈","يا سلام! إجابة صحيحة!"],
  ["🌸 ✨ 🌸 ✨ 🌸","إبداع يستحق التقدير!"]
];

  const celebration = celebrations[
    Math.floor(Math.random()*celebrations.length)
  ];

  $("feedback").innerHTML =
    `<div class="celebration">
      <div class="celebration-stars">${celebration[0]}</div>
      <div class="celebration-message">${celebration[1]}</div>
      <div class="celebration-points">+10 ⭐</div>
    </div>`;

  $("feedback").classList.add("celebration-active");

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

  const percent = Math.round(score / questions.length * 100);
  const gameInfo = (games[department] || []).find(item => item[0] === game);
  const gameTitle = gameInfo ? gameInfo[lang === "ar" ? 1 : 2] : game;
sendStudentData({
  name: localStorage.getItem("ka_student_name") || "",
  event: "إكمال لعبة",
  game: gameTitle,
  score: score,
  total: questions.length,
  percent: percent
});
sendStudentData({
  name: localStorage.getItem("ka_student_name") || "",
  event: "إكمال لعبة",
  game: gameTitle,
  score: score,
  total: questions.length,
  percent: percent
});

  $("gameArea").innerHTML = `
    <div class="game-card">
      <h2>${t("result")}</h2>
      <h3>${score} / ${questions.length}</h3>
      <p>${percent}%</p>

      <input
        id="learnerName"
        type="text"
        placeholder="اكتب اسم المتعلم"
        style="width:90%;padding:12px;margin:12px 0;border:1px solid #d6ad45;border-radius:10px;font-size:17px;"
      >

      <button class="primary" id="certificateBtn">
        إصدار الشهادة
      </button>

      <button class="primary" id="again">
        ${t("retry")}
      </button>

      <button class="back" id="home">
        ${t("home")}
      </button>
    </div>`;

  $("certificateBtn").onclick = () => {
    const name = $("learnerName").value.trim();

    if(!name){
      alert("يرجى كتابة الاسم أولا");
      return;
    }

    const certificateDate = new Date().toLocaleDateString(
      lang === "ar" ? "ar-EG" : "en-US"
    );

    $("gameArea").innerHTML = `
      <div class="certificate" id="certificate">
        <h2>أكاديمية خرير الكوثر التعليمية</h2>
        <h1>شهادة إتمام</h1>
        <p>تُمنح هذه الشهادة إلى:</p>
        <h2>${escapeCertificateText(name)}</h2>
        <p>تقديرا لإتمام لعبة:</p>
        <h2>${escapeCertificateText(gameTitle)}</h2>
        <p>النتيجة: ${score} / ${questions.length}</p>
        <h2>${percent}%</h2>
        
<p>تاريخ الإنجاز: ${certificateDate}</p>
<p>أكاديمية خرير الكوثر التعليمية</p>
<p>د. دعاء محمود مرسي</p>
</div>

<button class="primary" onclick="window.print()">
  طباعة الشهادة
</button>

<button class="back" id="backToDepartments">
  الذهاب إلى الأقسام الرئيسية
</button>
`;

$("backToDepartments").onclick = showDepartments;
};

$("again").onclick = () => startGame(game);
$("home").onclick = showDepartments;
}

function escapeCertificateText(value){
  return value.replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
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

const STUDENT_SHEET_URL = "https://script.google.com/macros/s/AKfycbxfwDgriPLERJvsnnvWzoUdWSycKMiCm87vINgRLPr8fSeElCvAHNsdWd1veNGJm77u/exec";

function sendStudentData(data) {
  fetch(STUDENT_SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data)
  });
}
function registerStudent() {
  let name = localStorage.getItem("ka_student_name");

  if (!name) {
    name = prompt("يرجى كتابة اسم الطالب أو الطالبة:");
    if (!name || !name.trim()) {
      alert("يجب كتابة الاسم للبدء.");
      return false;
    }

    name = name.trim();
    localStorage.setItem("ka_student_name", name);
sendStudentData({
      name: name,
      event: "دخول"
    });
  }

  return true;
}
