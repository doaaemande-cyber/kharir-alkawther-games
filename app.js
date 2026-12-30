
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
    ["makharij","مخارج الحروف","Articulation Points"],
    ["sifat","صفات الحروف","Characteristics of Arabic Letters"],
    ["noon","أحكام النون الساكنة","Noon Sakinah Rules"],
    ["meem","أحكام الميم الساكنة","Meem Sakinah Rules"],
    ["madd","أحكام المدود","Madd Rules"],
    ["qalqalah","القلقلة","Qalqalah"],
    ["tajweed","اختبار التجويد الشامل","Tajweed Quiz"]
  ],
  arabic:[
    ["letters","الحروف الهجائية","Arabic Alphabet"],
    ["harakat","الحركات القصيرة","Short Vowels"],
    ["sukoon","السكون","Sukoon"],
    ["tanween","التنوين","Tanween"],
    ["shadda","الشدة","Shaddah"],
    ["madd","حروف المد","Madd Letters"],
    ["grammarBeginner","النحو للمبتدئين","Beginner Grammar"],
    ["grammarIntermediate","النحو المتوسط","Intermediate Grammar"],
    ["grammarAdvanced","النحو المتقدم","Advanced Grammar"],
    ["grammar","تحدي النحو الشامل","Comprehensive Grammar Challenge"],
    ["words","معاني الكلمات – مبتدئ","Word Meanings – Beginner"],
    ["wordsIntermediate","معاني الكلمات – متوسط","Word Meanings – Intermediate"],
    ["wordsAdvanced","معاني الكلمات – متقدم","Word Meanings – Advanced"],
    ["wordsChallenge","تحدي معاني الكلمات الشامل","Comprehensive Word Meanings Challenge"]
  ],
  islamic:[
  ["beliefBeginner","العقيدة للمبتدئين","Beginner Islamic Beliefs"],
  ["beliefIntermediate","العقيدة للمتوسط","Intermediate Islamic Beliefs"],
  ["beliefAdvanced","العقيدة للمتقدم","Advanced Islamic Beliefs"],
  ["beliefChallenge","تحدي العقيدة الشامل","Comprehensive Aqeedah Challenge"],
  ["purification","فقه الطهارة","Fiqh of Purification"],
  ["prayer","فقه الصلاة","Fiqh of Prayer"],
  ["fasting","فقه الصيام","Fiqh of Fasting"],
  ["zakat","فقه الزكاة","Fiqh of Zakat"],
  ["hajj","فقه الحج والعمرة","Fiqh of Hajj and Umrah"],
  ["transactions","فقه المعاملات","Fiqh of Transactions"],
  ["fiqhChallenge","التحدي الفقهي الشامل","Comprehensive Fiqh Challenge"],
    ["hadithTerminology","مصطلح الحديث","Hadith Terminology"],
["hadithTypes","أنواع الحديث","Types of Hadith"],
["hadithNarrators","رواة الحديث","Hadith Narrators"],
["nawawi40","الأربعون النووية","Forty Nawawi Hadiths"],
["hadithMeanings","شرح معاني الأحاديث","Hadith Explanations"],
["sunnahEtiquette","آداب التعامل مع السنة النبوية","Etiquette of Following the Sunnah"],
["hadithChallenge","التحدي الحديثي الشامل","Comprehensive Hadith Challenge"]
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
  
makharij: [
q("كم عدد المخارج العامة للحروف؟","خمسة مخارج",["ثلاثة مخارج","أربعة مخارج","سبعة مخارج"],"How many general articulation areas are there?","Five",["Three","Four","Seven"]),
q("كم عدد المخارج الخاصة على المشهور؟","سبعة عشر مخرجًا",["خمسة مخارج","عشرة مخارج","تسعة وعشرون مخرجًا"],"How many specific articulation points are commonly counted?","Seventeen",["Five","Ten","Twenty-nine"]),
q("ما المخارج العامة للحروف؟","الجوف والحلق واللسان والشفتان والخيشوم",["الحلق والأنف والأسنان فقط","اللسان والأسنان فقط","الجوف والفم والحنجرة فقط"],"What are the five general articulation areas?","Oral cavity, throat, tongue, lips, and nasal passage",["Throat, nose, and teeth only","Tongue and teeth only","Oral cavity and throat only"]),
q("أي مخرج عام تخرج منه حروف المد؟","الجوف",["الحلق","اللسان","الشفتان"],"Which general area produces the Madd letters?","Oral cavity",["Throat","Tongue","Lips"]),
q("أي مخرج عام تختص به الغنة؟","الخيشوم",["الجوف","الحلق","الشفتان"],"Which general area produces Ghunnah?","Nasal passage",["Oral cavity","Throat","Lips"]),
q("كم مخرجًا خاصًا في الحلق؟","ثلاثة مخارج",["مخرج واحد","مخرجان","أربعة مخارج"],"How many specific articulation points are in the throat?","Three",["One","Two","Four"]),
q("ما الحرفان اللذان يخرجان من أقصى الحلق؟","الهمزة والهاء",["العين والحاء","الغين والخاء","القاف والكاف"],"Which letters come from the deepest part of the throat?","Hamzah and Haa",["Ayn and Haa","Ghayn and Khaa","Qaaf and Kaaf"]),
q("ما الحرفان اللذان يخرجان من وسط الحلق؟","العين والحاء",["الهمزة والهاء","الغين والخاء","الجيم والشين"],"Which letters come from the middle of the throat?","Ayn and Haa",["Hamzah and Haa","Ghayn and Khaa","Jeem and Sheen"]),
q("ما الحرفان اللذان يخرجان من أدنى الحلق؟","الغين والخاء",["العين والحاء","الهمزة والهاء","القاف والكاف"],"Which letters come from the upper part of the throat?","Ghayn and Khaa",["Ayn and Haa","Hamzah and Haa","Qaaf and Kaaf"]),
q("من أي مخرج تخرج الهمزة؟","أقصى الحلق",["وسط الحلق","أدنى الحلق","وسط اللسان"],"Where is Hamzah articulated?","Deepest part of the throat",["Middle of the throat","Upper throat","Middle of the tongue"]),
q("من أي مخرج يخرج حرف العين؟","وسط الحلق",["أقصى الحلق","أدنى الحلق","الشفتان"],"Where is Ayn articulated?","Middle of the throat",["Deepest throat","Upper throat","Lips"]),
q("من أي مخرج يخرج حرف الخاء؟","أدنى الحلق",["أقصى الحلق","وسط الحلق","الخيشوم"],"Where is Khaa articulated?","Upper part of the throat",["Deepest throat","Middle of the throat","Nasal passage"]),
q("كم مخرجًا خاصًا في اللسان؟","عشرة مخارج",["خمسة مخارج","سبعة مخارج","ثلاثة عشر مخرجًا"],"How many specific articulation points are on the tongue?","Ten",["Five","Seven","Thirteen"]),
q("من أي موضع يخرج حرف القاف؟","أقصى اللسان مع ما يحاذيه من الحنك الأعلى",["وسط اللسان","طرف اللسان","حافة اللسان"],"Where is Qaaf articulated?","Back of the tongue against the upper palate",["Middle of the tongue","Tip of the tongue","Side of the tongue"]),
q("من أي موضع يخرج حرف الكاف؟","أقصى اللسان أسفل من مخرج القاف قليلًا",["طرف اللسان","وسط اللسان","حافة اللسان"],"Where is Kaaf articulated?","Back of the tongue, slightly below Qaaf's point",["Tip of the tongue","Middle of the tongue","Side of the tongue"]),
q("ما الحروف التي تخرج من وسط اللسان؟","الجيم والشين والياء غير المدية",["القاف والكاف","الطاء والدال والتاء","الصاد والزاي والسين"],"Which letters come from the middle of the tongue?","Jeem, Sheen, and non-Madd Yaa",["Qaaf and Kaaf","Taa, Daal, and Taa","Saad, Zay, and Seen"]),
q("من أي موضع يخرج حرف الضاد؟","إحدى حافتي اللسان مع الأضراس العليا",["طرف اللسان مع الأسنان السفلى","وسط اللسان","الشفتان"],"Where is Daad articulated?","One side of the tongue against the upper molars",["Tip of tongue with lower teeth","Middle of tongue","Lips"]),
q("من أي موضع يخرج حرف اللام؟","أدنى حافتي اللسان إلى طرفه مع لثة الأسنان العليا",["وسط اللسان","أقصى الحلق","الشفتان"],"Where is Laam articulated?","From the side of the tongue extending toward its tip, against the upper gums",["Middle of the tongue","Deepest throat","Lips"]),
q("من أي موضع يخرج حرف النون؟","طرف اللسان مع لثة الثنيتين العلويتين",["وسط اللسان","أقصى اللسان","الشفتان"],"Where is Noon articulated?","Tip of the tongue against the upper front gum",["Middle of the tongue","Back of the tongue","Lips"]),
q("من أي موضع يخرج حرف الراء؟","طرف اللسان قريبًا من مخرج النون",["أقصى الحلق","وسط اللسان","الشفتان"],"Where is Raa articulated?","Tip of the tongue near the Noon articulation point",["Deepest throat","Middle of the tongue","Lips"]),
q("ما الحروف التي تخرج من طرف اللسان مع أصول الثنايا العليا؟","الطاء والدال والتاء",["الصاد والزاي والسين","الظاء والذال والثاء","الجيم والشين والياء"],"Which letters come from the tongue tip against the roots of the upper front teeth?","Taa, Daal, and Taa",["Saad, Zay, and Seen","Dhaa, Dhaal, and Thaa","Jeem, Sheen, and Yaa"]),
q("ما الحروف التي تخرج من طرف اللسان قريبًا من الثنايا السفلى؟","الصاد والزاي والسين",["الطاء والدال والتاء","الظاء والذال والثاء","القاف والكاف"],"Which letters are articulated near the lower front teeth?","Saad, Zay, and Seen",["Taa, Daal, and Taa","Dhaa, Dhaal, and Thaa","Qaaf and Kaaf"]),
q("ما الحروف التي تخرج من طرف اللسان مع أطراف الثنايا العليا؟","الظاء والذال والثاء",["الصاد والزاي والسين","الطاء والدال والتاء","الغين والخاء"],"Which letters are articulated with the tongue tip at the edges of the upper front teeth?","Dhaa, Dhaal, and Thaa",["Saad, Zay, and Seen","Taa, Daal, and Taa","Ghayn and Khaa"]),
q("أي حرف يخرج من حافة اللسان؟","الضاد",["القاف","العين","الفاء"],"Which letter comes from the side of the tongue?","Daad",["Qaaf","Ayn","Faa"]),
q("أي مجموعة تخرج من طرف اللسان؟","النون والراء والطاء والدال والتاء",["القاف والكاف","الجيم والشين والياء","الفاء والباء والميم"],"Which group includes letters articulated by the tongue tip?","Noon, Raa, Taa, Daal, and Taa",["Qaaf and Kaaf","Jeem, Sheen, and Yaa","Faa, Baa, and Meem"]),
q("من أي مخرج يخرج حرف الجيم؟","وسط اللسان",["أقصى الحلق","طرف اللسان","الشفتان"],"Where is Jeem articulated?","Middle of the tongue",["Deepest throat","Tip of the tongue","Lips"]),
q("من أي مخرج يخرج حرف الشين؟","وسط اللسان",["أقصى اللسان","طرف اللسان","الخيشوم"],"Where is Sheen articulated?","Middle of the tongue",["Back of the tongue","Tip of the tongue","Nasal passage"]),
q("من أي مخرج تخرج الياء غير المدية؟","وسط اللسان",["الجوف","أقصى الحلق","الشفتان"],"Where is non-Madd Yaa articulated?","Middle of the tongue",["Oral cavity","Deepest throat","Lips"]),
q("ما الفرق بين الياء المدية والياء المتحركة أو الساكنة غير المدية من حيث المخرج؟","المدية من الجوف وغير المدية من وسط اللسان",["كلتاهما من الجوف","كلتاهما من الشفتين","المدية من الحلق وغير المدية من الخيشوم"],"What is the articulation difference between Madd Yaa and non-Madd Yaa?","Madd Yaa comes from the oral cavity; non-Madd Yaa from the tongue middle",["Both from oral cavity","Both from lips","Madd Yaa from throat and non-Madd from nasal passage"]),
q("من أي مخرج يخرج حرف الطاء؟","طرف اللسان مع أصول الثنايا العليا",["وسط اللسان","الشفة السفلى","أقصى الحلق"],"Where is Taa articulated?","Tongue tip against the roots of upper front teeth",["Middle of the tongue","Lower lip","Deepest throat"]),
q("من أي مخرج يخرج حرف الدال؟","طرف اللسان مع أصول الثنايا العليا",["وسط اللسان","أقصى الحلق","الشفتان"],"Where is Daal articulated?","Tongue tip against the roots of upper front teeth",["Middle of the tongue","Deepest throat","Lips"]),
q("من أي مخرج يخرج حرف التاء؟","طرف اللسان مع أصول الثنايا العليا",["طرف اللسان مع الثنايا السفلى","وسط الحلق","الخيشوم"],"Where is Taa articulated?","Tongue tip against the roots of upper front teeth",["Tongue tip with lower teeth","Middle of throat","Nasal passage"]),
q("من أي مخرج تخرج الصاد؟","طرف اللسان مع ما يقابل الثنايا السفلى",["أقصى اللسان","وسط الحلق","الشفتان"],"Where is Saad articulated?","Tongue tip near the lower front teeth",["Back of the tongue","Middle of throat","Lips"]),
q("من أي مخرج يخرج الزاي؟","طرف اللسان مع ما يقابل الثنايا السفلى",["وسط اللسان","أقصى الحلق","الشفتان"],"Where is Zay articulated?","Tongue tip near the lower front teeth",["Middle of the tongue","Deepest throat","Lips"]),
q("من أي مخرج تخرج السين؟","طرف اللسان مع ما يقابل الثنايا السفلى",["أقصى اللسان","وسط الحلق","الخيشوم"],"Where is Seen articulated?","Tongue tip near the lower front teeth",["Back of the tongue","Middle of throat","Nasal passage"]),
q("كم مخرجًا خاصًا في الشفتين؟","مخرجان",["مخرج واحد","ثلاثة مخارج","خمسة مخارج"],"How many specific articulation points are in the lips?","Two",["One","Three","Five"]),
q("من أي موضع يخرج حرف الفاء؟","باطن الشفة السفلى مع أطراف الثنايا العليا",["بين الشفتين","وسط اللسان","أقصى الحلق"],"Where is Faa articulated?","Inner lower lip against the edges of the upper front teeth",["Between the lips","Middle of the tongue","Deepest throat"]),
q("من أي مخرج تخرج الباء؟","بين الشفتين بانطباقهما",["باطن الشفة السفلى مع الثنايا العليا","طرف اللسان","الخيشوم"],"Where is Baa articulated?","Between the lips as they close",["Lower lip with upper teeth","Tip of the tongue","Nasal passage"]),
q("من أي مخرج تخرج الميم؟","بين الشفتين بانطباقهما",["وسط اللسان","أقصى الحلق","الجوف"],"Where is Meem articulated?","Between the lips as they close",["Middle of the tongue","Deepest throat","Oral cavity"]),
q("من أي مخرج تخرج الواو غير المدية؟","بين الشفتين مع انضمامهما دون انطباق تام",["الجوف","طرف اللسان","أدنى الحلق"],"Where is non-Madd Waw articulated?","Between rounded lips without complete closure",["Oral cavity","Tip of the tongue","Upper throat"]),
q("أي حرف يخرج من باطن الشفة السفلى مع أطراف الثنايا العليا؟","الفاء",["الباء","الميم","الواو"],"Which letter comes from the inner lower lip against the upper front teeth?","Faa",["Baa","Meem","Waw"]),
q("أي مجموعة تخرج من بين الشفتين؟","الباء والميم والواو غير المدية",["الفاء والظاء والذال","القاف والكاف والجيم","العين والحاء والغين"],"Which group is articulated between the lips?","Baa, Meem, and non-Madd Waw",["Faa, Dhaa, and Dhaal","Qaaf, Kaaf, and Jeem","Ayn, Haa, and Ghayn"]),
q("ما المخرج الذي تخرج منه الغنة؟","الخيشوم",["الجوف","وسط اللسان","الشفتان"],"Where does Ghunnah come from?","Nasal passage",["Oral cavity","Middle of the tongue","Lips"]),
q("في أي حرفين تظهر الغنة اللازمة؟","النون والميم",["اللام والراء","الباء والفاء","القاف والكاف"],"Which two letters are associated with Ghunnah?","Noon and Meem",["Laam and Raa","Baa and Faa","Qaaf and Kaaf"]),
q("هل الخيشوم مخرج لحرف مستقل من الحروف الهجائية؟","لا، هو مخرج صوت الغنة",["نعم، لحرف مستقل","هو مخرج حروف المد","هو مخرج حروف الحلق"],"Is the nasal passage an articulation point for an independent Arabic letter?","No, it is the source of Ghunnah",["Yes, for an independent letter","It produces Madd letters","It produces throat letters"]),
q("أي حرفين يشتركان في مخرج الشفتين مع انطباقهما؟","الباء والميم",["الفاء والواو","السين والصاد","القاف والكاف"],"Which two letters share the lip articulation with closure?","Baa and Meem",["Faa and Waw","Seen and Saad","Qaaf and Kaaf"]),
q("أي مجموعة تخرج من الحلق؟","الهمزة والهاء والعين والحاء والغين والخاء",["القاف والكاف والجيم والشين","الباء والميم والواو والفاء","الصاد والزاي والسين والطاء"],"Which group comes from the throat?","Hamzah, Haa, Ayn, Haa, Ghayn, and Khaa",["Qaaf, Kaaf, Jeem, and Sheen","Baa, Meem, Waw, and Faa","Saad, Zay, Seen, and Taa"]),
q("أي حرفين متجاورين في المخرج يخرجان من أقصى اللسان؟","القاف والكاف",["العين والحاء","الباء والميم","الصاد والزاي"],"Which two letters have adjacent articulation points at the back of the tongue?","Qaaf and Kaaf",["Ayn and Haa","Baa and Meem","Saad and Zay"]),
q("أي مجموعة تخرج من وسط الحلق؟","العين والحاء",["الغين والخاء","الهمزة والهاء","الجيم والشين"],"Which group comes from the middle of the throat?","Ayn and Haa",["Ghayn and Khaa","Hamzah and Haa","Jeem and Sheen"]),
q("أي مجموعة تخرج من وسط اللسان؟","الجيم والشين والياء غير المدية",["الطاء والدال والتاء","الظاء والذال والثاء","الباء والميم والواو"],"Which group comes from the middle of the tongue?","Jeem, Sheen, and non-Madd Yaa",["Taa, Daal, and Taa","Dhaa, Dhaal, and Thaa","Baa, Meem, and Waw"]),
q("ما المخرج العام الذي يجمع حروف اللسان؟","اللسان",["الحلق","الجوف","الخيشوم"],"Which general articulation area includes the tongue letters?","Tongue",["Throat","Oral cavity","Nasal passage"]),
q("أي حرف يخرج من مخرج الجوف؟","الألف المدية",["الهمزة","الفاء","العين"],"Which letter comes from the oral cavity?","Madd Alif",["Hamzah","Faa","Ayn"])
],
sifat: [
q("ما المقصود بصفات الحروف؟","الكيفية التي تعرض للحرف عند النطق به",["مواضع خروج الحروف","عدد الحروف","أسماء الحروف"],"What are letter characteristics?","The qualities accompanying a letter when pronounced",["Articulation points","Number of letters","Letter names"]),
q("كم عدد الصفات المتضادة؟","خمس مجموعات",["ثلاث مجموعات","أربع مجموعات","سبع مجموعات"],"How many groups of contrasting characteristics are there?","Five groups",["Three","Four","Seven"]),
q("ما الصفتان المتضادتان في أول مجموعة؟","الهمس والجهر",["الشدة والرخاوة","الاستعلاء والاستفال","الإطباق والانفتاح"],"What are the first pair of contrasting characteristics?","Whispering and voicedness",["Strength and softness","Elevation and lowering","Closure and openness"]),
q("ما معنى الهمس؟","جريان النفس عند النطق بالحرف",["انحباس النفس","انحباس الصوت","جريان الصوت"],"What is Hams?","Flow of breath when pronouncing a letter",["Breath is blocked","Sound is blocked","Sound flows"]),
q("ما حروف الهمس؟","فحثه شخص سكت",["قطب جد","خص ضغط قظ","لن عمر"],"Which letters have Hams?","فحثه شخص سكت",["قطب جد","خص ضغط قظ","لن عمر"]),
q("ما معنى الجهر؟","انحباس جريان النفس عند النطق بالحرف",["جريان النفس","جريان الصوت","إطالة الحرف"],"What is Jahr?","The breath does not flow freely when pronouncing the letter",["Breath flows","Sound flows","Lengthening the letter"]),
q("أي حرف من الحروف الآتية مهموس؟","السين",["الباء","الدال","الجيم"],"Which of these letters is whispered?","Seen",["Baa","Daal","Jeem"]),
q("أي حرف من الحروف الآتية مجهور؟","الباء",["الفاء","الثاء","الحاء"],"Which of these letters is voiced?","Baa",["Faa","Thaa","Haa"]),
q("ما الصفتان المتضادتان اللتان تتعلقان بجريان الصوت؟","الشدة والرخاوة",["الهمس والجهر","الإطباق والانفتاح","الإذلاق والإصمات"],"Which pair concerns the flow of sound?","Strength and softness",["Whispering and voicedness","Closure and openness","Ease and difficulty"]),
q("ما معنى الشدة؟","انحباس جريان الصوت عند النطق بالحرف",["جريان الصوت","جريان النفس","إطالة الصوت"],"What is Shiddah?","Sound is blocked when pronouncing the letter",["Sound flows","Breath flows","Sound is lengthened"]),
q("ما حروف الشدة؟","أجد قط بكت",["لن عمر","خص ضغط قظ","فحثه شخص سكت"],"Which letters have Shiddah?","أجد قط بكت",["لن عمر","خص ضغط قظ","فحثه شخص سكت"]),
q("ما حروف التوسط؟","لن عمر",["أجد قط بكت","خص ضغط قظ","فحثه شخص سكت"],"Which letters have Tawassut?","لن عمر",["أجد قط بكت","خص ضغط قظ","فحثه شخص سكت"]),
q("ما معنى الرخاوة؟","جريان الصوت عند النطق بالحرف",["انحباس الصوت","انحباس النفس","انطباق اللسان"],"What is Rakhawah?","Sound flows when pronouncing the letter",["Sound is blocked","Breath is blocked","Tongue is pressed"]),
q("أي حرف من الآتي يتصف بالشدة؟","القاف",["السين","الشين","الفاء"],"Which letter has Shiddah?","Qaaf",["Seen","Sheen","Faa"]),
q("أي حرف من الآتي يتصف بالتوسط؟","اللام",["التاء","الكاف","الصاد"],"Which letter has Tawassut?","Laam",["Taa","Kaaf","Saad"]),
q("أي حرف من الآتي يتصف بالرخاوة؟","السين",["الباء","الجيم","الدال"],"Which letter has Rakhawah?","Seen",["Baa","Jeem","Daal"]),
q("ما الصفتان المتضادتان اللتان تتعلقان بارتفاع اللسان؟","الاستعلاء والاستفال",["الهمس والجهر","الشدة والرخاوة","الإطباق والانفتاح"],"Which pair relates to tongue elevation?","Elevation and lowering",["Whispering and voicedness","Strength and softness","Closure and openness"]),
q("ما معنى الاستعلاء؟","ارتفاع أقصى اللسان نحو الحنك الأعلى",["انخفاض اللسان","انطباق الشفتين","جريان النفس"],"What is Isti'laa?","Raising the back of the tongue toward the upper palate",["Lowering the tongue","Closing the lips","Breath flowing"]),
q("ما حروف الاستعلاء؟","خص ضغط قظ",["قطب جد","فحثه شخص سكت","لن عمر"],"Which letters have Isti'laa?","خص ضغط قظ",["قطب جد","فحثه شخص سكت","لن عمر"]),
q("ما معنى الاستفال؟","انخفاض اللسان عن الحنك الأعلى",["ارتفاع أقصى اللسان","انحباس الصوت","انطباق اللسان"],"What is Istifaal?","Lowering the tongue away from the upper palate",["Raising the back of the tongue","Blocking sound","Pressing the tongue"]),
q("أي حرف من الآتي مستعل؟","الخاء",["الباء","السين","اللام"],"Which letter has Isti'laa?","Khaa",["Baa","Seen","Laam"]),
q("أي حرف من الآتي مستفل؟","الباء",["الصاد","الطاء","الغين"],"Which letter has Istifaal?","Baa",["Saad","Taa","Ghayn"]),
q("ما الصفتان المتضادتان المرتبطتان بالتصاق اللسان بالحنك؟","الإطباق والانفتاح",["الاستعلاء والاستفال","الشدة والرخاوة","الهمس والجهر"],"Which pair concerns tongue contact with the palate?","Closure and openness",["Elevation and lowering","Strength and softness","Whispering and voicedness"]),
q("ما معنى الإطباق؟","التصاق جزء من اللسان بالحنك الأعلى",["انخفاض اللسان","جريان النفس","انحباس الصوت"],"What is Itbaaq?","Part of the tongue presses against the upper palate",["Lowering the tongue","Breath flows","Sound is blocked"]),
q("ما حروف الإطباق؟","ص ض ط ظ",["ق ك ج ش","ف ث ه ح","ب م و ف"],"Which letters have Itbaaq?","ص ض ط ظ",["ق ك ج ش","ف ث ه ح","ب م و ف"]),
q("ما معنى الانفتاح؟","انفراج ما بين اللسان والحنك الأعلى",["التصاق اللسان بالحنك","انحباس النفس","ارتفاع أقصى اللسان"],"What is Infitah?","The space between the tongue and upper palate remains open",["Tongue presses against palate","Breath is blocked","Back of tongue rises"]),
q("أي حرف من الآتي مطبق؟","الطاء",["التاء","الدال","الكاف"],"Which letter has Itbaaq?","Taa",["Taa","Daal","Kaaf"]),
q("أي حرف من الآتي منفتح؟","التاء",["الصاد","الضاد","الظاء"],"Which letter has Infitah?","Taa",["Saad","Daad","Dhaa"]),
q("ما الصفتان المتضادتان الأخيرتان؟","الإذلاق والإصمات",["الهمس والجهر","الاستعلاء والاستفال","الإطباق والانفتاح"],"What is the final pair of contrasting characteristics?","Idhlaaq and Ismaat",["Whispering and voicedness","Elevation and lowering","Closure and openness"]),
q("ما حروف الإذلاق؟","فر من لب",["خص ضغط قظ","قطب جد","أجد قط بكت"],"Which letters have Idhlaaq?","فر من لب",["خص ضغط قظ","قطب جد","أجد قط بكت"]),
q("ما حروف الإصمات؟","باقي حروف الهجاء",["فر من لب","قطب جد","فحثه شخص سكت"],"Which letters have Ismaat?","The remaining Arabic letters",["فر من لب","قطب جد","فحثه شخص سكت"]),
q("ما المقصود بالصفات التي لا ضد لها؟","صفات تختص بها حروف معينة ولا يقابلها ضد",["صفات لا تخص الحروف","صفات للمخارج فقط","حركات الحروف"],"What are non-contrasting characteristics?","Qualities specific to certain letters without an opposite",["Qualities unrelated to letters","Articulation points only","Vowels"]),
q("ما حروف الصفير؟","الصاد والزاي والسين",["الطاء والدال والتاء","القاف والكاف","اللام والراء"],"Which letters have Safir?","Saad, Zay, and Seen",["Taa, Daal, and Taa","Qaaf and Kaaf","Laam and Raa"]),
q("ما الحروف التي تتصف بالقلقلة؟","قطب جد",["خص ضغط قظ","فحثه شخص سكت","لن عمر"],"Which letters have Qalqalah?","قطب جد",["خص ضغط قظ","فحثه شخص سكت","لن عمر"]),
q("ما المقصود بالقلقلة؟","اضطراب الصوت عند النطق بالحرف الساكن",["جريان النفس","إطالة الصوت","إخفاء الحرف"],"What is Qalqalah?","An echoing movement of sound when pronouncing a silent letter",["Flow of breath","Lengthening sound","Hiding the letter"]),
q("ما حرفا اللين؟","الواو والياء الساكنتان المفتوح ما قبلهما",["الألف والواو","الألف والياء","الواو والياء المضمومتان"],"Which are the two Leen letters?","Silent Waw and Yaa preceded by Fatha",["Alif and Waw","Alif and Yaa","Waw and Yaa preceded by Damma"]),
q("ما الحرف الذي يتصف بالتفشي؟","الشين",["الراء","اللام","النون"],"Which letter has Tafashshi?","Sheen",["Raa","Laam","Noon"]),
q("ما الحرف الذي يتصف بالاستطالة؟","الضاد",["الظاء","الصاد","الطاء"],"Which letter has Istitaalah?","Daad",["Dhaa","Saad","Taa"]),
q("ما الحرف الذي يتصف بالانحراف؟","اللام والراء",["القاف والكاف","الباء والميم","الصاد والزاي"],"Which letters have Inhiraaf?","Laam and Raa",["Qaaf and Kaaf","Baa and Meem","Saad and Zay"]),
q("ما الحرف الذي يتصف بالتكرير؟","الراء",["اللام","النون","السين"],"Which letter has Takreer?","Raa",["Laam","Noon","Seen"]),
q("ما المقصود بالتكرير في الراء؟","ارتعاد طرف اللسان عند النطق بها",["تكرار الراء عدة مرات عمدًا","إطالة الراء","إخفاء الراء"],"What is Takreer in Raa?","A slight vibration of the tongue tip",["Repeating Raa deliberately","Lengthening Raa","Hiding Raa"]),
q("ما الحرف الذي يتصف بالانحراف والاستطالة؟","الضاد",["اللام","الراء","السين"],"Which letter has Istitaalah?","Daad",["Laam","Raa","Seen"]),
q("أي حرف يجمع بين الاستعلاء والإطباق؟","الصاد",["السين","التاء","الكاف"],"Which letter has both Isti'laa and Itbaaq?","Saad",["Seen","Taa","Kaaf"]),
q("أي حرف يجمع بين الهمس والشدة؟","التاء",["الباء","الميم","الراء"],"Which letter has both Hams and Shiddah?","Taa",["Baa","Meem","Raa"]),
q("أي حرف يجمع بين الجهر والشدة؟","الباء",["الفاء","السين","الثاء"],"Which letter has both Jahr and Shiddah?","Baa",["Faa","Seen","Thaa"]),
q("أي حرف يجمع بين الاستعلاء والانفتاح؟","الخاء",["الصاد","الطاء","الضاد"],"Which letter has both Isti'laa and Infitah?","Khaa",["Saad","Taa","Daad"]),
q("أي حرف يجمع بين الاستفال والإطباق؟","لا يوجد",["الطاء","الصاد","الضاد"],"Which letter has both Istifaal and Itbaaq?","None",["Taa","Saad","Daad"]),
q("أي صفة تميز حرف الشين؟","التفشي",["الاستطالة","القلقلة","الصفير"],"Which characteristic distinguishes Sheen?","Tafashshi",["Istitaalah","Qalqalah","Safir"]),
q("أي صفة تميز حرف الضاد؟","الاستطالة",["التفشي","التكرير","الصفير"],"Which characteristic distinguishes Daad?","Istitaalah",["Tafashshi","Takreer","Safir"]),
q("أي صفة تميز حرف الراء؟","التكرير",["الاستطالة","التفشي","القلقلة"],"Which characteristic is associated with Raa?","Takreer",["Istitaalah","Tafashshi","Qalqalah"])
],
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
  sukoon: [
q("ما المقصود بالسكون؟","خلو الحرف من الحركة",["إطالة الصوت","تكرار الحرف","تحريك الحرف"],"What does Sukoon mean?","A letter without a vowel",["Lengthening the sound","Repeating the letter","Adding a vowel"]),
q("ما علامة السكون؟","( ْ )",["( َ )","( ُ )","( ِ )"],"What is the Sukoon sign?","( ْ )",["( َ )","( ُ )","( ِ )"]),
q("أي حرف مما يأتي عليه سكون؟","مْ",["مَ","مُ","مِ"],"Which letter has Sukoon?","مْ",["مَ","مُ","مِ"]),
q("أي حرف عليه فتحة؟","بَ",["بْ","بُ","بِ"],"Which letter has Fatha?","بَ",["بْ","بُ","بِ"]),
q("أي حرف عليه ضمة؟","تُ",["تْ","تَ","تِ"],"Which letter has Damma?","تُ",["تْ","تَ","تِ"]),
q("أي حرف عليه كسرة؟","لِ",["لْ","لَ","لُ"],"Which letter has Kasra?","لِ",["لْ","لَ","لُ"]),
q("ما الحرف الساكن في كلمة أَكْلٌ؟","الكاف",["الهمزة","اللام","لا يوجد حرف ساكن"],"Which letter has Sukoon in أَكْلٌ?","Kaaf",["Hamza","Laam","There is no silent letter"]),
q("ما الحرف الساكن في كلمة مَكْتَبٌ؟","الكاف",["الميم","التاء","الباء"],"Which letter has Sukoon in مَكْتَبٌ?","Kaaf",["Meem","Taa","Baa"]),
q("ما الحرف الساكن في كلمة يَكْتُبُ؟","الكاف",["الياء","التاء","الباء"],"Which letter has Sukoon in يَكْتُبُ?","Kaaf",["Yaa","Taa","Baa"]),
q("ما الحرف الساكن في كلمة بَحْرٌ؟","الحاء",["الباء","الراء","لا يوجد حرف ساكن"],"Which letter has Sukoon in بَحْرٌ?","Haa",["Baa","Raa","There is no silent letter"]),
q("ما الحرف الساكن في كلمة نَجْمٌ؟","الجيم",["النون","الميم","لا يوجد حرف ساكن"],"Which letter has Sukoon in نَجْمٌ?","Jeem",["Noon","Meem","There is no silent letter"]),
q("ما الحرف الساكن في كلمة أَرْضٌ؟","الراء",["الهمزة","الضاد","لا يوجد حرف ساكن"],"Which letter has Sukoon in أَرْضٌ?","Raa",["Hamza","Daad","There is no silent letter"]),
q("ما الحرف الساكن في كلمة يَفْهَمُ؟","الفاء",["الياء","الهاء","الميم"],"Which letter has Sukoon in يَفْهَمُ?","Faa",["Yaa","Haa","Meem"]),
q("ما الحرف الساكن في كلمة قَلْبٌ؟","اللام",["القاف","الباء","لا يوجد حرف ساكن"],"Which letter has Sukoon in قَلْبٌ?","Laam",["Qaaf","Baa","There is no silent letter"]),
q("أي كلمة تحتوي على حرف الدال الساكن؟","يَدْخُلُ",["دَرَسَ","دَفْتَرٌ","دُعَاءٌ"],"Which word contains a silent Daal?","يَدْخُلُ",["دَرَسَ","دَفْتَرٌ","دُعَاءٌ"]),
q("أي كلمة تحتوي على حرف السين الساكن؟","يَسْجُدُ",["سَمَكٌ","سَفَرٌ","سُوقٌ"],"Which word contains a silent Seen?","يَسْجُدُ",["سَمَكٌ","سَفَرٌ","سُوقٌ"]),
q("أي كلمة تحتوي على حرف الميم الساكن؟","أَمْرٌ",["مَلِكٌ","مَطَرٌ","مُعَلِّمٌ"],"Which word contains a silent Meem?","أَمْرٌ",["مَلِكٌ","مَطَرٌ","مُعَلِّمٌ"]),
q("أي كلمة تحتوي على حرف اللام الساكن؟","قَلْعَةٌ",["لَعِبَ","لَبَنٌ","لِسَانٌ"],"Which word contains a silent Laam?","قَلْعَةٌ",["لَعِبَ","لَبَنٌ","لِسَانٌ"]),
q("أي كلمة تحتوي على حرف النون الساكن؟","يَنْصُرُ",["نَصَرَ","نُورٌ","نَمِرٌ"],"Which word contains a silent Noon?","يَنْصُرُ",["نَصَرَ","نُورٌ","نَمِرٌ"]),
q("كيف ننطق الحرف الساكن؟","دون إضافة حركة قصيرة إليه",["بإضافة فتحة إليه","بإضافة ضمة إليه","بإضافة كسرة إليه"],"How do we pronounce a letter with Sukoon?","Without adding a short vowel to it",["By adding Fatha","By adding Damma","By adding Kasra"])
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
  madd: [
q("ما عدد حروف المد؟","ثلاثة أحرف",["حرفان","أربعة أحرف","خمسة أحرف"],"How many Madd letters are there?","Three letters",["Two letters","Four letters","Five letters"]),
q("ما حروف المد الثلاثة؟","الألف والواو والياء",["الباء والتاء والثاء","الهمزة والهاء والعين","اللام والميم والنون"],"What are the three Madd letters?","Alif, Waw, and Yaa",["Baa, Taa, and Thaa","Hamza, Haa, and Ain","Laam, Meem, and Noon"]),
q("متى تكون الألف حرف مد؟","إذا سبقها فتح",["إذا سبقها ضم","إذا سبقها كسر","إذا سبقها سكون"],"When is Alif a Madd letter?","When preceded by Fatha",["When preceded by Damma","When preceded by Kasra","When preceded by Sukoon"]),
q("متى تكون الواو حرف مد؟","إذا كانت ساكنة وسبقها ضم",["إذا كانت مفتوحة","إذا كانت ساكنة وسبقها فتح","إذا كانت مضمومة"],"When is Waw a Madd letter?","When it is silent and preceded by Damma",["When it has Fatha","When silent and preceded by Fatha","When it has Damma"]),
q("متى تكون الياء حرف مد؟","إذا كانت ساكنة وسبقها كسر",["إذا كانت مفتوحة","إذا كانت ساكنة وسبقها ضم","إذا كانت مكسورة"],"When is Yaa a Madd letter?","When it is silent and preceded by Kasra",["When it has Fatha","When silent and preceded by Damma","When it has Kasra"]),
q("أي كلمة تحتوي على ألف مد؟","قَالَ",["قُلْ","قِيلَ","كَتَبَ"],"Which word contains Alif Madd?","قَالَ",["قُلْ","قِيلَ","كَتَبَ"]),
q("أي كلمة تحتوي على واو مد؟","يَقُولُ",["يَوْمٌ","وَلَدٌ","وَقَفَ"],"Which word contains Waw Madd?","يَقُولُ",["يَوْمٌ","وَلَدٌ","وَقَفَ"]),
q("أي كلمة تحتوي على ياء مد؟","قِيلَ",["قَالَ","قُلْ","كَتَبَ"],"Which word contains Yaa Madd?","قِيلَ",["قَالَ","قُلْ","كَتَبَ"]),
q("ما الحركة التي تسبق ألف المد؟","الفتحة",["الضمة","الكسرة","السكون"],"Which vowel comes before Alif Madd?","Fatha",["Damma","Kasra","Sukoon"]),
q("ما الحركة التي تسبق واو المد؟","الضمة",["الفتحة","الكسرة","السكون"],"Which vowel comes before Waw Madd?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الحركة التي تسبق ياء المد؟","الكسرة",["الفتحة","الضمة","السكون"],"Which vowel comes before Yaa Madd?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما مقدار المد الطبيعي؟","حركتان",["حركة واحدة","أربع حركات","ست حركات"],"How long is natural Madd?","Two counts",["One count","Four counts","Six counts"]),
q("أي كلمة فيها مد بالألف؟","بَابٌ",["بَيْتٌ","بُرْجٌ","بِنْتٌ"],"Which word has Alif Madd?","بَابٌ",["بَيْتٌ","بُرْجٌ","بِنْتٌ"]),
q("أي كلمة فيها مد بالواو؟","نُورٌ",["نَيْلٌ","نَارٌ","نَهْرٌ"],"Which word has Waw Madd?","نُورٌ",["نَيْلٌ","نَارٌ","نَهْرٌ"]),
q("أي كلمة فيها مد بالياء؟","فِيلٌ",["فَالٌ","فُولٌ","فَجْرٌ"],"Which word has Yaa Madd?","فِيلٌ",["فَالٌ","فُولٌ","فَجْرٌ"]),
q("أي حرف مد يناسب الضمة؟","الواو",["الألف","الياء","الهمزة"],"Which Madd letter matches Damma?","Waw",["Alif","Yaa","Hamza"]),
q("أي حرف مد يناسب الكسرة؟","الياء",["الألف","الواو","الباء"],"Which Madd letter matches Kasra?","Yaa",["Alif","Waw","Baa"]),
q("أي حرف مد يناسب الفتحة؟","الألف",["الواو","الياء","الميم"],"Which Madd letter matches Fatha?","Alif",["Waw","Yaa","Meem"]),
q("أي كلمة لا تحتوي على حرف مد؟","كَتَبَ",["قَالَ","نُورٌ","فِيلٌ"],"Which word has no Madd letter?","كَتَبَ",["قَالَ","نُورٌ","فِيلٌ"]),
q("ما علامة حرف المد في النطق؟","إطالة الصوت بمقدار حركتين في المد الطبيعي",["تكرار الحرف","حذف الحركة السابقة","نطق الحرف بسرعة"],"What happens when pronouncing natural Madd?","The sound is extended for two counts",["The letter is repeated","The preceding vowel is removed","The letter is pronounced quickly"])
],
grammarBeginner: [
q("ما أقسام الكلام في اللغة العربية؟","اسم وفعل وحرف",["اسم وفعل فقط","فعل وحرف فقط","اسم وحرف فقط"],"What are the parts of speech in Arabic?","Noun, verb, and particle",["Noun and verb only","Verb and particle only","Noun and particle only"]),
q("ما الاسم؟","كلمة تدل على معنى دون ارتباط بزمن",["كلمة تدل على حدث وزمن","كلمة تربط بين الكلمات فقط","كلمة تدل على أمر"],"What is a noun?","A word with meaning not linked to a tense",["A word showing an event and tense","A word connecting words only","A word expressing a command"]),
q("أي الكلمات الآتية اسم؟","مدرسة",["يكتب","من","اذهب"],"Which word is a noun?","School",["Writes","From","Go"]),
q("أي علامة من علامات الاسم؟","التنوين",["السين","سوف","قد"],"Which is a sign of a noun?","Tanween",["Seen","Sawfa","Qad"]),
q("أي كلمة فعل ماض؟","كتب",["يكتب","اكتب","كتاب"],"Which word is a past verb?","Wrote",["Writes","Write","Book"]),
q("أي كلمة فعل مضارع؟","يلعب",["لعب","اللاعب","العب"],"Which word is a present verb?","Plays",["Played","The player","Play"]),
q("أي كلمة فعل أمر؟","اجلس",["جلس","يجلس","مجلس"],"Which word is an imperative verb?","Sit",["Sat","Sits","Seat"]),
q("أي الكلمات الآتية حرف جر؟","إلى",["مدرسة","ذهب","طالب"],"Which word is a preposition?","To",["School","Went","Student"]),
q("بم تبدأ الجملة الاسمية غالبًا؟","باسم",["بفعل","بحرف جر","بفعل أمر"],"What does a nominal sentence usually begin with?","A noun",["A verb","A preposition","An imperative verb"]),
q("ما الجملة الاسمية؟","الجو جميل",["أشرقت الشمس","يلعب الطفل","اكتب الدرس"],"Which is a nominal sentence?","The weather is beautiful",["The sun shone","The child plays","Write the lesson"]),
q("ما الجملة الفعلية؟","قرأ الطالب الدرس",["الطالب مجتهد","السماء صافية","العلم نور"],"Which is a verbal sentence?","The student read the lesson",["The student is hardworking","The sky is clear","Knowledge is light"]),
q("مم تتكون الجملة الاسمية الأساسية؟","مبتدأ وخبر",["فعل وفاعل","فعل ومفعول به","حرف واسم"],"What are the basic parts of a nominal sentence?","Subject and predicate",["Verb and doer","Verb and object","Particle and noun"]),
q("مم تتكون الجملة الفعلية الأساسية؟","فعل وفاعل",["مبتدأ وخبر","اسم وحرف","خبر ومفعول به فقط"],"What are the basic parts of a verbal sentence?","Verb and doer",["Subject and predicate","Noun and particle","Predicate and object only"]),
q("أين المبتدأ في جملة العلم نافع؟","العلم",["نافع","العلم نافع","لا يوجد مبتدأ"],"Where is the subject in العلم نافع?","العلم",["نافع","The whole sentence","There is no subject"]),
q("أين الخبر في جملة الطالب مجتهد؟","مجتهد",["الطالب","الطالب مجتهد","لا يوجد خبر"],"Where is the predicate in الطالب مجتهد?","مجتهد",["الطالب","The whole sentence","There is no predicate"]),
q("ما نوع الخبر في جملة الطالب مجتهد؟","خبر مفرد",["جملة فعلية","جملة اسمية","شبه جملة"],"What type of predicate is in الطالب مجتهد?","Single-word predicate",["Verbal sentence","Nominal sentence","Prepositional phrase"]),
q("ما نوع الخبر في جملة الطائر يغرد؟","جملة فعلية",["مفرد","جملة اسمية","شبه جملة"],"What type of predicate is in الطائر يغرد?","Verbal sentence",["Single word","Nominal sentence","Prepositional phrase"]),
q("ما نوع الخبر في جملة الكتاب على الطاولة؟","شبه جملة",["مفرد","جملة فعلية","جملة اسمية"],"What type of predicate is in الكتاب على الطاولة?","Prepositional phrase",["Single word","Verbal sentence","Nominal sentence"]),
q("ما علامة رفع المبتدأ المفرد غالبًا؟","الضمة",["الفتحة","الكسرة","السكون"],"What is the usual sign of a singular subject?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما الفاعل؟","اسم يدل على من قام بالفعل",["اسم وقع عليه الفعل","اسم تبدأ به الجملة الاسمية","حرف يربط الكلمات"],"What is the doer?","A noun identifying who performed the action",["A noun affected by the action","A noun beginning a nominal sentence","A particle connecting words"]),
q("ما المفعول به؟","اسم وقع عليه فعل الفاعل",["اسم قام بالفعل","اسم تبدأ به الجملة الاسمية","حرف جر"],"What is the direct object?","A noun affected by the action",["A noun performing the action","A noun beginning a nominal sentence","A preposition"]),
q("أين الفاعل في جملة قرأ التلميذ الكتاب؟","التلميذ",["قرأ","الكتاب","القراءة"],"Where is the doer in قرأ التلميذ الكتاب?","التلميذ",["قرأ","الكتاب","Reading"]),
q("أين المفعول به في جملة قرأ التلميذ الكتاب؟","الكتاب",["التلميذ","قرأ","التلميذ والكتاب"],"Where is the object in قرأ التلميذ الكتاب?","الكتاب",["التلميذ","قرأ","The student and the book"]),
q("ما علامة رفع الفاعل المفرد؟","الضمة",["الفتحة","الكسرة","السكون"],"What is the nominative sign of a singular doer?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما علامة نصب المفعول به المفرد؟","الفتحة",["الضمة","الكسرة","السكون"],"What is the accusative sign of a singular object?","Fatha",["Damma","Kasra","Sukoon"]),
q("أي جملة تحتوي على فاعل ومفعول به؟","فتح الحارس الباب",["الحارس يقظ","الباب مفتوح","الحارس أمام الباب"],"Which sentence contains a doer and an object?","The guard opened the door",["The guard is alert","The door is open","The guard is in front of the door"]),
q("في جملة شرب الطفل اللبن، ما الفاعل؟","الطفل",["شرب","اللبن","لا يوجد فاعل"],"In شرب الطفل اللبن, what is the doer?","الطفل",["شرب","اللبن","There is no doer"]),
q("في جملة شرب الطفل اللبن، ما المفعول به؟","اللبن",["الطفل","شرب","لا يوجد مفعول به"],"In شرب الطفل اللبن, what is the object?","اللبن",["الطفل","شرب","There is no object"]),
q("ما علامات الإعراب الأصلية؟","الضمة والفتحة والكسرة والسكون",["الألف والواو والياء","الفتحة والضمة فقط","الكسرة والسكون فقط"],"What are the original grammatical signs?","Damma, Fatha, Kasra, and Sukoon",["Alif, Waw, and Yaa","Fatha and Damma only","Kasra and Sukoon only"]),
q("ما علامة الرفع الأصلية؟","الضمة",["الفتحة","الكسرة","السكون"],"What is the original sign of the nominative case?","Damma",["Fatha","Kasra","Sukoon"]),
q("ما علامة النصب الأصلية؟","الفتحة",["الضمة","الكسرة","السكون"],"What is the original sign of the accusative case?","Fatha",["Damma","Kasra","Sukoon"]),
q("ما علامة الجر الأصلية؟","الكسرة",["الضمة","الفتحة","السكون"],"What is the original sign of the genitive case?","Kasra",["Damma","Fatha","Sukoon"]),
q("ما علامة الجزم الأصلية؟","السكون",["الضمة","الفتحة","الكسرة"],"What is the original sign of the jussive mood?","Sukoon",["Damma","Fatha","Kasra"]),
q("ما حالة الاسم بعد حرف الجر؟","الجر",["الرفع","النصب","الجزم"],"What is the case of a noun after a preposition?","Genitive",["Nominative","Accusative","Jussive"]),
q("ما حالة المفعول به؟","النصب",["الرفع","الجر","الجزم"],"What is the case of the direct object?","Accusative",["Nominative","Genitive","Jussive"]),
q("ما حالة الفاعل؟","الرفع",["النصب","الجر","الجزم"],"What is the case of the doer?","Nominative",["Accusative","Genitive","Jussive"]),
q("ما حالة الفعل المضارع بعد لم؟","الجزم",["الرفع","النصب","الجر"],"What is the mood of a present verb after لم?","Jussive",["Indicative","Subjunctive","Genitive"]),
q("ما حالة الفعل المضارع بعد لن؟","النصب",["الرفع","الجر","الجزم"],"What is the mood of a present verb after لن?","Subjunctive",["Indicative","Genitive","Jussive"]),
q("ما إعراب كلمة الطالب في جملة حضر الطالب؟","فاعل مرفوع بالضمة",["مفعول به منصوب بالفتحة","اسم مجرور بالكسرة","فعل مجزوم بالسكون"],"What is the parsing of الطالب in حضر الطالب?","Doer, nominative with Damma",["Object, accusative with Fatha","Genitive noun with Kasra","Jussive verb with Sukoon"]),
q("ما إعراب كلمة الدرس في جملة فهم التلميذ الدرس؟","مفعول به منصوب بالفتحة",["فاعل مرفوع بالضمة","اسم مجرور بالكسرة","مبتدأ مرفوع بالضمة"],"What is the parsing of الدرس in فهم التلميذ الدرس?","Object, accusative with Fatha",["Doer, nominative with Damma","Genitive noun with Kasra","Subject, nominative with Damma"]),
q("ما إعراب كلمة المسجد في جملة صليت في المسجد؟","اسم مجرور بالكسرة",["فاعل مرفوع بالضمة","مفعول به منصوب بالفتحة","فعل مرفوع بالضمة"],"What is the parsing of المسجد in صليت في المسجد?","Genitive noun with Kasra",["Doer, nominative with Damma","Object, accusative with Fatha","Verb, nominative with Damma"]),
q("ما إعراب كلمة جميل في جملة الجو جميل؟","خبر مرفوع بالضمة",["مفعول به منصوب بالفتحة","اسم مجرور بالكسرة","فعل مجزوم بالسكون"],"What is the parsing of جميل in الجو جميل?","Predicate, nominative with Damma",["Object, accusative with Fatha","Genitive noun with Kasra","Jussive verb with Sukoon"]),
q("ما إعراب كلمة يكتب في جملة لم يكتب الطالب؟","فعل مضارع مجزوم بالسكون",["فعل مضارع مرفوع بالضمة","فعل مضارع منصوب بالفتحة","فعل ماضٍ"],"What is the parsing of يكتب in لم يكتب الطالب?","Present verb, jussive with Sukoon",["Present verb, indicative with Damma","Present verb, subjunctive with Fatha","Past verb"]),
q("ما إعراب كلمة يهمل في جملة لن يهمل الطالب؟","فعل مضارع منصوب بالفتحة",["فعل مضارع مرفوع بالضمة","فعل مضارع مجزوم بالسكون","فعل ماضٍ"],"What is the parsing of يهمل in لن يهمل الطالب?","Present verb, subjunctive with Fatha",["Present verb, indicative with Damma","Present verb, jussive with Sukoon","Past verb"]),
q("أي كلمة تصلح مبتدأ؟","الكتاب",["يقرأ","في","لن"],"Which word can be a subject?","The book",["Reads","In","Lan"]),
q("أي كلمة تصلح خبرًا مفردًا؟","مفيد",["يشرح","على","من"],"Which word can be a single-word predicate?","Useful",["Explains","On","From"]),
q("في جملة المؤمن صادق، ما إعراب المؤمن؟","مبتدأ مرفوع",["خبر مرفوع","فاعل مرفوع","مفعول به منصوب"],"What is the grammatical role of المؤمن in المؤمن صادق?","Nominative subject",["Nominative predicate","Nominative doer","Accusative object"]),
q("في جملة المؤمن صادق، ما إعراب صادق؟","خبر مرفوع",["مبتدأ مرفوع","فاعل مرفوع","مفعول به منصوب"],"What is the grammatical role of صادق in المؤمن صادق?","Nominative predicate",["Nominative subject","Nominative doer","Accusative object"]),
q("أي جملة تحتوي على اسم مجرور؟","ذهبت إلى المدرسةِ",["قرأ الطالبُ الدرسَ","الجو جميلٌ","يكتب الطفلُ"],"Which sentence contains a genitive noun?","I went to the school",["The student read the lesson","The weather is beautiful","The child writes"]),
q("أي جملة تبدأ بفعل؟","نجح الطالب",["الطالب ناجح","البيت واسع","السماء زرقاء"],"Which sentence begins with a verb?","The student succeeded",["The student is successful","The house is spacious","The sky is blue"]),
q("أي جملة تبدأ باسم؟","الحديقة واسعة",["فتح الحارس الباب","يلعب أحمد","ذهب المسافر"],"Which sentence begins with a noun?","The garden is spacious",["The guard opened the door","Ahmed plays","The traveler went"]),
q("ما نوع كلمة لن في جملة لن أهمل؟","حرف نصب",["اسم","فعل ماض","فعل أمر"],"What is لن in لن أهمل?","A subjunctive particle",["Noun","Past verb","Imperative verb"]),
q("ما نوع كلمة يقرأ في جملة يقرأ الطالب؟","فعل مضارع",["اسم","فعل ماض","حرف"],"What is يقرأ in يقرأ الطالب?","Present verb",["Noun","Past verb","Particle"])
],
grammarIntermediate: [
q("ما عمل كان في الجملة الاسمية؟","ترفع المبتدأ وتنصب الخبر",["تنصب المبتدأ وترفع الخبر","ترفع المبتدأ والخبر","تنصب المبتدأ والخبر"],"What does Kana do to a nominal sentence?","It makes the subject nominative and the predicate accusative",["It makes the subject accusative and predicate nominative","It makes both nominative","It makes both accusative"]),
q("ما إعراب كلمة الجو في جملة كان الجو معتدلًا؟","اسم كان مرفوع",["خبر كان منصوب","فاعل مرفوع","مفعول به منصوب"],"What is الجو in كان الجو معتدلًا?","Kana's nominative noun",["Kana's accusative predicate","Doer","Object"]),
q("ما إعراب كلمة معتدلًا في جملة كان الجو معتدلًا؟","خبر كان منصوب",["اسم كان مرفوع","مبتدأ مرفوع","فاعل مرفوع"],"What is معتدلًا in كان الجو معتدلًا?","Kana's accusative predicate",["Kana's nominative noun","Subject","Doer"]),
q("أي الجمل الآتية تحتوي على كان؟","كان الطالب مجتهدًا",["إن الطالب مجتهد","الطالب مجتهد","يكتب الطالب"],"Which sentence contains Kana?","The student was hardworking",["Indeed, the student is hardworking","The student is hardworking","The student writes"]),
q("أي فعل من أخوات كان؟","أصبح",["إن","ليت","لعل"],"Which is one of Kana's sisters?","Became",["Indeed","If only","Perhaps"]),
q("ما عمل إن في الجملة الاسمية؟","تنصب المبتدأ وترفع الخبر",["ترفع المبتدأ وتنصب الخبر","ترفع المبتدأ والخبر","تنصب المبتدأ والخبر"],"What does Inna do to a nominal sentence?","It makes the subject accusative and predicate nominative",["It makes the subject nominative and predicate accusative","It makes both nominative","It makes both accusative"]),
q("ما إعراب كلمة الطالب في جملة إن الطالب مجتهد؟","اسم إن منصوب",["خبر إن مرفوع","مبتدأ مرفوع","فاعل مرفوع"],"What is الطالب in إن الطالب مجتهد?","Inna's accusative noun",["Inna's nominative predicate","Subject","Doer"]),
q("ما إعراب كلمة مجتهد في جملة إن الطالب مجتهد؟","خبر إن مرفوع",["اسم إن منصوب","مفعول به منصوب","فاعل مرفوع"],"What is مجتهد in إن الطالب مجتهد?","Inna's nominative predicate",["Inna's accusative noun","Object","Doer"]),
q("أي كلمة من أخوات إن؟","ليت",["أصبح","ظل","بات"],"Which is one of Inna's sisters?","If only",["Became","Remained","Spent the night"]),
q("ما معنى لعل؟","الترجي أو الإشفاق",["التمني فقط","النفي","الاستفهام"],"What does لعل generally express?","Hope or apprehension",["Wish only","Negation","Question"]),
q("ما المفعول المطلق؟","مصدر منصوب من لفظ الفعل أو معناه",["اسم يدل على من قام بالفعل","اسم يأتي بعد حرف الجر","اسم يدل على المكان"],"What is the absolute object?","An accusative verbal noun related to the verb",["The doer","A noun after a preposition","A place noun"]),
q("ما نوع المفعول المطلق في جملة انتصرت انتصارًا؟","مؤكد للفعل",["مبين للنوع","مبين للعدد","مفعول لأجله"],"What is the function of انتصارًا in انتصرت انتصارًا?","Emphasizing the verb",["Showing the type","Showing the number","Object of purpose"]),
q("ما المفعول لأجله؟","مصدر منصوب يبين سبب حدوث الفعل",["مصدر يبين عدد مرات الفعل","اسم يدل على مكان الفعل","اسم يدل على من قام بالفعل"],"What is the object of purpose?","An accusative verbal noun showing the reason for an action",["A verbal noun showing frequency","A noun showing place","The doer"]),
q("ما المفعول لأجله في جملة درست رغبة في النجاح؟","رغبة",["درست","النجاح","في"],"What is the object of purpose in درست رغبة في النجاح?","رغبة",["Studied","Success","In"]),
q("ما المفعول فيه؟","اسم منصوب يبين زمان الفعل أو مكانه",["اسم يبين سبب الفعل","اسم يبين من قام بالفعل","مصدر يؤكد الفعل"],"What is the adverbial object?","An accusative noun indicating the time or place of an action",["A noun showing the reason","The doer","A verbal noun emphasizing the verb"]),
q("ما نوع المفعول فيه في جملة سافرت ليلًا؟","ظرف زمان",["ظرف مكان","مفعول مطلق","مفعول لأجله"],"What is ليلًا in سافرت ليلًا?","Adverb of time",["Adverb of place","Absolute object","Object of purpose"]),
q("ما نوع المفعول فيه في جملة جلست أمام البيت؟","ظرف مكان",["ظرف زمان","مفعول مطلق","مفعول لأجله"],"What is أمام in جلست أمام البيت?","Adverb of place",["Adverb of time","Absolute object","Object of purpose"]),
q("ما الحال؟","اسم نكرة منصوب يبين هيئة صاحبه",["اسم يبين سبب الفعل","اسم يحدد زمان الفعل","اسم يصف العدد"],"What is the circumstantial accusative?","An indefinite accusative noun showing a state",["A noun showing reason","A noun showing time","A noun describing number"]),
q("ما الحال في جملة عاد المسافر متعبًا؟","متعبًا",["عاد","المسافر","لا يوجد حال"],"What is the circumstantial accusative in عاد المسافر متعبًا?","متعبًا",["Returned","The traveler","There is no circumstantial accusative"]),
q("ما التمييز؟","اسم نكرة يوضح إبهام ما قبله",["فعل يبين زمن الحدث","حرف جر","اسم يدل على الفاعل"],"What is the specification noun?","An indefinite noun clarifying an ambiguous preceding expression",["A verb showing tense","A preposition","A noun naming the doer"]),
q("ما التمييز في جملة اشتريت عشرين كتابًا؟","كتابًا",["اشتريت","عشرين","لا يوجد تمييز"],"What is the specification noun in اشتريت عشرين كتابًا?","كتابًا",["Bought","Twenty","There is no specification noun"]),
q("ما علامة جر الاسم المفرد؟","الكسرة",["الضمة","الفتحة","السكون"],"What is the genitive sign of a singular noun?","Kasra",["Damma","Fatha","Sukoon"]),
q("ما الاسم المجرور في جملة مررت بالحديقة؟","الحديقة",["مررت","الباء","لا يوجد اسم مجرور"],"Which is the genitive noun in مررت بالحديقة?","The garden",["Passed","The letter Baa","There is no genitive noun"]),
q("ما نوع كلمة المدرسة في جملة ذهبت إلى المدرسة؟","اسم مجرور",["فاعل مرفوع","مفعول به منصوب","خبر مرفوع"],"What is المدرسة in ذهبت إلى المدرسة?","Genitive noun",["Nominative doer","Accusative object","Nominative predicate"]),
q("ما علامة رفع المثنى؟","الألف",["الواو","الياء","الكسرة"],"What is the nominative sign of the dual?","Alif",["Waw","Yaa","Kasra"]),
q("ما علامة نصب المثنى؟","الياء",["الألف","الواو","الضمة"],"What is the accusative sign of the dual?","Yaa",["Alif","Waw","Damma"]),
q("ما علامة جر المثنى؟","الياء",["الألف","الواو","الفتحة"],"What is the genitive sign of the dual?","Yaa",["Alif","Waw","Fatha"]),
q("أي كلمة تمثل مثنى؟","طالبان",["طالب","طلاب","طالبات"],"Which word is dual?","Two students",["One student","Students","Female students"]),
q("ما علامة رفع جمع المذكر السالم؟","الواو",["الألف","الياء","الكسرة"],"What is the nominative sign of the sound masculine plural?","Waw",["Alif","Yaa","Kasra"]),
q("ما علامة نصب جمع المذكر السالم؟","الياء",["الواو","الألف","الضمة"],"What is the accusative sign of the sound masculine plural?","Yaa",["Waw","Alif","Damma"]),
q("ما علامة جر جمع المذكر السالم؟","الياء",["الواو","الألف","الفتحة"],"What is the genitive sign of the sound masculine plural?","Yaa",["Waw","Alif","Fatha"]),
q("ما علامة رفع جمع المؤنث السالم؟","الضمة",["الواو","الألف","الياء"],"What is the nominative sign of the sound feminine plural?","Damma",["Waw","Alif","Yaa"]),
q("ما علامة نصب جمع المؤنث السالم؟","الكسرة",["الفتحة","الضمة","السكون"],"What is the accusative sign of the sound feminine plural?","Kasra",["Fatha","Damma","Sukoon"]),
q("ما علامة جر جمع المؤنث السالم؟","الكسرة",["الفتحة","الضمة","الياء"],"What is the genitive sign of the sound feminine plural?","Kasra",["Fatha","Damma","Yaa"]),
q("ما الأفعال الخمسة؟","كل فعل مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة",["كل فعل ماض اتصلت به تاء التأنيث","كل فعل أمر","كل فعل مضارع مجرد"],"What are the five verbs?","Present verbs attached to Alif of dual, Waw of plural, or Yaa of feminine singular",["Past verbs with feminine Taa","All imperative verbs","All uninflected present verbs"]),
q("ما علامة رفع الأفعال الخمسة؟","ثبوت النون",["حذف النون","الضمة","الفتحة"],"What is the nominative sign of the five verbs?","Retention of Noon",["Deletion of Noon","Damma","Fatha"]),
q("ما علامة نصب الأفعال الخمسة؟","حذف النون",["ثبوت النون","الضمة","الكسرة"],"What is the accusative sign of the five verbs?","Deletion of Noon",["Retention of Noon","Damma","Kasra"]),
q("ما علامة جزم الأفعال الخمسة؟","حذف النون",["ثبوت النون","الفتحة","الكسرة"],"What is the jussive sign of the five verbs?","Deletion of Noon",["Retention of Noon","Fatha","Kasra"]),
q("ما إعراب كلمة المعلمون في جملة حضر المعلمون؟","فاعل مرفوع بالواو",["مفعول به منصوب بالياء","اسم مجرور بالياء","مبتدأ منصوب"],"What is المعلمون in حضر المعلمون?","Doer, nominative with Waw",["Object, accusative with Yaa","Genitive with Yaa","Accusative subject"]),
q("ما إعراب كلمة الطالبين في جملة كرمت الطالبين؟","مفعول به منصوب بالياء",["فاعل مرفوع بالألف","اسم مجرور بالياء","خبر مرفوع بالواو"],"What is الطالبين in كرمت الطالبين?","Object, accusative with Yaa",["Doer, nominative with Alif","Genitive with Yaa","Predicate, nominative with Waw"]),
q("ما النعت؟","تابع يصف اسمًا قبله",["تابع يؤكد اسمًا قبله","تابع يبين المعطوف عليه","اسم يدل على زمان"],"What is an adjective in Arabic grammar?","A dependent word describing a preceding noun",["A dependent word emphasizing a noun","A word introducing a coordinated noun","A time noun"]),
q("ما النعت في جملة قرأت كتابًا مفيدًا؟","مفيدًا",["قرأت","كتابًا","لا يوجد نعت"],"What is the adjective in قرأت كتابًا مفيدًا?","مفيدًا",["Read","A book","There is no adjective"]),
q("ما حرف العطف في جملة حضر محمد وعلي؟","الواو",["محمد","حضر","علي"],"What is the conjunction in حضر محمد وعلي?","Waw",["Muhammad","Attended","Ali"]),
q("ما التوكيد؟","تابع يزيل الشك ويقوي المعنى",["تابع يصف الاسم","تابع يبين السبب","اسم يبين المكان"],"What is emphasis in Arabic grammar?","A dependent word reinforcing meaning",["A dependent adjective","A dependent word showing reason","A place noun"]),
q("ما البدل؟","تابع مقصود بالحكم يوضح متبوعه",["فعل يدل على حدث","حرف يربط الجمل","اسم يبين الزمان"],"What is apposition in Arabic grammar?","A dependent noun intended by the ruling and clarifying its antecedent",["A verb showing an action","A particle connecting sentences","A time noun"]),
q("ما إعراب كلمة الطالب في جملة إن الطالبين مجتهدان؟","اسم إن منصوب بالياء لأنه مثنى",["خبر إن مرفوع بالألف","فاعل مرفوع بالواو","مبتدأ مرفوع بالضمة"],"What is الطالبين in إن الطالبين مجتهدان?","Inna's noun, accusative with Yaa because it is dual",["Inna's predicate, nominative with Alif","Doer, nominative with Waw","Subject, nominative with Damma"]),
q("ما إعراب كلمة مجتهدان في جملة الطالبان مجتهدان؟","خبر مرفوع بالألف لأنه مثنى",["مبتدأ منصوب بالياء","مفعول به منصوب بالفتحة","فاعل مرفوع بالواو"],"What is مجتهدان in الطالبان مجتهدان?","Predicate, nominative with Alif because it is dual",["Subject, accusative with Yaa","Object, accusative with Fatha","Doer, nominative with Waw"]),
q("ما إعراب كلمة مسرعين في جملة عاد اللاعبون مسرعين؟","حال منصوب بالياء لأنه جمع مذكر سالم",["نعت مرفوع بالواو","فاعل مرفوع بالواو","مفعول به منصوب بالفتحة"],"What is مسرعين in عاد اللاعبون مسرعين?","Circumstantial accusative with Yaa because it is sound masculine plural",["Adjective, nominative with Waw","Doer, nominative with Waw","Object, accusative with Fatha"])
],
grammarAdvanced: [
q("ما إعراب كلمة أخاك في جملة إن أخاك ذو علم؟","اسم إن منصوب بالألف لأنه من الأسماء الخمسة",["اسم إن منصوب بالفتحة","خبر إن مرفوع بالواو","مفعول به منصوب بالياء"],"What is أخاك in إن أخاك ذو علم?","Inna's noun, accusative with Alif because it is one of the five nouns",["Accusative with Fatha","Predicate, nominative with Waw","Object, accusative with Yaa"]),
q("ما إعراب كلمة أبوك في جملة جاء أبوك؟","فاعل مرفوع بالواو لأنه من الأسماء الخمسة",["فاعل مرفوع بالضمة","مفعول به منصوب بالألف","مبتدأ مرفوع بالواو"],"What is أبوك in جاء أبوك?","Doer, nominative with Waw because it is one of the five nouns",["Doer, nominative with Damma","Object, accusative with Alif","Subject, nominative with Waw"]),
q("ما إعراب كلمة ذي في جملة مررت بذي خلق؟","اسم مجرور بالياء لأنه من الأسماء الخمسة",["اسم مجرور بالكسرة","مفعول به منصوب بالياء","فاعل مرفوع بالواو"],"What is ذي in مررت بذي خلق?","Genitive with Yaa because it is one of the five nouns",["Genitive with Kasra","Object, accusative with Yaa","Doer, nominative with Waw"]),
q("ما علامة نصب الفعل المضارع في جملة لن يهمل الطالب؟","الفتحة",["الضمة","السكون","حذف النون"],"What is the accusative sign of يهمل after لن?","Fatha",["Damma","Sukoon","Deletion of Noon"]),
q("ما علامة جزم الفعل المضارع في جملة لم يسعَ المهمل؟","حذف حرف العلة",["السكون","الفتحة","حذف النون"],"What is the jussive sign of يسعَ after لم?","Deletion of the weak letter",["Sukoon","Fatha","Deletion of Noon"]),
q("ما إعراب الفعل يكتبون في جملة الطلاب يكتبون؟","فعل مضارع مرفوع بثبوت النون",["فعل مضارع منصوب بحذف النون","فعل مضارع مجزوم بالسكون","فعل ماض مبني"],"What is يكتبون in الطلاب يكتبون?","Present verb, nominative with retention of Noon",["Accusative with deletion of Noon","Jussive with Sukoon","Past verb"]),
q("ما علامة جزم الفعل المضارع المعتل الآخر؟","حذف حرف العلة",["الفتحة","الضمة","ثبوت النون"],"What is the jussive sign of a defective present verb?","Deletion of the weak letter",["Fatha","Damma","Retention of Noon"]),
q("أي جملة تحتوي على فعل مضارع منصوب؟","لن أتأخر عن الموعد",["لم أتأخر عن الموعد","أتأخر عن الموعد","تأخرت عن الموعد"],"Which sentence contains an accusative present verb?","I will not be late",["I was not late","I am late","I was late"]),
q("أي جملة تحتوي على فعل مضارع مجزوم؟","لم يدعُ المؤمن إلى الشر",["لن يدعو المؤمن إلى الشر","يدعو المؤمن إلى الخير","دعا المؤمن إلى الخير"],"Which sentence contains a jussive present verb?","The believer did not call to evil",["The believer will not call to evil","The believer calls to good","The believer called to good"]),
q("ما إعراب الفعل تدرسي في جملة لا تهملي بل تدرسي بجد؟","فعل مضارع منصوب بأن مضمرة بعد فاء السببية",["فعل مضارع مرفوع بالضمة","فعل مضارع مجزوم بلا الناهية","فعل أمر"],"What is تدرسي in لا تهملي بل تدرسي بجد?","Present verb made subjunctive by an implied أن after the causal Faa",["Nominative present verb","Jussive after prohibitive لا","Imperative"]),
q("ما نوع لا في جملة لا تهمل واجبك؟","لا الناهية",["لا النافية","لا العاطفة","لا الزائدة"],"What type of لا is used in لا تهمل واجبك?","Prohibitive لا",["Negative لا","Conjunctive لا","Extra لا"]),
q("ما إعراب الفعل تهمل في جملة لا تهمل واجبك؟","فعل مضارع مجزوم بلا الناهية",["فعل مضارع منصوب","فعل مضارع مرفوع","فعل أمر"],"What is تهمل after prohibitive لا?","Jussive present verb",["Accusative present verb","Nominative present verb","Imperative"]),
q("ما محل جملة يقرأ في جملة الطالب يقرأ الدرس؟","في محل رفع خبر",["في محل نصب مفعول به","لا محل لها من الإعراب","في محل جر نعت"],"What is the grammatical position of يقرأ in الطالب يقرأ الدرس?","In the position of a nominative predicate",["In the position of an object","No grammatical position","In the position of a genitive adjective"]),
q("ما محل جملة نجح في جملة سرني أن نجح الطالب؟","في محل رفع خبر أن",["في محل نصب مفعول به","في محل جر مضاف إليه","لا محل لها"],"What is the position of نجح in سرني أن نجح الطالب?","Predicate of أن",["Object","Genitive complement","No position"]),
q("ما محل جملة جاء في جملة جاء الذي أكرمته؟","صلة الموصول لا محل لها من الإعراب",["في محل رفع خبر","في محل نصب حال","في محل جر نعت"],"What is the position of أكرمته in جاء الذي أكرمته?","Relative clause, no grammatical position",["Nominative predicate","Accusative circumstantial clause","Genitive adjective"]),
q("أي الجمل الآتية لا محل لها من الإعراب؟","جملة صلة الموصول",["جملة الخبر","جملة الحال","جملة النعت"],"Which clause has no grammatical position?","Relative clause",["Predicate clause","Circumstantial clause","Adjective clause"]),
q("ما نوع الأسلوب في جملة ما أجمل السماء!؟","تعجب",["مدح","ذم","استفهام"],"What is the style in ما أجمل السماء!?","Exclamation",["Praise","Blame","Question"]),
q("ما صيغة التعجب القياسية في جملة ما أجمل الربيع؟","ما أفعل",["أفعل به","نعم وبئس","حبذا"],"Which standard exclamation pattern is used in ما أجمل الربيع?","ما أفعل",["أفعل به","نعم وبئس","حبذا"]),
q("ما إعراب كلمة أجمل في جملة ما أجمل الربيع؟","فعل ماض جامد لإنشاء التعجب",["اسم تفضيل مجرور","خبر مرفوع","فعل مضارع منصوب"],"What is أجمل in ما أجمل الربيع?","Fixed past verb used for exclamation",["Genitive comparative noun","Nominative predicate","Accusative present verb"]),
q("ما نوع الأسلوب في جملة نعم الخلق الصدق؟","مدح",["ذم","تعجب","نداء"],"What is the style in نعم الخلق الصدق?","Praise",["Blame","Exclamation","Vocative"]),
q("ما الفاعل في أسلوب المدح نعم الرجل الصادق؟","الرجل",["نعم","الصادق","لا يوجد فاعل"],"What is the doer in نعم الرجل الصادق?","الرجل",["نعم","الصادق","There is no doer"]),
q("ما نوع الأسلوب في جملة بئس الخلق الكذب؟","ذم",["مدح","تعجب","استفهام"],"What is the style in بئس الخلق الكذب?","Blame",["Praise","Exclamation","Question"]),
q("ما نوع المنادى في جملة يا طالب العلم اجتهد؟","منادى مضاف",["نكرة مقصودة","علم مفرد","نكرة غير مقصودة"],"What type of vocative is طالب العلم?","Annexed vocative",["Intended indefinite","Single proper noun","Unintended indefinite"]),
q("ما إعراب المنادى العلم المفرد؟","مبني على ما يرفع به في محل نصب",["منصوب بالفتحة دائمًا","مرفوع بالضمة دائمًا","مجرور بالكسرة"],"How is a single proper-name vocative parsed?","Built on its nominative form in the accusative position",["Always accusative with Fatha","Always nominative with Damma","Genitive with Kasra"]),
q("ما حكم المنادى المضاف؟","منصوب",["مرفوع","مجرور","مبني على الضم"],"What is the case of an annexed vocative?","Accusative",["Nominative","Genitive","Built on Damma"]),
q("ما نوع الاستثناء في جملة حضر الطلاب إلا طالبًا؟","تام مثبت",["تام منفي","مفرغ","منقطع"],"What type of exception is in حضر الطلاب إلا طالبًا?","Complete affirmative",["Complete negative","Empty exception","Discontinuous"]),
q("ما إعراب كلمة طالبًا في جملة حضر الطلاب إلا طالبًا؟","مستثنى منصوب",["بدل مرفوع","فاعل مرفوع","مفعول به منصوب"],"What is طالبًا in حضر الطلاب إلا طالبًا?","Accusative exception",["Nominative apposition","Nominative doer","Object"]),
q("ما نوع الاستثناء في جملة ما حضر إلا محمد؟","مفرغ",["تام مثبت","تام منفي","منقطع"],"What type of exception is in ما حضر إلا محمد?","Empty exception",["Complete affirmative","Complete negative","Discontinuous"]),
q("ما إعراب كلمة محمد في جملة ما حضر إلا محمد؟","فاعل مرفوع",["مستثنى منصوب","مفعول به منصوب","اسم مجرور"],"What is محمد in ما حضر إلا محمد?","Nominative doer",["Accusative exception","Object","Genitive noun"]),
q("ما نوع البدل في جملة قرأت الكتاب نصفه؟","بدل بعض من كل",["بدل كل من كل","بدل اشتمال","نعت"],"What type of apposition is نصفه in قرأت الكتاب نصفه?","Part-to-whole apposition",["Identical apposition","Inclusion apposition","Adjective"]),
q("ما نوع البدل في جملة أعجبني الطالب خلقه؟","بدل اشتمال",["بدل بعض من كل","بدل كل من كل","توكيد"],"What type of apposition is خلقه in أعجبني الطالب خلقه?","Inclusion apposition",["Part-to-whole apposition","Identical apposition","Emphasis"]),
q("ما نوع التوكيد في جملة حضر المدير نفسه؟","توكيد معنوي",["توكيد لفظي","نعت","بدل"],"What type of emphasis is نفسه in حضر المدير نفسه?","Moral emphasis",["Verbal emphasis","Adjective","Apposition"]),
q("ما نوع التوكيد في جملة العلم العلم نور؟","توكيد لفظي",["توكيد معنوي","بدل","عطف"],"What type of emphasis is repeating العلم?","Verbal emphasis",["Moral emphasis","Apposition","Conjunction"]),
q("ما إعراب كلمة كلهم في جملة حضر الطلاب كلهم؟","توكيد معنوي مرفوع",["مفعول به منصوب","نعت مجرور","حال منصوب"],"What is كلهم in حضر الطلاب كلهم?","Moral emphasis, nominative",["Object","Genitive adjective","Circumstantial accusative"]),
q("ما نوع النعت في جملة مررت برجل حسن خلقه؟","نعت سببي",["نعت حقيقي","توكيد","بدل"],"What type of adjective is حسن خلقه?","Causal adjective",["True adjective","Emphasis","Apposition"]),
q("ما إعراب كلمة مسرعًا في جملة جاء الطالب مسرعًا؟","حال منصوب",["نعت مرفوع","مفعول مطلق","تمييز منصوب"],"What is مسرعًا in جاء الطالب مسرعًا?","Accusative circumstantial",["Nominative adjective","Absolute object","Specification noun"]),
q("ما صاحب الحال في جملة عاد الجنود منتصرين؟","الجنود",["عاد","منتصرين","لا يوجد صاحب حال"],"What is the صاحب الحال in عاد الجنود منتصرين?","The soldiers",["Returned","Victorious","There is none"]),
q("ما إعراب كلمة علمًا في جملة ازداد الطالب علمًا؟","تمييز منصوب",["مفعول به منصوب","حال منصوب","خبر مرفوع"],"What is علمًا in ازداد الطالب علمًا?","Accusative specification noun",["Object","Circumstantial accusative","Predicate"]),
q("ما نوع التمييز في جملة اشتريت لترًا لبنًا؟","تمييز ملفوظ",["تمييز ملحوظ","حال","مفعول مطلق"],"What type of specification is لبنًا in اشتريت لترًا لبنًا?","Explicitly measured specification",["Implicit specification","Circumstantial","Absolute object"]),
q("ما نوع التمييز في جملة طاب المكان هواءً؟","تمييز ملحوظ",["تمييز ملفوظ","حال","مفعول لأجله"],"What type of specification is هواءً in طاب المكان هواءً?","Implicit specification",["Explicitly measured specification","Circumstantial","Object of purpose"]),
q("ما نوع المفعول المطلق في جملة سرت سيرًا سريعًا؟","مبين للنوع",["مؤكد للفعل","مبين للعدد","مفعول لأجله"],"What type of absolute object is سيرًا in سرت سيرًا سريعًا?","Showing the manner or type",["Emphasizing the verb","Showing number","Object of purpose"]),
q("ما نوع المفعول المطلق في جملة دققت الباب دقتين؟","مبين للعدد",["مؤكد للفعل","مبين للنوع","مفعول فيه"],"What type of absolute object is دقتين?","Showing number",["Emphasizing the verb","Showing type","Adverbial object"]),
q("ما إعراب كلمة خوفًا في جملة ابتعدت عن الخطر خوفًا؟","مفعول لأجله",["مفعول مطلق","حال","تمييز"],"What is خوفًا in ابتعدت عن الخطر خوفًا?","Object of purpose",["Absolute object","Circumstantial","Specification"]),
q("ما إعراب كلمة صباحًا في جملة أراجع دروسي صباحًا؟","ظرف زمان منصوب",["ظرف مكان منصوب","مفعول مطلق","حال"],"What is صباحًا in أراجع دروسي صباحًا?","Accusative adverb of time",["Adverb of place","Absolute object","Circumstantial"]),
q("ما إعراب كلمة فوق في جملة الكتاب فوق المكتب؟","ظرف مكان متعلق بخبر محذوف",["مفعول به","فاعل","تمييز"],"What is فوق in الكتاب فوق المكتب?","Adverb of place connected to an implied predicate",["Object","Doer","Specification"]),
q("ما نوع الأسلوب في جملة ليت الشباب يعود يومًا؟","تمن",["ترج","نداء","نفي"],"What is the style in ليت الشباب يعود يومًا?","Wish",["Hope","Vocative","Negation"]),
q("ما نوع الأسلوب في جملة هل يستوي المجتهد والمهمل؟","استفهام",["نداء","تعجب","استثناء"],"What is the style in هل يستوي المجتهد والمهمل?","Question",["Vocative","Exclamation","Exception"]),
q("ما إعراب كلمة المجتهد في جملة إنما ينجح المجتهد؟","فاعل مرفوع",["اسم إن منصوب","مفعول به منصوب","خبر إن مرفوع"],"What is المجتهد in إنما ينجح المجتهد?","Nominative doer",["Inna's accusative noun","Object","Inna's predicate"])
], 
words: [
q("ما معنى كلمة سعيد؟","فرحان",["حزين","غاضب","متعب"],"What does happy mean?","Joyful",["Sad","Angry","Tired"]),
q("ما مرادف كلمة جميل؟","حسن",["قبيح","طويل","صغير"],"What is a synonym of beautiful?","Pretty",["Ugly","Tall","Small"]),
q("ما مضاد كلمة كبير؟","صغير",["ضخم","عظيم","واسع"],"What is the opposite of big?","Small",["Huge","Great","Wide"]),
q("ما جمع كلمة كتاب؟","كتب",["كاتب","مكتبة","كتابات"],"What is the plural of book?","Books",["Writer","Library","Writings"]),
q("ما مفرد كلمة أشجار؟","شجرة",["شجيرة","أغصان","ثمار"],"What is the singular of trees?","Tree",["Bush","Branches","Fruits"]),
q("ما مضاد كلمة قريب؟","بعيد",["مجاور","ملاصق","مقارب"],"What is the opposite of near?","Far",["Adjacent","Close","Nearby"]),
q("ما معنى كلمة يساعد؟","يعين",["يؤذي","يمنع","يهمل"],"What does help mean?","Assist",["Hurt","Prevent","Neglect"]),
q("ما مرادف كلمة سريع؟","عاجل",["بطيء","هادئ","ثقيل"],"What is a synonym of fast?","Quick",["Slow","Calm","Heavy"]),
q("ما مؤنث كلمة معلم؟","معلمة",["معلمون","تعليم","معلوم"],"What is the feminine of male teacher?","Female teacher",["Teachers","Teaching","Known"]),
q("ما جمع كلمة قلم؟","أقلام",["قلمان","قلمون","قلمات"],"What is the plural of pen?","Pens",["Two pens","Penoun","Penats"]),
q("ما مضاد كلمة نظيف؟","متسخ",["جميل","مرتب","لامع"],"What is the opposite of clean?","Dirty",["Beautiful","Tidy","Shiny"]),
q("ما معنى كلمة شجاع؟","جريء",["خائف","ضعيف","كسول"],"What does brave mean?","Courageous",["Afraid","Weak","Lazy"]),
q("ما مرادف كلمة منزل؟","بيت",["طريق","مدرسة","حديقة"],"What is a synonym of home?","House",["Road","School","Garden"]),
q("ما جمع كلمة زهرة؟","زهور",["زاهر","زهرتان","زهرية"],"What is the plural of flower?","Flowers",["Blooming","Two flowers","Floral"]),
q("ما مضاد كلمة فرح؟","حزن",["سرور","بهجة","سعادة"],"What is the opposite of joy?","Sadness",["Happiness","Delight","Gladness"]),
q("ما معنى كلمة أمين؟","صادق ويحفظ الأمانة",["كثير الكلام","سريع الغضب","ضعيف الجسم"],"What does trustworthy mean?","Honest and reliable",["Talkative","Quick-tempered","Physically weak"]),
q("ما مفرد كلمة طلاب؟","طالب",["طالبة","طلب","مطلوب"],"What is the singular of students?","Student",["Female student","Request","Requested"]),
q("ما مرادف كلمة هادئ؟","ساكن",["صاخب","مزعج","غاضب"],"What is a synonym of calm?","Quiet",["Noisy","Annoying","Angry"]),
q("ما مضاد كلمة قوي؟","ضعيف",["متين","شديد","صلب"],"What is the opposite of strong?","Weak",["Sturdy","Severe","Solid"]),
q("ما معنى كلمة يبتسم؟","يظهر السرور على وجهه",["يبكي","يصرخ","يغضب"],"What does smile mean?","Shows happiness on the face",["Cries","Shouts","Gets angry"])
],
wordsIntermediate: [
q("ما مرادف كلمة يؤازر؟","يساند",["يعارض","يهمل","يبتعد"],"What is a synonym of support?","Support",["Oppose","Neglect","Move away"]),
q("ما مضاد كلمة التواضع؟","الكبر",["الحياء","الكرم","الصبر"],"What is the opposite of humility?","Arrogance",["Modesty","Generosity","Patience"]),
q("ما معنى كلمة يترقب؟","ينتظر",["يرفض","ينسى","يهرب"],"What does anticipate mean?","Wait for",["Reject","Forget","Escape"]),
q("ما جمع كلمة فضيلة؟","فضائل",["فضيلون","فضيلتان","فضيلات"],"What is the plural of virtue?","Virtues",["Virtue people","Two virtues","Virtuesses"]),
q("ما مفرد كلمة مصابيح؟","مصباح",["صبح","مصبحة","مصابيحان"],"What is the singular of lamps?","Lamp",["Morning","Lamp holder","Two lamps"]),
q("ما مرادف كلمة ناصع؟","مشرق",["مظلم","باهت","غامض"],"What is a synonym of bright?","Radiant",["Dark","Faded","Vague"]),
q("ما مضاد كلمة الإقدام؟","الإحجام",["الشجاعة","الجرأة","العزم"],"What is the opposite of boldness?","Hesitation",["Courage","Bravery","Determination"]),
q("ما معنى كلمة يزدهر؟","ينمو ويتقدم",["يتراجع","يذبل","يتوقف"],"What does flourish mean?","Grow and prosper",["Decline","Wither","Stop"]),
q("ما مرادف كلمة وجيز؟","مختصر",["مطول","غامض","معقد"],"What is a synonym of brief?","Concise",["Lengthy","Vague","Complex"]),
q("ما مضاد كلمة شاسع؟","ضيق",["واسع","فسيح","ممتد"],"What is the opposite of vast?","Narrow",["Wide","Spacious","Extended"]),
q("ما معنى كلمة يحدوه الأمل؟","يدفعه الأمل",["يمنعه الخوف","يصيبه اليأس","يشتته القلق"],"What does hope inspire him mean?","Hope motivates him",["Fear prevents him","Despair affects him","Anxiety distracts him"]),
q("ما جمع كلمة مبدأ؟","مبادئ",["مبدأون","مبدآن","مبدئات"],"What is the plural of principle?","Principles",["Principle people","Two principles","Principless"]),
q("ما مرادف كلمة رصين؟","متين ومحكم",["ضعيف","سطحي","مضطرب"],"What is a synonym of solid?","Strong and sound",["Weak","Superficial","Unstable"]),
q("ما مضاد كلمة الإنصاف؟","الظلم",["العدل","القسط","الحق"],"What is the opposite of fairness?","Injustice",["Justice","Equity","Truth"]),
q("ما معنى كلمة يتفانى؟","يبذل أقصى جهده",["يتكاسل","يتراجع","يتردد"],"What does devote oneself mean?","Give one's utmost effort",["Be lazy","Retreat","Hesitate"])
],
wordsAdvanced: [
q("ما معنى كلمة أريب؟","ذكي وفطن",["غافل","ضعيف","متردد"],"What does astute mean?","Clever and perceptive",["Unaware","Weak","Hesitant"]),
q("ما مرادف كلمة دؤوب؟","مواظب ومجتهد",["كسول","متقاعس","متردد"],"What is a synonym of diligent?","Persistent and hardworking",["Lazy","Negligent","Hesitant"]),
q("ما مضاد كلمة الوغى؟","السلم",["الحرب","القتال","الصراع"],"What is the opposite of battle?","Peace",["War","Combat","Conflict"]),
q("ما معنى كلمة أضنى؟","أتعب وأرهق",["أراح","أسعد","قوى"],"What does exhaust mean?","Tire and weary",["Comfort","Gladden","Strengthen"]),
q("ما مرادف كلمة سؤدد؟","مجد وشرف",["ذل","هوان","ضعف"],"What is a synonym of nobility?","Glory and honor",["Humiliation","Disgrace","Weakness"]),
q("ما مضاد كلمة جلي؟","غامض",["واضح","ظاهر","بين"],"What is the opposite of clear?","Vague",["Obvious","Visible","Evident"]),
q("ما معنى كلمة يذود؟","يدافع ويحمي",["يهمل","يهاجم","يتخلى"],"What does defend mean?","Protect and guard",["Neglect","Attack","Abandon"]),
q("ما مرادف كلمة أناة؟","تؤدة وتريث",["عجلة","تهور","غضب"],"What is a synonym of deliberation?","Patience and carefulness",["Haste","Recklessness","Anger"]),
q("ما مضاد كلمة الإباء؟","الذل",["العزة","الكرامة","الشموخ"],"What is the opposite of dignity?","Humiliation",["Pride","Honor","Loftiness"]),
q("ما معنى كلمة نزر؟","قليل",["كثير","وفير","غزير"],"What does scant mean?","Little",["Much","Abundant","Plentiful"]),
q("ما مرادف كلمة سغب؟","جوع",["شبع","عطش","تعب"],"What is a synonym of hunger?","Hunger",["Fullness","Thirst","Fatigue"]),
q("ما مضاد كلمة خمول؟","نشاط",["كسل","فتور","ضعف"],"What is the opposite of inactivity?","Activity",["Laziness","Lethargy","Weakness"]),
q("ما معنى كلمة استبان؟","اتضح وظهر",["اختفى","التبس","تغير"],"What does become clear mean?","Become evident",["Disappear","Become confused","Change"]),
q("ما مرادف كلمة أوجز؟","اختصر",["أطال","أسهب","كرر"],"What is a synonym of summarize?","Condense",["Lengthen","Elaborate","Repeat"]),
q("ما معنى كلمة حصيف؟","راجح العقل",["طائش","ساذج","غافل"],"What does prudent mean?","Sound in judgment",["Reckless","Naive","Unaware"])
],  
beliefBeginner: [
q("ما معنى الإيمان بالله؟","التصديق بوجود الله وربوبيته وألوهيته وأسمائه وصفاته",["الإيمان بالملائكة فقط","الإيمان بالرسل فقط","معرفة أسماء الله دون عبادته"],"What does belief in Allah mean?","Believing in Allah's existence, lordship, divinity, names and attributes",["Believing only in angels","Believing only in messengers","Knowing Allah's names without worshipping Him"]),
q("كم عدد أركان الإيمان؟","ستة",["خمسة","أربعة","سبعة"],"How many pillars of faith are there?","Six",["Five","Four","Seven"]),
q("ما أول أركان الإيمان؟","الإيمان بالله",["الإيمان بالكتب","الإيمان بالرسل","الإيمان باليوم الآخر"],"What is the first pillar of faith?","Belief in Allah",["Books","Messengers","The Last Day"]),
q("من خلق السماوات والأرض؟","الله سبحانه وتعالى",["الملائكة","البشر","الأنبياء"],"Who created the heavens and the earth?","Allah Almighty",["Angels","Humans","Prophets"]),
q("ما معنى توحيد الربوبية؟","إفراد الله بأفعاله كالخلق والرزق والتدبير",["عبادة الملائكة","الإيمان بالكتب فقط","محبة الصالحين"],"What is Tawheed of Lordship?","Believing Allah alone creates, provides and controls",["Worshipping angels","Believing only in books","Loving righteous people"]),
q("ما معنى توحيد الألوهية؟","إفراد الله بالعبادة",["الإيمان بالملائكة","الإقرار بوجود الخالق فقط","معرفة أسماء الأنبياء"],"What is Tawheed of Worship?","Worshipping Allah alone",["Believing in angels","Only acknowledging a Creator","Knowing prophets' names"]),
q("كم عدد أركان الإسلام؟","خمسة",["ستة","أربعة","سبعة"],"How many pillars of Islam are there?","Five",["Six","Four","Seven"]),
q("من خاتم الأنبياء والمرسلين؟","محمد صلى الله عليه وسلم",["موسى عليه السلام","عيسى عليه السلام","إبراهيم عليه السلام"],"Who is the final prophet and messenger?","Muhammad, peace be upon him",["Moses","Jesus","Abraham"]),
q("ما الكتاب الذي أنزله الله على محمد صلى الله عليه وسلم؟","القرآن الكريم",["التوراة","الإنجيل","الزبور"],"Which book was revealed to Muhammad?","The Noble Quran",["Torah","Gospel","Psalms"]),
q("من الملك الموكل بالوحي؟","جبريل عليه السلام",["ميكائيل عليه السلام","إسرافيل عليه السلام","ملك الموت"],"Which angel is responsible for revelation?","Jibreel",["Mikail","Israfil","Angel of Death"]),
q("ما اسم اليوم الذي يبعث فيه الناس للحساب؟","يوم القيامة",["يوم الجمعة","يوم عرفة","يوم العيد"],"What is the day people are resurrected for judgment called?","The Day of Resurrection",["Friday","Arafah Day","Eid"]),
q("ما معنى الإيمان بالقدر؟","الإيمان بأن كل شيء بعلم الله وتقديره",["أن الإنسان يعلم الغيب","أن الأحداث تقع بلا علم الله","أن الملائكة تدبر الكون استقلالا"],"What does belief in divine decree mean?","Believing everything occurs by Allah's knowledge and decree",["Humans know the unseen","Events occur without Allah's knowledge","Angels independently control the universe"]),
q("ما العبادة التي لا يجوز صرفها لغير الله؟","الدعاء",["طلب المساعدة من إنسان في أمر يقدر عليه","التعاون","التعلم"],"Which act of worship must be directed only to Allah?","Supplication",["Asking a person for ordinary help","Cooperation","Learning"]),
q("ما ضد التوحيد؟","الشرك",["الإخلاص","الإيمان","الطاعة"],"What is the opposite of monotheism?","Shirk",["Sincerity","Faith","Obedience"]),
q("من هم الملائكة؟","عباد مكرمون خلقهم الله من نور",["بشر صالحون","جن مؤمنون","أنبياء"],"Who are the angels?","Honored servants created by Allah from light",["Righteous humans","Believing jinn","Prophets"]),
q("ما واجب المسلم تجاه القرآن الكريم؟","الإيمان به وتلاوته والعمل به",["هجره","قراءته دون احترام","استبداله بكتب أخرى"],"What is a Muslim's duty towards the Quran?","Believe in it, recite it and act upon it",["Abandon it","Read it without respect","Replace it with other books"]),
q("ما معنى الإخلاص في العبادة؟","أن تكون العبادة لله وحده",["طلب مدح الناس","العبادة من أجل الشهرة","ترك العبادة"],"What does sincerity in worship mean?","Worshipping Allah alone",["Seeking people's praise","Worshipping for fame","Abandoning worship"]),
q("هل يعلم الغيب استقلالا عن الله أحد؟","لا، الغيب لا يعلمه إلا الله",["نعم، كل إنسان","نعم، الملائكة من تلقاء أنفسهم","نعم، كل صالح"],"Does anyone independently know the unseen?","No, only Allah knows the unseen",["Yes, every human","Yes, angels by themselves","Yes, every righteous person"]),
q("ما موقف المسلم من جميع رسل الله؟","الإيمان بهم جميعا",["الإيمان ببعضهم وإنكار بعضهم","الإيمان بآخرهم فقط","عدم الإيمان بهم"],"What should a Muslim believe about Allah's messengers?","Believe in all of them",["Believe in some and reject others","Believe only in the last one","Reject them"]),
q("ما الغاية من خلق الجن والإنس؟","عبادة الله",["جمع المال","التفاخر","العيش دون تكليف"],"What is the purpose of creating jinn and humans?","To worship Allah",["Collecting wealth","Boasting","Living without responsibility"])
],
beliefIntermediate: [
q("ما الفرق بين توحيد الربوبية وتوحيد الألوهية؟","الربوبية إفراد الله بأفعاله والألوهية إفراده بالعبادة",["لا فرق بينهما","الربوبية خاصة بالملائكة","الألوهية خاصة بالإيمان بالكتب"],"What is the difference between Tawheed of Lordship and Worship?","Lordship affirms Allah's actions, while Worship directs all worship to Him alone",["There is no difference","Lordship concerns angels only","Worship concerns belief in books only"]),
q("ما المقصود بأسماء الله الحسنى؟","الأسماء التي سمى الله بها نفسه ودلت على كماله",["أسماء يختارها الناس لله","أسماء الملائكة","أسماء الأنبياء"],"What are Allah's Beautiful Names?","The names Allah has given Himself, indicating His perfection",["Names people invent for Allah","Names of angels","Names of prophets"]),
q("ما معنى الإيمان بالكتب السماوية؟","التصديق بأن الله أنزل كتبا على رسله لهداية الناس",["الإيمان بكتاب واحد فقط","اعتبارها من تأليف البشر","الإيمان بالكتب دون الرسل"],"What does belief in the revealed books mean?","Believing Allah revealed books to guide people through His messengers",["Believing in only one book","Considering them human writings","Believing in books but not messengers"]),
q("أي الكتب السماوية أنزل على موسى عليه السلام؟","التوراة",["الإنجيل","الزبور","القرآن"],"Which revealed book was given to Moses?","The Torah",["The Gospel","The Psalms","The Quran"]),
q("أي الكتب السماوية أنزل على عيسى عليه السلام؟","الإنجيل",["التوراة","الزبور","القرآن"],"Which revealed book was given to Jesus?","The Gospel",["The Torah","The Psalms","The Quran"]),
q("ما وظيفة الملائكة الكرام؟","تنفيذ ما يأمرهم الله به",["التصرف في الكون استقلالا","معرفة الغيب من أنفسهم","مخالفة أوامر الله"],"What is the role of the honored angels?","They carry out what Allah commands them",["They independently control the universe","They know the unseen by themselves","They disobey Allah"]),
q("من الملك الموكل بالنفخ في الصور؟","إسرافيل عليه السلام",["جبريل عليه السلام","ميكائيل عليه السلام","مالك خازن النار"],"Which angel is entrusted with blowing the Trumpet?","Israfil",["Jibreel","Mikail","Malik, the keeper of Hell"]),
q("ما المقصود بالبعث؟","إحياء الله الموتى وإخراجهم من قبورهم",["نزول المطر","خلق الملائكة","انتهاء الحياة الدنيا فقط"],"What does resurrection mean?","Allah bringing the dead back to life and raising them from their graves",["Rainfall","Creation of angels","Only the end of worldly life"]),
q("ما المقصود بالحساب يوم القيامة؟","عرض أعمال العباد ومحاسبتهم عليها",["معرفة الأنساب","حساب الأموال في الدنيا","توزيع الأرزاق"],"What is the reckoning on the Day of Judgment?","The presentation and assessment of people's deeds",["Learning family lineages","Calculating worldly wealth","Distributing provisions"]),
q("ما معنى الإيمان بالجنة والنار؟","التصديق بأنهما من دار الجزاء التي أعدها الله",["اعتبارهما رمزين فقط","إنكار وجودهما","أنهما من أمور الدنيا"],"What does belief in Paradise and Hell mean?","Believing they are part of the Hereafter prepared by Allah",["Treating them only as symbols","Denying their existence","Believing they belong to this world"]),
q("ما معنى الإيمان بالرسل؟","التصديق بأن الله أرسل رسلا لهداية الناس",["الإيمان ببعضهم فقط","اعتبارهم ملوكا","أنهم يعلمون الغيب استقلالا"],"What does belief in the messengers mean?","Believing Allah sent messengers to guide people",["Believing in only some of them","Considering them kings","Believing they independently know the unseen"]),
q("ما واجب المسلم تجاه الأنبياء والرسل؟","محبتهم وتصديقهم واحترامهم والإيمان بهم جميعا",["التفريق بينهم في أصل الإيمان","الغلو فيهم وعبادتهم","إنكار بعضهم"],"What is a Muslim's duty towards prophets and messengers?","To love, believe in and respect all of them",["Rejecting some of them","Exaggerating their status and worshipping them","Denying some of them"]),
q("ما معنى الإيمان بالقدر خيره وشره؟","الإيمان بأن ما يقع لا يخرج عن علم الله ومشيئته وتقديره",["أن الإنسان مجبور ولا اختيار له مطلقا","أن الأحداث تقع بلا تقدير","أن الإنسان يعلم ما سيحدث"],"What does belief in divine decree mean?","Believing that events occur within Allah's knowledge, will and decree",["Humans have absolutely no choice","Events happen without decree","Humans know the future"]),
q("هل يتعارض الإيمان بالقدر مع مسؤولية الإنسان عن أفعاله؟","لا، فالإنسان له إرادة واختيار ويحاسب على عمله",["نعم، فلا مسؤولية على الإنسان","نعم، لأن الإنسان لا يختار شيئا","لا يحاسب الإنسان على أعماله"],"Does belief in divine decree conflict with human responsibility?","No, humans have will and choice and are accountable for their actions",["Yes, humans have no responsibility","Yes, humans choose nothing","Humans are not accountable"]),
q("ما معنى الشرك الأكبر؟","صرف عبادة لغير الله",["الوقوع في خطأ لغوي","نسيان أمر مباح","ترك عادة اجتماعية"],"What is major shirk?","Directing an act of worship to other than Allah",["Making a language mistake","Forgetting something permissible","Leaving a social custom"]),
q("ما المقصود بالرياء؟","أن يعمل الإنسان العبادة ليراه الناس ويمدحوه",["الإخلاص لله","تعليم الناس الخير","إخفاء الصدقة"],"What is showing off in worship?","Performing worship to be seen and praised by people",["Sincerity to Allah","Teaching people good","Giving charity privately"]),
q("ما معنى الإيمان باليوم الآخر؟","التصديق بكل ما أخبر الله به مما يكون بعد الموت",["الإيمان بالحياة الدنيا فقط","الإيمان بالملائكة فقط","الإيمان بالكتب فقط"],"What does belief in the Last Day mean?","Believing in all that Allah has revealed about what happens after death",["Belief only in worldly life","Belief only in angels","Belief only in books"]),
q("ما المقصود بالشفاعة يوم القيامة؟","طلب الخير للغير بإذن الله ورضاه",["الشفاعة دون إذن الله","الاستغناء عن رحمة الله","تغيير حكم الله"],"What is intercession on the Day of Judgment?","Seeking good for another by Allah's permission and approval",["Intercession without Allah's permission","Having no need for Allah's mercy","Changing Allah's judgment"]),
q("ما أثر الإيمان بأسماء الله وصفاته؟","زيادة محبة الله وتعظيمه ومراقبته",["الاستغناء عن العبادة","ترك الدعاء","الغرور على الناس"],"What is an effect of believing in Allah's names and attributes?","It increases love, reverence and awareness of Allah",["Abandoning worship","Leaving supplication","Being arrogant towards people"]),
q("ما معنى الإحسان في العبادة؟","أن تعبد الله كأنك تراه فإن لم تكن تراه فإنه يراك",["أن يراك الناس وأنت تتعبد","أن تكثر الكلام عن العبادة","أن تترك العمل"],"What does excellence in worship mean?","To worship Allah as though you see Him, knowing He sees you",["To be seen by people while worshipping","To talk often about worship","To abandon deeds"])
],
beliefAdvanced: [
q("ما دلالة قوله تعالى: (الله خالق كل شيء)؟","إثبات أن الله خالق جميع المخلوقات",["أن المخلوقات تخلق نفسها","أن الملائكة تخلق الكون","أن الخلق لا يحتاج إلى خالق"],"What does the verse 'Allah is the Creator of all things' indicate?","Allah is the Creator of all created things",["Creation creates itself","Angels create the universe","Creation needs no Creator"]),
q("ما العلاقة بين توحيد الأسماء والصفات وتوحيد الربوبية؟","كلاهما يتعلق بإثبات كمال الله وربوبيته مع اختلاف جهة الدلالة",["هما شيء واحد تماما","لا علاقة بينهما","الأسماء والصفات خاصة بالرسل"],"What is the relationship between Tawheed of Names and Attributes and Lordship?","Both affirm Allah's perfection and lordship, though from different perspectives",["They are exactly identical","They are unrelated","Names and attributes concern only messengers"]),
q("ما معنى الإيمان بأسماء الله وصفاته كما وردت في الوحي؟","إثبات ما أثبته الله لنفسه وما أثبته له رسوله دون تحريف أو تعطيل أو تكييف أو تمثيل",["تأويل كل صفة بلا دليل","تشبيه صفات الله بصفات المخلوقين","إنكار جميع الصفات"],"What does believing in Allah's names and attributes as revealed mean?","Affirming what Allah and His Messenger affirmed without distortion, denial, asking how, or likening Him to creation",["Interpreting every attribute without evidence","Comparing Allah's attributes to creation","Denying all attributes"]),
q("ما معنى قوله تعالى: (ليس كمثله شيء)؟","تنزيه الله عن مماثلة المخلوقات",["أن الله لا يسمع ولا يبصر","أن صفات الله كصفات البشر","أن الله يشبه الملائكة"],"What does 'There is nothing like unto Him' mean?","Allah is unlike any of His creation",["Allah does not hear or see","Allah's attributes are like humans'","Allah resembles angels"]),
q("لماذا أرسل الله الرسل؟","لدعوة الناس إلى توحيده وعبادته وبيان شرعه",["لجمع الأموال","لإخبار الناس بكل تفاصيل الغيب","لإلغاء مسؤولية الإنسان"],"Why did Allah send messengers?","To call people to His oneness and worship and explain His guidance",["To collect wealth","To reveal every detail of the unseen","To remove human responsibility"]),
q("ما المقصود بالوحي؟","إعلام الله من اصطفى من عباده بما شاء من هداية وشرع",["كل خاطر يخطر للإنسان","معرفة الغيب بالتجربة","التنبؤ بالمستقبل"],"What is revelation?","Allah conveying guidance and law to whom He chooses among His servants",["Every thought a person has","Knowing the unseen through experiments","Predicting the future"]),
q("ما وجه دلالة ختم النبوة بمحمد صلى الله عليه وسلم؟","أنه لا نبي بعده",["أن رسالته لقومه فقط","أن الشرائع السابقة لم تكن من الله","أن الناس لا يحتاجون إلى هداية"],"What does the finality of prophethood with Muhammad mean?","There is no prophet after him",["His message was only for his people","Previous laws were not from Allah","People no longer need guidance"]),
q("ما المقصود بالمعجزة؟","أمر خارق للعادة يجريه الله على يد نبي تأييدا له",["مهارة يتعلمها الإنسان","خدعة بصرية","أمر يفعله كل إنسان"],"What is a prophetic miracle?","An extraordinary event Allah brings about through a prophet as support for him",["A learned human skill","An optical illusion","Something everyone can do"]),
q("ما الفرق بين المعجزة والكرامة؟","المعجزة تكون تأييدا لنبي والكرامة تظهر على يد ولي",["لا فرق مطلقا","المعجزة للملائكة والكرامة للأنبياء","الكرامة تكون من فعل الإنسان استقلالا"],"What is the difference between a miracle and a karamah?","A miracle supports a prophet, while a karamah occurs through a righteous servant",["There is absolutely no difference","Miracles are for angels and karamahs for prophets","A karamah is independently produced by a person"]),
q("ما المقصود بالقدر؟","علم الله وكتابته ومشيئته وخلقه لما يقع",["علم الإنسان بالمستقبل","وقوع الأحداث بلا علم الله","إجبار الخلق دون حكمة"],"What is divine decree?","Allah's knowledge, writing, will and creation of what occurs",["Human knowledge of the future","Events occurring without Allah's knowledge","Forcing creation without wisdom"]),
q("ما الفرق بين المشيئة الشرعية والمشيئة الكونية؟","الشرعية تتعلق بما يحبه الله ويرضاه والكونية بما يقع بإرادته",["لا فرق بينهما","الشرعية تقع دائما والكونية لا تقع","الكونية تعني المحبة والرضا دائما"],"What is the difference between legislative and universal will?","Legislative will concerns what Allah loves and approves; universal will concerns what occurs by His will",["There is no difference","Legislative will always occurs and universal will does not","Universal will always means love and approval"]),
q("هل وقوع المعصية بمشيئة الله يعني أنه يحبها ويرضاها؟","لا، فقد تقع كونيا ولا يحبها الله شرعا",["نعم، كل واقع محبوب","نعم، لأن المعصية طاعة","لا تقع المعصية أبدا"],"Does Allah's will for a sin to occur mean He loves and approves of it?","No, it may occur by universal will while Allah does not approve of it legislatively",["Yes, everything that happens is loved","Yes, sin is obedience","Sin never occurs"]),
q("ما المقصود بالشفاعة المثبتة؟","الشفاعة التي تكون بإذن الله ورضاه",["الشفاعة دون إذن الله","الشفاعة التي تجبر الله","الشفاعة المستقلة عن مشيئة الله"],"What is affirmed intercession?","Intercession that takes place with Allah's permission and approval",["Intercession without Allah's permission","Intercession that compels Allah","Intercession independent of Allah's will"]),
q("ما معنى البرزخ؟","الحياة الفاصلة بين الموت والبعث",["الحياة قبل الولادة","الحياة الدنيا","الحياة بعد دخول الجنة فقط"],"What is Barzakh?","The stage between death and resurrection",["Life before birth","Worldly life","Only life after entering Paradise"]),
q("ما المقصود بالفتنة في القبر؟","اختبار الميت بسؤال الملكين",["محاسبة الناس في الدنيا","سؤال الإنسان عن ماله في السوق","اختبار الملائكة"],"What is the trial in the grave?","The deceased being questioned by the two angels",["People being judged in this world","A person being asked about money in a market","Angels being tested"]),
q("ما المقصود بالميزان يوم القيامة؟","ميزان حقيقي توزن به الأعمال أو صحائفها أو أصحابها على ما ورد",["ميزان يستخدم في الدنيا","مجرد رمز لا حقيقة له","ميزان لوزن الأموال فقط"],"What is the Scale on the Day of Judgment?","A real scale by which deeds, records or people are weighed as revealed",["A worldly scale","Only a symbol with no reality","A scale for money only"]),
q("ما أثر الإيمان باليوم الآخر في سلوك المسلم؟","مراقبة الله والاستعداد للحساب والعمل الصالح",["الانشغال بالدنيا دون عمل للآخرة","ترك المسؤولية","اليأس من رحمة الله"],"How does belief in the Last Day affect a Muslim's conduct?","It encourages awareness of Allah, preparation for judgment and good deeds",["Focusing on worldly life only","Abandoning responsibility","Despairing of Allah's mercy"]),
q("ما المقصود بالنفاق الاعتقادي؟","إظهار الإيمان وإبطان الكفر",["إظهار العمل الصالح","الوقوع في معصية مع بقاء أصل الإيمان","الخطأ في العبادة سهوا"],"What is doctrinal hypocrisy?","Displaying faith while concealing disbelief",["Showing a good deed","Committing a sin while retaining faith","Making an accidental mistake in worship"]),
q("ما المقصود بالإيمان بالغيب؟","التصديق بما أخبر الله ورسوله به مما لا تدركه الحواس",["تصديق كل حكاية بلا دليل","اتباع الظنون","ترك الأدلة الشرعية"],"What is belief in the unseen?","Believing what Allah and His Messenger revealed that the senses cannot perceive",["Believing every story without evidence","Following assumptions","Ignoring religious evidence"]),
q("ما المنهج الصحيح عند ورود نص شرعي صحيح في مسائل العقيدة؟","قبوله وفهمه على الوجه اللائق بالله وفق دلالته",["رده لمجرد عدم فهمه","تقديم الظنون عليه","تفسيره بما يخالف دلالته دون دليل"],"What is the proper approach to an authentic text about creed?","Accepting it and understanding it according to its meaning in a manner befitting Allah",["Rejecting it simply because it is not understood","Preferring assumptions over it","Interpreting it contrary to its meaning without evidence"])
],
  purification: [
q("ما المقصود بالطهارة في الفقه؟","رفع الحدث وإزالة النجاسة",["أداء الصلاة","قراءة القرآن","استقبال القبلة"],"What does purification mean in Islamic jurisprudence?","Removing ritual impurity and physical filth",["Performing prayer","Reading the Quran","Facing the Qiblah"]),
q("ما الماء الذي يصح التطهر به؟","الماء الطهور",["الماء المتنجس","العصير","الزيت"],"Which water can be used for purification?","Pure and purifying water",["Impure water","Juice","Oil"]),
q("ما المقصود بالحدث الأصغر؟","ما يوجب الوضوء",["ما يوجب الزكاة","ما يوجب الصيام","ما يوجب الحج"],"What is minor ritual impurity?","A state that requires ablution",["A state that requires Zakat","A state that requires fasting","A state that requires Hajj"]),
q("ما الذي يرفع الحدث الأصغر؟","الوضوء",["الصدقة","الصيام","الأذان"],"What removes minor ritual impurity?","Wudu (ablution)",["Charity","Fasting","The call to prayer"]),
q("ما المقصود بالحدث الأكبر؟","ما يوجب الغسل",["ما يوجب الوضوء فقط","ما يوجب السجود","ما يوجب التيمم دائما"],"What is major ritual impurity?","A state that requires Ghusl",["A state that requires only Wudu","A state that requires prostration","A state that always requires Tayammum"]),
q("ما حكم الوضوء للصلاة؟","واجب",["مستحب فقط","مباح","مكروه"],"What is the ruling on performing Wudu for prayer?","Obligatory",["Merely recommended","Permissible","Disliked"]),
q("كم عدد فروض الوضوء في المذهب الشافعي؟","ستة فروض",["أربعة فروض","خمسة فروض","ثمانية فروض"],"How many obligatory acts are there in Wudu according to the Shafi'i school?","Six",["Four","Five","Eight"]),
q("ما أول فرض من فروض الوضوء؟","النية",["غسل القدمين","مسح الرأس","غسل اليدين"],"What is the first obligatory act of Wudu?","Intention",["Washing the feet","Wiping the head","Washing the hands"]),
q("ما العضو الذي يجب غسله إلى المرفقين؟","اليدان",["القدمان","الرأس","الوجه"],"Which body part must be washed up to the elbows?","The arms",["The feet","The head","The face"]),
q("ما حكم غسل الوجه في الوضوء؟","فرض",["سنة","مباح","مكروه"],"What is the ruling on washing the face in Wudu?","Obligatory",["Sunnah","Permissible","Disliked"]),
q("ما العضو الذي يجب مسحه في الوضوء؟","الرأس",["الوجه","اليدان","القدمان"],"Which body part must be wiped during Wudu?","The head",["The face","The arms","The feet"]),
q("إلى أين يجب غسل القدمين في الوضوء؟","إلى الكعبين",["إلى الركبتين","إلى منتصف الساق","إلى أطراف الأصابع فقط"],"How far must the feet be washed in Wudu?","Up to the ankles",["Up to the knees","To the middle of the legs","Only the toes"]),
q("ما المقصود بالترتيب في الوضوء؟","غسل الأعضاء بالترتيب الوارد",["غسل الأعضاء عشوائيا","غسل عضو واحد فقط","تأخير جميع الأعضاء"],"What does sequence mean in Wudu?","Washing the body parts in the prescribed order",["Washing them randomly","Washing only one part","Delaying all parts"]),
q("ما المقصود بالموالاة في الوضوء؟","متابعة غسل الأعضاء دون فصل طويل",["غسل كل عضو في يوم","تكرار الوضوء عدة مرات","ترك بعض الأعضاء"],"What does continuity mean in Wudu?","Washing the body parts consecutively without a long interruption",["Washing each part on a different day","Repeating Wudu many times","Leaving some parts unwashed"]),
q("ما الذي ينقض الوضوء؟","خروج البول أو الغائط",["قص الأظافر","تمشيط الشعر","غسل اليدين"],"Which of the following invalidates Wudu?","Passing urine or stool",["Trimming nails","Combing hair","Washing hands"]),
q("ما حكم النوم المستغرق الذي يزول معه الإحساس؟","ينقض الوضوء",["لا ينقض الوضوء مطلقا","يوجب الغسل","يوجب التيمم"],"What is the ruling on deep sleep that removes awareness?","It invalidates Wudu",["It never invalidates Wudu","It requires Ghusl","It requires Tayammum"]),
q("ما حكم خروج الريح؟","ينقض الوضوء",["لا يؤثر في الوضوء","يوجب الغسل","يوجب التيمم"],"What is the ruling on passing wind?","It invalidates Wudu",["It does not affect Wudu","It requires Ghusl","It requires Tayammum"]),
q("ماذا يفعل المسلم إذا انتقض وضوؤه وأراد الصلاة؟","يتوضأ من جديد",["يغسل يديه فقط","يتيمم مع وجود الماء والقدرة على استعماله","يصلي دون وضوء"],"What should a Muslim do if their Wudu is invalidated and they want to pray?","Perform Wudu again",["Wash only their hands","Perform Tayammum despite having water and being able to use it","Pray without Wudu"]),
q("ما المقصود بالنجاسة؟","عين مستقذرة تمنع صحة الصلاة مع وجودها دون عذر",["كل شيء لونه مختلف","كل طعام مكروه","الماء الطهور"],"What is physical impurity (Najasa)?","An impure substance that affects the validity of prayer when present without an excuse",["Anything with a different color","Any disliked food","Purifying water"]),
q("ما الواجب عند إصابة الثوب بنجاسة؟","إزالة النجاسة وتطهير موضعها",["تركها دون تطهير","تعطير الثوب فقط","تغيير لون الثوب"],"What should be done if impurity gets on clothing?","Remove the impurity and purify the affected area",["Leave it uncleaned","Only perfume the clothing","Change the clothing color"]),
q("ما المقصود بالاستنجاء؟","إزالة الخارج من السبيلين بالماء",["غسل الوجه","مسح الرأس","غسل القدمين"],"What is Istinja?","Removing excretion from the private parts using water",["Washing the face","Wiping the head","Washing the feet"]),
q("بماذا يصح الاستجمار؟","بما يزيل النجاسة من الأشياء الطاهرة المباحة",["بالطعام","بالعظام والروث","بالأشياء المتنجسة"],"What can be used for Istijmar?","Permissible pure materials that remove impurity",["Food","Bones and dung","Impure materials"]),
q("متى يشرع التيمم؟","عند فقد الماء أو العجز عن استعماله",["عند وجود الماء والقدرة على استعماله دون عذر","بعد كل صلاة","عند الرغبة في ترك الوضوء"],"When is Tayammum prescribed?","When water is unavailable or cannot be used",["When water is available and usable without excuse","After every prayer","Whenever one wishes to skip Wudu"]),
q("بماذا يكون التيمم؟","بصعيد طيب",["بالماء المتنجس","بالزيت","بالطعام"],"What is used for Tayammum?","Clean earth or a pure earthly surface",["Impure water","Oil","Food"]),
q("ما الغاية من الطهارة في الإسلام؟","الاستعداد للعبادة وتحقيق النظافة الحسية والمعنوية",["الزينة فقط","إضاعة الوقت","الاستغناء عن الصلاة"],"What is the purpose of purification in Islam?","Preparing for worship and maintaining physical and spiritual cleanliness",["Decoration only","Wasting time","Replacing prayer"]),
q("ما المقصود بالغسل في الفقه؟","تعميم البدن بالماء بنية مخصوصة",["غسل اليدين فقط","الوضوء المعتاد","تنظيف الثياب"],"What does Ghusl mean in Islamic jurisprudence?","Washing the entire body with water with the required intention",["Washing only the hands","Regular ablution","Cleaning clothes"]),
q("ما الحدث الذي يوجب الغسل؟","الجنابة",["النوم اليسير","قص الأظافر","تمشيط الشعر"],"Which state requires Ghusl?","Major ritual impurity (Janabah)",["Light sleep","Trimming nails","Combing hair"]),
q("ما المقصود بالجنابة؟","حالة توجب الغسل بسبب الجماع أو خروج المني بشروطه",["حالة توجب الوضوء فقط","إصابة الثوب بالنجاسة","ترك الصلاة"],"What is Janabah?","A state requiring Ghusl due to intercourse or the emission of semen under its conditions",["A state requiring only Wudu","Clothing becoming impure","Missing prayer"]),
q("ما المقصود بالحيض؟","دم طبيعة وجبلة يخرج من رحم المرأة في أوقات معلومة",["دم الجرح","دم النفاس","نزيف لا يتعلق بالحيض"],"What is menstruation (Hayd)?","Natural blood discharged from the uterus at known times",["Blood from a wound","Postpartum bleeding","Bleeding unrelated to menstruation"]),
q("ما المقصود بالنفاس؟","الدم الخارج بسبب الولادة",["دم الحيض","دم الجرح","الرعاف"],"What is postpartum bleeding (Nifas)?","Blood discharged due to childbirth",["Menstrual blood","Blood from a wound","Nosebleed"]),
q("ما المقصود بالاستحاضة؟","دم عارض لا يعد حيضا ولا نفاسا",["دم الحيض المعتاد","دم النفاس","الدم الناتج عن جرح خارجي فقط"],"What is irregular uterine bleeding (Istihada)?","Abnormal bleeding that is not classified as menstruation or postpartum bleeding",["Regular menstrual blood","Postpartum blood","Blood only from an external wound"]),
q("ما حكم الصلاة أثناء الحيض؟","لا تصح ولا تجب على الحائض",["تجب مع الوضوء","تصح دون طهارة","تجب مع التيمم"],"What is the ruling on prayer during menstruation?","Prayer is neither valid nor required during menstruation",["It is required with Wudu","It is valid without purification","It is required with Tayammum"]),
q("ماذا يجب على المرأة بعد انقطاع الحيض؟","الغسل قبل الصلاة",["الوضوء فقط","التيمم مع وجود الماء والقدرة على استعماله","لا يلزمها شيء"],"What must a woman do after menstruation ends?","Perform Ghusl before prayer",["Perform only Wudu","Perform Tayammum despite having usable water","Nothing is required"]),
q("ما المقصود بالمسح على الخفين؟","إمرار اليد المبتلة على الخفين بدل غسل القدمين في الوضوء بشروطه",["غسل الخفين بالماء","مسح الوجه","غسل القدمين دون نية"],"What is wiping over leather footwear?","Passing wet hands over the footwear instead of washing the feet in Wudu, subject to its conditions",["Washing the footwear","Wiping the face","Washing the feet without intention"]),
q("ما المقصود بالخفين؟","ما يلبس على القدمين ويغطي الكعبين من الجلد ونحوه",["غطاء الرأس","القفازان","الحزام"],"What are Khuffs?","Footwear covering the feet and ankles, traditionally made of leather",["Head covering","Gloves","Belt"]),
q("ما المقصود بالجبيرة؟","ما يوضع على العضو المصاب لتثبيته أو حمايته",["ثوب الصلاة","غطاء الرأس","أداة تنظيف"],"What is a splint or bandage (Jabirah)?","Something placed on an injured limb to support or protect it",["Prayer clothing","Head covering","A cleaning tool"]),
q("ما المقصود بالماء الطهور؟","الماء الطاهر في نفسه المطهر لغيره",["الماء النجس","العصير","الماء المتغير بنجاسة"],"What is purifying water?","Water that is pure in itself and can purify other things",["Impure water","Juice","Water changed by impurity"]),
q("ما المقصود بالماء النجس؟","الماء الذي خالطته نجاسة فغيرت أحد أوصافه",["الماء الطهور","ماء المطر","ماء البحر"],"What is impure water?","Water mixed with impurity that changes one of its characteristics",["Purifying water","Rainwater","Seawater"]),
q("ما أوصاف الماء التي ينظر إليها عند تغيره؟","اللون والطعم والرائحة",["الطول والعرض والوزن","الحرارة فقط","الكمية فقط"],"Which characteristics of water are considered when assessing a change?","Color, taste, and smell",["Length, width, and weight","Temperature only","Quantity only"]),
q("ما المقصود بإزالة الخبث؟","إزالة النجاسة الحسية عن البدن أو الثوب أو المكان",["رفع الحدث بالوضوء","أداء الصلاة","قراءة القرآن"],"What does removing physical impurity mean?","Removing physical impurity from the body, clothing, or place",["Removing ritual impurity through Wudu","Performing prayer","Reading the Quran"]),
q("ما المقصود برفع الحدث؟","إزالة الوصف الحكمي المانع من الصلاة بالطهارة الشرعية",["إزالة الغبار عن الثياب","غسل المكان فقط","تغيير الملابس"],"What does removing ritual impurity mean?","Removing the legal state that prevents prayer through prescribed purification",["Removing dust from clothes","Washing only a place","Changing clothes"]),
q("ما المقصود بالنجاسة المغلظة في بعض المذاهب الفقهية؟","النجاسة التي لها حكم خاص في التطهير كنجاسة الكلب عند الشافعية",["كل نجاسة يسهل غسلها","التراب الطاهر","الماء الطهور"],"What is severe impurity in some schools of jurisprudence?","An impurity with a special purification method, such as dog impurity in the Shafi'i school",["Any easily washable impurity","Pure soil","Purifying water"]),
q("ما المقصود بالنجاسة المخففة عند الشافعية؟","بول الصبي الرضيع الذي لم يتغذ بغير اللبن بشروطه",["دم الحيض","بول البالغ","الخمر"],"What is light impurity according to the Shafi'i school?","The urine of an infant boy who has not been fed anything other than milk, subject to conditions",["Menstrual blood","Adult urine","Wine"]),
q("ما المقصود بالنجاسة المتوسطة؟","ما عدا النجاسة المغلظة والمخففة",["الماء الطهور","التراب الطاهر","الملابس النظيفة"],"What is moderate impurity?","Impurity other than severe and light impurity",["Purifying water","Pure soil","Clean clothing"]),
q("ما المقصود بالصعيد الطيب؟","التراب أو ما كان من جنس الأرض مما يصح التيمم به وفق الأحكام",["الماء المتنجس","الزيت","الطعام"],"What is clean earthly material used for Tayammum?","Clean soil or qualifying earthly material according to the relevant rulings",["Impure water","Oil","Food"]),
q("ما المقصود بالنية في الطهارة؟","قصد القلب فعل الطهارة امتثالا لحكم الشرع",["التلفظ بالكلمات فقط","غسل الأعضاء بلا قصد","تأخير الصلاة"],"What does intention mean in purification?","The heart's resolve to perform purification in obedience to Islamic law",["Merely saying words aloud","Washing body parts without intention","Delaying prayer"]),
q("ما المقصود بالسواك؟","استعمال عود أو ما يقوم مقامه لتنظيف الفم",["غسل القدمين","مسح الرأس","تطهير الثياب"],"What is Siwak?","Using a twig or equivalent to clean the mouth",["Washing the feet","Wiping the head","Purifying clothes"]),
q("ما المقصود بالاستبراء؟","التحقق من انقطاع أثر البول قبل الاستنجاء أو الوضوء عند الحاجة",["الاغتسال من الجنابة","غسل الوجه","مسح الخفين"],"What does Istibra mean?","Ensuring that traces of urine have ceased when necessary before proceeding with purification",["Ghusl from Janabah","Washing the face","Wiping over footwear"]),
q("ما المقصود بالطهارة المعنوية؟","طهارة القلب من الشرك والذنوب والأخلاق السيئة",["غسل الثياب فقط","إزالة الغبار","تنظيف المكان"],"What is spiritual purification?","Purifying the heart from shirk, sins, and bad qualities",["Washing clothes only","Removing dust","Cleaning a place"]),
q("ما العلاقة بين الطهارة والصلاة؟","الطهارة شرط لصحة الصلاة في مواضع اشتراطها",["الطهارة تغني عن الصلاة","الصلاة لا تحتاج إلى طهارة مطلقا","الطهارة خاصة بالصيام"],"What is the relationship between purification and prayer?","Purification is a condition for the validity of prayer where required",["Purification replaces prayer","Prayer never requires purification","Purification is exclusive to fasting"])
],
  prayer: [
q("ما تعريف الصلاة في الاصطلاح الشرعي؟","أقوال وأفعال مخصوصة مفتتحة بالتكبير ومختتمة بالتسليم",["الدعاء فقط","قراءة القرآن فقط","الذكر دون ركوع أو سجود"],"What is the legal definition of Salah?","Specific words and actions beginning with Takbir and ending with Taslim",["Supplication only","Quran recitation only","Remembrance without bowing or prostration"]),
q("ما منزلة الصلاة في الإسلام؟","الركن الثاني من أركان الإسلام",["الركن الأول","الركن الثالث","الركن الخامس"],"What is the position of Salah in Islam?","The second pillar of Islam",["The first pillar","The third pillar","The fifth pillar"]),
q("كم عدد الصلوات المفروضة في اليوم والليلة؟","خمس صلوات",["ثلاث صلوات","أربع صلوات","ست صلوات"],"How many obligatory prayers are there each day and night?","Five prayers",["Three prayers","Four prayers","Six prayers"]),
q("ما أول صلاة مفروضة في اليوم؟","صلاة الفجر",["صلاة الظهر","صلاة العصر","صلاة المغرب"],"Which is the first obligatory prayer of the day?","Fajr prayer",["Dhuhr prayer","Asr prayer","Maghrib prayer"]),
q("كم عدد ركعات صلاة الفجر؟","ركعتان",["ثلاث ركعات","أربع ركعات","خمس ركعات"],"How many Rak'ahs are in Fajr prayer?","Two Rak'ahs",["Three Rak'ahs","Four Rak'ahs","Five Rak'ahs"]),
q("كم عدد ركعات صلاة الظهر؟","أربع ركعات",["ركعتان","ثلاث ركعات","خمس ركعات"],"How many Rak'ahs are in Dhuhr prayer?","Four Rak'ahs",["Two Rak'ahs","Three Rak'ahs","Five Rak'ahs"]),
q("كم عدد ركعات صلاة العصر؟","أربع ركعات",["ركعتان","ثلاث ركعات","خمس ركعات"],"How many Rak'ahs are in Asr prayer?","Four Rak'ahs",["Two Rak'ahs","Three Rak'ahs","Five Rak'ahs"]),
q("كم عدد ركعات صلاة المغرب؟","ثلاث ركعات",["ركعتان","أربع ركعات","خمس ركعات"],"How many Rak'ahs are in Maghrib prayer?","Three Rak'ahs",["Two Rak'ahs","Four Rak'ahs","Five Rak'ahs"]),
q("كم عدد ركعات صلاة العشاء؟","أربع ركعات",["ركعتان","ثلاث ركعات","خمس ركعات"],"How many Rak'ahs are in Isha prayer?","Four Rak'ahs",["Two Rak'ahs","Three Rak'ahs","Five Rak'ahs"]),
q("ما المقصود بالأذان؟","الإعلام بدخول وقت الصلاة بألفاظ مخصوصة",["الإقامة للصلاة","قراءة القرآن","الدعاء بعد الصلاة"],"What is the Adhan?","Calling people to prayer using specific phrases when its time begins",["The Iqamah","Quran recitation","Supplication after prayer"]),
q("ما المقصود بالإقامة؟","الإعلام بالقيام إلى الصلاة بألفاظ مخصوصة",["الإعلان عن دخول الشهر","الدعاء بعد الصلاة","التسبيح بعد الصلاة"],"What is the Iqamah?","The call announcing that the prayer is about to begin",["Announcing the beginning of a month","Supplication after prayer","Glorification after prayer"]),
q("ما المقصود باستقبال القبلة؟","التوجه نحو الكعبة عند الصلاة",["التوجه نحو الشرق دائما","التوجه نحو المسجد فقط","التوجه نحو الشمس"],"What does facing the Qiblah mean?","Turning toward the Ka'bah during prayer",["Always facing east","Facing only the mosque","Facing the sun"]),
q("ما المقصود بوقت الصلاة؟","الزمن المحدد شرعا لأداء الصلاة",["وقت النوم","وقت الطعام","أي وقت يختاره المصلي"],"What is the prescribed prayer time?","The period legally designated for performing a prayer",["Sleeping time","Mealtime","Any time chosen by the worshipper"]),
q("ما حكم الصلاة المفروضة؟","واجبة على المسلم المكلف",["مباحة فقط","مكروهة","محرمة"],"What is the ruling on obligatory prayer?","Obligatory upon the legally accountable Muslim",["Merely permissible","Disliked","Forbidden"]),
q("ما المقصود بالطهارة من الحدث قبل الصلاة؟","الوضوء أو الغسل أو التيمم بحسب الحال",["غسل الثياب فقط","تنظيف المكان فقط","تغيير الملابس"],"What does purification from ritual impurity before prayer involve?","Wudu, Ghusl, or Tayammum as appropriate",["Washing clothes only","Cleaning the place only","Changing clothes"]),
q("ما المقصود بستر العورة في الصلاة؟","تغطية ما يجب ستره شرعا أثناء الصلاة",["ارتداء أجمل الثياب","تغطية الوجه في كل الأحوال","ارتداء لون معين"],"What does covering the Awrah in prayer mean?","Covering the parts that Islamic law requires to be covered during prayer",["Wearing the finest clothes","Covering the face in all circumstances","Wearing a specific color"]),
q("ما المقصود بالنية في الصلاة؟","قصد أداء الصلاة المعينة بالقلب",["التلفظ بالنية شرطا","رفع اليدين فقط","قراءة الفاتحة"],"What is intention in prayer?","The heart's resolve to perform a specific prayer",["Verbalizing intention as a condition","Raising the hands only","Reciting Al-Fatihah"]),
q("بماذا تبدأ الصلاة؟","بتكبيرة الإحرام",["بقراءة الفاتحة","بالركوع","بالتسليم"],"How does prayer begin?","With the opening Takbir",["With Al-Fatihah","With bowing","With Taslim"]),
q("ما المقصود بتكبيرة الإحرام؟","قول الله أكبر لافتتاح الصلاة",["قول سبحان ربي العظيم","قول السلام عليكم","قول الحمد لله"],"What is Takbirat al-Ihram?","Saying Allahu Akbar to begin the prayer",["Saying Subhana Rabbiyal Adheem","Saying Assalamu Alaikum","Saying Alhamdulillah"]),
q("ما السورة التي تجب قراءتها في كل ركعة عند جمهور العلماء؟","سورة الفاتحة",["سورة الإخلاص","سورة الفلق","سورة الناس"],"Which Surah must be recited in every Rak'ah according to the majority of scholars?","Surah Al-Fatihah",["Surah Al-Ikhlas","Surah Al-Falaq","Surah An-Nas"]),
q("ما المقصود بالركوع؟","الانحناء تعظيما لله في الصلاة",["الجلوس على الأرض","السجود على الجبهة","الوقوف بعد التسليم"],"What is Ruku?","Bowing in glorification of Allah during prayer",["Sitting on the ground","Prostrating with the forehead","Standing after Taslim"]),
q("ماذا يقول المصلي في ركوعه؟","سبحان ربي العظيم",["سبحان ربي الأعلى","رب اغفر لي","السلام عليكم"],"What does the worshipper say during Ruku?","Subhana Rabbiyal Adheem",["Subhana Rabbiyal A'la","Rabbighfir li","Assalamu Alaikum"]),
q("ما المقصود بالسجود؟","وضع أعضاء السجود على الأرض تعبدا لله",["الجلوس للتشهد","القيام للقراءة","الانحناء للركوع"],"What is Sujud?","Placing the prostration body parts on the ground in worship of Allah",["Sitting for Tashahhud","Standing for recitation","Bowing for Ruku"]),
q("ماذا يقول المصلي في سجوده؟","سبحان ربي الأعلى",["سبحان ربي العظيم","سمع الله لمن حمده","ربنا ولك الحمد"],"What does the worshipper say during Sujud?","Subhana Rabbiyal A'la",["Subhana Rabbiyal Adheem","Sami Allahu liman hamidah","Rabbana wa lakal hamd"]),
q("بماذا تنتهي الصلاة؟","بالتسليم",["بتكبيرة الإحرام","بالركوع","بقراءة الفاتحة"],"How does prayer end?","With Taslim",["With the opening Takbir","With Ruku","With reciting Al-Fatihah"]),
q("ما المقصود بالقيام في الصلاة؟","الوقوف معتدلا لأداء القراءة في موضعها",["الجلوس للتشهد","الانحناء للركوع","الجلوس بين السجدتين"],"What does standing in prayer mean?","Standing upright to perform the recitation in its prescribed place",["Sitting for Tashahhud","Bowing for Ruku","Sitting between the two prostrations"]),
q("ما المقصود بالاعتدال بعد الركوع؟","العودة إلى هيئة القيام بعد الرفع من الركوع",["الجلوس بعد السجود","القيام من التشهد","الانحناء للسجود"],"What is standing upright after Ruku?","Returning to the standing position after rising from bowing",["Sitting after prostration","Standing from Tashahhud","Bowing for prostration"]),
q("ما المقصود بالطمأنينة في الصلاة؟","السكون والاستقرار في أركان الصلاة",["الإسراع في الحركات","الإكثار من الكلام","تكرار الركوع"],"What is tranquility in prayer?","Remaining still and composed during the pillars of prayer",["Rushing through movements","Speaking frequently","Repeating Ruku"]),
q("ما المقصود بالجلوس بين السجدتين؟","الجلوس بعد السجدة الأولى وقبل الثانية",["الجلوس بعد التسليم","الجلوس قبل تكبيرة الإحرام","الجلوس بعد الركوع"],"What is sitting between the two prostrations?","Sitting after the first prostration and before the second",["Sitting after Taslim","Sitting before the opening Takbir","Sitting after Ruku"]),
q("ما المقصود بالتشهد؟","ذكر مخصوص يقال في الجلوس في الصلاة",["دعاء يقال عند الركوع","قراءة سورة بعد الفاتحة","تكبير يقال عند الدخول للمسجد"],"What is Tashahhud?","A specific supplication recited while sitting during prayer",["A supplication during Ruku","A Surah recited after Al-Fatihah","A Takbir said upon entering the mosque"]),
q("ما المقصود بالتشهد الأخير؟","التشهد الذي يكون في آخر الصلاة قبل التسليم",["التشهد بعد الركعة الأولى","التشهد بعد الأذان","التشهد قبل الركوع"],"What is the final Tashahhud?","The Tashahhud performed at the end of prayer before Taslim",["Tashahhud after the first Rak'ah","Tashahhud after the Adhan","Tashahhud before Ruku"]),
q("ما المقصود بالصلاة الإبراهيمية؟","الصلاة على النبي محمد وآله بالصيغة الواردة",["دعاء الاستفتاح","دعاء القنوت","التسبيح بعد الصلاة"],"What is the Ibrahimic blessing?","Sending blessings upon Prophet Muhammad and his family using the prescribed wording",["The opening supplication","The Qunut supplication","Glorification after prayer"]),
q("ما المقصود بالسنن القولية في الصلاة؟","الأذكار والأقوال المستحبة التي وردت في الصلاة",["الأفعال الواجبة فقط","الحركات التي تبطل الصلاة","الأقوال خارج الصلاة"],"What are the verbal Sunnahs of prayer?","Recommended words and remembrances reported in prayer",["Obligatory actions only","Movements that invalidate prayer","Words outside prayer"]),
q("ما المقصود بالسنن الفعلية في الصلاة؟","الأفعال المستحبة الواردة عن النبي في صفة الصلاة",["الأقوال الواجبة","شروط الصلاة فقط","مبطلات الصلاة"],"What are the practical Sunnahs of prayer?","Recommended actions reported from the Prophet in the manner of prayer",["Obligatory words","Conditions of prayer only","Invalidators of prayer"]),
q("ما المقصود بسجود السهو؟","سجدتان لجبر خلل في الصلاة بسبب السهو وفق أحكامه",["سجود شكر على نعمة","سجود تلاوة","سجود عند دخول المسجد"],"What is the prostration of forgetfulness?","Two prostrations to remedy certain mistakes in prayer due to forgetfulness",["Prostration of gratitude","Prostration of recitation","Prostration upon entering the mosque"]),
q("متى يشرع سجود السهو؟","عند وقوع بعض أسباب السهو في الصلاة",["بعد كل صلاة وجوبا","عند سماع الأذان","قبل دخول المسجد"],"When is the prostration of forgetfulness prescribed?","When certain causes of forgetfulness occur during prayer",["After every prayer obligatorily","Upon hearing the Adhan","Before entering the mosque"]),
q("ما حكم الكلام العمدي بغير مصلحة الصلاة أثناءها؟","يبطل الصلاة",["لا يؤثر مطلقا","يجعل الصلاة أفضل","يوجب سجود التلاوة"],"What is the ruling on deliberate unrelated speech during prayer?","It invalidates the prayer",["It has no effect at all","It improves the prayer","It requires prostration of recitation"]),
q("ما أثر الأكل والشرب عمدا في الصلاة؟","يبطل الصلاة",["لا يؤثر مطلقا","يزيد عدد الركعات","يوجب الأذان"],"What is the effect of deliberately eating or drinking during prayer?","It invalidates the prayer",["It has no effect at all","It increases the Rak'ahs","It requires the Adhan"]),
q("ما حكم تعمد ترك ركن من أركان الصلاة؟","لا تصح الصلاة مع تركه دون تدارك معتبر",["تصح الصلاة دائما","يعد سنة فقط","لا يحتاج إلى شيء"],"What is the ruling on deliberately omitting a pillar of prayer?","The prayer is not valid if it is left without proper remedy",["The prayer is always valid","It is merely a Sunnah","Nothing is required"]),
q("ما المقصود بالخشوع في الصلاة؟","حضور القلب وسكون الجوارح وتعظيم الله",["سرعة القراءة","كثرة الحركة","الانشغال بأمور الدنيا"],"What is Khushu in prayer?","Presence of the heart, stillness of the limbs, and reverence for Allah",["Fast recitation","Frequent movement","Being occupied with worldly matters"]),
q("ما المقصود بصلاة الجماعة؟","أداء الصلاة مع إمام ومأموم أو أكثر",["الصلاة منفردا","صلاة النافلة فقط","صلاة الجنازة فقط"],"What is congregational prayer?","Performing prayer with an Imam and one or more followers",["Praying alone","Voluntary prayer only","Funeral prayer only"]),
q("من هو الإمام في الصلاة؟","من يتقدم المصلين ليقتدوا به",["من يؤذن فقط","من يجلس في آخر الصف","من يقرأ خارج الصلاة"],"Who is the Imam in prayer?","The person who leads the worshippers in prayer",["The person who only gives the Adhan","The person sitting at the back of the row","The person reciting outside prayer"]),
q("من هو المأموم؟","من يصلي خلف الإمام مقتديا به",["من يؤذن للصلاة","من يصلي وحده","من يتقدم الناس إماما"],"Who is a follower in prayer?","A person who follows the Imam in prayer",["The person who gives the Adhan","A person who prays alone","The person leading others"]),
q("ما المقصود بإدراك الركعة مع الإمام؟","إدراك الركوع مع الإمام على الوجه المعتبر",["إدراك السجود فقط","سماع تكبيرة الإحرام من بعيد","الدخول بعد التسليم"],"What does catching a Rak'ah with the Imam mean?","Catching the Imam in Ruku according to the applicable ruling",["Catching only the prostration","Hearing the opening Takbir from afar","Joining after Taslim"]),
q("ما المقصود بصلاة الجمعة؟","صلاة جماعية تؤدى يوم الجمعة بدلا من الظهر بشروطها",["صلاة تؤدى كل يوم","صلاة نافلة بعد العصر","صلاة لا تسبقها خطبة"],"What is Jumu'ah prayer?","A congregational prayer performed on Friday instead of Dhuhr, subject to its conditions",["A prayer performed every day","A voluntary prayer after Asr","A prayer that has no preceding sermon"]),
q("كم عدد ركعات صلاة الجمعة؟","ركعتان",["ثلاث ركعات","أربع ركعات","خمس ركعات"],"How many Rak'ahs are in Jumu'ah prayer?","Two Rak'ahs",["Three Rak'ahs","Four Rak'ahs","Five Rak'ahs"]),
q("ما المقصود بخطبة الجمعة؟","موعظة وذكر يلقيهما الخطيب قبل صلاة الجمعة",["قراءة سرية بعد الصلاة","أذان ثان للفجر","دعاء بعد صلاة العصر"],"What is the Friday sermon?","An admonition and reminder delivered by the preacher before Jumu'ah prayer",["Silent recitation after prayer","A second Adhan for Fajr","A supplication after Asr"]),
q("ما المقصود بقصر الصلاة للمسافر؟","أداء الصلاة الرباعية ركعتين وفق شروط القصر",["حذف ركعة من المغرب","ترك صلاة الفجر","جمع الصلوات دون شروط"],"What is shortening prayer while traveling?","Performing a four-Rak'ah prayer as two Rak'ahs, subject to the conditions",["Removing one Rak'ah from Maghrib","Leaving Fajr prayer","Combining prayers without conditions"]),
q("ما المقصود بالجمع بين الصلاتين؟","أداء صلاتين في وقت إحداهما وفق شروط الجمع",["أداء خمس صلوات في وقت واحد","ترك إحدى الصلاتين","زيادة عدد ركعات الصلاة"],"What is combining two prayers?","Performing two prayers during the time of one of them, subject to the conditions",["Performing all five prayers at once","Leaving one of the prayers","Increasing the number of Rak'ahs"]),
q("ما المقصود بصلاة الوتر؟","صلاة نافلة تؤدى بعد العشاء إلى طلوع الفجر",["صلاة مفروضة قبل الظهر","صلاة تؤدى بعد الفجر","صلاة خاصة بيوم الجمعة"],"What is Witr prayer?","A voluntary prayer performed after Isha until dawn",["An obligatory prayer before Dhuhr","A prayer performed after Fajr","A prayer exclusive to Friday"])
],
  fasting: [
q("ما تعريف الصيام في الاصطلاح الشرعي؟","الإمساك عن المفطرات من طلوع الفجر إلى غروب الشمس بنية",["الامتناع عن الطعام فقط","ترك الكلام طوال النهار","النوم من الفجر إلى المغرب"],"What is the legal definition of fasting?","Abstaining from things that break the fast from dawn until sunset with intention",["Abstaining from food only","Avoiding speech all day","Sleeping from dawn until sunset"]),
q("ما منزلة صيام رمضان في الإسلام؟","الركن الرابع من أركان الإسلام",["الركن الثاني","الركن الثالث","الركن الخامس"],"What is the position of Ramadan fasting in Islam?","The fourth pillar of Islam",["The second pillar","The third pillar","The fifth pillar"]),
q("في أي شهر فرض صيام رمضان؟","في شهر شعبان من السنة الثانية للهجرة",["في السنة الأولى للهجرة","في السنة الخامسة للهجرة","قبل الهجرة"],"In which year was Ramadan fasting prescribed?","In Sha'ban of the second year after Hijrah",["In the first year after Hijrah","In the fifth year after Hijrah","Before Hijrah"]),
q("ما الدليل على فرضية صيام رمضان؟","قوله تعالى: كتب عليكم الصيام",["قوله تعالى: وأقيموا الصلاة فقط","قوله تعالى: وآتوا الزكاة فقط","قوله تعالى: وتعاونوا على البر"],"What is the evidence for the obligation of Ramadan fasting?","The Quranic verse: Fasting has been prescribed for you",["The verse about establishing prayer only","The verse about giving Zakat only","The verse about cooperating in righteousness"]),
q("ما حكم صيام شهر رمضان؟","فرض على كل مسلم مكلف قادر",["سنة مؤكدة فقط","مباح","مكروه"],"What is the ruling on fasting Ramadan?","Obligatory for every accountable Muslim who is able",["Merely an emphasized Sunnah","Permissible","Disliked"]),
q("ما المقصود بالنية في الصيام؟","قصد القلب أداء عبادة الصيام",["التلفظ بالدعاء فقط","الامتناع عن الطعام دون قصد العبادة","تأخير السحور"],"What does intention in fasting mean?","The heart's resolve to perform the act of fasting as worship",["Saying a supplication aloud only","Abstaining from food without intending worship","Delaying Suhoor"]),
q("متى يبدأ وقت الصيام اليومي؟","من طلوع الفجر الصادق",["من منتصف الليل","من شروق الشمس","من أذان الظهر"],"When does the daily fast begin?","At the true dawn",["At midnight","At sunrise","At Dhuhr Adhan"]),
q("متى ينتهي وقت الصيام؟","بغروب الشمس",["بأذان العصر","بمنتصف الليل","بشروق الشمس"],"When does the fasting period end?","At sunset",["At Asr Adhan","At midnight","At sunrise"]),
q("ما المقصود بالفجر الصادق؟","الضوء المنتشر أفقيا في جهة المشرق",["ضوء يظهر عموديا ثم يختفي","ضوء الشمس بعد الشروق","ضوء القمر"],"What is the true dawn?","The horizontal light spreading across the eastern horizon",["A vertical light that later disappears","Sunlight after sunrise","Moonlight"]),
q("ما المقصود بالسحور؟","الطعام الذي يؤكل آخر الليل استعدادا للصيام",["الطعام بعد المغرب","وجبة الظهر","الطعام بعد صلاة العشاء فقط"],"What is Suhoor?","The meal eaten late at night in preparation for fasting",["The meal after sunset","Lunch","Food eaten only after Isha prayer"]),
q("ما حكم تأخير السحور؟","مستحب ما لم يخش طلوع الفجر",["واجب","مكروه مطلقا","محرم"],"What is the ruling on delaying Suhoor?","Recommended as long as dawn is not feared to begin",["Obligatory","Always disliked","Forbidden"]),
q("ما المقصود بالإفطار؟","إنهاء الصيام عند غروب الشمس",["بدء الصيام","الإمساك بعد الفجر","النوم أثناء النهار"],"What does Iftar mean?","Ending the fast at sunset",["Beginning the fast","Abstaining after dawn","Sleeping during the day"]),
q("ما السنة في تعجيل الفطر؟","المبادرة بالإفطار بعد تحقق غروب الشمس",["تأخيره إلى منتصف الليل","تأخيره إلى اليوم التالي","ترك الإفطار حتى الفجر"],"What is the Sunnah regarding hastening Iftar?","Breaking the fast promptly after sunset is confirmed",["Delaying it until midnight","Delaying it until the next day","Not breaking the fast until dawn"]),
q("بماذا يستحب أن يبدأ الصائم إفطاره؟","بالتمر فإن لم يجد فبالماء",["بالطعام الدسم","بالقهوة فقط","بالملح"],"What is recommended to begin Iftar with?","Dates, and if unavailable, water",["Heavy food","Coffee only","Salt"]),
q("ما المقصود بالمفطرات؟","الأمور التي تفسد الصيام عند تحقق شروطها",["الأعمال المستحبة للصائم","أذكار الصباح","أوقات الصلاة"],"What are the things that invalidate fasting?","Actions that invalidate the fast when their conditions are met",["Recommended acts for fasting people","Morning remembrances","Prayer times"]),
q("ما حكم الأكل والشرب عمدا في نهار رمضان للصائم؟","يفسد الصوم",["لا يؤثر في الصيام","يزيد الأجر","يعد سنة"],"What is the ruling on deliberately eating or drinking during Ramadan while fasting?","It invalidates the fast",["It does not affect the fast","It increases the reward","It is Sunnah"]),
q("ما حكم الأكل أو الشرب ناسيا أثناء الصيام؟","يتم صومه ولا شيء عليه",["يفسد صومه ويلزمه القضاء","يجب عليه الإفطار بقية اليوم","تلزمه الكفارة"],"What is the ruling on eating or drinking forgetfully while fasting?","The person should complete the fast and owes nothing",["The fast is invalid and must be made up","The person must stop fasting for the rest of the day","Expiation is required"]),
q("ما حكم تعمد القيء للصائم؟","يفسد الصوم عند جمهور الفقهاء",["لا يؤثر مطلقا","يستحب فعله","يوجب الزكاة"],"What is the ruling on deliberately vomiting while fasting?","It invalidates the fast according to the majority of jurists",["It has no effect at all","It is recommended","It requires Zakat"]),
q("ما حكم القيء بغير اختيار الصائم؟","لا يفسد الصوم",["يفسد الصوم دائما","يوجب الكفارة","يمنع الصلاة"],"What is the ruling on involuntary vomiting while fasting?","It does not invalidate the fast",["It always invalidates the fast","It requires expiation","It prevents prayer"]),
q("ما حكم الجماع في نهار رمضان للصائم؟","من المفطرات وتترتب عليه أحكام مغلظة في حالات مخصوصة",["لا يؤثر في الصيام","مكروه فقط","مستحب"],"What is the ruling on sexual intercourse during the fasting day of Ramadan?","It is one of the things that invalidate the fast and may entail serious rulings in specific cases",["It does not affect fasting","It is merely disliked","It is recommended"]),
q("ما حكم الحيض والنفاس بالنسبة لصيام المرأة؟","لا يصح الصيام معهما ويجب القضاء",["يصح الصيام ولا قضاء","يجب الصيام مع وجودهما","يستحب الصيام فقط"],"What is the ruling on menstruation and postpartum bleeding regarding a woman's fast?","Fasting is not valid during them and the missed days must be made up",["Fasting is valid and no make-up is required","Fasting is obligatory during them","Fasting is merely recommended"]),
q("ماذا يجب على الحائض إذا طهرت أثناء نهار رمضان؟","تمسك بقية اليوم وتقضي ذلك اليوم",["لا تقضي اليوم","تصوم يوما آخر تطوعا فقط","تخرج زكاة بدل الصيام"],"What should a menstruating woman do if she becomes pure during a Ramadan day?","She abstains for the remainder of the day and makes it up later",["She does not make up the day","She only fasts another day voluntarily","She gives Zakat instead of fasting"]),
q("ما حكم صيام المريض الذي يضره الصوم؟","يجوز له الفطر ويقضي بعد الشفاء إذا كان يرجى برؤه",["يجب عليه الصيام مهما كان الضرر","لا يجوز له الفطر مطلقا","تلزمه الزكاة بدل الصيام دائما"],"What is the ruling on a sick person harmed by fasting?","The person may break the fast and make it up after recovery if recovery is expected",["Fasting is obligatory regardless of harm","Breaking the fast is never allowed","Zakat must always replace fasting"]),
q("ما حكم صيام المسافر في رمضان؟","يجوز له الفطر وفق شروط السفر ويقضي بعد ذلك",["يحرم عليه الفطر","يجب عليه الصيام في كل حال","لا قضاء عليه مطلقا"],"What is the ruling on a traveler fasting during Ramadan?","The traveler may break the fast under the conditions of travel and make it up later",["Breaking the fast is forbidden","Fasting is obligatory in every circumstance","No make-up is ever required"]),
q("ما المقصود بقضاء الصيام؟","صيام الأيام التي فاتت من رمضان بعده",["إطعام الفقراء فقط في كل الحالات","صيام يوم العيد","صلاة ركعتين"],"What does making up missed fasts mean?","Fasting the days missed from Ramadan at a later time",["Feeding the poor in every case","Fasting on Eid day","Performing two Rak'ahs"]),
q("ما المقصود بالكفارة في الصيام؟","ما يجب بسبب ارتكاب مخالفة معينة توجب الكفارة شرعا",["قضاء الصلاة","صدقة تطوعية فقط","صيام يوم عرفة"],"What is expiation in fasting?","An act required due to a specific violation that entails expiation under Islamic law",["Making up a prayer","Voluntary charity only","Fasting on the Day of Arafah"]),
q("ما الكفارة المشهورة المترتبة على الجماع عمدا في نهار رمضان؟","عتق رقبة فإن لم يجد فصيام شهرين متتابعين فإن لم يستطع فإطعام ستين مسكينا",["صيام ثلاثة أيام فقط","إطعام عشرة مساكين","صلاة ركعتين"],"What is the well-known expiation for deliberate intercourse during a Ramadan fast?","Freeing a slave; if unable, fasting two consecutive months; if unable, feeding sixty poor people",["Fasting only three days","Feeding ten poor people","Performing two Rak'ahs"]),
q("ما المقصود بالفدية في الصيام؟","إطعام مسكين عن اليوم في الحالات التي توجب الفدية",["صيام يوم بدلا من الصلاة","دفع زكاة المال","إطعام مسكين عن كل صلاة"],"What is Fidyah in fasting?","Feeding a poor person for each day in cases where Fidyah is required",["Fasting a day instead of praying","Paying Zakat on wealth","Feeding a poor person for each prayer"]),
q("من الذي تلزمه الفدية عند العجز الدائم عن الصيام؟","من عجز عن الصيام عجزا مستمرا لا يرجى زواله",["المسافر الذي سيقضي لاحقا","المريض الذي يرجى شفاؤه","كل طفل صغير"],"Who is required to pay Fidyah due to permanent inability to fast?","A person with a lasting inability to fast from which recovery is not expected",["A traveler who will make up the fast later","A sick person expected to recover","Every young child"]),
q("ما حكم صيام يوم عيد الفطر؟","يحرم صيامه",["واجب","مستحب","مباح"],"What is the ruling on fasting on Eid al-Fitr?","Fasting on it is forbidden",["Obligatory","Recommended","Permissible"]),
q("ما حكم صيام يوم عيد الأضحى؟","يحرم صيامه",["واجب","مستحب","مباح"],"What is the ruling on fasting on Eid al-Adha?","Fasting on it is forbidden",["Obligatory","Recommended","Permissible"]),
q("ما المقصود بصيام التطوع؟","الصيام غير الواجب الذي يتقرب به المسلم إلى الله",["صيام رمضان","صيام الكفارة الواجبة فقط","قضاء رمضان فقط"],"What is voluntary fasting?","Non-obligatory fasting through which a Muslim seeks closeness to Allah",["Fasting Ramadan","Obligatory expiation fasting only","Making up Ramadan only"]),
q("ما فضل صيام يوم عرفة لغير الحاج؟","يكفر السنة الماضية والسنة الباقية",["يكفر شهرًا واحدًا","يزيد العمر سنة","يسقط جميع الفرائض"],"What is the virtue of fasting the Day of Arafah for a non-pilgrim?","It expiates the sins of the previous and coming year",["It expiates one month","It adds one year to one's life","It removes all obligations"]),
q("ما فضل صيام يوم عاشوراء؟","يكفر السنة الماضية",["يكفر عشر سنوات","يسقط الزكاة","يغني عن صيام رمضان"],"What is the virtue of fasting Ashura?","It expiates the sins of the previous year",["It expiates ten years","It removes the obligation of Zakat","It replaces Ramadan fasting"]),
q("ما حكم إفراد يوم عاشوراء بالصيام؟","يجوز والأفضل أن يضم إليه يوما قبله أو بعده",["يحرم مطلقا","واجب","لا يصح"],"What is the ruling on fasting Ashura alone?","It is permissible, though better to add a day before or after it",["Always forbidden","Obligatory","Invalid"]),
q("ما المقصود بصيام الأيام البيض؟","صيام الثالث عشر والرابع عشر والخامس عشر من الشهر الهجري",["الأيام الأولى من الشهر","آخر ثلاثة أيام من الشهر","أيام العيد"],"What are the White Days of fasting?","Fasting the 13th, 14th, and 15th days of the lunar month",["The first days of the month","The last three days of the month","The days of Eid"]),
q("ما حكم صيام ستة أيام من شوال؟","مستحب",["واجب","مكروه مطلقا","محرم"],"What is the ruling on fasting six days of Shawwal?","Recommended",["Obligatory","Always disliked","Forbidden"]),
q("ما المقصود بالاعتكاف؟","لزوم المسجد لطاعة الله تعالى بصفة مخصوصة",["السفر لطلب العلم","الجلوس في البيت للعبادة","الامتناع عن الكلام فقط"],"What is I'tikaf?","Staying in the mosque for the worship of Allah in a prescribed manner",["Traveling to seek knowledge","Staying at home for worship","Abstaining from speech only"]),
q("ما أفضل وقت للاعتكاف؟","العشر الأواخر من رمضان",["أول يوم من محرم","أيام العيد","شهر شعبان فقط"],"What is the best time for I'tikaf?","The last ten days of Ramadan",["The first day of Muharram","The days of Eid","Only the month of Sha'ban"]),
q("ما المقصود بليلة القدر؟","ليلة عظيمة في رمضان هي خير من ألف شهر",["ليلة النصف من شعبان قطعا","ليلة أول رمضان","ليلة عيد الفطر"],"What is Laylat al-Qadr?","A great night in Ramadan that is better than a thousand months",["Definitely the middle night of Sha'ban","The first night of Ramadan","The night of Eid al-Fitr"]),
q("في أي العشر تلتمس ليلة القدر؟","العشر الأواخر من رمضان",["العشر الأولى من محرم","العشر الأولى من شوال","منتصف شعبان فقط"],"During which part of Ramadan is Laylat al-Qadr sought?","The last ten nights of Ramadan",["The first ten days of Muharram","The first ten days of Shawwal","Only the middle of Sha'ban"]),
q("ما الدعاء المأثور الذي يقال في ليلة القدر؟","اللهم إنك عفو تحب العفو فاعف عني",["رب زدني علما فقط","سبحان ربي العظيم","سمع الله لمن حمده"],"What is the reported supplication for Laylat al-Qadr?","O Allah, You are Most Forgiving and love forgiveness, so forgive me",["My Lord, increase me in knowledge only","Glory be to my Lord, the Magnificent","Allah hears whoever praises Him"]),
q("ما المقصود بالإمساك في الصيام؟","الامتناع عن المفطرات من طلوع الفجر الصادق",["الامتناع عن الطعام بعد الظهر","ترك الكلام","النوم طوال النهار"],"What does abstinence in fasting mean?","Refraining from things that break the fast from true dawn",["Avoiding food after noon","Remaining silent","Sleeping all day"]),
q("ما حكم من أكل ظانا أن الفجر لم يطلع ثم تبين طلوعه؟","يلزمه الإمساك عن المفطرات ويقضي ذلك اليوم عند جمهور الفقهاء",["يتم صومه ولا شيء عليه باتفاق","لا يلزمه الإمساك","تلزمه كفارة الجماع"],"What should someone do if they eat believing dawn has not begun, then discover that it has?","They must abstain for the rest of the day and make it up according to the majority of jurists",["Their fast is valid without any further duty by consensus","They need not abstain","They owe the expiation for intercourse"]),
q("ما حكم من أفطر ظانا غروب الشمس ثم تبين أنها لم تغرب؟","يمسك بقية اليوم ويقضي ذلك اليوم عند جمهور الفقهاء",["يستمر في الأكل","لا يلزمه شيء باتفاق","تلزمه كفارة مغلظة"],"What should someone do if they break the fast thinking the sun has set, then discover it has not?","They must abstain for the rest of the day and make it up according to the majority of jurists",["They may continue eating","Nothing is required by consensus","They owe a major expiation"]),
q("ما أثر النية على صحة صيام الفرض؟","النية شرط لصحة صيام الفرض",["لا علاقة لها بالصيام","تكون بعد الغروب","تغني عن الإمساك"],"What is the role of intention in obligatory fasting?","Intention is a condition for the validity of obligatory fasting",["It has no relation to fasting","It is made after sunset","It replaces abstinence"]),
q("ما حكم صيام من أصبح جنبا من الليل؟","صومه صحيح مع وجوب الاغتسال للصلاة",["صومه باطل","يجب عليه الإفطار","تلزمه كفارة"],"What is the ruling on someone who enters dawn in a state of Janabah?","The fast is valid, but Ghusl is required for prayer",["The fast is invalid","They must break the fast","Expiation is required"]),
q("ما المقصود بزكاة الفطر؟","صدقة واجبة بسبب الفطر من رمضان بشروطها",["زكاة المال السنوية","صدقة تطوعية في أي وقت","كفارة اليمين"],"What is Zakat al-Fitr?","An obligatory charity associated with the end of Ramadan, subject to its conditions",["Annual Zakat on wealth","Voluntary charity at any time","Expiation for an oath"]),
q("متى يخرج المسلم زكاة الفطر؟","قبل صلاة عيد الفطر",["بعد صلاة العيد بأسبوع","في منتصف رمضان فقط","في يوم عرفة"],"When should a Muslim give Zakat al-Fitr?","Before the Eid al-Fitr prayer",["A week after Eid prayer","Only in the middle of Ramadan","On the Day of Arafah"]),
q("ما الحكمة من مشروعية زكاة الفطر؟","طهرة للصائم وطعمة للمساكين",["تعويض الصلوات الفائتة","إسقاط صيام رمضان","زيادة عدد ركعات الصلاة"],"What is the wisdom behind Zakat al-Fitr?","Purification for the fasting person and food for the needy",["Making up missed prayers","Removing the obligation of Ramadan fasting","Increasing the number of prayer Rak'ahs"])
],
  zakat: [
q("ما المقصود بالزكاة؟","حق واجب في مال مخصوص لطائفة مخصوصة",["صدقة تطوعية فقط","ضريبة على جميع الأموال","هدية للأقارب"],"What is Zakat?","An obligatory right in specific wealth for specific recipients",["Voluntary charity only","A tax on all wealth","A gift to relatives"]),
q("ما حكم الزكاة في الإسلام؟","فرض على المسلم المستطيع بشروطها",["مستحبة فقط","مكروهة","مباحة دون إلزام"],"What is the ruling of Zakat in Islam?","Obligatory for a Muslim who meets its conditions",["Merely recommended","Disliked","Optional without obligation"]),
q("ما منزلة الزكاة بين أركان الإسلام؟","الركن الثالث",["الركن الأول","الركن الثاني","الركن الخامس"],"What is the position of Zakat among the pillars of Islam?","The third pillar",["The first pillar","The second pillar","The fifth pillar"]),
q("في أي سنة فرضت زكاة الأموال على المشهور؟","في السنة الثانية للهجرة",["في السنة الأولى للهجرة","في السنة الخامسة للهجرة","في السنة العاشرة للهجرة"],"When was Zakat on wealth prescribed according to the well-known view?","In the second year after Hijrah",["In the first year after Hijrah","In the fifth year after Hijrah","In the tenth year after Hijrah"]),
q("ما الحكمة من مشروعية الزكاة؟","تطهير المال والنفس وتحقيق التكافل",["زيادة التنافس على المال","تقليل الصدقات","منع التجارة"],"What is the wisdom behind Zakat?","Purifying wealth and the soul and promoting social solidarity",["Increasing competition for wealth","Reducing charity","Preventing trade"]),
q("ما الشرط الأساسي لوجوب الزكاة في المال؟","بلوغ المال النصاب مع تحقق بقية الشروط",["امتلاك أي مبلغ","إنفاق المال كله","أن يكون المال نقدًا فقط"],"What is a basic condition for Zakat on wealth?","The wealth reaching the Nisab along with the other conditions",["Owning any amount","Spending all the wealth","The wealth being cash only"]),
q("ما المقصود بالنصاب؟","قدر محدد من المال تجب عند بلوغه الزكاة بشروطها",["مقدار النفقة اليومية","كل ما يملكه الإنسان","مقدار الديون فقط"],"What is Nisab?","A specified minimum amount of wealth at which Zakat becomes due when its conditions are met",["The amount of daily expenses","Everything a person owns","The amount of debts only"]),
q("ما المقصود بالحول في زكاة الأموال؟","مرور سنة قمرية على المال الذي يشترط فيه الحول",["مرور شهر واحد","مرور سنة شمسية دائمًا","مرور أسبوع"],"What does Hawl mean in Zakat on wealth?","The passing of one lunar year over wealth for which a full year is required",["The passing of one month","Always the passing of one solar year","The passing of one week"]),
q("ما مقدار زكاة النقود عند اكتمال شروطها؟","ربع العشر أي ٢٫٥٪",["١٪","٥٪","١٠٪"],"What is the Zakat rate on money when all conditions are met?","One quarter of a tenth, or 2.5%",["1%","5%","10%"]),
q("ما المقدار المشهور لنصاب الذهب؟","عشرون مثقالًا ويقدر بنحو ٨٥ جرامًا",["٥٠ جرامًا","١٠٠ جرام","٢٠٠ جرام"],"What is the commonly cited Nisab for gold?","Twenty Mithqals, approximately 85 grams",["50 grams","100 grams","200 grams"]),
q("ما نصاب الفضة المشهور؟","مائتا درهم وتقدر بنحو ٥٩٥ جرامًا",["١٠٠ جرام","٣٠٠ جرام","١٠٠٠ جرام"],"What is the commonly cited Nisab for silver?","Two hundred Dirhams, approximately 595 grams",["100 grams","300 grams","1000 grams"]),
q("هل تجب الزكاة في النقود إذا بلغت النصاب؟","نعم إذا تحققت بقية الشروط",["لا تجب مطلقًا","تجب دون النظر إلى النصاب","تجب على الفقراء فقط"],"Is Zakat due on money when it reaches the Nisab?","Yes, when the other conditions are met",["It is never due","It is due regardless of the Nisab","It is due only on the poor"]),
q("ما حكم زكاة الذهب المدخر؟","تجب فيه الزكاة إذا تحققت شروطها",["لا زكاة فيه مطلقًا","تجب فيه الصدقة التطوعية فقط","يحرم ادخاره مطلقًا"],"What is the ruling on Zakat for stored gold?","Zakat is due if its conditions are met",["It is never subject to Zakat","Only voluntary charity is due","Saving it is absolutely forbidden"]),
q("ما حكم زكاة عروض التجارة؟","تجب فيها الزكاة عند تحقق شروطها",["لا زكاة فيها أبدًا","تجب مرة واحدة عند الشراء فقط","تجب على الأرباح دون رأس المال دائمًا"],"What is the ruling on Zakat on trade goods?","Zakat is due when its conditions are met",["They are never subject to Zakat","It is due only once at purchase","It is always due on profits but not capital"]),
q("كيف تقدر قيمة عروض التجارة عند الزكاة؟","بقيمة السوق عند تمام الحول",["بسعر شرائها القديم دائمًا","بسعر بيعها قبل سنوات","دون تقدير قيمتها"],"How are trade goods valued for Zakat?","According to their market value at the end of the Hawl",["Always at their original purchase price","At their selling price from years ago","Without assessing their value"]),
q("هل تجب الزكاة في الأنعام؟","نعم في أنواع مخصوصة وبشروطها",["لا تجب في أي حيوان","تجب في جميع الحيوانات بلا شروط","تجب في الطيور فقط"],"Is Zakat due on livestock?","Yes, on specified types and under their conditions",["No animal is subject to Zakat","It is due on all animals without conditions","It is due only on birds"]),
q("ما حكم زكاة الزروع والثمار؟","تجب عند تحقق شروطها وبلوغ النصاب",["لا تجب مطلقًا","تجب بعد مرور حول قمري دائمًا","تجب في الأشجار دون الثمار"],"What is the ruling on Zakat on crops and fruits?","It is due when its conditions and Nisab are met",["It is never due","It always requires a lunar year","It is due on trees but not fruits"]),
q("متى تؤدى زكاة الزروع والثمار؟","وقت الحصاد",["بعد عام كامل","في شهر رمضان فقط","عند زراعة البذور"],"When is Zakat on crops and fruits paid?","At harvest time",["After a full year","Only in Ramadan","When seeds are planted"]),
q("ما مقدار زكاة الزروع التي تسقى بماء المطر بلا كلفة؟","العشر",["نصف العشر","ربع العشر","الخمس"],"What is the Zakat rate on crops naturally irrigated by rain without cost?","One tenth",["Half of one tenth","One quarter of one tenth","One fifth"]),
q("ما مقدار زكاة الزروع التي تسقى بكلفة؟","نصف العشر",["العشر","ربع العشر","الخمس"],"What is the Zakat rate on crops irrigated with cost?","Half of one tenth",["One tenth","One quarter of one tenth","One fifth"]),
q("ما المقصود بزكاة الفطر؟","صدقة واجبة بسبب الفطر من رمضان",["زكاة التجارة","كفارة اليمين","صدقة عن الحج"],"What is Zakat al-Fitr?","An obligatory charity associated with the end of Ramadan",["Trade Zakat","Expiation for an oath","Charity for Hajj"]),
q("على من تجب زكاة الفطر؟","على المسلم الذي يملك ما يزيد عن قوته وقوت من تلزمه نفقته يوم العيد وليلته وفق التفصيل الفقهي",["على الأغنياء فقط","على الأطفال وحدهم","على التجار فقط"],"Who is required to pay Zakat al-Fitr?","A Muslim who possesses more than their and their dependents' basic needs for the day and night of Eid, according to the detailed rulings",["Only the wealthy","Children alone","Merchants only"]),
q("ما الحكمة من زكاة الفطر؟","طهرة للصائم وطعمة للمساكين",["تعويض عن الصلاة","بديل عن صيام رمضان","زيادة أموال التجار"],"What is the wisdom behind Zakat al-Fitr?","Purification for the fasting person and food for the needy",["Compensation for prayer","A replacement for Ramadan fasting","Increasing merchants' wealth"]),
q("ما الوقت الأفضل لإخراج زكاة الفطر؟","قبل صلاة عيد الفطر",["بعد صلاة العيد بأسبوع","في منتصف رمضان فقط","بعد عيد الأضحى"],"What is the best time to pay Zakat al-Fitr?","Before the Eid al-Fitr prayer",["A week after Eid prayer","Only in the middle of Ramadan","After Eid al-Adha"]),
q("ما الأصل في إخراج زكاة الفطر؟","إخراجها من الطعام الذي يقتاته الناس وفق أحكام المذهب",["إخراج الملابس","إخراج الأثاث","إخراج الكتب"],"What is the basic form of paying Zakat al-Fitr?","Giving staple food, according to the rulings of the legal school",["Giving clothes","Giving furniture","Giving books"]),
 q("من هم الأصناف الثمانية المستحقون للزكاة؟","الفقراء والمساكين والعاملون عليها والمؤلفة قلوبهم والرقاب والغارمون وفي سبيل الله وابن السبيل",["الأغنياء والتجار والملوك","الأقارب والجيران والأصدقاء فقط","المسافرون والطلاب وحدهم"],"Who are the eight categories eligible for Zakat?","The poor, the needy, Zakat administrators, those whose hearts are to be reconciled, freeing captives, debtors, in the cause of Allah, and stranded travelers",["The wealthy, merchants, and rulers","Relatives, neighbors, and friends only","Travelers and students alone"]),
q("من هو الفقير في باب الزكاة؟","من لا يجد كفايته أو يجد أقل منها",["من يملك أموالًا كثيرة","من يملك نصابًا زائدًا عن حاجته","من لا يعمل باختياره"],"Who is considered poor in the context of Zakat?","Someone who cannot find enough to meet their basic needs or has less than enough",["Someone with abundant wealth","Someone with surplus wealth above their needs","Someone who chooses not to work"]),
q("من هو المسكين؟","من يجد بعض كفايته ولا يجد تمامها",["من يملك كل ما يحتاج إليه","من لا يحتاج إلى مساعدة","من يملك أموال التجارة الكثيرة"],"Who is considered needy?","Someone who has part of what they need but not enough to meet all their needs",["Someone who has everything they need","Someone who needs no assistance","Someone with extensive business wealth"]),
q("من هم العاملون على الزكاة؟","المكلفون بجمعها وحفظها وتوزيعها",["كل العاملين في التجارة","أصحاب الأموال فقط","المتطوعون في كل الأعمال"],"Who are the Zakat administrators?","Those assigned to collect, safeguard, and distribute Zakat",["All workers in trade","Wealth owners only","Volunteers in every field"]),
q("من هم الغارمون؟","المدينون الذين عجزوا عن سداد ديونهم المستحقة وفق الضوابط الشرعية",["أصحاب الأرباح الكبيرة","من يرفضون سداد ديونهم مع القدرة","من لا ديون عليهم"],"Who are the debtors eligible for Zakat?","People unable to repay their due debts under Islamic conditions",["People with large profits","Those who refuse to repay despite being able","People without debts"]),
q("من هو ابن السبيل؟","المسافر المنقطع الذي يحتاج إلى النفقة",["المقيم صاحب المال","التاجر الغني","من يملك منزلًا كبيرًا"],"Who is Ibn al-Sabil?","A stranded traveler who needs financial assistance",["A wealthy resident","A rich merchant","Someone who owns a large house"]),
q("ما المقصود بالمؤلفة قلوبهم؟","من يعطون من الزكاة تأليفًا لقلوبهم وفق المصلحة الشرعية",["كل الأقارب","أصحاب التجارة","كل من يطلب المال"],"Who are those whose hearts are to be reconciled?","People given Zakat to reconcile their hearts according to Islamic interests",["All relatives","Business owners","Anyone who asks for money"]),
q("ما المقصود بفي سبيل الله في مصارف الزكاة؟","مصرف شرعي له تفصيل وضوابط عند الفقهاء",["كل مشروع تجاري","كل رحلة ترفيهية","شراء الكماليات"],"What does 'in the cause of Allah' mean among Zakat categories?","A lawful category with detailed conditions discussed by jurists",["Every business project","Every recreational trip","Buying luxuries"]),
q("هل يجوز إعطاء الزكاة للفقير من الأقارب؟","نعم إذا لم يكن ممن تجب نفقته على المزكي",["لا يجوز لأي قريب","يجوز للوالدين والأبناء دائمًا","لا تجوز إلا للأصدقاء"],"Can Zakat be given to a poor relative?","Yes, if that relative is not someone the payer is obligated to support",["No relative may receive it","It may always be given to parents and children","It is only allowed for friends"]),
q("هل يجوز دفع الزكاة للوالدين أو الأبناء الذين تلزم المزكي نفقتهم؟","لا يجوز في الأصل دفع الزكاة الواجبة إليهم بسبب وجوب نفقتهم",["يجوز دائمًا","يجب دفعها إليهم أولًا","يجوز دون أي ضوابط"],"Can obligatory Zakat generally be given to parents or children whom the payer must support?","Generally, no, because the payer is already obligated to support them",["It is always permissible","They must receive it first","It is permissible without conditions"]),
q("هل يجوز إعطاء الزكاة للزوجة؟","لا يجوز للزوج دفع زكاته الواجبة إلى زوجته عند جمهور الفقهاء",["يجوز دائمًا","يجب عليه ذلك","لا يجوز إعطاء الزكاة لأي امرأة"],"Can a husband give his obligatory Zakat to his wife?","The majority of jurists do not permit this",["It is always permissible","He is required to do so","Zakat cannot be given to any woman"]),
q("هل يجوز إعطاء الزوجة زكاتها لزوجها الفقير؟","يجوز عند جمهور من أهل العلم إذا استحقها",["لا يجوز مطلقًا","يجب عليها إعطاؤها لزوجها","يجوز ولو كان غنيًا"],"Can a wife give her Zakat to her poor husband?","Many scholars permit it if he is eligible",["It is absolutely forbidden","She must give it to her husband","It is allowed even if he is wealthy"]),
q("ما حكم تأخير الزكاة بعد وجوبها دون عذر؟","لا يجوز التأخير دون عذر شرعي",["مستحب دائمًا","واجب التأخير","لا علاقة للوقت بالزكاة"],"What is the ruling on delaying Zakat after it becomes due without a valid excuse?","It is not permissible to delay it without a valid Islamic excuse",["It is always recommended","Delaying it is obligatory","Timing is irrelevant to Zakat"]),
q("هل يجوز تعجيل الزكاة قبل تمام الحول؟","يجوز تعجيلها عند كثير من الفقهاء مع تحقق شروطها",["لا يجوز في أي حال","يجب تعجيلها دائمًا","لا تجوز إلا بعد عشر سنوات"],"Can Zakat be paid in advance before the Hawl is complete?","Many jurists permit advance payment when its conditions are met",["It is never allowed","It must always be paid early","It is only allowed after ten years"]),
q("ما حكم منع الزكاة مع الإقرار بوجوبها؟","كبيرة عظيمة من كبائر الذنوب",["أمر مباح","عمل مستحب","لا إثم فيه"],"What is the ruling on withholding Zakat while acknowledging its obligation?","It is a major sin",["It is permissible","It is recommended","It carries no sin"]),
q("ما أثر الزكاة في المجتمع؟","تحقيق التكافل وتقليل الفقر",["زيادة التفاوت دون علاج","منع التعاون","إضعاف الروابط الاجتماعية"],"What is the social impact of Zakat?","Promoting solidarity and reducing poverty",["Increasing inequality without remedy","Preventing cooperation","Weakening social bonds"]),
q("ما الفرق بين الزكاة والصدقة التطوعية؟","الزكاة واجبة بشروط ومقادير ومصارف محددة والصدقة التطوعية غير واجبة",["لا فرق بينهما مطلقًا","الصدقة واجبة والزكاة اختيارية","الزكاة لا تصرف للمحتاجين"],"What is the difference between obligatory Zakat and voluntary charity?","Zakat is obligatory with specified conditions, amounts, and recipients, while voluntary charity is not obligatory",["There is absolutely no difference","Voluntary charity is obligatory and Zakat is optional","Zakat is not given to those in need"]),
q("هل تجب الزكاة في المال الموقوف وقفًا خيريًا عامًا؟","لا تجب عادة في عين الوقف الخيري العام وفق التفصيل الفقهي",["تجب فيه دائمًا بنسبة ١٠٪","تجب كل شهر","تجب على كل منتفع به"],"Is Zakat generally due on property dedicated as a public charitable endowment?","Generally, Zakat is not due on the charitable endowment itself, subject to detailed rulings",["It is always due at 10%","It is due every month","It is due on every beneficiary"]),
q("ما حكم زكاة الدين الذي للإنسان عند غيره؟","فيه تفصيل بحسب كونه مرجو السداد أو غير مرجو",["لا زكاة في أي دين مطلقًا","تجب فيه الزكاة يوم إقراضه فقط","يسقط الدين من ملك صاحبه دائمًا"],"What is the ruling on Zakat for money owed to a person by someone else?","It depends on whether repayment is expected or unlikely",["No debt is ever subject to Zakat","It is due only on the day the loan is given","The debt always ceases to belong to its owner"]),
q("هل تجب الزكاة في المال الذي أعده صاحبه للسكنى؟","لا تجب الزكاة في عين المسكن المعد للاستعمال الشخصي",["تجب فيه ٢٫٥٪ كل شهر","تجب فيه الزكاة بمجرد السكن","يجب بيعه لإخراج الزكاة"],"Is Zakat due on a house kept for personal residence?","Zakat is not due on the house itself when kept for personal use",["2.5% is due every month","Zakat is due simply because it is occupied","It must be sold to pay Zakat"]),
q("هل تجب الزكاة في السيارة المستعملة للاستعمال الشخصي؟","لا تجب في عينها ما دامت للاستعمال الشخصي",["تجب فيها الزكاة كل عام","تجب فيها زكاة الزروع","يجب إخراج ربع قيمتها"],"Is Zakat due on a car used for personal purposes?","Zakat is not due on the car itself while it is for personal use",["Zakat is due on it every year","Crop Zakat is due on it","One quarter of its value must be paid"]),
q("ما حكم المال المعد للبيع والشراء بقصد التجارة؟","يدخل في عروض التجارة إذا تحققت شروط الزكاة",["يعد من الممتلكات الشخصية دائمًا","لا زكاة فيه مطلقًا","يعد من الزروع"],"What is the ruling on wealth held for buying and selling for trade?","It is considered trade goods when Zakat conditions are met",["It is always personal property","It is never subject to Zakat","It is considered crops"]),
q("ما الواجب على من اكتشف أنه أخرج زكاة أقل من المقدار الواجب؟","إخراج ما بقي من الزكاة الواجبة",["ترك النقص دون تصحيح","إعادة جميع أمواله","إخراج صدقة تطوعية بدلًا منها"],"What should someone do if they discover they paid less than the required Zakat?","Pay the remaining amount due",["Leave the shortfall uncorrected","Donate all their wealth again","Replace it with voluntary charity"]),
q("ما حكم إعطاء الزكاة لشخص يملك كفايته من المال؟","لا يعطى من سهم الفقراء والمساكين إذا لم يكن مستحقًا",["يعطى دائمًا","يجب إعطاؤه أكثر من غيره","يعطى لمجرد القرابة"],"Can someone who already has sufficient wealth receive Zakat as a poor or needy person?","Not under the poor and needy categories if they are not eligible",["They must always receive it","They must receive more than others","They receive it simply because of kinship"]),
q("ما الواجب على المسلم عند إخراج الزكاة؟","إخراجها بنية الزكاة وصرفها إلى مستحقيها",["إخراجها رياءً أمام الناس","صرفها في أي غرض شخصي","تأخيرها دون سبب"],"What should a Muslim do when paying Zakat?","Intend it as Zakat and give it to eligible recipients",["Give it for public display","Spend it on any personal purpose","Delay it without reason"])
 ],
  hajj: [
q("ما حكم الحج في الإسلام؟","فرض مرة واحدة في العمر على المسلم المستطيع",["مستحب كل عام","فرض كل شهر","مباح دون فضل"],"What is the ruling on Hajj in Islam?","Obligatory once in a lifetime for a capable Muslim",["Recommended every year","Obligatory every month","Merely permissible"]),
q("ما الدليل على وجوب الحج؟","قول الله تعالى: ولله على الناس حج البيت من استطاع إليه سبيلا",["قول الله تعالى: وأقيموا الصلاة","قول الله تعالى: كتب عليكم الصيام","قول الله تعالى: وآتوا الزكاة"],"What is the evidence for the obligation of Hajj?","Allah's saying: Pilgrimage to the House is a duty owed to Allah by those who can afford the journey",["Establish prayer","Fasting has been prescribed for you","Give Zakat"]),
q("ما الركن الخامس من أركان الإسلام؟","حج البيت لمن استطاع إليه سبيلا",["الصلاة","الصيام","الزكاة"],"What is the fifth pillar of Islam?","Pilgrimage to the House for whoever is able",["Prayer","Fasting","Zakat"]),
q("ما المقصود بالاستطاعة في الحج؟","القدرة البدنية والمالية وأمن الطريق",["امتلاك منزل فقط","القدرة على المشي دون مال","السفر دون استعداد"],"What does ability mean in the context of Hajj?","Physical and financial ability and a safe route",["Owning a house only","Being able to walk without money","Traveling without preparation"]),
q("أين يؤدي المسلم مناسك الحج؟","في مكة والمشاعر المقدسة",["في المدينة فقط","في القدس فقط","في أي مسجد"],"Where does a Muslim perform the rites of Hajj?","In Makkah and the sacred sites",["In Madinah only","In Jerusalem only","In any mosque"]),
q("ما المقصود بالإحرام؟","نية الدخول في النسك",["ارتداء ملابس بيضاء فقط","الطواف حول الكعبة","السعي بين الصفا والمروة"],"What is Ihram?","The intention to enter the pilgrimage ritual",["Wearing white clothes only","Circling the Kaaba","Walking between Safa and Marwah"]),
q("ما المواقيت المكانية؟","أماكن حددها الشرع للإحرام منها أو بمحاذاتها",["أماكن المبيت في منى","أبواب المسجد الحرام","مواقع رمي الجمرات"],"What are the spatial Miqat boundaries?","Places designated by Islamic law for entering Ihram from or when passing in alignment with them",["Overnight places in Mina","Gates of the Sacred Mosque","Locations of the Jamarat"]),
q("ماذا يفعل من مر بالميقات وهو يريد الحج أو العمرة؟","يحرم من الميقات أو مما يحاذيه",["يتجاوزه دون إحرام","ينتظر حتى يصل إلى عرفات","يبدأ بالطواف أولًا"],"What should someone do when passing the Miqat intending Hajj or Umrah?","Enter Ihram at the Miqat or its aligned point",["Pass it without Ihram","Wait until reaching Arafat","Begin with Tawaf first"]),
q("ما أشهر أنواع النسك في الحج؟","الإفراد والقران والتمتع",["الصلاة والصيام والزكاة","الطواف والسعي والرمي","الفرض والنفل والوتر"],"What are the main types of Hajj?","Ifrad, Qiran, and Tamattu",["Prayer, fasting, and Zakat","Tawaf, Sa'i, and stoning","Obligatory, voluntary, and Witr"]),
q("ما المقصود بحج الإفراد؟","الإحرام بالحج وحده",["الإحرام بالعمرة وحدها","الإحرام بالحج والعمرة معًا","أداء العمرة بعد العيد"],"What is Hajj Ifrad?","Entering Ihram for Hajj alone",["Entering Ihram for Umrah alone","Entering Ihram for Hajj and Umrah together","Performing Umrah after Eid"]),
q("ما المقصود بحج القران؟","الإحرام بالحج والعمرة معًا",["الإحرام بالحج وحده","الإحرام بالعمرة وحدها","أداء حجتين في عام واحد"],"What is Hajj Qiran?","Entering Ihram for Hajj and Umrah together",["Entering Ihram for Hajj alone","Entering Ihram for Umrah alone","Performing two Hajj pilgrimages in one year"]),
q("ما المقصود بحج التمتع؟","أداء العمرة في أشهر الحج ثم التحلل ثم الإحرام بالحج في العام نفسه",["أداء الحج دون عمرة","أداء العمرة بعد الحج","الإحرام بالحج والعمرة معًا دون تحلل"],"What is Hajj Tamattu?","Performing Umrah during the Hajj months, exiting Ihram, then entering Ihram for Hajj in the same year",["Performing Hajj without Umrah","Performing Umrah after Hajj","Entering Ihram for Hajj and Umrah together without exiting Ihram"]),
q("ما أول عمل يؤديه الحاج بعد الإحرام عند وصوله إلى مكة؟","الطواف وفق نوع نسكه",["رمي الجمرات","الوقوف بعرفة","المبيت بمزدلفة"],"What is the first act a pilgrim performs upon reaching Makkah after entering Ihram?","Tawaf, according to the type of pilgrimage",["Stoning the Jamarat","Standing at Arafat","Staying overnight in Muzdalifah"]),
q("ما المقصود بالطواف؟","الدوران حول الكعبة سبعة أشواط",["السعي بين الصفا والمروة","الوقوف بعرفة","رمي الجمار"],"What is Tawaf?","Circling the Kaaba seven times",["Walking between Safa and Marwah","Standing at Arafat","Stoning the pillars"]),
q("من أين يبدأ الطواف؟","من الحجر الأسود",["من باب الكعبة","من مقام إبراهيم","من الصفا"],"Where does Tawaf begin?","At the Black Stone",["At the door of the Kaaba","At Maqam Ibrahim","At Safa"]),
q("كم عدد أشواط الطواف؟","سبعة أشواط",["خمسة أشواط","ستة أشواط","ثمانية أشواط"],"How many circuits are there in Tawaf?","Seven circuits",["Five circuits","Six circuits","Eight circuits"]),
q("ما المقصود بالسعي؟","المشي بين الصفا والمروة سبعة أشواط",["الطواف حول الكعبة","الوقوف في منى","رمي الجمرات"],"What is Sa'i?","Walking between Safa and Marwah seven times",["Circling the Kaaba","Standing in Mina","Stoning the Jamarat"]),
q("بأي جبل يبدأ السعي؟","الصفا",["المروة","عرفات","أحد"],"At which hill does Sa'i begin?","Safa",["Marwah","Arafat","Uhud"]),
q("كم عدد أشواط السعي؟","سبعة أشواط",["ثلاثة أشواط","خمسة أشواط","تسعة أشواط"],"How many rounds are there in Sa'i?","Seven rounds",["Three rounds","Five rounds","Nine rounds"]),
q("ما يوم عرفة؟","اليوم التاسع من ذي الحجة",["اليوم الثامن من ذي الحجة","اليوم العاشر من ذي الحجة","اليوم الثاني عشر من ذي الحجة"],"When is the Day of Arafah?","The ninth day of Dhul-Hijjah",["The eighth day of Dhul-Hijjah","The tenth day of Dhul-Hijjah","The twelfth day of Dhul-Hijjah"]),
q("ما الركن الأعظم من أركان الحج؟","الوقوف بعرفة",["رمي الجمرات","المبيت بمنى","طواف الوداع"],"What is the greatest pillar of Hajj?","Standing at Arafat",["Stoning the Jamarat","Staying overnight in Mina","Farewell Tawaf"]),
q("متى يبدأ وقت الوقوف بعرفة؟","من زوال يوم التاسع من ذي الحجة إلى فجر يوم النحر عند جمهور الفقهاء",["من فجر يوم الثامن فقط","بعد غروب يوم العاشر","في يوم العيد فقط"],"When does the time for standing at Arafat begin?","From the noon of the ninth of Dhul-Hijjah until dawn of the Day of Sacrifice according to the majority of jurists",["Only from dawn on the eighth","After sunset on the tenth","Only on Eid day"]),
q("أين يبيت الحجاج ليلة مزدلفة؟","في مزدلفة بعد الإفاضة من عرفات",["في مكة","في المدينة","في المسجد النبوي"],"Where do pilgrims spend the night of Muzdalifah?","In Muzdalifah after departing from Arafat",["In Makkah","In Madinah","In the Prophet's Mosque"]),
q("ما العمل الذي يؤديه الحاج في منى يوم النحر؟","رمي جمرة العقبة وأعمال يوم النحر الأخرى",["الوقوف بعرفة","السعي بين الصفا والمروة فقط","طواف الوداع"],"What does the pilgrim do in Mina on the Day of Sacrifice?","Stone Jamarat al-Aqabah and perform the other rites of the Day of Sacrifice",["Stand at Arafat","Perform only Sa'i between Safa and Marwah","Perform Farewell Tawaf"]),
q("ما المقصود بأيام التشريق؟","الأيام الحادي عشر والثاني عشر والثالث عشر من ذي الحجة",["الأيام الأولى من رمضان","الأيام الثمانية والتاسعة والعاشرة من ذي الحجة","الأيام الأخيرة من محرم"],"What are the Days of Tashreeq?","The eleventh, twelfth, and thirteenth days of Dhul-Hijjah",["The first days of Ramadan","The eighth, ninth, and tenth days of Dhul-Hijjah","The last days of Muharram"]),
 q("ما حكم رمي الجمرات في أيام التشريق؟","من واجبات الحج عند جمهور الفقهاء",["من أركان الصلاة","عمل تطوعي لا علاقة له بالحج","واجب في العمرة"],"What is the ruling on stoning the Jamarat during the Days of Tashreeq?","A duty of Hajj according to the majority of jurists",["A pillar of prayer","A voluntary act unrelated to Hajj","An obligation in Umrah"]),
q("كم عدد الجمرات التي يرميها الحاج في أيام التشريق؟","ثلاث جمرات كل يوم",["جمرة واحدة","جمرتان","أربع جمرات"],"How many Jamarat does a pilgrim stone during the Days of Tashreeq?","Three Jamarat each day",["One Jamrah","Two Jamarat","Four Jamarat"]),
q("كم عدد الحصى التي يرمي بها الحاج كل جمرة في أيام التشريق؟","سبع حصيات",["ثلاث حصيات","خمس حصيات","عشر حصيات"],"How many pebbles are thrown at each Jamrah during the Days of Tashreeq?","Seven pebbles",["Three pebbles","Five pebbles","Ten pebbles"]),
q("ما المقصود بالتحلل من الإحرام؟","الخروج من محظورات الإحرام بعد أداء ما يوجب التحلل",["الدخول في الإحرام","بدء الطواف","الوقوف بعرفة"],"What does exiting Ihram mean?","Becoming free from Ihram restrictions after performing the acts required for release",["Entering Ihram","Beginning Tawaf","Standing at Arafat"]),
q("ما المقصود بالحلق أو التقصير؟","إزالة شعر الرأس بالحلق أو أخذ شيء منه بالتقصير",["غسل الرأس فقط","تمشيط الشعر","تغطية الرأس"],"What do shaving and trimming mean in Hajj?","Shaving the head or shortening some of its hair",["Washing the head only","Combing the hair","Covering the head"]),
q("ما الهدي في الحج؟","ما يذبح من الأنعام تقربًا إلى الله في مواضع وأحوال مخصوصة",["هدية تقدم للحجاج","طعام يؤكل في السفر فقط","صدقة بالملابس"],"What is Hady in Hajj?","An animal from livestock sacrificed as an act of worship in specified circumstances and places",["A gift given to pilgrims","Food eaten only while traveling","Charity in the form of clothes"]),
q("على من يجب هدي التمتع والقران؟","على من أدى النسكين بهذه الصفة ولم يكن من حاضري المسجد الحرام وفق الأحكام",["على كل حاج بلا استثناء","على المعتمر وحده","على أهل مكة جميعًا"],"Who is required to offer the Hady for Tamattu and Qiran?","Those performing these forms of pilgrimage who are not residents of the Sacred Mosque area, according to the rulings",["Every pilgrim without exception","Only those performing Umrah","All residents of Makkah"]),
q("ما حكم صيام من لم يجد هدي التمتع؟","يصوم ثلاثة أيام في الحج وسبعة إذا رجع إلى أهله",["يصوم عشرة أيام متتابعة قبل الحج","لا يصوم مطلقًا","يصوم يوم عرفة فقط"],"What should someone do if they cannot afford the Hady for Tamattu?","Fast three days during Hajj and seven after returning home",["Fast ten consecutive days before Hajj","Never fast","Fast only on the Day of Arafah"]),
q("ما المقصود بطواف الإفاضة؟","طواف يؤديه الحاج بعد الوقوف بعرفة في أيام النحر",["طواف تطوعي قبل الإحرام","طواف خاص بالعمرة فقط","طواف الوداع"],"What is Tawaf al-Ifadah?","A Tawaf performed after standing at Arafat during the Days of Sacrifice",["A voluntary Tawaf before Ihram","A Tawaf exclusive to Umrah","Farewell Tawaf"]),
q("ما المقصود بطواف الوداع؟","الطواف الذي يكون عند مغادرة مكة بعد الحج",["الطواف عند دخول مكة","طواف العمرة","الطواف يوم عرفة"],"What is Farewell Tawaf?","The Tawaf performed when leaving Makkah after Hajj",["Tawaf upon entering Makkah","Umrah Tawaf","Tawaf on the Day of Arafah"]),
q("من يُعفى من طواف الوداع؟","الحائض والنفساء",["كل الحجاج","المقيمون في مكة فقط","من أدى السعي"],"Who is exempt from Farewell Tawaf?","Women experiencing menstruation or postnatal bleeding",["All pilgrims","Only residents of Makkah","Those who performed Sa'i"]),
q("ما المقصود بمحظورات الإحرام؟","أمور يمنع المحرم من فعلها أثناء إحرامه",["أعمال الحج الواجبة","سنن الطواف","أدعية السفر"],"What are the prohibitions of Ihram?","Acts that a person in Ihram is forbidden from doing",["Obligatory Hajj rites","Sunnah acts of Tawaf","Travel supplications"]),
q("أي مما يأتي من محظورات الإحرام المشتركة بين الرجال والنساء؟","استعمال الطيب وقص الأظافر وإزالة الشعر عمدًا",["التلبية","الدعاء","ذكر الله"],"Which of the following is an Ihram prohibition shared by men and women?","Using perfume, cutting nails, and deliberately removing hair",["Reciting the Talbiyah","Supplication","Remembering Allah"]),
q("ما حكم تغطية الرجل رأسه بغطاء ملاصق معتاد أثناء الإحرام؟","من محظورات الإحرام",["واجب من واجبات الحج","مستحب دائمًا","لا علاقة له بالإحرام"],"What is the ruling on a man covering his head with an ordinary fitted covering during Ihram?","It is one of the prohibitions of Ihram",["An obligatory Hajj duty","Always recommended","Unrelated to Ihram"]),
q("ما حكم لبس المرأة النقاب والقفازين أثناء الإحرام؟","تتجنب لبسهما على الهيئة المعتادة أثناء الإحرام",["يجب عليها لبسهما","يحرم عليها ستر وجهها مطلقًا","لا توجد أحكام خاصة بهما"],"What is the ruling on a woman wearing a niqab and gloves during Ihram?","She avoids wearing them in their usual form during Ihram",["She must wear them","She is absolutely forbidden from covering her face","There are no specific rulings about them"]),
q("ما التلبية المشروعة في الحج والعمرة؟","لبيك اللهم لبيك لبيك لا شريك لك لبيك إن الحمد والنعمة لك والملك لا شريك لك",["سبحان الله وبحمده فقط","الله أكبر كبيرًا فقط","أستغفر الله العظيم فقط"],"What is the prescribed Talbiyah for Hajj and Umrah?","Here I am, O Allah, here I am. You have no partner. Here I am. Surely all praise, blessings, and sovereignty belong to You. You have no partner",["Glory and praise be to Allah only","Allah is the Greatest only","I seek forgiveness from Allah only"]),
q("ما حكم العمرة في الإسلام؟","واجبة عند الشافعية والحنابلة، وسنة مؤكدة عند الحنفية والمالكية",["محرمة","لا أصل لها في الإسلام","واجبة كل شهر"],"What is the ruling on Umrah in Islam?","Obligatory according to the Shafi'i and Hanbali schools, and a confirmed Sunnah according to the Hanafi and Maliki schools",["Forbidden","It has no basis in Islam","Obligatory every month"]),
q("ما الفرق بين الحج والعمرة؟","الحج له وقت مخصوص ويشتمل على الوقوف بعرفة، أما العمرة فلا وقوف فيها بعرفة",["لا فرق بينهما مطلقًا","العمرة أطول من الحج دائمًا","الحج لا يحتاج إلى إحرام"],"What is the difference between Hajj and Umrah?","Hajj has a specific season and includes standing at Arafat, while Umrah does not include standing there",["There is absolutely no difference","Umrah is always longer than Hajj","Hajj does not require Ihram"]),
q("هل للعمرة وقت محدد من السنة؟","يجوز أداؤها طوال العام",["لا تؤدى إلا في رمضان","لا تؤدى إلا في ذي الحجة","لا تؤدى إلا يوم عرفة"],"Is Umrah restricted to a specific time of the year?","It may be performed throughout the year",["Only in Ramadan","Only in Dhul-Hijjah","Only on the Day of Arafah"]),
q("ما أركان العمرة عند جمهور الفقهاء؟","الإحرام والطواف والسعي",["الوقوف بعرفة والمبيت بمنى","رمي الجمرات وطواف الوداع","الصلاة والصيام والزكاة"],"What are the pillars of Umrah according to the majority of jurists?","Ihram, Tawaf, and Sa'i",["Standing at Arafat and staying overnight in Mina","Stoning the Jamarat and Farewell Tawaf","Prayer, fasting, and Zakat"]),
q("ماذا يفعل المعتمر بعد إتمام السعي؟","يحلق أو يقصر شعره ويتحلل من إحرامه",["يذهب إلى عرفات","يرمي الجمرات","يبيت في مزدلفة"],"What does a person performing Umrah do after completing Sa'i?","Shaves or trims the hair and exits Ihram",["Goes to Arafat","Stones the Jamarat","Spends the night in Muzdalifah"]),
q("ما حكم من نسي واجبًا من واجبات الحج؟","قد يلزمه دم بحسب نوع الواجب وتفاصيل الحكم",["يبطل حجه دائمًا","لا يترتب على ذلك أي حكم","يلزمه إعادة الحج فورًا في كل الأحوال"],"What is the ruling on someone who forgets a duty of Hajj?","A sacrificial compensation may be required depending on the duty and its ruling",["Their Hajj is always invalid","There are no consequences","They must immediately repeat Hajj in every case"]),
q("ما حكم من ترك ركنًا من أركان الحج ولم يأت به؟","لا يتم حجه حتى يأتي بالركن وفق أحكامه",["يجبره بصدقة بسيطة دائمًا","يصح حجه دون أي إجراء","يستبدله برمي الجمرات"],"What is the ruling on someone who leaves a pillar of Hajj and does not perform it?","Their Hajj is not complete until they perform that pillar according to its rulings",["A small charity always compensates for it","Their Hajj remains valid without any action","They replace it with stoning the Jamarat"]),
q("ما فضل الحج المبرور؟","ليس له جزاء إلا الجنة",["زيادة المال فقط","الشهرة بين الناس","الاستغناء عن جميع العبادات"],"What is the reward of an accepted Hajj?","Its reward is nothing less than Paradise",["An increase in wealth only","Fame among people","Being exempt from all other acts of worship"]),
q("ما الواجب على الحاج تجاه أخلاقه أثناء أداء المناسك؟","الابتعاد عن الرفث والفسوق والجدال بغير حق",["إيذاء الآخرين","رفع الصوت بالخصام","التزاحم وإلحاق الضرر بالناس"],"What behavior should a pilgrim maintain during Hajj?","Avoiding obscene speech, sinful conduct, and wrongful disputes",["Harming others","Arguing loudly","Crowding and causing harm to people"])
 ],
  transactions: [
q("ما المقصود بالمعاملات المالية في الفقه الإسلامي؟","الأحكام المنظمة لتبادل الأموال والمنافع بين الناس",["أحكام الصلاة فقط","أحكام الصيام فقط","أحكام الطهارة فقط"],"What are financial transactions in Islamic jurisprudence?","Rulings governing the exchange of wealth and benefits between people",["Rules of prayer only","Rules of fasting only","Rules of purification only"]),
q("ما الأصل في المعاملات المالية؟","الإباحة ما لم يرد دليل على التحريم",["التحريم في جميع الصور","الكراهة دائمًا","الوجوب في كل معاملة"],"What is the basic principle regarding financial transactions?","Permissibility unless there is evidence of prohibition",["Prohibition in every case","Disliked in all cases","Obligatory in every transaction"]),
q("ما حكم البيع والشراء في الإسلام؟","مباحان إذا التزما الضوابط الشرعية",["محرمان مطلقًا","مكروهان دائمًا","مباحان ولو تضمنا الغش"],"What is the ruling on buying and selling in Islam?","Permissible when they follow Islamic guidelines",["Absolutely forbidden","Always disliked","Permissible even when they involve fraud"]),
q("ما الدليل على إباحة البيع؟","قول الله تعالى: وأحل الله البيع وحرم الربا",["قول الله تعالى: ولا تقربوا الصلاة","قول الله تعالى: كتب عليكم الصيام","قول الله تعالى: قل هو الله أحد"],"What is the evidence for the permissibility of trade?","Allah says: Allah has permitted trade and forbidden usury",["Do not approach prayer","Fasting has been prescribed for you","Say: He is Allah, the One"]),
q("ما المقصود بالتراضي في البيع؟","قبول كل من البائع والمشتري للمعاملة دون إكراه",["إجبار المشتري على الشراء","إخفاء العيوب عن المشتري","تغيير السعر بعد الاتفاق دون علم الطرف الآخر"],"What does mutual consent mean in a sale?","Both seller and buyer willingly accept the transaction without coercion",["Forcing the buyer to purchase","Hiding defects from the buyer","Changing the price after agreement without informing the other party"]),
q("ما حكم الغش في البيع؟","محرم",["مباح إذا زاد الربح","مستحب","واجب"],"What is the ruling on cheating in trade?","Forbidden",["Permissible if profit increases","Recommended","Obligatory"]),
q("ما الواجب على البائع إذا علم بعيب في السلعة؟","بيان العيب للمشتري",["إخفاء العيب","إنكار وجوده","زيادة السعر بسبب العيب"],"What must a seller do if they know of a defect in an item?","Disclose the defect to the buyer",["Hide the defect","Deny that it exists","Increase the price because of the defect"]),
q("ما المقصود بالربا؟","زيادة محرمة في معاملات مخصوصة وفق أحكام الشرع",["كل ربح في التجارة","الهبة بين الأقارب","البيع بسعر معلوم"],"What is Riba?","A prohibited increase in certain transactions according to Islamic law",["Every business profit","A gift between relatives","Selling at a known price"]),
q("ما حكم الربا في الإسلام؟","محرم",["مباح عند كثرة المال","مستحب","واجب"],"What is the ruling on Riba in Islam?","Forbidden",["Permissible when wealth is abundant","Recommended","Obligatory"]),
q("ما الفرق بين الربح التجاري والربا؟","الربح ينتج عن بيع أو نشاط مباح، والربا زيادة محرمة في معاملة ربوية",["لا فرق بينهما","كل ربح تجاري ربا","الربا هو كل بيع ناجح"],"What is the difference between trade profit and Riba?","Trade profit comes from permissible commerce, while Riba is a prohibited increase in a usurious transaction",["There is no difference","All trade profit is Riba","Riba means every successful sale"]),
q("ما المقصود بربا الديون؟","زيادة مشروطة على أصل الدين مقابل التأخير أو الأجل",["إسقاط الدين عن المدين","إقراض المال دون زيادة","التصدق بالدين"],"What is debt-based Riba?","A stipulated increase on the principal debt in exchange for delay or an extended term",["Forgiving the debtor's debt","Lending money without increase","Giving the debt as charity"]),
q("ما حكم اشتراط زيادة عند إقراض المال؟","محرم إذا كانت الزيادة مشروطة للمقرض",["مباح دائمًا","مستحب للمقرض","واجب على المقترض"],"What is the ruling on stipulating an increase when lending money?","Forbidden when the increase is stipulated for the lender",["Always permissible","Recommended for the lender","Obligatory for the borrower"]),
q("ما المقصود بالغرر في المعاملات؟","الجهالة أو المخاطرة الفاحشة التي تؤثر في العقد",["الوضوح في الثمن","تحديد السلعة بدقة","الصدق في البيع"],"What is Gharar in transactions?","Excessive uncertainty or risk that affects the contract",["Clarity of the price","Precise identification of the item","Honesty in trade"]),
q("ما حكم بيع شيء مجهول جهالة فاحشة؟","لا يجوز لما فيه من الغرر",["يجوز دائمًا","واجب","مستحب"],"What is the ruling on selling something with serious unknown details?","It is not permissible because of excessive uncertainty",["Always permissible","Obligatory","Recommended"]),
q("ما المقصود بالاحتكار المحرم؟","حبس السلع التي يحتاج إليها الناس للإضرار بهم ورفع الأسعار",["تخزين الطعام لحاجة الأسرة","شراء السلع للاستخدام الشخصي","تنظيم المخزون دون إضرار بالناس"],"What is prohibited hoarding?","Withholding goods that people need in order to harm them and raise prices",["Storing food for one's family","Buying goods for personal use","Managing stock without harming people"]),
q("ما حكم الاحتكار الذي يضر بالناس؟","محرم",["مباح مطلقًا","مستحب","واجب"],"What is the ruling on hoarding that harms people?","Forbidden",["Absolutely permissible","Recommended","Obligatory"]),
q("ما المقصود بالنجش في البيع؟","زيادة ثمن السلعة ممن لا يريد شراءها لخداع المشتري",["خفض السعر لمساعدة المشتري","بيع السلعة بسعرها الحقيقي","إعطاء المشتري هدية"],"What is Najsh in trade?","Raising an item's price by someone who does not intend to buy it, in order to deceive the buyer",["Lowering the price to help the buyer","Selling an item at its true price","Giving the buyer a gift"]),
q("ما حكم بيع الإنسان على بيع أخيه؟","منهي عنه شرعًا في الأحوال التي ورد فيها النهي",["مستحب دائمًا","واجب على كل بائع","لا علاقة له بالأخلاق"],"What is the ruling on making an offer over another person's sale?","It is prohibited in the circumstances covered by the Islamic prohibition",["Always recommended","Obligatory for every seller","Unrelated to ethics"]),
q("ما المقصود بخيار المجلس؟","حق المتبايعين في فسخ البيع ما داما في مجلس العقد قبل التفرق عند من يقول به",["حق البائع وحده في زيادة السعر","حق المشتري في أخذ السلعة مجانًا","إلغاء جميع العقود"],"What is Khiyar al-Majlis?","The right of both parties to cancel a sale while they remain in the contract session before separating, according to those who recognize it",["The seller's right alone to increase the price","The buyer's right to take the item for free","Canceling all contracts"]),
q("ما المقصود بخيار العيب؟","حق المشتري في رد السلعة أو المطالبة بحقه إذا ظهر بها عيب معتبر",["حق البائع في إخفاء العيب","حق المشتري في تغيير السلعة بلا سبب","إلغاء الثمن في كل بيع"],"What is the option of defect?","The buyer's right to return an item or seek an appropriate remedy when a legally relevant defect appears",["The seller's right to hide a defect","The buyer's right to change an item without reason","Canceling the price in every sale"]),
q("ما المقصود بالبيع بالتقسيط؟","بيع السلعة بثمن يدفع على أقساط معلومة",["بيع السلعة دون ثمن","إعطاء السلعة هبة","تأجير السلعة فقط"],"What is installment selling?","Selling an item for a price paid in known installments",["Selling an item without a price","Giving the item as a gift","Only renting the item"]),
q("ما حكم البيع بالتقسيط بثمن معلوم ومتفق عليه؟","جائز إذا استوفى شروط البيع الشرعية",["محرم في كل الأحوال","باطل دائمًا","ربا لمجرد تأجيل الثمن"],"What is the ruling on installment sales with a known and agreed price?","Permissible when the Islamic conditions of sale are fulfilled",["Forbidden in every case","Always invalid","Riba merely because payment is deferred"]),
q("ما المقصود بالسَّلَم؟","بيع موصوف في الذمة بثمن معجل وفق شروط مخصوصة",["بيع شيء مجهول دون ثمن","إعارة المال بلا مقابل","تأجير العقارات"],"What is Salam in Islamic finance?","A sale of specified goods to be delivered later, with advance payment and particular conditions",["Selling an unknown item without a price","Lending money without compensation","Renting properties"]),
q("ما المقصود بالإجارة؟","عقد على منفعة مباحة معلومة مقابل عوض معلوم",["بيع الدين بالدين","هبة المال","إعارة الشيء دون مقابل"],"What is Ijarah?","A contract for a known permissible benefit in exchange for known compensation",["Trading one debt for another","Giving money as a gift","Lending an item without compensation"]),
q("ما الواجب في عقد الإجارة؟","تحديد المنفعة والأجرة والمدة بما يرفع النزاع",["ترك الأجرة مجهولة","إخفاء مدة العقد","تغيير الأجرة دون اتفاق"],"What is required in a lease contract?","Defining the benefit, rent, and duration to prevent disputes",["Leaving the rent unknown","Hiding the contract duration","Changing the rent without agreement"]),
 q("ما المقصود بالقرض في الفقه الإسلامي؟","دفع مال لمن ينتفع به ويرد بدله",["بيع سلعة بثمن مؤجل","هبة لا ترد","إجارة منزل"],"What is a loan in Islamic jurisprudence?","Giving wealth to someone to benefit from it and return its equivalent",["Selling goods for deferred payment","A gift that is never returned","Renting a house"]),
q("ما حكم القرض الحسن؟","مشروع ومستحب لما فيه من الإحسان",["محرم مطلقًا","مكروه دائمًا","واجب في كل الأحوال"],"What is the ruling on an interest-free benevolent loan?","Permissible and recommended because it involves kindness",["Absolutely forbidden","Always disliked","Obligatory in every situation"]),
q("ما المقصود بالرهن؟","جعل مال وثيقة بدين يمكن استيفاؤه منه عند تعذر السداد",["بيع المال دون ثمن","إسقاط الدين","إعطاء هبة للمقرض"],"What is a pledge or mortgage in Islamic jurisprudence?","Making property security for a debt that may be recovered from it if repayment fails",["Selling property without a price","Canceling a debt","Giving a gift to the lender"]),
q("ما المقصود بالكفالة؟","ضم ذمة الكفيل إلى ذمة المدين في المطالبة بالحق",["إعفاء المدين من الدين","بيع مال المدين","إسقاط حق الدائن"],"What is Kafalah (guarantee)?","Joining the guarantor's liability to that of the debtor regarding the claim",["Exempting the debtor from the debt","Selling the debtor's property","Canceling the creditor's right"]),
q("ما المقصود بالحوالة؟","نقل المطالبة بالدين من ذمة إلى ذمة وفق شروطها",["إلغاء الدين دون سداد","زيادة الدين على المدين","تحويل البيع إلى هبة"],"What is Hawalah (debt transfer)?","Transferring a debt claim from one person's liability to another according to its conditions",["Canceling a debt without repayment","Increasing the debtor's debt","Turning a sale into a gift"]),
q("ما المقصود بالشركة في الفقه؟","اشتراك اثنين أو أكثر في حق أو عمل أو مال وفق عقد مشروع",["انفراد شخص بجميع الأموال","إعطاء المال صدقة","إقراض المال بزيادة"],"What is a partnership in Islamic jurisprudence?","Two or more people sharing rights, work, or capital through a lawful contract",["One person owning all the wealth","Giving money as charity","Lending money with interest"]),
q("ما الأصل في توزيع أرباح الشركة؟","بحسب النسبة المتفق عليها في العقد",["بالتساوي دائمًا مهما كان الاتفاق","لصاحب المال وحده دائمًا","للعامل وحده دائمًا"],"How are partnership profits generally distributed?","According to the ratio agreed upon in the contract",["Always equally regardless of agreement","Always to the capital owner alone","Always to the worker alone"]),
q("ما الأصل في تحمل خسارة الشركة في شركة الأموال؟","بحسب نسبة رأس مال كل شريك",["بحسب العمر","بحسب عدد أفراد الأسرة","يتحملها الشريك الأقل ربحًا دائمًا"],"How are financial partnership losses generally shared?","According to each partner's share of the capital",["According to age","According to family size","Always by the partner with the least profit"]),
q("ما المقصود بالمضاربة؟","دفع مال من صاحب المال إلى عامل يتجر به ويكون الربح بينهما بحسب الاتفاق",["بيع سلعة بالتقسيط","قرض بزيادة مشروطة","إجارة منزل"],"What is Mudarabah?","An arrangement where an investor provides capital to a working partner who trades with it and profits are shared as agreed",["Selling goods in installments","A loan with stipulated interest","Renting a house"]),
q("من يتحمل الخسارة المالية في المضاربة عند عدم التعدي أو التقصير؟","صاحب المال، ويخسر العامل جهده",["العامل وحده في كل الأحوال","الطرفان بالتساوي دائمًا","لا يخسر أحد"],"Who bears the financial loss in Mudarabah when there is no misconduct or negligence?","The capital owner bears the financial loss, while the worker loses their effort",["The worker alone in every case","Both parties equally in every case","No one bears a loss"]),
q("ما المقصود بالوكالة؟","تفويض شخص غيره للقيام بتصرف جائز معلوم نيابة عنه",["إجبار شخص على البيع","إسقاط الحقوق","إعطاء قرض بزيادة"],"What is Wakalah (agency)?","Authorizing another person to perform a known permissible act on one's behalf",["Forcing someone to sell","Canceling rights","Giving an interest-bearing loan"]),
q("ما المقصود بالوديعة؟","مال يتركه صاحبه عند غيره لحفظه",["مال يباع بثمن مؤجل","دين واجب على الفقير","أجرة العامل"],"What is a deposit in Islamic jurisprudence?","Property entrusted to another person for safekeeping",["Property sold for deferred payment","A debt owed by a poor person","A worker's wage"]),
q("ما واجب من تسلم وديعة؟","حفظها وردها إلى صاحبها",["استعمالها دون إذن","إنكار استلامها","بيعها لنفسه"],"What is the duty of someone who receives a deposit?","To safeguard it and return it to its owner",["Use it without permission","Deny receiving it","Sell it for personal gain"]),
q("متى يضمن الأمين الوديعة؟","إذا تعدى أو فرط في حفظها",["إذا تلفت دون تعد أو تفريط","في كل الأحوال ولو حفظها","إذا تأخر صاحبها في استلامها فقط"],"When is a trustee liable for a deposited item?","When they misuse it or neglect its safekeeping",["If it is lost without misconduct or negligence","In every case even if properly safeguarded","Only when its owner delays collecting it"]),
q("ما المقصود بالغصب؟","الاستيلاء على مال الغير بغير حق",["شراء المال برضا صاحبه","استعارة المال بإذن صاحبه","إرجاع الحق إلى صاحبه"],"What is Ghasb (usurpation)?","Taking another person's property unlawfully",["Buying property with its owner's consent","Borrowing property with permission","Returning property to its owner"]),
q("ما حكم أكل أموال الناس بالباطل؟","محرم",["مباح عند الحاجة دائمًا","مستحب","واجب"],"What is the ruling on consuming people's wealth unjustly?","Forbidden",["Always permissible in need","Recommended","Obligatory"]),
q("ما المقصود بالشفعة؟","حق الشريك في طلب تملك الحصة المبيعة بشروطها الشرعية",["حق المشتري في أخذ كل أموال البائع","حق البائع في إلغاء كل بيع","إعفاء الشريك من الديون"],"What is Shuf'ah (pre-emption)?","A co-owner's right to claim a sold share under its Islamic conditions",["The buyer's right to take all the seller's wealth","The seller's right to cancel every sale","Exempting a partner from debts"]),
q("ما المقصود بالوقف؟","حبس الأصل وتسبيل المنفعة في وجه مشروع",["بيع الأصل واستهلاك ثمنه","إقراض المال بزيادة","توزيع الملكية على الورثة فورًا"],"What is Waqf (endowment)?","Retaining the asset and dedicating its benefits to a lawful purpose",["Selling the asset and spending its price","Lending money with interest","Immediately distributing ownership among heirs"]),
q("ما المقصود بالهبة؟","تمليك مال للغير في الحياة بلا عوض",["بيع المال بثمن معلوم","قرض يجب رده بزيادة","إجارة منفعة"],"What is Hiba (gift)?","Transferring ownership of property to another person during one's lifetime without compensation",["Selling property for a known price","A loan that must be repaid with an increase","Renting a benefit"]),
q("ما المقصود بالشفافية في المعاملات؟","وضوح الشروط والثمن والحقوق والالتزامات",["إخفاء المعلومات المهمة","تغيير الاتفاق بعد إتمامه","عدم توثيق أي حق"],"What does transparency in transactions mean?","Clarity about conditions, price, rights, and obligations",["Hiding important information","Changing the agreement after completion","Failing to document any rights"]),
q("ما حكم الوفاء بالعقود المشروعة؟","واجب",["مستحب فقط","مكروه","مباح تركه دون سبب"],"What is the ruling on fulfilling lawful contracts?","Obligatory",["Merely recommended","Disliked","Permissible to abandon without reason"]),
q("ما حكم المماطلة في سداد الدين مع القدرة؟","ظلم محرم",["مباح","مستحب","لا أثر له"],"What is the ruling on delaying debt repayment despite being able to pay?","Unlawful injustice",["Permissible","Recommended","It has no consequence"]),
q("ما المقصود بالإبراء من الدين؟","إسقاط الدائن حقه في المطالبة بالدين",["زيادة الدين","نقل الدين إلى شخص آخر","بيع الدين بسلعة"],"What is Ibra' (debt remission)?","The creditor waiving their right to claim the debt",["Increasing the debt","Transferring the debt to another person","Selling the debt for goods"]),
q("ما حكم الصدق في البيع والشراء؟","واجب وهو سبب للبركة",["مكروه","مباح تركه","يقتصر على البيع دون الشراء"],"What is the ruling on honesty in buying and selling?","Obligatory and a cause of blessing",["Disliked","Optional to abandon","Required only when selling, not buying"]),
q("ما الواجب عند اختلاف طرفي المعاملة في شرط أو ثمن؟","الرجوع إلى الاتفاق والبينات والأحكام الشرعية للفصل في النزاع",["أن يأخذ الأقوى المال","إلغاء جميع الحقوق","أن يغير أحدهما العقد من تلقاء نفسه"],"What should be done when parties disagree over a transaction's condition or price?","Refer to the agreement, evidence, and Islamic rulings to resolve the dispute",["The stronger party takes the money","Cancel all rights","One party changes the contract unilaterally"]),
 ],
  hadithTerminology:[
q("ما المقصود بعلم مصطلح الحديث؟","علم يُعرف به حال السند والمتن من حيث القبول والرد",["علم يختص بتفسير القرآن","علم يختص بأحكام اللغة","علم يختص بتاريخ الخلفاء"],"What is Hadith Terminology?","The science that examines chains and texts of Hadith regarding acceptance and rejection",["The science of Quran interpretation","The science of language rules","The science of caliphs' history"]),
q("ما المقصود بالسند؟","سلسلة الرواة الذين نقلوا الحديث",["نص الحديث نفسه","عنوان باب الحديث","شرح الحديث"],"What is the Isnad?","The chain of narrators who transmitted the Hadith",["The text of the Hadith itself","The chapter title","The explanation of the Hadith"]),
q("ما المقصود بالمتن؟","ألفاظ الحديث التي ينتهي إليها السند",["أسماء الرواة","سلسلة الناقلين","كتاب تخريج الحديث"],"What is the Matn?","The wording of the Hadith that follows the chain of narrators",["The narrators' names","The chain of transmitters","A Hadith reference book"]),
q("من هو الراوي؟","من ينقل الحديث ويؤديه إلى غيره",["من يكتب الشعر","من يشرح النحو","من ينسخ الكتب فقط"],"Who is a narrator?","A person who transmits and conveys Hadith to others",["A poet","A grammar commentator","Someone who only copies books"]),
q("ما المقصود بتحمل الحديث؟","تلقي الحديث عن الشيوخ بوجه معتبر",["تأليف كتاب في الحديث","شرح ألفاظ الحديث","حفظ أسماء البلدان"],"What is receiving Hadith (Tahammul)?","Receiving Hadith from teachers through a recognized method",["Writing a Hadith book","Explaining Hadith vocabulary","Memorizing place names"]),
q("ما المقصود بأداء الحديث؟","رواية الحديث وإبلاغه بعد تحمله",["قراءة التاريخ","تدوين الفقه فقط","تفسير القرآن"],"What is transmitting Hadith (Ada')?","Narrating and conveying Hadith after receiving it",["Reading history","Recording only jurisprudence","Interpreting the Quran"]),
q("ما معنى اتصال السند؟","ألا يسقط من سلسلة الإسناد راوٍ على الوجه المؤثر",["أن يكون المتن قصيرًا","أن يكون الراوي مشهورًا فقط","أن يتكرر الحديث في الكتب"],"What does continuity of the chain mean?","That no narrator is missing from the chain in a way that affects its continuity",["That the text is short","That the narrator is merely famous","That the Hadith appears in many books"]),
q("ما المقصود بانقطاع السند؟","سقوط راوٍ أو أكثر من سلسلة الإسناد",["زيادة ألفاظ المتن","اختلاف موضوع الحديث","كثرة طرق الحديث"],"What is a break in the chain?","The omission of one or more narrators from the chain",["An addition to the text","A change in the Hadith topic","Having many transmission routes"]),
q("ما معنى عدالة الراوي؟","اتصافه بالاستقامة والتقوى وما يحمله على اجتناب أسباب الفسق وخوارم المروءة",["قوة صوته","كثرة كتبه","سرعة كتابته"],"What does a narrator's integrity mean?","Being upright and pious, avoiding sin and conduct that undermines dignity",["Having a strong voice","Owning many books","Writing quickly"]),
q("ما المقصود بضبط الراوي؟","إتقانه لما يرويه حفظًا أو كتابًا",["كثرة أسفاره","جمال خطه","طول عمره"],"What is a narrator's precision (Dabt)?","Accurately preserving what they narrate, by memory or writing",["Traveling frequently","Having beautiful handwriting","Living a long life"]),
q("ما المقصود بالجرح في علم الحديث؟","وصف الراوي بما يقتضي رد روايته أو عدم الاحتجاج بها",["الثناء على الراوي","شرح غريب الحديث","جمع طرق الحديث"],"What is Jarh in Hadith science?","Describing a narrator with a flaw that affects the acceptance of their narration",["Praising a narrator","Explaining unusual Hadith words","Collecting transmission routes"]),
q("ما المقصود بالتعديل؟","الحكم للراوي بما يدل على عدالته وقبول روايته",["الحكم على المتن بالطول","حذف أسماء الرواة","تغيير ألفاظ الحديث"],"What is Ta'dil?","Judging a narrator to be upright and trustworthy",["Judging a text by its length","Removing narrators' names","Changing the Hadith wording"]),
q("ما المقصود بالشذوذ في الحديث؟","مخالفة الراوي المقبول لمن هو أولى منه",["وجود كلمة غريبة في المتن","طول السند","رواية الحديث في بلد بعيد"],"What is Shudhudh in Hadith?","When an acceptable narrator contradicts someone more reliable",["Having an unusual word in the text","Having a long chain","Narrating in a distant country"]),
q("ما المقصود بالعلة القادحة؟","سبب خفي يؤثر في صحة الحديث مع أن ظاهره السلامة",["خطأ إملائي في عنوان الكتاب","اختلاف لون المخطوط","طول متن الحديث"],"What is a hidden defect that affects a Hadith?","A subtle hidden flaw that affects authenticity although the Hadith appears sound",["A spelling mistake in a book title","A manuscript's color difference","A long Hadith text"]),
q("ما المقصود بالحديث المقبول؟","ما توفرت فيه شروط القبول بحسب نوعه",["ما اشتهر بين الناس فقط","ما كان قصير المتن","ما لم يُذكر سنده"],"What is an accepted Hadith?","A Hadith that meets the conditions of acceptance according to its category",["One merely popular among people","One with a short text","One without a chain mentioned"]),
q("ما المقصود بالحديث المردود؟","ما لم تتوفر فيه شروط القبول",["ما ورد في الصحيحين فقط","ما كان طويلًا","ما تعددت موضوعاته"],"What is a rejected Hadith?","A Hadith that does not meet the conditions of acceptance",["One found only in the two Sahih collections","One that is long","One with many topics"]),
q("ما المقصود بتخريج الحديث؟","الدلالة على مواضع روايته في مصادره مع بيان طرقه ودرجته بحسب البحث",["شرح معاني الكلمات فقط","حفظ الحديث دون سنده","ترجمة الراوي إلى لغة أخرى"],"What is Hadith Takhrij?","Identifying the sources where a Hadith is narrated, with its routes and grading as researched",["Explaining vocabulary only","Memorizing the text without its chain","Translating the narrator's biography"]),
q("ما المقصود بمتابعة الراوي؟","أن يوافق راوٍ غيره في رواية الحديث عن الشيخ نفسه أو من فوقه",["أن يشرح الراوي الحديث","أن يروي الراوي حديثًا في موضوع آخر","أن يكتب الراوي سيرة نفسه"],"What is a corroborating transmission (Mutaba'ah)?","When another narrator agrees in transmitting the Hadith from the same teacher or an earlier narrator",["When a narrator explains the Hadith","When a narrator reports an unrelated Hadith","When a narrator writes their autobiography"]),
q("ما المقصود بالشاهد في علم الحديث؟","حديث يروى عن صحابي آخر بمعنى الحديث نفسه أو قريبًا منه",["رواية الراوي عن نفسه","شرح لغوي للمتن","عنوان في كتاب الحديث"],"What is a supporting narration (Shahid)?","A Hadith narrated from another Companion with the same or a similar meaning",["A narrator reporting from themselves","A linguistic explanation of the text","A chapter title in a Hadith book"]),
q("ما المقصود بالاعتبار؟","البحث عن طرق الحديث لمعرفة المتابعات والشواهد",["الحكم على الحديث من طوله","حذف الطرق الضعيفة من الكتب","ترتيب الأحاديث حسب الحروف"],"What is I'tibar in Hadith science?","Examining the routes of a Hadith to identify corroborations and supporting narrations",["Grading a Hadith by its length","Removing weak routes from books","Arranging Hadiths alphabetically"]),
q("ما المقصود برواية الحديث بالمعنى؟","نقل معنى الحديث بلفظ آخر مع مراعاة شروط ذلك",["اختراع حديث جديد","حذف المعنى الأصلي","تغيير الحكم الشرعي"],"What is narrating Hadith by meaning?","Conveying the meaning of a Hadith using different wording, subject to its conditions",["Inventing a new Hadith","Removing the original meaning","Changing the religious ruling"]),
q("ما المقصود بالحديث المرفوع؟","ما أضيف إلى النبي صلى الله عليه وسلم من قول أو فعل أو تقرير أو صفة",["ما أضيف إلى التابعي فقط","ما أضيف إلى المصنف","ما أضيف إلى أحد اللغويين"],"What is a Marfu' Hadith?","A report attributed to the Prophet in word, action, approval, or description",["A report attributed only to a Successor","A report attributed to the compiler","A report attributed to a linguist"]),
q("ما المقصود بالحديث الموقوف؟","ما أضيف إلى الصحابي من قول أو فعل ونحوه",["ما أضيف إلى النبي فقط","ما أضيف إلى التابعي فقط","ما لا يُعرف قائله"],"What is a Mawquf report?","A report attributed to a Companion in word, action, or similar",["A report attributed only to the Prophet","A report attributed only to a Successor","A report with an unknown speaker"]),
q("ما المقصود بالحديث المقطوع؟","ما أضيف إلى التابعي أو من دونه من قول أو فعل",["ما أضيف إلى النبي صلى الله عليه وسلم","ما أضيف إلى الصحابي","ما اتصل سنده بالنبي"],"What is a Maqtu' report?","A report attributed to a Successor or someone below them in word or action",["A report attributed to the Prophet","A report attributed to a Companion","A chain connected to the Prophet"]),
q("ما فائدة معرفة طبقات الرواة؟","معرفة مراتب الرواة وأزمنتهم وإمكان اللقاء بينهم",["معرفة عدد صفحات الكتب","تحديد لغة الحديث","معرفة أسماء المدن فقط"],"Why study the generations of narrators?","To know their levels, eras, and whether they could have met",["To know the number of book pages","To identify the language of a Hadith","To know only the names of cities"]),
q("ما أهمية معرفة أسماء الرواة وكنَاهم؟","تمييز الرواة ومنع الخلط بين المتشابه من أسمائهم",["زيادة طول السند","تغيير نص الحديث","الاستغناء عن دراسة الإسناد"],"Why identify narrators' names and kunyahs?","To distinguish narrators and avoid confusing people with similar names",["To lengthen the chain","To change the Hadith text","To avoid studying the chain"])
q("ما المقصود بالحديث الصحيح لذاته؟","ما اتصل سنده بنقل العدل التام الضبط عن مثله من غير شذوذ ولا علة قادحة",["ما كان متنه قصيرًا","ما رواه راوٍ واحد فقط","ما اشتهر على الألسنة"],"What is an authentic Hadith in itself (Sahih li-Dhatih)?","A Hadith with a connected chain of fully upright and precise narrators, free from irregularity and a damaging defect",["A Hadith with a short text","One narrated by only one person","One that is widely circulated"]),
q("ما المقصود بالحديث الحسن لذاته؟","ما اتصل سنده بنقل راوٍ عدل خف ضبطه عن مثله من غير شذوذ ولا علة قادحة",["ما كان بلا سند","ما رواه راوٍ مجهول","ما خالف الروايات الأوثق"],"What is a Hasan Hadith in itself?","A Hadith with a connected chain of upright narrators whose precision is lighter than that of Sahih narrators, without irregularity or a damaging defect",["A Hadith without a chain","One narrated by an unknown narrator","One that contradicts more reliable reports"]),
q("ما المقصود بالحديث الصحيح لغيره؟","حديث حسن لذاته تقوى بطرق أخرى معتبرة",["حديث ضعيف لا شاهد له","حديث موضوع","حديث لا يُعرف سنده"],"What is Sahih li-Ghayrih?","A Hasan Hadith strengthened by other reliable routes",["A weak Hadith with no support","A fabricated Hadith","A Hadith with an unknown chain"]),
q("ما المقصود بالحديث الحسن لغيره؟","حديث ضعيف ضعفًا يسيرًا تقوى بمجموع طرقه وشواهده",["حديث شديد الضعف","حديث موضوع","حديث صحيح لا يحتاج إلى تقوية"],"What is Hasan li-Ghayrih?","A mildly weak Hadith strengthened by its combined routes and supporting narrations",["A severely weak Hadith","A fabricated Hadith","An authentic Hadith needing no support"]),
q("ما المقصود بالحديث الضعيف؟","ما فقد شرطًا أو أكثر من شروط القبول",["ما اتصل سنده وتوافرت شروط الصحة","ما رواه عدد كبير من الرواة","ما اتفق العلماء على صحته"],"What is a weak Hadith?","A Hadith that lacks one or more conditions of acceptance",["One with a connected chain meeting authenticity conditions","One narrated by many narrators","One unanimously judged authentic"]),
q("ما المقصود بالحديث الموضوع؟","الحديث المختلق المكذوب المنسوب إلى النبي صلى الله عليه وسلم",["الحديث الحسن","الحديث المرسل","الحديث الموقوف"],"What is a fabricated Hadith?","An invented false report attributed to the Prophet",["A Hasan Hadith","A Mursal Hadith","A Mawquf report"]),
q("ما المقصود بالتدليس في الرواية؟","أن يروي الراوي عمن لقيه أو عاصره ما لم يسمعه منه بصيغة تحتمل السماع",["أن يذكر الراوي اسم شيخه كاملًا","أن يروي الحديث من كتاب مشهور","أن يشرح الراوي الحديث"],"What is Tadlis in Hadith narration?","When a narrator reports from someone they met or lived in the same era without having heard that particular report directly, using ambiguous wording",["When a narrator gives the teacher's full name","When a narrator quotes a famous book","When a narrator explains a Hadith"]),
q("ما المقصود بالإرسال؟","أن يرفع التابعي الحديث إلى النبي صلى الله عليه وسلم دون ذكر الصحابي",["أن يسقط الصحابي من كل حديث","أن يروي الصحابي عن النبي مباشرة","أن يذكر الراوي جميع رجال السند"],"What is Irsal?","When a Successor attributes a Hadith directly to the Prophet without mentioning the Companion",["When a Companion is omitted from every Hadith","When a Companion narrates directly from the Prophet","When every narrator in the chain is named"]),
q("ما المقصود بالإعضال؟","سقوط راويين متواليين أو أكثر من الإسناد",["سقوط راوٍ واحد فقط","زيادة راوٍ في السند","اختلاف ألفاظ المتن"],"What is I'dal in a Hadith chain?","The omission of two or more consecutive narrators from the chain",["The omission of only one narrator","Adding a narrator to the chain","Differences in the wording of the text"]),
q("ما المقصود بالمعلق؟","ما حُذف من أول إسناده راوٍ فأكثر على التوالي",["ما حُذف من آخر المتن","ما رواه الصحابي عن تابعي","ما اتصل سنده كاملًا"],"What is a Mu'allaq Hadith?","A report in which one or more consecutive narrators are omitted from the beginning of the chain",["One with the end of its text omitted","One narrated by a Companion from a Successor","One with a fully connected chain"]),
q("ما المقصود بالمقلوب؟","ما وقع فيه إبدال راوٍ بآخر أو تقديم وتأخير في السند أو المتن",["ما زادت طرقه","ما اتصل سنده","ما اتفق رواته على لفظ واحد"],"What is a Maqlub Hadith?","A Hadith in which narrators are substituted or wording is reversed in the chain or text",["One with many routes","One with a connected chain","One whose narrators use identical wording"]),
q("ما المقصود بالمضطرب؟","ما رُوي على أوجه مختلفة متعارضة متقاربة ولا يمكن الجمع أو الترجيح بينها",["ما اتفقت رواياته","ما كان سنده قصيرًا","ما انفرد به راوٍ ثقة"],"What is a Mudtarib Hadith?","A Hadith reported in conflicting, comparable forms that cannot be reconciled or preferred",["One whose reports agree","One with a short chain","One uniquely narrated by a trustworthy narrator"]),
q("ما المقصود بالمدرج؟","ما أُدخل في الحديث ما ليس منه دون تمييز",["ما حُذف من سنده راوٍ","ما تعددت طرقه","ما اتصل سنده"],"What is a Mudraj Hadith?","A Hadith into which wording not originally part of it has been inserted without distinction",["One with a narrator omitted from its chain","One with multiple routes","One with a connected chain"]),
q("ما المقصود بالزيادة من الثقة؟","زيادة لفظ أو معنى في الرواية من راوٍ ثقة وتُدرس بحسب القرائن والمخالفة",["زيادة لا تُقبل مطلقًا","اختلاق حديث جديد","حذف جزء من السند"],"What is an addition by a trustworthy narrator?","An additional wording or meaning in a report from a reliable narrator, assessed according to evidence and possible contradiction",["An addition that is always rejected","Inventing a new Hadith","Omitting part of the chain"]),
q("ما المقصود بالتفرد في الرواية؟","انفراد راوٍ برواية حديث أو بوجه من أوجهه",["اتفاق جميع الرواة على الرواية","تعدد الأسانيد دائمًا","اختلاف أسماء الكتب"],"What does Tafarrud mean in narration?","When one narrator alone reports a Hadith or a particular version of it",["All narrators agreeing on a report","Always having multiple chains","Differences in book titles"]),
q("هل كل حديث غريب يكون ضعيفًا؟","لا، فقد يكون غريبًا صحيحًا أو حسنًا أو ضعيفًا",["نعم، كل غريب ضعيف","نعم، كل غريب موضوع","لا، كل غريب صحيح"],"Is every Gharib Hadith weak?","No, a Gharib Hadith may be authentic, Hasan, or weak",["Yes, every Gharib Hadith is weak","Yes, every Gharib Hadith is fabricated","No, every Gharib Hadith is authentic"]),
q("ما المقصود بعلو الإسناد؟","قلة عدد الرواة في السند بالنسبة إلى إسناد آخر",["كثرة عدد الرواة","طول متن الحديث","ارتفاع مكانة الراوي الاجتماعية"],"What is a high chain of narration?","Having fewer narrators in a chain compared with another chain",["Having many narrators","Having a long Hadith text","Having a narrator of high social status"]),
q("ما المقصود بنزول الإسناد؟","كثرة عدد الرواة في السند بالنسبة إلى إسناد آخر",["قلة عدد الرواة","حذف جميع الرواة","قصر المتن"],"What is a low chain of narration?","Having more narrators in a chain compared with another chain",["Having fewer narrators","Removing all narrators","Having a short text"]),
q("ما المقصود بالمسلسل؟","ما تتابع رواة إسناده على صفة أو حال واحدة",["ما خلا سنده من الرواة","ما كان متنه قصيرًا","ما رُوي من طريق واحد فقط"],"What is a Musalsal Hadith?","A Hadith whose narrators successively share a particular characteristic or manner of transmission",["One with no narrators in its chain","One with a short text","One narrated through only one route"]),
q("ما المقصود بالمعنعن؟","ما ورد في سنده لفظ عن بين الرواة",["ما خلا من السند","ما بدأ بلفظ حدثنا","ما كان بلا متن"],"What is a Mu'an'an Hadith?","A Hadith whose chain uses the word 'an (from) between narrators",["One without a chain","One that begins with haddathana","One without a text"]),
q("ما المقصود بالمؤنن؟","ما ورد في سنده لفظ أن بين الرواة",["ما ورد فيه لفظ عن","ما خلا من أسماء الرواة","ما كان متنه سؤالًا"],"What is a Mu'annan Hadith?","A Hadith whose chain uses the word anna (that) between narrators",["One that uses the word 'an","One without narrators' names","One whose text is a question"]),
q("ما أهمية معرفة تاريخ الرواة؟","التحقق من إمكان اللقاء والسماع بين الراوي وشيخه",["معرفة ترتيب أبواب الكتاب","تحديد موضوع الحديث فقط","معرفة عدد أحاديث المصنف"],"Why study the dates of narrators?","To verify whether a narrator could have met and heard from their teacher",["To know the order of book chapters","To identify only the Hadith topic","To count the compiler's Hadiths"]),
q("ما المقصود بالحديث العالي؟","ما قل عدد الوسائط في إسناده إلى النبي صلى الله عليه وسلم أو إلى منتهى الإسناد",["ما كثر عدد الوسائط فيه","ما كان متنه طويلًا","ما كان موضوعه في العقيدة"],"What is a high Hadith chain?","A chain with fewer intermediaries to the Prophet or the chain's endpoint",["One with many intermediaries","One with a long text","One about creed"]),
q("ما المقصود بالحديث النازل؟","ما كثر عدد الوسائط في إسناده إلى منتهى الإسناد",["ما قل عدد الوسائط فيه","ما كان متنه قصيرًا","ما رواه صحابي واحد فقط"],"What is a low Hadith chain?","A chain with more intermediaries to its endpoint",["One with fewer intermediaries","One with a short text","One narrated by only one Companion"]),
q("ما الواجب عند دراسة حكم حديث معين؟","الرجوع إلى كلام أهل الاختصاص والنظر في أسانيده وطرقه",["الحكم عليه من جمال ألفاظه","قبوله لمجرد انتشاره","رفضه لمجرد غرابة موضوعه"],"What should be done when studying the grading of a Hadith?","Consult qualified Hadith scholars and examine its chains and routes",["Judge it by the beauty of its wording","Accept it merely because it is popular","Reject it merely because its topic seems unusual"])
    ]
 };

const words = {
  ar:{back:"العودة إلى الأقسام",choose:"اختار لعبة للبدء",question:"السؤال",of:"من",next:"السؤال التالي",finish:"عرض النتيجة",correct:"إجابة صحيحة، أحسنت!",wrong:"إجابة غير صحيحة. الإجابة الصحيحة: ",result:"انتهت اللعبة!",points:"النقاط",played:"الألعاب المكتملة",retry:"العب مرة أخرى",home:"الأقسام الرئيسية"},
  en:{back:"Back to Departments",choose:"Choose a game to begin",question:"Question",of:"of",next:"Next Question",finish:"Show Result",correct:"Correct! Well done!",wrong:"Incorrect. Correct answer: ",result:"Game completed!",points:"Points",played:"Games completed",retry:"Play Again",home:"Departments"}
};

function t(key){return words[lang][key] || key;}

function getStudentLevel(){
  if(points >= 600) return "👑 نجم الأكاديمية";
  if(points >= 300) return "🥇 متميز";
  if(points >= 100) return "⭐ متقدم";
  return "🌱 مبتدئ";
}
const applauseAudio = new Audio("./dragon-studio-crowd-cheer-and-applause-406644.mp3");
function playApplause(){
  applauseAudio.currentTime = 0;
  applauseAudio.play().catch(() => {});
}

function save(){
  localStorage.setItem("ka_points",points);
  localStorage.setItem("ka_played",played);
  localStorage.setItem("ka_lang",lang);
  if($("score")) $("score").textContent=points;
  if($("studentLevel")) $("studentLevel").textContent=getStudentLevel();
  if($("played")) $("played").textContent=played;
  if($("year")) $("year").textContent=new Date().getFullYear();
}

function shuffle(list){
  return [...list].sort(()=>Math.random()-0.5);
}

function showDepartments(){
  $("departments").classList.remove("hidden");
  $("wheelArea").classList.add("hidden");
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
  department = id;

  $("departments").classList.add("hidden");

  const area = $("gameArea");
  area.classList.remove("hidden");

  const wheelArea = $("wheelArea");
  wheelArea.classList.remove("hidden");

  area.innerHTML = `
    <div class="game-card">
      <button class="back" id="backHome">← ${t("back")}</button>
      <h2>${sections.find(s=>s.id===id)[lang]}</h2>
      <p>${t("choose")}</p>
      <div class="department-grid" id="gameList"></div>
    </div>`;

  $("backHome").onclick = showDepartments;

  (games[id] || []).forEach(g=>{
    const b = document.createElement("button");
    b.type = "button";
    b.className = "department";
    b.innerHTML = `<span class="dept-icon">🎮</span><span>${g[lang==="ar"?1:2]}</span>`;
    b.onclick = ()=>startGame(g[0]);
    $("gameList").appendChild(b);
  });

  const spinButton = $("spinWheel");
  const wheel = $("challengeWheel");
  const result = $("wheelResult");

  spinButton.disabled = false;
  result.textContent = "";
  wheel.style.transition = "none";
  wheel.style.transform = "rotate(0deg)";
  wheel.dataset.rotation = "0";

  spinButton.onclick = () => {
    const choices = games[id] || [];

    if(!choices.length) return;

    spinButton.disabled = true;
    result.textContent = "🎡 العجلة تدور...";

    const selected = choices[
      Math.floor(Math.random() * choices.length)
    ];

    const rotation = Number(wheel.dataset.rotation || 0)
      + 1800
      + Math.floor(Math.random() * 360);

    wheel.style.transition = "transform 4s ease-out";
    wheel.style.transform = `rotate(${rotation}deg)`;
    wheel.dataset.rotation = String(rotation);

    setTimeout(() => {
      result.textContent =
        "🌟 وقع الاختيار على: " + selected[lang==="ar"?1:2];

      spinButton.disabled = false;

      setTimeout(() => {
        startGame(selected[0]);
      }, 1500);
    }, 4100);
  };
}

function startGame(id){
  game = id;
  $("wheelArea").classList.add("hidden");

  if(!registerStudent()) return;

  if(id === "tajweed"){
    questions = [
      ...(bank.noon || []),
      ...(bank.meem || []),
      ...(bank.madd || []),
      ...(bank.qalqalah || [])
    ];

  } else if(id === "grammar"){
    questions = [
      ...(bank.grammarBeginner || []),
      ...(bank.grammarIntermediate || []),
      ...(bank.grammarAdvanced || [])
    ];

  } else if(id === "wordsChallenge"){
    questions = [
      ...(bank.words || []),
      ...(bank.wordsIntermediate || []),
      ...(bank.wordsAdvanced || [])
    ];
    } else if(id === "beliefChallenge"){
    questions = [
      ...(bank.beliefBeginner || []),
      ...(bank.beliefIntermediate || []),
      ...(bank.beliefAdvanced || [])
    ];
    } else if(id === "fiqhChallenge"){
    questions = shuffle([
      ...(bank.purification || []),
      ...(bank.prayer || []),
      ...(bank.fasting || []),
      ...(bank.zakat || []),
      ...(bank.hajj || []),
      ...(bank.transactions || [])
    ]).slice(0, 50);

  } else {
    questions = [...(bank[id] || [])];
  }

  if(!questions.length){
    alert("لا توجد أسئلة متاحة في هذه اللعبة.");
    return;
  }

  questions = shuffle(questions);
  index = 0;
  score = 0;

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
        playApplause();
  score++;
  points+=10;
localStorage.setItem("ka_points", points);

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
    const studentName = localStorage.getItem("ka_student_name") || "";
  const completionKey = "ka_completed_" + encodeURIComponent(studentName) + "_" + game;
  const perfectKey = "ka_perfect_" + encodeURIComponent(studentName) + "_" + game;

  if (!localStorage.getItem(completionKey)) {
    points += 20;
    localStorage.setItem(completionKey, "1");
  }

  if (score === questions.length && !localStorage.getItem(perfectKey)) {
    points += 50;
    localStorage.setItem(perfectKey, "1");
  }

  save();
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
