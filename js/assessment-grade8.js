// 8-SINF (GRADE 8) QUESTION BANK — 4 modules, 40 questions.
// Scoring follows the researcher key supplied with the test (same rules as the other banks).
// Texts are provided in Uzbek (uz); missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G8_M1_PSYCH_STATE',
      name: { uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik testi", en: "Module 1: Psychological State & Cognitive Readiness", ru: "Модуль 1: Психологическое состояние и когнитивная готовность" },
      desc: { uz: "Joriy kayfiyat, xavotir, diqqat, aqliy charchoq, uyqu va tashqi chalg‘ituvchi omillarni aniqlash.", en: "Finds out your current mood, worry, focus, mental tiredness, sleep and outside distractions.", ru: "Определяет текущее настроение, тревогу, внимание, умственную усталость, сон и внешние отвлекающие факторы." },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingiz va odatiy kechinmalaringizdan kelib chiqib, eng mos javobni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning ilmiy aniqligi sizning samimiy javobingizga bog‘liq.",
        en: "Answer the 10 questions based on your current state and usual experiences and choose the best fitting answer. There are no right or wrong answers — the scientific accuracy of the result depends on your sincere answers.",
        ru: "Ответьте на 10 вопросов, исходя из вашего текущего состояния и привычных переживаний, и выберите наиболее подходящий ответ. Правильных и неправильных ответов нет — научная точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G8_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Algebra, geometriya, fizika va kimyo asosidagi 8-sinf dasturiga mos topshiriqlar.", en: "Tasks based on algebra, geometry, physics and chemistry that match the 8th-grade programme.", ru: "Задания по алгебре, геометрии, физике и химии по программе 8 класса." },
      instructions: {
        uz: "Quyidagi 10 ta topshiriqni 8-sinf bilim va mantiqiy tahlil asosida bajaring. Har bir savolda bitta to‘g‘ri javobni tanlang yoki kerakli natijani yozing.",
        en: "Complete the 10 tasks using your 8th-grade knowledge and logical analysis. For each question choose one correct answer or write the required result.",
        ru: "Выполните 10 заданий, опираясь на знания 8 класса и логический анализ. В каждом вопросе выберите один правильный ответ или впишите нужный результат."
      },
      estimatedMinutes: 15, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G8_M3_COGNITIVE_FLEXIBILITY',
      name: { uz: "3-Modul: Kognitiv moslashuvchanlik va qaror barqarorligi testi", en: "Module 3: Cognitive Flexibility & Decision Stability", ru: "Модуль 3: Когнитивная гибкость и устойчивость решений" },
      desc: { uz: "O‘quv, laboratoriya va loyiha vaziyatlarida yondashuv, xatodan keyingi harakat va o‘zgarishlarga moslashish.", en: "Approach in study, laboratory and project situations, reaction after a mistake and adapting to change.", ru: "Подход в учебных, лабораторных и проектных ситуациях, действия после ошибки и приспособление к изменениям." },
      instructions: {
        uz: "Quyidagi 10 ta o‘quv, laboratoriya va loyiha vaziyatini o‘qing hamda o‘zingizning odatiy harakat uslubingizga eng mos variantni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning aniqligi samimiy javobingizga bog‘liq.",
        en: "Read the 10 study, laboratory and project situations and choose the option that best matches how you usually act. There are no right or wrong answers — the accuracy of the result depends on your sincere answers.",
        ru: "Прочитайте 10 учебных, лабораторных и проектных ситуаций и выберите вариант, который лучше всего соответствует вашему обычному стилю действий. Правильных и неправильных ответов нет — точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G8_M4_MICROCLIMATE',
      name: { uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi", en: "Module 4: Classroom Microclimate & Sensitivity Test", ru: "Модуль 4: Микроклимат и чувствительность" },
      desc: { uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning diqqat, tezlik va aniqlikka ta’siri.", en: "How classroom temperature, air, light and noise affect focus, speed and accuracy.", ru: "Как температура, воздух, свет и шум в классе влияют на внимание, скорость и точность." },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona sharoitidan hamda turli muhitlarda aqliy ishlash tajribangizdan kelib chiqib, quyidagi 10 ta savolga eng mos javobni tanlang.",
        en: "Based on the classroom where the test is held now and your experience of working mentally in different environments, choose the best answer to the 10 questions.",
        ru: "Исходя из условий класса, в котором проходит тест, и вашего опыта умственной работы в разных условиях, выберите наиболее подходящий ответ на 10 вопросов."
      },
      estimatedMinutes: 5, color: 'from-sky-500 to-blue-600', questionsCount: 10
    }
  ];

  var S4 = [1, 2, 3, 4];
  var questions = [];
  function add(q) { questions.push(q); }

  // ============ MODULE 1 ============
  add({ id: 1, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Hozirgi daqiqada ichki psixologik holatingizni qanday baholaysiz?"),
    options: scored(["Juda xotirjam, muvozanatli va yengil", "Asosan xotirjam, barqaror holatdaman", "Biroz taranglik yoki ichki bezovtalik sezilyapti", "Kuchli taranglik, bezovtalik yoki hayajon holatidaman"], S4) });
  add({ id: 2, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Bugungi kun davomida umumiy kayfiyatingiz va emotsional foningiz qanday kechdi?"),
    options: scored(["Barqaror va ko‘tarinki", "Yaxshi, odatiy ishchi holatda", "O‘zgaruvchan, tez-tez kayfiyatim pasayib-ko‘tarildi", "Tushkun, asabiy yoki horg‘in holatda"], S4) });
  add({ id: 3, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Ushbu mantiqiy va tahliliy topshiriqlarni bajarish sizda qanday ichki munosabat uyg‘otyapti?"),
    options: scored(["Qiziqish bilan, o‘z imkoniyatimni sinab ko‘rishni istayman", "Oddiy ishchi qiziqish bor", "Unchalik qiziq emas, shunchaki bajarish kerak deb qarayman", "Umuman qiziqish yo‘q, majburiyat sifatida bajarayapman"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi yoki qanday baholanishi sizda hozir xavotir uyg‘otyaptimi?"),
    options: scored(["Umuman xavotirlanmayapman", "Juda oz darajada hayajon bor", "O‘rtacha hayajon va natijadan xavotir bor", "Kuchli bosim, xavotir yoki o‘zimga nisbatan ikkilanish sezyapman"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir diqqatingizni bitta topshiriqqa uzoqroq jamlash va tashqi/ichki fikrlardan chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim to‘liq boshqaruv ostida", "Asosan oson, jiddiy qiyinchilik yo‘q", "Biroz qiyinlashyapti, xayolim vaqti-vaqti bilan boshqa mavzularga ketyapti", "Juda qiyin, diqqatimni jamlab ushlab turishga qiynalyapman"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan tahliliy, fanlararo va mantiqiy savollarni muvaffaqiyatli bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Qiynalib qolishim yoki bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozirgi paytda aqliy charchoqni (bosh zo‘riqishi, fikr sekinlashishi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, aqlan tetikman", "Juda oz charchoq bor, lekin samaradorlikka ta’sir qilmaydi", "O‘rtacha aqliy charchoq sezilyapti", "Kuchli charchaganman, aqliy quvvatim va tezligim past"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim nazorat ishi, imtihon yoki murakkab topshiriq vaqti cheklangan bo‘lsa, odatda fikrlash jarayoningizda nima yuz beradi?"),
    options: scored(["Xotirjamligimni saqlayman, fikrim aniq va tizimli ishlaydi", "Biroz hayajonlanaman, ammo bu tahlil va hisob-kitobga xalaqit bermaydi", "Hayajon sabab ayrim qoidalar yoki oraliq qadamlarni eslash qiyinlashadi", "Kuchli bosim tufayli fikrim chalkashib, bilgan narsalarim ham xayolimdan ko‘tariladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("So‘nggi kechada qancha uxladingiz va bugungi aqliy tetikligingizda uyqu rejimi qanday aks etmoqda?"),
    options: scored(["To‘liq va sifatli uxladim (8–9 soat), ertalabdan beri tetikman", "Yetarli uxladim (7 soat atrofida), holatim barqaror", "Kamroq uxladim (5–6 soat) yoki uyqum kech/bo‘linib kechdi, biroz lanjlik bor", "Juda kam uxladim (5 soatdan kam) yoki uyqusizlik sababli mudroq va diqqat susayishi kuchli"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun (ayniqsa so‘nggi 2–3 soat ichida) shirinlik, kofe/achchiq choy yoki energetik/gazli ichimlik iste’mol qildingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, boshqa muammo) bormi?"),
    options: scored(["Yo‘q, na stimulyator/shirinlik iste’mol qildim, na chalg‘ituvchi omil mavjud", "Faqat shirinlik, choy/kofe yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil bor", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 (key supplied by the teacher) ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Ifodaning qiymatini toping:\n√49 + √81 − √25"),
    options: correctChoice(["9", "11", "13", "15"], 1), correctAnswerIndex: 1 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("To‘g‘ri burchakli uchburchakning katetlari 6 sm va 8 sm ga teng. Gipotenuzasi uzunligini toping."),
    options: correctChoice(["9 sm", "10 sm", "12 sm", "14 sm"], 1), correctAnswerIndex: 1 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Massasi 400 g va hajmi 200 sm³ bo‘lgan jismning zichligi (ρ = m / V) qanchaga teng?"),
    options: correctChoice(["0,5 g/sm³", "1,5 g/sm³", "2 g/sm³", "4 g/sm³"], 2), correctAnswerIndex: 2 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Agar x = 5 bo‘lsa, quyidagi algebraik ifodaning qiymatini hisoblang:\n(x + 3)² − x(x + 6)"),
    options: correctChoice(["3", "6", "9", "15"], 2), correctAnswerIndex: 2 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', unordered: true, correctAnswer: "3, 4",
    text: T("Kvadrat tenglamaning ildizlarini toping:\nx² − 7x + 12 = 0") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "20",
    text: T("120 g suvga 30 g osh tuzi eritildi. Hosil bo‘lgan eritmadagi tuzning massa ulushi (necha foiz) qanchaga teng?") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("O‘quvchi ikkita bir xil lampochka va batareyadan foydalanib elektr zanjiri yig‘di: birinchi tajribada lampochkalar ketma-ket, ikkinchisida parallel ulandi. Ikkinchi tajribada lampochkalar yorqinroq yondi. Ammo o‘quvchi birinchi tajribada eskiroq, ikkinchi tajribada esa yangi batareya ishlatgan edi. Bu holat nimani anglatadi?"),
    options: correctChoice(["Parallel ulanish har doim batareyani tezroq quvvatlantiradi", "Xulosa ishonchsiz, chunki zanjir turi bilan birga quvvat manbai (batareya) ham o‘zgartirilgan", "Ketma-ket ulanishda elektr toki umuman oqmaydi", "Lampochkalarning yorqinligi faqat simning rangiga bog‘liq"], 1), correctAnswerIndex: 1 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice', text: T("Agar a + b = 10 va ab = 21 bo‘lsa, a² + b² ning qiymatini toping."),
    options: correctChoice(["58", "62", "79", "100"], 0), correctAnswerIndex: 0 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', singleNumber: true, correctAnswer: "10",
    text: T("Rombning diagonallari 12 sm va 16 sm ga teng. Rombning tomoni uzunligini toping.\n(Eslatma: romb diagonallari kesishish nuqtasida teng ikkiga bo‘linadi va o‘zaro perpendikulyar bo‘ladi)") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Kimyo laboratoriya ishida o‘quvchilar haroratning modda erish tezligiga ta’sirini o‘rganishdi. 20 °C dagi suvda 10 g tuz 60 soniyada, 50 °C dagi suvda 10 g tuz 25 soniyada, 80 °C dagi suvda esa 10 g tuz 12 soniyada to‘liq eridi. Qaysi xulosa ilmiy jihatdan eng aniq va asosli?"),
    options: correctChoice([
      "Harorat ortishi bilan erish tezligi chiziqli bo‘lmagan holda ortdi (erish vaqti qisqardi), lekin suv hajmi va aralashtirish tezligi barcha idishlarda bir xil bo‘lishi shart",
      "Suv harorati 100 °C ga yetganda tuz umuman erimaydi",
      "20 °C va 80 °C o‘rtasidagi farq tasodifiy bo‘lib, harorat erish tezligiga ta’sir qilmaydi",
      "Erish vaqti faqat idishning materialiga bog‘liq"], 0), correctAnswerIndex: 0 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "Fizika, kimyo yoki informatika bo‘yicha yangi amaliy loyihani boshlashdan oldin odatda qanday yo‘l tutasiz?",
    ["Avval maqsad, kerakli resurslar va bajarish bosqichlari bo‘yicha qisqa reja tuzaman", "Umumiy yo‘nalishni belgilab, jarayon davomida vaziyatga qarab moslashtiraman", "Reja tuzmasdan, birinchi qo‘lga ilingan yoki oson qismdan boshlab yuboraman", "Guruhdagi boshqa o‘quvchilar qanday boshlashini kutib turaman"]);
  m3(22, 'easy', "Kvadrat tenglama yoki Pifagor teoremasiga oid masalani yechishda tanlagan usulingiz noto‘g‘ri natija bersa, nima qilasiz?",
    ["Qaysi bosqichda xato ketganini tahlil qilib, boshqa yechim usuliga o‘taman", "O‘sha usulda yana bir bor qayta hisoblab ko‘raman", "Ikkilanib qolaman, o‘qituvchidan yoki sinfdoshimdan tayyor yo‘l so‘rayman", "Tezda hafsalam pir bo‘lib, masalani keyinga qoldiraman"]);
  m3(23, 'easy', "Yangi laboratoriya ishi yoki murakkab mavzu tushuntirilganda o‘rganishning qaysi usuli sizga qulayroq?",
    ["Avval nazariy qoida, formula va sabab-oqibat bog‘lanishini to‘liq tushunib olish", "Darhol tajriba yoki mashqda sinab ko‘rib, jarayonda anglash", "Bosqichma-bosqich yozilgan aniq yo‘riqnomaga qarab bajarish", "Eng sodda va tanish qismidan boshlab kirishish"]);
  m3(24, 'medium', "Fizika yoki kimyo laboratoriya ishida vaqt chegaralangan bo‘lsa, siz uchun qaysi jihat ustuvor?",
    ["O‘lchovlar, birliklar va hisob-kitoblarni aniq va xatosiz bajarish", "Natijaga tezroq olib boradigan sodda va amaliy usulni tanlash", "Tajribani qulayroq yoki aniqroq o‘tkazishning yangicha yo‘lini sinab ko‘rish", "Yo‘riqnomadagi ketma-ketlikdan zarracha chetga chiqmaslik"]);
  m3(25, 'medium', "Bir kunda ham ertangi nazorat ishiga tayyorlanish, ham guruh taqdimotini yakunlash kerak bo‘lsa, qanday qaror qilasiz?",
    ["Muhimlik va muddatiga qarab avval bittasini puxta tugatib, keyin ikkinchisiga o‘taman", "Birini tezroq yakunlab, darhol ikkinchisiga kirishaman", "Ikkalasini ham navbatma-navbat, parallel olib borishga harakat qilaman", "Qaysi biri menga osonroq yoki qiziqroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Guruh loyihasi yoki dars muhokamasida taklifingizga e’tiroz bildirilsa yoki hisob-kitobingizdagi xato ko‘rsatilsa, qanday munosabat bildirasiz?",
    ["Dalillarni xotirjam eshitib, o‘z yechimimni qayta tekshirib chiqaman", "O‘z fikrimni qaysi formula yoki faktga tayanib tanlaganimni asoslab beraman", "Bahslashmasdan, indamay o‘z variantimda qolaman", "Tezda ranjib qolaman yoki muhokamadagi faolligimni susaytiraman"]);
  m3(27, 'medium', "Tajriba davomida asbob kutilmaganda ishlamay qolsa yoki loyiha shartiga yangi talab qo‘shilsa, holatingiz qanday o‘zgaradi?",
    ["Tezda muqobil yechim topib, rejamni yangi shartga moslayman", "Biroz vaqt o‘tgach vaziyatga ko‘nikib, davom etaman", "Asabiylashaman, chunki avvalgi tayyorgarligim buzildi", "Qanday davom etishni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "Amaliy ish yoki tahliliy vazifada barcha ma’lumotlar hali to‘liq emas, lekin tezda qaror qabul qilish zarur bo‘lsa, nima qilasiz?",
    ["Mavjud ma’lumotlarni tahlil qilib, eng asosli va ehtimoli yuqori variantni tanlayman", "Xatosi kamroq va xavfsizroq yo‘lni tutaman", "Yetishmayotgan ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Taxminimga tayanib, tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim nazorat ishi, loyiha himoyasi yoki fan olimpiadasida kutilganidan pastroq natija olsangiz, keyingi qadamingiz qanday bo‘ladi?",
    ["Qaysi mavzu va bosqichda xato qilganimni aniqlab, tayyorgarlik strategiyamni o‘zgartiraman", "Biroz xafa bo‘laman, lekin keyingi safar yaxshiroq natija uchun harakatda davom etaman", "O‘z qobiliyatimga shubha qila boshlayman", "Keyingi safar ham shunday bo‘ladi deb, harakatni susaytiraman"]);
  m3(30, 'hard', "Quyidagi fikrlardan qaysi biri murakkab dars va loyihalardagi qaror uslubingizni eng aniq ifodalaydi?",
    ["Yangi va noaniq shartlarda ham o‘zimni yo‘qotmay, tahlil orqali yechim topaman", "Aniq qoida, formula va tartibli sharoitda eng yuqori natija ko‘rsataman", "Qisqa va qiziqarli topshiriqlarda tez ishlayman, lekin uzoq jarayonda tez charchayman", "Yonimda aniq yo‘l-yo‘riq ko‘rsatuvchi bo‘lsa, ishlashim ancha samarali bo‘ladi"]);

  // ============ MODULE 4 ============
  function m4(id, diff, text, opts, extra) {
    var q = { id: id, moduleId: 4, difficulty: diff, type: 'choice', text: T(text), options: scored(opts, S4) };
    if (extra) Object.keys(extra).forEach(function(k) { q[k] = extra[k]; });
    add(q);
  }
  m4(31, 'easy', "Hozir o‘tirgan joyingizda sinfxonadagi havo haroratini qanday baholaysiz?",
    ["Juda qulay va mo‘tadil, issiq yoki sovuq umuman sezilmayapti", "Biroz salqin yoki biroz iliq, lekin diqqatga xalaqit bermayapti", "Sezilarli darajada issiq (dim) yoki sovuq", "Juda issiq yoki juda sovuq, fikrni jamlashga jiddiy xalaqit bermoqda"]);
  m4(32, 'easy', "Sinfxonadagi havoning yangiligi va nafas olish yengilligi hozir qanday?",
    ["Havo toza va yengil, nafas olish erkin", "O‘rtacha, biroz turib qolgan havo seziladi", "Havo dim, toza havo almashinuvi yetishmayotgandek", "Juda dim va og‘ir havo, boshda og‘irlik yoki holsizlik sezilmoqda"]);
  m4(33, 'easy', "Partangiz (yoki ekran/doska) ustidagi yorug‘lik darajasi sizga qanchalik qulay?",
    ["Yorug‘lik yetarli va bir tekis, ko‘zga zo‘riqish tushmayapti", "Yaxshi, lekin ozgina soya yoki yaltirash bor", "Yorug‘lik xira yoki ko‘zni qamashtiradigan darajada o‘tkir", "Yorug‘lik noqulay, formula va chizmalarni o‘qishda ko‘z tez charchayapti"]);
  m4(34, 'medium', "Xonadagi tashqi va ichki tovushlar (pichirlash, qadamlar, ko‘cha yoki texnika shovqini) hozir fikrlashingizga qanday ta’sir qilyapti?",
    ["Xona tinch, hech qanday tovush chalg‘itmayapti", "Past fon tovushlari bor, lekin diqqatimni to‘liq saqlay olyapman", "Tovushlar vaqti-vaqti bilan fikr zanjirimni uzib qo‘ymoqda", "Shovqin sababli masala shartlarini qayta-qayta o‘qishga majbur bo‘lyapman"]);
  m4(35, 'medium', "Sinfxonadagi havo namligi yoki quruqligi hozirgi jismoniy holatingizda qanday sezilmoqda?",
    ["Me’yorida, hech qanday noqulaylik yo‘q", "Ozgina quruqlik yoki namlik bor, lekin e’tiborni tortmaydi", "Tomoq qurishi, ko‘z achishishi yoki terlab ketish sezilmoqda", "Kuchli quruqlik yoki namlik tufayli bezovtalik va chalg‘ish ortmoqda"]);
  m4(36, 'medium', "Ushbu sinfxonada o‘tirganingiz sayin aqliy tetikligingizda qanday o‘zgarish sezyapsiz?",
    ["Boshidan oxirigacha bir xil tetik va hushyorman", "Deyarli o‘zgarish yo‘q, odatdagidek ishlayapman", "Biroz mudroq bosishi yoki aqliy lanjlik paydo bo‘la boshladi", "Havo dimligi yoki harorat sababli fikrlashim sezilarli sekinlashdi"]);
  m4(37, 'medium', "Hozirgi sinfxona muhiti ko‘p bosqichli algebraik hisoblashlar va tahliliy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, muhit juda qulay", "Odatdagidek ishlayapman, sharoit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Muhit noqulayligi sababli ishora yoki hisob-kitob xatosi qilish ehtimolim ortgan"]);
  m4(38, 'hard', "Odatda dars, laboratoriya yoki nazorat ishi paytida sinfxona isib, havo dim bo‘lib ketsa, aqliy faoliyatingizda birinchi bo‘lib qaysi jarayon o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, harorat o‘zgarishiga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin aniqlik saqlanadi", "Ishchi xotiram susayadi: oraliq natijalar va formulalarni yodda tutish qiyinlashib, qayta o‘qishga to‘g‘ri keladi", "Tezda aqliy charchoq bosadi va murakkab masalalarni oxirigacha tahlil qilishga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq va shamollatilmagan xonada bir dars (45 daqiqa) davomida uzluksiz aqliy mehnat qilganingizda holatingiz qanday kechadi?",
    ["Dars oxirigacha diqqatim va fikrlash aniqligimni bir maromda saqlay olaman", "Dastlabki 30–35 daqiqa samarali ishlayman, oxirgi 10 daqiqada biroz toliqish seziladi", "20–25 daqiqadan so‘ng diqqatim tarqalib, oddiy hisob-kitoblarda ham chalg‘iy boshlayman", "Tezda boshim og‘irlashadi, mudroq bosadi va murakkab tahliliy vazifalarni davom ettirish qiyinlashadi"], { isSensitivity: true });
  add({ id: 40, moduleId: 4, difficulty: 'hard', type: 'choice', isEnvironmentalFactor: true,
    text: T("Quyidagi xona sharoitlaridan qaysi biri sizning darsda murakkab masalalarni yechishingiz va to‘g‘ri qaror qabul qilishingizga eng ko‘p salbiy ta’sir ko‘rsatadi?"),
    options: [
      { text: T("Xona haroratining yuqori (issiq) va havoning dim bo‘lishi"), factor: "Heat / Air" },
      { text: T("Xonadagi ortiqcha shovqin va tovushli chalg‘ituvchilar"), factor: "Acoustic / Noise" },
      { text: T("Yorug‘likning xiraligi yoki doska/daftar/ekranda yaltirash bo‘lishi"), factor: "Lighting / Glare" },
      { text: T("Xonaning haddan tashqari sovuq yoki yelvizak bo‘lishi"), factor: "Cold / Drafts" }
    ] });

  window.COGNITIVE_BANKS = window.COGNITIVE_BANKS || {};
  window.COGNITIVE_BANKS.grade8 = { key: 'grade8', modules: modules, questions: questions };
})();
