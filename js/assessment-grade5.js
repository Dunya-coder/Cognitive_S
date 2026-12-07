// 5-SINF (GRADE 5) QUESTION BANK — 4 modules, 40 questions.
// Same scoring rules as the main battery; question texts are written for 10-11 year old pupils.
// Texts are currently provided in Uzbek (uz). Missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G5_M1_PSYCH_STATE',
      name: {
        uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik",
        en: "Module 1: Psychological State & Cognitive Readiness",
        ru: "Модуль 1: Психологическое состояние и когнитивная готовность"
      },
      desc: {
        uz: "Hozirgi kayfiyat, hayajon, diqqat, charchoq va uyqu holatini aniqlash.",
        en: "Finds out your current mood, nervousness, focus, tiredness and sleep.",
        ru: "Определяет текущее настроение, волнение, внимание, усталость и сон."
      },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingizga eng mos keladigan javobni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — eng muhimi, o‘zingizni qanday his qilayotganingizni rost aytish.",
        en: "Choose the answer that best fits how you feel right now. There are no right or wrong answers — the most important thing is to be honest about how you feel.",
        ru: "Выберите ответ, который лучше всего подходит вашему состоянию сейчас. Здесь нет правильных и неправильных ответов — главное, честно сказать, как вы себя чувствуете."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G5_M2_COGNITIVE_ABILITIES',
      name: {
        uz: "2-Modul: Kognitiv qobiliyatlar testi",
        en: "Module 2: Cognitive Abilities Test",
        ru: "Модуль 2: Тест когнитивных способностей"
      },
      desc: {
        uz: "Topishmoq va mantiqiy topshiriqlar: sonlar qatori, diqqat, mantiq va masala yechish.",
        en: "Puzzles and logic tasks: number patterns, attention, reasoning and problem solving.",
        ru: "Головоломки и логические задания: числовые ряды, внимание, логика и решение задач."
      },
      instructions: {
        uz: "Quyidagi 10 ta topishmoq va mantiqiy topshiriqni shoshilmasdan bajaring. Har bir savolda eng to‘g‘ri javobni tanlang yoki javobni yozing.",
        en: "Work through the following 10 puzzles and logic tasks without rushing. Choose the best answer or type your answer.",
        ru: "Выполняйте 10 головоломок и логических заданий не спеша. Выберите наиболее верный ответ или впишите свой."
      },
      estimatedMinutes: 12, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G5_M3_COGNITIVE_FLEXIBILITY',
      name: {
        uz: "3-Modul: Moslashuvchanlik va qaror barqarorligi testi",
        en: "Module 3: Flexibility & Decision Stability Test",
        ru: "Модуль 3: Тест гибкости и устойчивости решений"
      },
      desc: {
        uz: "Topshiriqqa yondashuv, xatodan keyingi harakat va o‘zgarishlarga moslashish.",
        en: "How you approach tasks, react after a mistake and adapt to change.",
        ru: "Как вы подходите к заданиям, действуете после ошибки и приспосабливаетесь к изменениям."
      },
      instructions: {
        uz: "Quyidagi 10 ta savolni o‘qing va o‘zingizga eng mos keladigan javobni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — o‘zingizni qanday tutishingizni rost ayting.",
        en: "Read the 10 questions and choose the answer that suits you best. There are no right or wrong answers — tell honestly how you behave.",
        ru: "Прочитайте 10 вопросов и выберите подходящий вам ответ. Здесь нет правильных и неправильных ответов — честно расскажите, как вы себя ведёте."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G5_M4_MICROCLIMATE',
      name: {
        uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi",
        en: "Module 4: Classroom Microclimate & Sensitivity Test",
        ru: "Модуль 4: Микроклимат и чувствительность"
      },
      desc: {
        uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning fikrlashga ta’siri.",
        en: "How classroom temperature, air, light and noise affect your thinking.",
        ru: "Как температура, воздух, свет и шум в классе влияют на мышление."
      },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona sharoitidan hamda turli xona muhitlarida o‘zingizni qanday his qilishingizdan kelib chiqib, quyidagi 10 ta savolga eng mos javobni tanlang.",
        en: "Based on the classroom you are in now and how you feel in different room conditions, choose the best answer to the 10 questions.",
        ru: "Исходя из условий класса, в котором вы сейчас находитесь, и того, как вы чувствуете себя в разных условиях, выберите наиболее подходящий ответ на 10 вопросов."
      },
      estimatedMinutes: 5, color: 'from-sky-500 to-blue-600', questionsCount: 10
    }
  ];

  var S4 = [1, 2, 3, 4];
  var questions = [];
  function add(q) { questions.push(q); }

  // ============ MODULE 1 ============
  add({ id: 1, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Hozir o‘zingizni qanday his qilyapsiz?"),
    options: scored(["Juda xotirjam va yengil", "Biroz xotirjam", "Biroz bezovta yoki tarang", "Juda bezovta yoki hayajonda"], S4) });
  add({ id: 2, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Bugun darslarda va kun davomida kayfiyatingiz qanday bo‘ldi?"),
    options: scored(["Juda yaxshi, kayfiyatim ko‘tarinki", "Yaxshi, odatdagidek", "Bir oz o‘zgaruvchan yoki xafaqon", "Kayfiyatim past yoki asabiy"], S4) });
  add({ id: 3, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Ushbu topshiriqlarni bajarish sizga qanchalik qiziq?"),
    options: scored(["Juda qiziq, o‘zimni sinab ko‘rmoqchiman", "Qiziqarli", "Unchalik qiziq emas, shunchaki bajaraman", "Umuman qiziq emas"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi haqida hozir ichki hayajon bormi?"),
    options: scored(["Umuman hayajonlanmayapman", "Juda oz hayajonlanaman", "O‘rtacha hayajon bor", "Kuchli hayajon va xavotir bor"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir xayolingizni bir joyga jamlash va chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim joyida", "Asosan oson", "Biroz qiyinlashyapti", "Juda qiyin, xayolim tez chalg‘iyapti"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan topishmoq, mantiqiy va fikrlash savollarini bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir aqliy charchoqni (bosh charchashi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Umuman charchamaganman, tetikman", "Juda oz charchoq bor", "O‘rtacha charchoq bor", "Juda qattiq charchaganman"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim nazorat ishi yoki tekshiruv paytida odatda qanday holatga tushasiz?"),
    options: scored(["Xotirjamligimni saqlayman va bilganlarimni yaxshi eslayman", "Ozgina hayajonlanaman, lekin ishimga xalaqit bermaydi", "Hayajon sabab ba’zi narsalarni eslashga qiynalaman", "Qattiq hayajonlanganimdan bilgan narsalarim ham esimdan chiqib qoladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Kecha tunda qancha uxladingiz va bugun ertalab o‘zingizni qanday his qildingiz?"),
    options: scored(["Yaxshi uxladim (taxminan 8–9 soat), ertalab tetik uyg‘ondim", "Yetarli uxladim, holatim normal", "Kamroq uxladim yoki uyqum bo‘linib chiqdi", "Juda kam uxladim yoki ertalabdan beri mudroq bosyapti"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun shirinlik/energetik ichimlik/kofe ichdingizmi yoki hozir sizni chalg‘itayotgan tashqi narsa (shovqin, shoshilish, tashvish) bormi?"),
    options: scored(["Yo‘q, sharoit tinch va odatiy", "Faqat shirinlik, choy yoki ichimlik ichdim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan holat bor", "Ikkalasi ham (ichimlik/shirinlik ham, chalg‘ituvchi holat ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Sonlar qatorini davom ettiring:\n5, 10, 15, 20, ?"),
    options: correctChoice(["22", "25", "30", "35"], 1), correctAnswerIndex: 1 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Quyidagi qatorda nechta «A» harfi bor?\nO A U A E O A A I U A Y O A"),
    options: correctChoice(["4 ta", "5 ta", "6 ta", "7 ta"], 2), correctAnswerIndex: 2 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Qaysi gap to‘g‘ri?\n\"Hamma olmalar meva. Qizil olma — olma.\""),
    options: correctChoice(["Qizil olma — sabzavot", "Qizil olma — meva", "Hamma mevalar qizil olma", "Qizil olma daraxtda o‘smaydi"], 1), correctAnswerIndex: 1 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Ketma-ketlikdagi keyingi ikki sonni toping:\n2, 4, 3, 6, 5, 10, ?, ?\n(Maslahat: sonlar bir marta 2 ga ko‘payadi, keyin 1 ga kamayadi)"),
    options: correctChoice(["9, 18", "9, 10", "11, 22", "8, 16"], 0), correctAnswerIndex: 0 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', correctAnswer: "3, 8, 14, 21",
    text: T("Quyidagi aralash qatordan faqat sonlarni ajratib oling va kichigidan kattasiga qarab yozing:\nM — 14 — K — 3 — T — 21 — S — 8") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', correctAnswer: "6, 6, 12, 8",
    text: T("Qoidaga amal qiling: Agar son juft bo‘lsa, unga 2 qo‘shing; agar toq bo‘lsa, undan 1 ayiring. Quyidagi sonlar uchun natijalarni vergul bilan yozing:\n4, 7, 10, 9") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("Qaysi fikr to‘g‘riroq?\n\"Ali har kuni 30 daqiqa kitob o‘qiy boshladi. Bir oydan keyin u diktantdan «5» baho oldi. Do‘sti Vali esa: «Demak, kitob o‘qish Alining imlo xatolarini kamaytirishga yordam beribdi», — dedi.\"\nValining bu xulosasini tekshirish uchun yana nimani bilish kerak?"),
    options: correctChoice(["Kitobning muqovasi qanday rangda ekanligini", "Ali shu oyda qo‘shimcha imlo mashqlarini ham bajarganmi yoki yo‘qligini", "Diktant daftarida nechta varaq borligini", "Sinfda nechta parta turganini"], 1), correctAnswerIndex: 1 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Quyidagi ikki qatordagi qoidani topib, uchinchi qatordagi so‘roq belgisini toping:\n2 va 3 → 7\n4 va 5 → 21\n3 va 6 → ?\n(Maslahat: ikkita sonni ko‘paytirib, ustiga 1 qo‘shib ko‘ring)"),
    options: correctChoice(["10", "18", "19", "20"], 2), correctAnswerIndex: 2 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', correctAnswer: "4, 4, 2",
    text: T("Quyidagi sonlar qatorida uchinchi sondan boshlab, har bir sondan undan 2 ta oldin turgan sonni ayiring va natijalarni vergul bilan yozing:\n3, 2, 7, 6, 9\n(Masalan: 3-son 7 dan 2 ta oldin turgan 3 ayriladi: 7 − 3 = 4)") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Qaysi o‘quvchi albatta futbol o‘yiniga qo‘yiladi?\n\"Agar o‘quvchi sport formasini kiygan bo‘lsa YOKI sport zaliga vaqtida kelgan bo‘lsa, u o‘yinga qo‘yiladi. Lekin o‘quvchi kechikib, tartibni buzgan bo‘lsa, o‘yinga qo‘yilmaydi.\""),
    options: correctChoice(["Sport formasini kiydi, lekin kechikdimi yoki yo‘q — noma’lum", "Zalga vaqtida keldi, lekin sport formasini kiymadi (tartib buzdimi — noma’lum)", "Sport formasini kiydi, zalga vaqtida keldi va tartibni buzmagani aniq", "Sport formasini kiymadi, lekin to‘p olib keldi"], 2), correctAnswerIndex: 2 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "Darsda yoki uyda biror topshiriqni bajarishda odatda qanday boshlaysiz?",
    ["Avval nima qilishni o‘ylab, reja tuzib olaman", "Asosiy ishni boshlab, jarayonda qarab ishlayman", "Qanday kelishiga qarab, tezda kirishib ketaman", "Avval sinfdoshlarim qanday qilayotganini ko‘raman"]);
  m3(22, 'easy', "Agar siz tanlagan usul bilan masala yoki topshiriq o‘xshamasa, nima qilasiz?",
    ["Nima xato ketganini o‘ylab, boshqa yo‘l bilan urinib ko‘raman", "Bir oz to‘xtab, yana bir bor o‘sha usulda sinab ko‘raman", "Ikkilanib qolaman, birovdan yordam yoki tayyor javob so‘rayman", "Tezda hafsalam pir bo‘ladi va boshqa narsaga chalg‘iyman"]);
  m3(23, 'easy', "Yangi mavzu yoki notanish o‘yin qoidasi tushuntirilganda nimani afzal ko‘rasiz?",
    ["Avval qoidani va uning ma’nosini to‘liq tushunib olishni", "Darhol amalda sinab ko‘rib, jarayonda o‘rganishni", "Qisqa va aniq yo‘riqnomaga qarab bajarishni", "Eng oson qismidan boshlashni"]);
  m3(24, 'medium', "Qiyinroq vazifa chiqqanda siz uchun qaysi biri muhimroq?",
    ["Shoshilmay, xato qilmasdan to‘g‘ri bajarish", "Tezroq ishlaydigan oddiy yo‘lini topish", "Yangicha va qiziqarli usul o‘ylab topish", "Aniq ko‘rsatilgan qoidadan chiqmaslik"]);
  m3(25, 'medium', "Bir vaqtning o‘zida ikkita ish (masalan, uy vazifasi va sevimli mashg‘ulot/o‘yin) turgan bo‘lsa, qanday qaror qilasiz?",
    ["Avval muhim yoki vaqti yaqinini tugatib, keyin keyingisiga o‘taman", "Birini tezroq qilib, ikkinchisiga o‘taman", "Ikkalasini ham aralashtirib bajarishga harakat qilaman", "Qaysi biri menga osonroq yoki yoqimliroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Sinfdoshingiz yoki o‘qituvchingiz fikringizga qo‘shilmasa yoki xatoingizni aytsa, qanday munosabat bildirasiz?",
    ["Sababini eshitib, javobimni qayta tekshiraman", "O‘z fikrimni nima uchun shunday o‘ylaganimni tushuntiraman", "Indamay, o‘z bilganimdek qoldiraman", "Tezda xafa bo‘laman yoki tortishib ketaman"]);
  m3(27, 'medium', "Rejangiz kutilmaganda o‘zgarsa (masalan, dars tartibi almashsa yoki yangi shart qo‘yilsa), o‘zingizni qanday his qilasiz?",
    ["Tezda yangi tartibga moslashib, davom etaman", "Bir oz vaqt o‘tgach ko‘nikib ketaman", "Biroz asabiylashaman, chunki rejam buzildi", "Nima qilishni bilmay, dovdirab qolaman"]);
  m3(28, 'hard', "Hamma ma’lumot aniq bo‘lmagan, lekin tezda qaror aytish kerak bo‘lgan vaziyatda nima qilasiz?",
    ["Bor ma’lumotlarni solishtirib, eng to‘g‘ri variantni tanlayman", "Xavfsizroq va xatosi kamroq yo‘lni tutaman", "Qo‘shimcha ma’lumot so‘rab, qarorni biroz kechiktiraman", "Ichki hissim bilan tezda bir variantni aytib qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim ish yoki musobaqada kutilgan natija chiqmasa, keyin nima qilasiz?",
    ["Qayerda xato qilganimni bilib, keyingi safar boshqacha tayyorlanaman", "Biroz xafa bo‘laman, lekin harakat qilishdan to‘xtamayman", "Balki mendan chiqmas ekan, deb o‘ylab qolaman", "Davom ettirishga xohishim qolmaydi"]);
  m3(30, 'hard', "Quyidagi gaplardan qaysi biri sizga eng ko‘p to‘g‘ri keladi?",
    ["Qiyin va yangi vaziyatlarda ham o‘zimni yo‘qotmay, yechim topishga harakat qilaman", "Tushunarli va tartibli sharoitda juda yaxshi natija ko‘rsataman", "Qisqa va qiziqarli ishlarda tez ishlayman, lekin uzoq davom etsa charchayman", "Yonimda yo‘l ko‘rsatuvchi bo‘lsa, ishlashim ancha oson bo‘ladi"]);

  // ============ MODULE 4 ============
  function m4(id, diff, text, opts, extra) {
    var q = { id: id, moduleId: 4, difficulty: diff, type: 'choice', text: T(text), options: scored(opts, S4) };
    if (extra) Object.keys(extra).forEach(function(k) { q[k] = extra[k]; });
    add(q);
  }
  m4(31, 'easy', "Hozir o‘tirgan joyingizda xonadagi issiq-sovuqlikni qanday sezyapsiz?",
    ["Juda qulay va mo‘tadil, na issiq, na sovuq", "Biroz salqin yoki biroz iliq, lekin xalaqit bermayapti", "Ancha issiq (dim) yoki sovuq", "Juda issiq yoki juda sovuq, diqqatimni chalg‘itmoqda"]);
  m4(32, 'easy', "Sinfxonadagi havoning tozaligi va nafas olish yengilligi qanday?",
    ["Havo toza va yengil, nafas olish oson", "O‘rtacha, biroz turib qolgan havo seziladi", "Havo dim, derazani ochgisi keladi", "Juda dim va og‘ir havo, boshda og‘irlik yoki charchoq sezilyapti"]);
  m4(33, 'easy', "Partangiz ustidagi (yoki ekrandagi) yorug‘lik sizga qanchalik qulay?",
    ["Yorug‘lik yetarli va tekis, ko‘zga og‘irlik tushmayapti", "Yaxshi, lekin ozgina soya yoki yaltirash bor", "Yorug‘lik xira yoki ko‘zni qamashtiradigan darajada o‘tkir", "Yorug‘lik noqulay, yozuvlarni o‘qishda ko‘z tez charchayapti"]);
  m4(34, 'medium', "Xonadagi ovozlar (pichirlash, qadam tovushlari, ko‘cha yoki texnika shovqini) hozir fikrlashingizga qanday ta’sir qilyapti?",
    ["Xona tinch, hech qanday ovoz chalg‘itmayapti", "Past tovushlar bor, lekin diqqatimni saqlay olyapman", "Ovozlar vaqti-vaqti bilan xayolimni bo‘lib qo‘ymoqda", "Shovqin sababli savollarni qayta-qayta o‘qishga majbur bo‘lyapman"]);
  m4(35, 'medium', "Sinfxonadagi havo quruqligi yoki namligi hozirgi holatingizda qanday sezilmoqda?",
    ["Me’yorida, hech qanday noqulaylik yo‘q", "Ozgina quruqlik yoki namlik bor, lekin sezilmaydi", "Tomoq qurishi, ko‘z achishishi yoki terlab ketish sezilmoqda", "Kuchli quruqlik yoki namlik tufayli bezovtalik ortmoqda"]);
  m4(36, 'medium', "Ushbu sinfxonada o‘tirganingiz sayin tetikligingizda qanday o‘zgarish sezyapsiz?",
    ["Boshidan oxirigacha bir xil tetik va hushyorman", "Deyarli o‘zgarish yo‘q, odatdagidekman", "Biroz mudroq bosishi yoki lanjlik paydo bo‘la boshladi", "Havo dimligi yoki harorat sababli fikrlashim og‘irlashdi"]);
  m4(37, 'medium', "Hozirgi sinfxona sharoiti topishmoq va masalalarni yechish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tez va aniq ishlayapman, sharoit juda qulay", "Odatdagidek ishlayapman, muhit xalaqit bermayapti", "Odatdagidan biroz sekinroq o‘ylayotganimni sezyapman", "Sharoit noqulayligi sababli xato qilib qo‘yishim osonlashgandek"]);
  m4(38, 'hard', "Odatda dars paytida sinfxona isib, havo dim bo‘lib ketsa, sizda birinchi bo‘lib nima o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, issiq-sovuqqa tez ko‘nikaman", "O‘qish va hisoblash tezligim biroz sekinlashadi, lekin xato qilmayman", "Sonlar va shartlarni eslab qolish qiyinlashib, qayta o‘qishimga to‘g‘ri keladi", "Tezda charchab qolaman va qiyin savollarga sabrim yetmay, shoshilib belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq xonada bir dars (45 daqiqa) davomida diqqat bilan o‘tirganingizda holatingiz qanday kechadi?",
    ["Dars oxirigacha diqqatimni bir tekis ushlab tura olaman", "Dastlabki 25–30 daqiqa yaxshi ishlayman, keyin biroz tanaffus kerak bo‘ladi", "15–20 daqiqadan keyin xayolim tarqalib, oddiy joylarda ham chalg‘iy boshlayman", "Tezda boshim og‘irlashadi, mudroq bosadi va murakkab vazifalarni davom ettira olmayman"], { isSensitivity: true });
  add({ id: 40, moduleId: 4, difficulty: 'hard', type: 'choice', isEnvironmentalFactor: true,
    text: T("Quyidagi xona sharoitlaridan qaysi biri sizning darsda yaxshi o‘ylashingiz va xato qilmasligingizga eng ko‘p xalaqit beradi?"),
    options: [
      { text: T("Xona haroratining issiq va havoning dim bo‘lishi"), factor: "Heat / Air" },
      { text: T("Xonadagi ortiqcha shovqin va gap-so‘zlar"), factor: "Acoustic / Noise" },
      { text: T("Yorug‘likning xiraligi yoki doska/daftarda yaltirash bo‘lishi"), factor: "Lighting / Glare" },
      { text: T("Xonaning haddan tashqari sovuq yoki yelvizak bo‘lishi"), factor: "Cold / Drafts" }
    ] });

  // ---------- registry of all level banks ----------
  window.COGNITIVE_BANKS = {
    adult: { key: 'adult', modules: window.COGNITIVE_MODULES, questions: window.COGNITIVE_QUESTIONS },
    grade5: { key: 'grade5', modules: modules, questions: questions }
  };
})();
