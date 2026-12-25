const departments = [
 {id:"quran",icon:"📖",ar:"القرآن الكريم وعلوم التجويد",en:"Qur’an & Tajweed",descAr:"التلاوة والتجويد ومراجعة المعلومات",descEn:"Recitation, Tajweed and revision"},
 {id:"arabic",icon:"أ",ar:"اللغة العربية",en:"Arabic Language",descAr:"الحروف والقراءة والنحو والإملاء",descEn:"Letters, reading, grammar and spelling"},
 {id:"islamic",icon:"☾",ar:"العلوم الشرعية",en:"Islamic Studies",descAr:"العقيدة والفقه والسيرة والحديث",descEn:"Aqidah, Fiqh, Seerah and Hadith"},
 {id:"languages",icon:"🌍",ar:"اللغات والترجمة",en:"Languages & Translation",descAr:"المفردات والقواعد والترجمة",descEn:"Vocabulary, grammar and translation"},
 {id:"school",icon:"🎓",ar:"المناهج الدراسية",en:"School Subjects",descAr:"تدريبات ومراجعات مدرسية",descEn:"School practice and revision"}
];
const questions = {
 quran:[
  {ar:"ما حكم النون الساكنة في كلمة (مِنْ بَعْدِ)؟",en:"What is the rule of Noon Sakinah in “min ba‘di”?",optsAr:["الإظهار","الإدغام","الإقلاب","الإخفاء"],optsEn:["Izhar","Idgham","Iqlab","Ikhfa"],correct:2,whyAr:"إقلاب؛ لأن النون الساكنة جاء بعدها حرف الباء.",whyEn:"Iqlab: Noon Sakinah is followed by the letter Baa."},
  {ar:"كم عدد حروف الإظهار الحلقي؟",en:"How many letters are there for Izhar Halqi?",optsAr:["أربعة","ستة","خمسة","سبعة"],optsEn:["Four","Six","Five","Seven"],correct:1,whyAr:"حروف الإظهار الحلقي ستة: ء، هـ، ع، ح، غ، خ.",whyEn:"There are six Izhar letters: Hamza, Haa, ‘Ayn, Haa, Ghain and Khaa."},
  {ar:"أي الحروف الآتية من حروف القلقلة؟",en:"Which of these is a Qalqalah letter?",optsAr:["س","ق","م","ل"],optsEn:["Seen","Qaf","Meem","Lam"],correct:1,whyAr:"القاف من حروف القلقلة المجموعة في (قطب جد).",whyEn:"Qaf is one of the Qalqalah letters."}
 ],
 arabic:[
  {ar:"ما نوع الكلمة (يكتب)؟",en:"What part of speech is “yaktubu” (he writes)?",optsAr:["اسم","فعل","حرف","صفة"],optsEn:["Noun","Verb","Particle","Adjective"],correct:1,whyAr:"يكتب فعل مضارع.",whyEn:"Yaktubu is a present-tense verb."}
 ],
 islamic:[
  {ar:"كم عدد أركان الإسلام؟",en:"How many pillars of Islam are there?",optsAr:["أربعة","خمسة","ستة","سبعة"],optsEn:["Four","Five","Six","Seven"],correct:1,whyAr:"أركان الإسلام خمسة.",whyEn:"There are five pillars of Islam."}
 ],
 languages:[
  {ar:"ما معنى كلمة (Book)؟",en:"What does the word “Book” mean?",optsAr:["قلم","كتاب","باب","مدرسة"],optsEn:["Pen","Book","Door","School"],correct:1,whyAr:"Book تعني كتاب.",whyEn:"Book means كتاب."}
 ],
 school:[
  {ar:"كم حاصل ٧ × ٨؟",en:"What is 7 × 8?",optsAr:["٥٤","٥٦","٦٤","٤٨"],optsEn:["54","56","64","48"],correct:1,whyAr:"٧ × ٨ = ٥٦.",whyEn:"7 × 8 = 56."}
 ]
};
let lang="ar", currentDept=null, currentIndex=0, points=Number(localStorage.getItem("ka_points")||0), played=Number(localStorage.getItem("ka_played")||0), answered=false;
const $=id=>document.getElementById(id);
function t(ar,en){return lang==="ar"?ar:en}
function renderDepartments(){
 $("departmentGrid").innerHTML=departments.map(d=>`<button class="department" data-id="${d.id}"><div class="dept-icon">${d.icon}</div><h3>${t(d.ar,d.en)}</h3><p>${t(d.descAr,d.descEn)}</p></button>`).join("");
 document.querySelectorAll(".department").forEach(b=>b.addEventListener("click",()=>startGame(b.dataset.id)));
}
function startGame(id){currentDept=id;currentIndex=0;answered=false;$("gameArea").classList.remove("hidden");$("departments").classList.add("hidden");$("gameCategory").textContent=t(departments.find(d=>d.id===id).ar,departments.find(d=>d.id===id).en);$("gameTitle").textContent=t("تحدي المعرفة","Knowledge Challenge");renderQuestion();$("gameArea").scrollIntoView({behavior:"smooth"});}
function renderQuestion(){
 const list=questions[currentDept];const q=list[currentIndex%list.length];answered=false;$("question").textContent=t(q.ar,q.en);$("feedback").textContent="";$("nextBtn").classList.add("hidden");
 $("answers").innerHTML=(lang==="ar"?q.optsAr:q.optsEn).map((a,i)=>`<button class="answer" data-index="${i}">${a}</button>`).join("");
 document.querySelectorAll(".answer").forEach(b=>b.addEventListener("click",()=>chooseAnswer(Number(b.dataset.index),q)));
}
function chooseAnswer(index,q){if(answered)return;answered=true;const buttons=[...document.querySelectorAll(".answer")];buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===index)b.classList.add("wrong");});const good=index===q.correct;if(good){points+=10;localStorage.setItem("ka_points",points);$("feedback").textContent=t("أحسنت! إجابة صحيحة، حصلت على ١٠ نقاط. ","Excellent! Correct answer. You earned 10 points. ")+(lang==="ar"?q.whyAr:q.whyEn);}else{$("feedback").textContent=t("حاول مرة أخرى في السؤال القادم. ","Good try. Keep learning! ")+(lang==="ar"?q.whyAr:q.whyEn);}played+=1;localStorage.setItem("ka_played",played);updateStats();$("nextBtn").classList.remove("hidden");}
function updateStats(){$("score").textContent=points;$("played").textContent=played;}
function setLanguage(){lang=lang==="ar"?"en":"ar";document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("langBtn").textContent=lang==="ar"?"English":"العربية";document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.textContent=translations[key][lang];});renderDepartments();if(currentDept&&!$("gameArea").classList.contains("hidden")){const d=departments.find(x=>x.id===currentDept);$("gameCategory").textContent=lang==="ar"?d.ar:d.en;renderQuestion();}}
const translations={
 subtitle:{ar:"منصة الألعاب التعليمية",en:"Educational Games"},
 welcome:{ar:"مرحبا بك في عالم التعلم الممتع",en:"Welcome to joyful learning"},
 headline:{ar:"نتعلم ونلعب ونرتقي",en:"Learn, Play and Grow"},
 intro:{ar:"ألعاب تعليمية تفاعلية للأطفال والكبار، تجمع بين المعرفة والمتعة.",en:"Interactive educational games for children and adults, bringing knowledge and fun together."},
 start:{ar:"ابدأ اللعب",en:"Start Playing"},levels:{ar:"تعلم • تحدَّ • اجمع النجوم",en:"Learn • Challenge yourself • Earn stars"},
 points:{ar:"نقاطك",en:"Your points"},gamesPlayed:{ar:"ألعاب مكتملة",en:"Games played"},keepGoing:{ar:"واصل التقدم",en:"Keep growing"},
 library:{ar:"مكتبة التعلم",en:"Learning Library"},choose:{ar:"اختر القسم",en:"Choose a department"},back:{ar:"العودة للأقسام",en:"Back to departments"},next:{ar:"السؤال التالي",en:"Next question"},
 footer:{ar:"العلم نور، والتعلم رحلة",en:"Knowledge is light; learning is a journey"}
};
$("langBtn").addEventListener("click",setLanguage);
$("backBtn").addEventListener("click",()=>{$("gameArea").classList.add("hidden");$("departments").classList.remove("hidden");$("departments").scrollIntoView({behavior:"smooth"});});
$("nextBtn").addEventListener("click",()=>{currentIndex++;renderQuestion();});
$("year").textContent=new Date().getFullYear();renderDepartments();updateStats();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
