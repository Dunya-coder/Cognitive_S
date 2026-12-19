// 6-SINF (GRADE 6) QUESTION BANK — 4 modules, 40 questions.
// Same structure and scoring rules as the other banks. Texts are provided in Uzbek (uz);
// missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G6_M1_PSYCH_STATE',
      name: { uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik testi", en: "Module 1: Psychological State & Cognitive Readiness", ru: "Модуль 1: Психологическое состояние и когнитивная готовность" },
      desc: { uz: "Hozirgi kayfiyat, xavotir, diqqat, charchoq va uyqu holatini aniqlash.", en: "Finds out your current mood, worry, focus, tiredness and sleep.", ru: "Определяет текущее настроение, тревогу, внимание, усталость и сон." },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingizdan kelib chiqib, o‘zingizga eng to‘g‘ri keladigan variantni belgilang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — eng muhimi, samimiy javob berish.",
        en: "Answer the 10 questions based on how you feel right now and mark the option that suits you best. There are no right or wrong answers — the most important thing is to be sincere.",
        ru: "Ответьте на 10 вопросов, исходя из вашего состояния сейчас, и отметьте наиболее подходящий вариант. Правильных и неправильных ответов нет — главное, отвечать искренне."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G6_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Mantiqiy va tahliliy topshiriqlar: sonli ketma-ketlik, diqqat, mantiq va xulosa chiqarish.", en: "Logic and analysis tasks: number patterns, attention, reasoning and drawing conclusions.", ru: "Логические и аналитические задания: числовые ряды, внимание, логика и выводы." },
      instructions: {
        uz: "Quyidagi 10 ta mantiqiy va tahliliy topshiriqni diqqat bilan bajaring. Har bir savol uchun eng to‘g‘ri javobni tanlang yoki javobni yozing.",
        en: "Carry out the 10 logic and analysis tasks carefully. For each question choose the best answer or type your answer.",
        ru: "Внимательно выполните 10 логических и аналитических заданий. Для каждого вопроса выберите наиболее верный ответ или впишите свой."
      },
      estimatedMinutes: 12, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G6_M3_COGNITIVE_FLEXIBILITY',
      name: { uz: "3-Modul: Kognitiv moslashuvchanlik va qaror barqarorligi testi", en: "Module 3: Cognitive Flexibility & Decision Stability", ru: "Модуль 3: Когнитивная гибкость и устойчивость решений" },
      desc: { uz: "Topshiriqqa yondashuv, xatodan keyingi harakat va kutilmagan o‘zgarishlarga moslashish.", en: "How you approach tasks, react after a mistake and adapt to unexpected change.", ru: "Как вы подходите к заданиям, действуете после ошибки и приспосабливаетесь к неожиданным изменениям." },
      instructions: {
        uz: "Quyidagi 10 ta savolni o‘qing va o‘zingizning odatiy fikrlash hamda harakatlanish uslubingizga eng mos keladigan variantni belgilang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — eng muhimi, o‘zingizni qanday tutishingizni rost tanlash.",
        en: "Read the 10 questions and mark the option that best matches your usual way of thinking and acting. There are no right or wrong answers — honestly choose how you really behave.",
        ru: "Прочитайте 10 вопросов и отметьте вариант, который лучше всего соответствует вашему обычному стилю мышления и действий. Правильных и неправильных ответов нет — честно выберите, как вы себя ведёте."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G6_M4_MICROCLIMATE',
      name: { uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi", en: "Module 4: Classroom Microclimate & Sensitivity Test", ru: "Модуль 4: Микроклимат и чувствительность" },
      desc: { uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning diqqat va fikrlashga ta’siri.", en: "How classroom temperature, air, light and noise affect focus and thinking.", ru: "Как температура, воздух, свет и шум в классе влияют на внимание и мышление." },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona sharoitidan hamda turli xona muhitlarida o‘zingizni qanday his qilishingizdan kelib chiqib, quyidagi 10 ta savolga eng mos javobni tanlang.",
        en: "Based on the classroom where the test is being held now and how you feel in different room conditions, choose the best answer to the 10 questions.",
        ru: "Исходя из условий класса, в котором проходит тест, и того, как вы чувствуете себя в разных условиях, выберите наиболее подходящий ответ на 10 вопросов."
      },
      estimatedMinutes: 5, color: 'from-sky-500 to-blue-600', questionsCount: 10
    }
  ];

  var S4 = [1, 2, 3, 4];
  var questions = [];
  function add(q) { questions.push(q); }

  // ============ MODULE 1 ============
  add({ id: 1, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Hozirgi daqiqada o‘zingizni qanday his qilyapsiz?"),
    options: scored(["Juda xotirjam va yengil", "Biroz xotirjam", "Biroz tarang yoki bezovta", "Juda tarang va hayajonda"], S4) });
  add({ id: 2, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Bugun darslar davomida umumiy kayfiyatingiz qanday bo‘ldi?"),
    options: scored(["Juda yaxshi, kayfiyatim ko‘tarinki", "O‘rtacha, barqaror", "Bir oz o‘zgaruvchan yoki xafaqon", "Tushkun yoki asabiy"], S4) });
  add({ id: 3, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Ushbu mantiqiy va tahliliy topshiriqlarni bajarish sizga qanchalik qiziq?"),
    options: scored(["Juda qiziq, o‘zimni sinab ko‘rmoqchiman", "Qiziqarli", "Unchalik qiziq emas, shunchaki bajaraman", "Umuman qiziq emas"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi haqida hozir ichki xavotir yoki hayajon bormi?"),
    options: scored(["Umuman yo‘q", "Juda oz hayajon bor", "O‘rtacha hayajon bor", "Kuchli xavotir va hayajon bor"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir diqqatingizni bitta topshiriqqa to‘plash va chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim joyida", "Asosan oson", "Biroz qiyinlashyapti", "Juda qiyin, xayolim tez chalg‘iyapti"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan mantiqiy va fikrlash savollarini muvaffaqiyatli bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir aqliy charchoqni (bosh charchashi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, tetikman", "Juda oz charchoq bor", "O‘rtacha aqliy charchoq bor", "Juda kuchli charchaganman"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim nazorat ishi yoki tekshiruv paytida odatda o‘zingizni qanday tutasiz?"),
    options: scored(["Xotirjamligimni saqlayman va bilganlarimni aniq eslayman", "Ozgina hayajonlanaman, lekin ishimga xalaqit bermaydi", "Hayajon sabab ayrim ma’lumotlarni eslashga qiynalaman", "Kuchli xavotir tufayli bilgan narsalarim ham xayolimdan ko‘tarilib qoladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Kecha tunda qancha uxladingiz va bugun ertalab o‘zingizni qanday his qildingiz?"),
    options: scored(["Yaxshi uxladim (8–9 soat), ertalab tetik uyg‘ondim", "Yetarli uxladim (7 soat atrofida), holatim yaxshi", "Kamroq uxladim (5–6 soat) yoki uyqum tez-tez buzildi", "Juda kam uxladim yoki ertalabdan beri mudroq bosyapti"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("So‘nggi 3 soat ichida shirinlik, kofe/choy yoki gazli/energetik ichimlik ichdingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, tashvish) bormi?"),
    options: scored(["Yo‘q, sharoit tinch va odatiy", "Faqat shirinlik, choy yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil bor", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Sonli ketma-ketlikdagi keyingi sonni toping:\n4, 8, 16, 32, ?"),
    options: correctChoice(["48", "56", "64", "72"], 2), correctAnswerIndex: 2 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Quyidagi harflar qatorida nechta «S» harfi bor?\nT S R S K T S S P R S N T S"),
    options: correctChoice(["4 ta", "5 ta", "6 ta", "7 ta"], 2), correctAnswerIndex: 2 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Qaysi xulosa albatta to‘g‘ri?\n\"Barcha uchburchaklar — ko‘pburchak. Ushbu shakl — uchburchak.\""),
    options: correctChoice(["Ushbu shakl faqat to‘g‘ri burchakli uchburchak", "Ushbu shakl — ko‘pburchak", "Barcha ko‘pburchaklar — uchburchak", "Ushbu shaklning 4 ta tomoni bor"], 1), correctAnswerIndex: 1 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Ketma-ketlikdagi keyingi ikki sonni toping:\n2, 6, 4, 12, 10, 30, ?, ?\n(Qoidasi: avval 3 ga ko‘paytiriladi, keyin 2 ayiriladi)"),
    options: correctChoice(["28, 84", "28, 56", "32, 96", "27, 81"], 0), correctAnswerIndex: 0 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', correctAnswer: "35, 19, 12, 7",
    text: T("Quyidagi aralash qatordan faqat sonlarni ajratib olib, kattasidan kichigiga (kamayish tartibida) yozing:\nK — 19 — M — 7 — D — 35 — B — 12") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', correctAnswer: "6, 9, 9, 13",
    text: T("Qoidaga amal qiling: Agar son juft bo‘lsa, uni 2 ga bo‘ling; agar toq bo‘lsa, unga 4 qo‘shing. Quyidagi sonlar uchun natijalarni vergul bilan yozing:\n12, 5, 18, 9") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("Quyidagi xulosani tekshirish uchun eng muhim ma’lumot qaysi?\n\"6-«B» sinfida matematika darsida o‘yinli topshiriqlar qo‘llanilgach, o‘quvchilarning mustaqil ish ballari oshdi. Demak, faqat o‘yinli topshiriqlar natijani yaxshiladi.\""),
    options: correctChoice(["Sinfda nechta qiz va nechta o‘g‘il bola borligi", "Shu vaqt ichida o‘quvchilar uy vazifalariga ko‘proq vaqt ajratganmi yoki yo‘qligi", "Sinf xonasining nechanchi qavatda joylashgani", "Darslikning nechanchi yilda chop etilgani"], 1), correctAnswerIndex: 1 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Quyidagi ikki qatordagi qonuniyatni topib, uchinchi qatordagi so‘roq belgisini aniqlang:\n3 va 4 → 14\n5 va 2 → 12\n4 va 6 → ?\n(Qoidasi: ikkita sonni ko‘paytirib, ustiga 2 qo‘shing)"),
    options: correctChoice(["20", "24", "26", "28"], 2), correctAnswerIndex: 2 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', correctAnswer: "5, 5, 4",
    text: T("Quyidagi sonlar qatorida uchinchi sondan boshlab, har bir sondan undan 2 ta oldin turgan sonni ayiring va natijalarni vergul bilan yozing:\n6, 3, 11, 8, 15\n(Masalan: 3-son 11 dan 2 ta oldin turgan 6 ayriladi: 11 − 6 = 5)") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Qaysi holatda o‘quvchi albatta olimpiadaning keyingi bosqichiga o‘tadi?\n\"Agar o‘quvchi matematikadan kamida 80 ball to‘plasa YOKI mantiqiy blokdan eng yuqori ball olsa, keyingi bosqichga o‘tadi. Lekin o‘quvchi qoida buzgani qayd etilsa, hech qanday holatda o‘tmaydi.\""),
    options: correctChoice([
      "Matematikadan 85 ball oldi, lekin mantiqiy blok natijasi hali e’lon qilinmagan (qoida buzilishi haqida ma’lumot yo‘q)",
      "Mantiqiy blokdan eng yuqori ball oldi, lekin matematikadan 70 ball to‘pladi (qoida buzilishi haqida ma’lumot yo‘q)",
      "Matematikadan 82 ball oldi, mantiqiy blokdan eng yuqori ball oldi va qoida buzmagani aniq",
      "Matematikadan 75 ball oldi, lekin sinfda eng faol o‘quvchi edi"], 2), correctAnswerIndex: 2 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "Biror murakkabroq topshiriq yoki loyihani boshlashda odatda qanday yo‘l tutasiz?",
    ["Avval bosqichma-bosqich reja tuzib olib, keyin ishga kirishaman", "Asosiy yo‘nalishni belgilab olaman va bajarish davomida moslashaman", "Oldindan reja tuzmay, vaziyatga qarab tezda boshlab yuboraman", "Avval sinfdoshlarim qanday boshlayotganini kuzatib, shunga qarayman"]);
  m3(22, 'easy', "Agar siz tanlagan usul bilan masala yechilmasa yoki natija noto‘g‘ri chiqsa, nima qilasiz?",
    ["Qayerda xato ketganini tahlil qilib, boshqa usulni sinab ko‘raman", "Bir oz to‘xtab, yana bir marta o‘sha usulda qayta hisoblab ko‘raman", "Ikkilanib qolaman, birovdan yordam yoki tayyor yo‘l so‘rayman", "Tezda hafsalam pir bo‘ladi va boshqa topshiriqqa o‘tib ketaman"]);
  m3(23, 'easy', "Yangi mavzu yoki notanish o‘yin qoidasi tushuntirilganda nimani afzal ko‘rasiz?",
    ["Avval umumiy qoida va mantiqni to‘liq tushunib olishni", "Darhol amalda sinab ko‘rib, jarayonda o‘rganishni", "Qisqa va aniq yo‘riqnoma asosida qadamma-qadam bajarishni", "Eng oson va tanish qismidan boshlashni"]);
  m3(24, 'medium', "Qiyinroq topshiriqqa duch kelganingizda siz uchun qaysi jihat muhimroq?",
    ["Barcha shartlarni solishtirib, xatosiz va aniq yechim topish", "Qisqa vaqt ichida ishlaydigan sodda va amaliy yo‘lini topish", "Yangicha va noodatiy yechim usulini o‘ylab topish", "O‘qituvchi ko‘rsatgan aniq qoidadan chetga chiqmaslik"]);
  m3(25, 'medium', "Bir vaqtning o‘zida ikkita muhim ish (masalan, ertangi nazorat ishiga tayyorlanish va guruh loyihasi) turgan bo‘lsa, qanday qaror qabul qilasiz?",
    ["Muhimligi va muddatiga qarab avval birinchisini tugataman, keyin ikkinchisiga o‘taman", "Birini tezroq yakunlab, darhol ikkinchisiga kirishaman", "Ikkalasini ham navbatma-navbat, parallel olib borishga harakat qilaman", "Qaysi biri menga osonroq yoki qiziqroq tuyulsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Sinfdoshingiz yoki o‘qituvchingiz sizning fikringizga e’tiroz bildirsa yoki xatoingizni ko‘rsatsa, qanday munosabat bildirasiz?",
    ["Dalillarini diqqat bilan eshitib, o‘z javobimni qayta tekshiraman", "O‘z fikrimni nima uchun to‘g‘ri deb o‘ylaganimni asoslab tushuntiraman", "Bahslashmasdan, indamay o‘z fikrimda qolaman", "Tezda ranjib qolaman yoki kayfiyatim tushib ketadi"]);
  m3(27, 'medium', "Kutilmagan o‘zgarish (masalan, dars jadvali o‘zgarsa yoki topshiriq shartiga yangi talab qo‘shilsa) sizga qanday ta’sir qiladi?",
    ["Tezda qayta moslashib, yangi shart bo‘yicha ishlashda davom etaman", "Biroz vaqt kerak bo‘ladi, lekin keyin ko‘nikib ketaman", "Asabiylashaman, chunki avvalgi rejam buzilib ketadi", "Qanday davom etishni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "Barcha ma’lumotlar to‘liq berilmagan, lekin tezda qaror qabul qilish kerak bo‘lgan vaziyatda qanday yo‘l tutasiz?",
    ["Bor ma’lumotlarni tahlil qilib, eng ehtimolli va to‘g‘ri variantni tanlayman", "Xatosi kamroq va xavfsizroq variantni olaman", "Qo‘shimcha ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Ichki hissim bilan tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim nazorat ishi yoki olimpiadada kutilgan natijani ololmasangiz, keyingi harakatingiz qanday bo‘ladi?",
    ["Qayerda xato qilganimni aniqlab, tayyorgarlik usulimni o‘zgartiraman", "Biroz xafa bo‘laman, lekin maqsadimdan voz kechmayman", "O‘z qobiliyatimga shubha qila boshlayman", "Davom etishga ishtiyoqim so‘nib, harakatni susaytiraman"]);
  m3(30, 'hard', "Quyidagi fikrlardan qaysi biri sizning o‘qish va fikrlash uslubingizni eng aniq ifodalaydi?",
    ["Murakkab va yangi vaziyatlarda ham o‘zimni yo‘qotmay, tahlil orqali yechim topaman", "Aniq qoidalar va tartibli sharoitda juda yuqori natija ko‘rsataman", "Qisqa va qiziqarli topshiriqlarda tez ishlayman, lekin uzoq jarayonda tez charchayman", "Yonimda yo‘l-yo‘riq ko‘rsatuvchi bo‘lsa, ishlashim ancha samarali bo‘ladi"]);

  // ============ MODULE 4 ============
  function m4(id, diff, text, opts, extra) {
    var q = { id: id, moduleId: 4, difficulty: diff, type: 'choice', text: T(text), options: scored(opts, S4) };
    if (extra) Object.keys(extra).forEach(function(k) { q[k] = extra[k]; });
    add(q);
  }
  m4(31, 'easy', "Hozir o‘tirgan joyingizda xonadagi havo haroratini qanday sezyapsiz?",
    ["Juda qulay va mo‘tadil, harorat umuman sezilmayapti", "Biroz salqin yoki biroz iliq, lekin fikrlashga xalaqit bermayapti", "Sezilarli darajada issiq (dim) yoki sovuq", "Juda issiq yoki juda sovuq, diqqatimni chalg‘itmoqda"]);
  m4(32, 'easy', "Sinfxonadagi havoning yangiligi va nafas olish yengilligi qanday?",
    ["Havo toza va yengil, nafas olish oson", "O‘rtacha, biroz turib qolgan havo seziladi", "Havo dim, toza havo yetishmayotgandek", "Juda dim va og‘ir havo, boshda og‘irlik yoki charchoq sezilyapti"]);
  m4(33, 'easy', "Partangiz (yoki ekraningiz) ustidagi yorug‘lik holati sizga qanchalik qulay?",
    ["Yorug‘lik yetarli va tekis, ko‘zga og‘irlik tushmayapti", "Yaxshi, lekin ozgina soya yoki yaltirash bor", "Yorug‘lik xira yoki ko‘zni qamashtiradigan darajada o‘tkir", "Yorug‘lik noqulay, matnni o‘qishda ko‘z tez charchayapti"]);
  m4(34, 'medium', "Xonadagi tovushlar (pichirlash, qadam tovushlari, ko‘cha yoki texnika shovqini) hozir fikrlashingizga qanday ta’sir qilyapti?",
    ["Xona tinch, hech qanday ovoz chalg‘itmayapti", "Past fon ovozlari bor, lekin diqqatimni saqlay olyapman", "Tovushlar vaqti-vaqti bilan fikr zanjirimni uzib qo‘ymoqda", "Shovqin sababli savollarni qayta-qayta o‘qishga majbur bo‘lyapman"]);
  m4(35, 'medium', "Sinfxonadagi havo quruqligi yoki namligi hozirgi holatingizda qanday sezilmoqda?",
    ["Me’yorida, hech qanday noqulaylik yo‘q", "Ozgina quruqlik yoki namlik bor, lekin e’tiborni tortmaydi", "Tomoq qurishi, ko‘z achishishi yoki terlab ketish sezilmoqda", "Kuchli quruqlik yoki namlik tufayli bezovtalik ortmoqda"]);
  m4(36, 'medium', "Ushbu sinfxonada o‘tirganingiz sayin aqliy tetikligingizda qanday o‘zgarish sezyapsiz?",
    ["Boshidan oxirigacha bir xil tetik va hushyorman", "Deyarli o‘zgarish yo‘q, odatdagidekman", "Biroz mudroq bosishi yoki lanjlik paydo bo‘la boshladi", "Havo dimligi yoki harorat sababli fikrlashim sezilarli og‘irlashdi"]);
  m4(37, 'medium', "Hozirgi sinfxona sharoiti mantiqiy va tahliliy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, sharoit qulay", "Odatdagidek ishlayapman, muhit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Sharoit noqulayligi sababli xato qilib qo‘yish ehtimolim ortganini his qilyapman"]);
  m4(38, 'hard', "Odatda dars yoki nazorat ishi paytida sinfxona isib, havo dim bo‘lib ketsa, sizning fikrlash jarayoningizda birinchi bo‘lib nima o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, haroratga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin xato qilmayman", "Sonlar va shartlarni yodda saqlash qiyinlashib, qayta o‘qishimga to‘g‘ri keladi", "Tezda charchab qolaman va murakkab savollarga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq va shamollatilmagan xonada bir dars (45 daqiqa) davomida diqqat bilan ishlaganingizda holatingiz qanday kechadi?",
    ["Dars oxirigacha diqqatimni bir maromda ushlab tura olaman", "Dastlabki 30–35 daqiqa yaxshi ishlayman, keyin biroz tanaffus kerak bo‘ladi", "20–25 daqiqadan so‘ng xayolim tarqalib, oddiy joylarda ham chalg‘iy boshlayman", "Tezda boshim og‘irlashadi, mudroq bosadi va murakkab vazifalarni davom ettira olmayman"], { isSensitivity: true });
  add({ id: 40, moduleId: 4, difficulty: 'hard', type: 'choice', isEnvironmentalFactor: true,
    text: T("Quyidagi xona sharoitlaridan qaysi biri sizning darsda diqqatni saqlashingiz va to‘g‘ri xulosa chiqarishingizga eng ko‘p xalaqit beradi?"),
    options: [
      { text: T("Xona haroratining issiq va havoning dim bo‘lishi"), factor: "Heat / Air" },
      { text: T("Xonadagi ortiqcha shovqin va tovushli chalg‘ituvchilar"), factor: "Acoustic / Noise" },
      { text: T("Yorug‘likning xiraligi yoki doska/daftar/ekranda yaltirash bo‘lishi"), factor: "Lighting / Glare" },
      { text: T("Xonaning haddan tashqari sovuq yoki yelvizak bo‘lishi"), factor: "Cold / Drafts" }
    ] });

  window.COGNITIVE_BANKS = window.COGNITIVE_BANKS || {};
  window.COGNITIVE_BANKS.grade6 = { key: 'grade6', modules: modules, questions: questions };
})();
