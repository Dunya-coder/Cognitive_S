// 7-SINF (GRADE 7) QUESTION BANK — 4 modules, 40 questions.
// Same structure and scoring rules as the other banks. Texts are provided in Uzbek (uz);
// missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G7_M1_PSYCH_STATE',
      name: { uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik testi", en: "Module 1: Psychological State & Cognitive Readiness", ru: "Модуль 1: Психологическое состояние и когнитивная готовность" },
      desc: { uz: "Joriy kayfiyat, xavotir, diqqat, charchoq, uyqu va tashqi chalg‘ituvchi omillarni aniqlash.", en: "Finds out your current mood, worry, focus, tiredness, sleep and outside distractions.", ru: "Определяет текущее настроение, тревогу, внимание, усталость, сон и внешние отвлекающие факторы." },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingiz va odatiy kechinmalaringizdan kelib chiqib, eng mos javobni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — eng muhimi, o‘zingizga nisbatan samimiy bo‘lish.",
        en: "Answer the 10 questions based on your current state and usual experiences and choose the best fitting answer. There are no right or wrong answers — the most important thing is to be sincere with yourself.",
        ru: "Ответьте на 10 вопросов, исходя из вашего текущего состояния и привычных переживаний, и выберите наиболее подходящий ответ. Правильных и неправильных ответов нет — главное, быть искренним с собой."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G7_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Algebra, geometriya, fizika va mantiq asosidagi 7-sinf dasturiga mos topshiriqlar.", en: "Tasks based on algebra, geometry, science and logic that match the 7th-grade programme.", ru: "Задания по алгебре, геометрии, естествознанию и логике по программе 7 класса." },
      instructions: {
        uz: "Quyidagi 10 ta topshiriqni 7-sinf bilim va mantiqiy fikrlash asosida bajaring. Har bir savolga bitta to‘g‘ri javobni belgilang yoki kerakli natijani yozing.",
        en: "Complete the 10 tasks using your 7th-grade knowledge and logical thinking. For each question mark one correct answer or write the required result.",
        ru: "Выполните 10 заданий, опираясь на знания 7 класса и логическое мышление. На каждый вопрос отметьте один правильный ответ или впишите нужный результат."
      },
      estimatedMinutes: 15, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G7_M3_COGNITIVE_FLEXIBILITY',
      name: { uz: "3-Modul: Kognitiv moslashuvchanlik va qaror barqarorligi testi", en: "Module 3: Cognitive Flexibility & Decision Stability", ru: "Модуль 3: Когнитивная гибкость и устойчивость решений" },
      desc: { uz: "O‘quv va loyiha vaziyatlarida yondashuv, xatodan keyingi harakat va o‘zgarishlarga moslashish.", en: "Approach in study and project situations, reaction after a mistake and adapting to change.", ru: "Подход в учебных и проектных ситуациях, действия после ошибки и приспособление к изменениям." },
      instructions: {
        uz: "Quyidagi 10 ta o‘quv va loyiha vaziyatini o‘qing hamda o‘zingizning odatiy harakat uslubingizga eng yaqin variantni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — eng muhimi, haqiqiy odatlaringizni samimiy belgilash.",
        en: "Read the 10 study and project situations and choose the option closest to how you usually act. There are no right or wrong answers — the most important thing is to mark your real habits sincerely.",
        ru: "Прочитайте 10 учебных и проектных ситуаций и выберите вариант, наиболее близкий вашему обычному стилю действий. Правильных и неправильных ответов нет — главное, искренне отметить свои настоящие привычки."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G7_M4_MICROCLIMATE',
      name: { uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi", en: "Module 4: Classroom Microclimate & Sensitivity Test", ru: "Модуль 4: Микроклимат и чувствительность" },
      desc: { uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning diqqat, tezlik va aniqlikka ta’siri.", en: "How classroom temperature, air, light and noise affect focus, speed and accuracy.", ru: "Как температура, воздух, свет и шум в классе влияют на внимание, скорость и точность." },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona muhitidan hamda turli xona sharoitlarida aqliy ishlash tajribangizdan kelib chiqib, quyidagi 10 ta savolga eng mos javobni tanlang.",
        en: "Based on the classroom where the test is held now and your experience of working mentally in different room conditions, choose the best answer to the 10 questions.",
        ru: "Исходя из условий класса, в котором проходит тест, и вашего опыта умственной работы в разных условиях, выберите наиболее подходящий ответ на 10 вопросов."
      },
      estimatedMinutes: 5, color: 'from-sky-500 to-blue-600', questionsCount: 10
    }
  ];

  var S4 = [1, 2, 3, 4];
  var questions = [];
  function add(q) { questions.push(q); }

  // ============ MODULE 1 ============
  add({ id: 1, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Hozirgi paytda ichki holatingizni qanday baholaysiz?"),
    options: scored(["Juda xotirjam, yengil va muvozanatli", "Asosan xotirjam, yengil holatdaman", "Biroz tarang yoki ichki bezovtalik bor", "Juda tarang, bezovta yoki hayajondaman"], S4) });
  add({ id: 2, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Bugungi darslar va kun davomidagi umumiy kayfiyatingiz qanday kechdi?"),
    options: scored(["Juda yaxshi, kayfiyatim ko‘tarinki", "Yaxshi va barqaror", "O‘zgaruvchan, tez-tez kayfiyatim almashdi", "Tushkun, asabiy yoki hafsalam pir bo‘lgan holatda"], S4) });
  add({ id: 3, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Ushbu mantiqiy va tahliliy testni bajarish sizda qanday qiziqish uyg‘otyapti?"),
    options: scored(["Juda qiziq, o‘zimni sinab ko‘rishni istayman", "Qiziqarli, bajargim kelyapti", "Unchalik qiziq emas, shunchaki bajaraman", "Umuman qiziq emas, majburiyat sifatida qarayman"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Ushbu test natijasi qanday chiqishi sizda hozir ichki xavotir uyg‘otyaptimi?"),
    options: scored(["Umuman xavotirlanmayapman", "Juda oz hayajon bor", "O‘rtacha hayajon va natijadan xavotir bor", "Kuchli xavotir, bosim yoki hayajon sezyapman"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir xayolingizni bir nuqtaga jamlash va chalg‘imasdan ishlash qanchalik oson?"),
    options: scored(["Juda oson, diqqatim to‘liq jamlangan", "Asosan oson, katta qiyinchilik yo‘q", "Biroz qiyinlashyapti, vaqti-vaqti bilan xayolim ketyapti", "Juda qiyin, diqqatim tez chalg‘iyapti va bir joyda tutolmayapman"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan mantiqiy, sonli va tahliliy topshiriqlarni bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Qiynalib qolishim yoki bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozirgi daqiqada aqliy charchoqni (bosh zo‘riqishi, lanjlik yoki holsizlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, tetikman", "Juda oz charchoq bor", "O‘rtacha aqliy charchoq sezilyapti", "Juda kuchli charchaganman, aqliy quvvatim past"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim nazorat ishi, imtihon yoki natija baholanadigan vaziyatda odatda o‘zingizni qanday his qilasiz?"),
    options: scored(["Xotirjamligimni saqlayman, fikrim aniq va tartibli ishlaydi", "Ozgina hayajonlanaman, lekin bu fikrlashimga xalaqit bermaydi", "Hayajon sabab ayrim ma’lumotlarni eslash yoki tez qaror chiqarish qiyinlashadi", "Kuchli xavotir tufayli fikrim chalkashib, bilgan narsalarim ham yodimdan ko‘tariladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("So‘nggi kechada qancha uxladingiz va bugungi kunda uyqu yetishmovchiligi holatingizga qanday ta’sir qildi?"),
    options: scored(["Yaxshi va to‘liq uxladim (8–9 soat), o‘zimni tetik his qilyapman", "Yetarli uxladim (7 soat atrofida), holatim barqaror", "Kamroq uxladim (5–6 soat) yoki uyqum bo‘linib chiqdi, biroz lanjlik bor", "Juda kam uxladim yoki uyqusizlik sababli mudroq va diqqat pasayishi kuchli"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun (ayniqsa so‘nggi 2–3 soat ichida) shirinlik, kofe/choy yoki energetik/gazli ichimlik iste’mol qildingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, boshqa tashvish) bormi?"),
    options: scored(["Yo‘q, na stimulyator/shirinlik iste’mol qildim, na chalg‘ituvchi omil bor", "Faqat shirinlik, choy yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil mavjud", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Agar x = −3 bo‘lsa, 2x + 11 ifodaning qiymatini toping."),
    options: correctChoice(["5", "−5", "17", "−17"], 0), correctAnswerIndex: 0 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Uchburchakning ikki burchagi 40° va 65° ga teng. Uchinchi burchagi necha gradus bo‘ladi?"),
    options: correctChoice(["65°", "75°", "85°", "105°"], 1), correctAnswerIndex: 1 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Velosipedchi 2,5 soat davomida o‘rtacha 18 km/soat tezlik bilan harakatlandi. U jami qancha masofa bosib o‘tgan?"),
    options: correctChoice(["36 km", "40 km", "45 km", "54 km"], 2), correctAnswerIndex: 2 });
  // NOTE: with a = 6 the value is 4(a−2) − 3(a+1) = −5, which is not among the options (1, 2, 4, 7).
  // The question is kept exactly as supplied and no option is marked correct until the teacher confirms the intended expression.
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', needsReview: true,
    text: T("Ifodani soddalashtiring va qiymatini toping:\n4(a − 2) − 3(a + 1), bunda a = 6."),
    options: correctChoice(["1", "2", "4", "7"], -1), correctAnswerIndex: -1 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "80",
    text: T("Uchburchakning ichki burchaklari nisbati 2 : 3 : 4 kabi. Eng katta ichki burchak necha gradusga teng?") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "39600",
    text: T("Kitobning narxi 40 000 so‘m edi. Avval uning narxi 10% ga oshirildi, keyin yangi narx yana 10% ga arzonlashtirildi. Kitobning oxirgi narxi necha so‘m bo‘ldi?") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("Tajribada ikkita bir xil idishga bir xil hajmda suv quyildi: birinchisiga xona haroratidagi suv (20 °C), ikkinchisiga esa muz bo‘lakchalari solingan suv qo‘yildi. Ikkala idish ham quyosh nuri tushadigan tokchaga qo‘yildi. Tajriba davomida qaysi holat xulosani buzishi mumkin?"),
    options: correctChoice(["Idishlar shaffof shishadan yasalgan bo‘lsa", "Ikkinchi idishdagi muz to‘liq erib bo‘lgach, harorat o‘lchovi davom ettirilsa", "Birinchi idish deraza yonida, ikkinchisi esa xonaning soyali burchagida turgan bo‘lsa", "Tajriba 30 daqiqa davom etgan bo‘lsa"], 2), correctAnswerIndex: 2 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Tenglamalar sistemasidagi mantiqiy-algebraik bog‘lanishni toping:\nx + y = 9\n2x − y = 3\nUshbu shartlardan x² − y ning qiymatini hisoblang."),
    options: correctChoice(["11", "13", "14", "16"], 0), correctAnswerIndex: 0 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', singleNumber: true, correctAnswer: "20",
    text: T("To‘g‘ri chiziq ustida ketma-ket A, B, C nuqtalar belgilangan. Agar AB = 14 sm va BC kesma uzunligi AB ning 3/7 qismiga teng bo‘lsa, AC kesma uzunligini toping (ikkala mumkin bo‘lgan joylashuvni hisobga oling — faqat C nuqta AB kesma ichida yoki tashqarisida bo‘lishi mumkin; B nuqta A va C orasida deb oling).\nAgar B nuqta A va C orasida yotsa, AC uzunligi necha santimetr?") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Maktab bog‘ida ikki xil o‘g‘it sinovdan o‘tkazildi: A o‘g‘it sepilgan qatordagi ko‘chatlar 24 sm, B o‘g‘it sepilgan qatordagi ko‘chatlar 18 sm, nazorat (o‘g‘itsiz) qatordagi ko‘chatlar esa 15 sm o‘sdi. Qaysi xulosa ilmiy jihatdan eng to‘g‘ri?"),
    options: correctChoice([
      "A o‘g‘it nazorat qatorga nisbatan 9 sm ko‘p o‘sish berdi, lekin tuproq unumdorligi, namlik va yorug‘lik barcha qatorlarda bir xil bo‘lganini tekshirish shart",
      "B o‘g‘it A o‘g‘itdan har doim 6 sm kam samara beradi",
      "O‘g‘itsiz qator eng yomon natija ko‘rsatgani uchun o‘g‘it ishlatish barcha o‘simliklarni ikki baravar o‘stiradi",
      "24 sm va 18 sm o‘rtasidagi farq kichik bo‘lgani uchun tajriba natijasi ahamiyatsiz"], 0), correctAnswerIndex: 0 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "Geografiya, tarix yoki informatika bo‘yicha yangi guruh loyihasini boshlashdan oldin odatda nima qilasiz?",
    ["Avval vazifalarni bosqichlarga bo‘lib, qisqa reja tuzib olaman", "Asosiy g‘oyani belgilab, ish davomida o‘zgartirib boraman", "Reja tuzmasdan, birinchi bo‘lib qo‘lga ilingan qismdan boshlayman", "Guruhdagi boshqa o‘quvchilar qanday boshlashini kutib turaman"]);
  m3(22, 'easy', "Algebra yoki geometriya masalasini yechishda tanlagan yo‘lingiz boshida noto‘g‘ri bo‘lib chiqsa, qanday yo‘l tutasiz?",
    ["Qaysi qadamda xato ketganini aniqlab, boshqa yechim usuliga o‘taman", "Bir oz to‘xtab, o‘sha usulni yana bir bor qayta tekshirib ko‘raman", "Ikkilanib qolaman, o‘qituvchidan yoki sinfdoshimdan tayyor yordam so‘rayman", "Tezda hafsalam pir bo‘lib, masalani keyinga qoldiraman"]);
  m3(23, 'easy', "Yangi mavzu yoki amaliy topshiriq tushuntirilganda o‘rganishning qaysi usuli sizga qulayroq?",
    ["Avval qoida, formula yoki sabab-oqibat mantiqini tushunib olish", "Darhol mashq yoki tajribada sinab ko‘rib, jarayonda anglash", "Aniq bosqichma-bosqich yo‘riqnomaga qarab ketma-ket bajarish", "Eng tanish va oson topshiriqdan boshlab isinish"]);
  m3(24, 'medium', "Fizika yoki kimyo/biologiya amaliy ishida vaqt chegaralangan bo‘lsa, siz uchun qaysi biri ustuvor?",
    ["O‘lchov va hisob-kitoblarni aniq va xatosiz bajarish", "Natijani tezroq oladigan sodda va amaliy tartibni tanlash", "Vazifani qiziqarliroq yoki qulayroq bajarishning yangi yo‘lini topish", "Yo‘riqnomadagi har bir bandga qat’iy amal qilish"]);
  m3(25, 'medium', "Bir kunda ham ertangi nazorat ishiga tayyorlanish, ham taqdimot tayyorlash vazifasi turganda qanday qaror qabul qilasiz?",
    ["Ahamiyati va muddatiga qarab avval bittasini puxta tugatib, keyin ikkinchisiga o‘taman", "Birini tezroq yakunlab, darhol ikkinchisiga o‘taman", "Ikkalasini ham navbatma-navbat, oz-ozdan parallel olib boraman", "Qaysi biri menga osonroq yoki yoqimliroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Guruh loyihasida yoki dars muhokamasida taklifingizga e’tiroz bildirilsa yoki xatoingiz ko‘rsatilsa, o‘zingizni qanday tutasiz?",
    ["Sabab va dalillarni xotirjam eshitib, o‘z yechimimni qayta ko‘rib chiqaman", "O‘z fikrimni qanday asosga tayangan holda tanlaganimni tushuntiraman", "Bahslashmasdan, o‘z bilganimcha davom ettiraman", "Tezda xafa bo‘laman yoki guruhdagi ishtirokimni susaytiraman"]);
  m3(27, 'medium', "Dars jadvali o‘zgarsa, taqdimot vaqti qisqarsa yoki loyiha shartiga yangi talab qo‘shilsa, holatingiz qanday o‘zgaradi?",
    ["Tezda yangi sharoitga moslashib, rejamni qayta tartiblayman", "Biroz vaqt kerak bo‘ladi, lekin keyin yangi tartibga ko‘nikaman", "Asabiylashaman, chunki avval o‘ylab qo‘ygan tartibim buziladi", "Qanday qaytadan boshlashni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "Loyiha yoki amaliy vazifada barcha ma’lumotlar hali to‘liq emas, lekin qaror aytish zarur bo‘lsa, nima qilasiz?",
    ["Mavjud ma’lumotlarni solishtirib, eng asosli va maqbul variantni tanlayman", "Xatosi kamroq va xavfsizroq yo‘lni tutaman", "Muhim ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Ichki taxminimga tayanib, tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Nazorat ishi, loyiha himoyasi yoki fan musobaqasida kutilganidan pastroq natija olsangiz, keyingi qadamingiz qanday bo‘ladi?",
    ["Qaysi bo‘limda xato qilganimni tahlil qilib, o‘qish usulimni o‘zgartiraman", "Biroz kayfiyatim tushadi, lekin keyingi safar yaxshiroq natija uchun harakat qilaman", "O‘z kuchimga shubha qila boshlayman", "Keyingi safar ham shunday bo‘lsa kerak deb, harakatni bo‘shashtiraman"]);
  m3(30, 'hard', "Quyidagi fikrlardan qaysi biri dars va loyihalardagi qaror uslubingizni eng to‘g‘ri aks ettiradi?",
    ["Yangi yoki murakkab shartlarda ham o‘zimni yo‘qotmay, tahlil asosida yechim topaman", "Aniq qoida va barqaror sharoitda yuqori va ishonchli natija ko‘rsataman", "Qisqa va qiziqarli topshiriqlarda tez harakat qilaman, lekin uzoq jarayonda tez charchayman", "Yonimda aniq yo‘l ko‘rsatuvchi yoki ko‘mak bo‘lsa, ishlashim ancha osonlashadi"]);

  // ============ MODULE 4 ============
  function m4(id, diff, text, opts, extra) {
    var q = { id: id, moduleId: 4, difficulty: diff, type: 'choice', text: T(text), options: scored(opts, S4) };
    if (extra) Object.keys(extra).forEach(function(k) { q[k] = extra[k]; });
    add(q);
  }
  m4(31, 'easy', "Hozir o‘tirgan joyingizda sinfxonadagi havo haroratini qanday his qilyapsiz?",
    ["Juda qulay va mo‘tadil, na issiq, na sovuq sezilmoqda", "Biroz salqin yoki biroz iliq, lekin fikrlashga xalaqit bermayapti", "Sezilarli darajada issiq (dim) yoki sovuq", "Juda issiq yoki juda sovuq, diqqatni saqlashga jiddiy xalaqit bermoqda"]);
  m4(32, 'easy', "Sinfxonadagi havoning yangiligi va nafas olish yengilligi hozir qanday?",
    ["Havo toza va yengil, nafas olish erkin", "O‘rtacha, biroz turib qolgan havo seziladi", "Havo dim, toza havo oqimi yetishmayotgandek", "Juda dim va og‘ir havo, boshda og‘irlik yoki holsizlik sezilmoqda"]);
  m4(33, 'easy', "Ish joyingiz (partangiz yoki ekraningiz) ustidagi yorug‘lik darajasi sizga qanchalik qulay?",
    ["Yorug‘lik yetarli va bir tekis, ko‘zga zo‘riqish tushmayapti", "Yaxshi, lekin ozgina soya yoki yaltirash bor", "Yorug‘lik xira yoki ko‘zni qamashtiradigan darajada o‘tkir", "Yorug‘lik noqulay, matn va chizmalarni o‘qishda ko‘z tez charchayapti"]);
  m4(34, 'medium', "Xonadagi tashqi va ichki tovushlar (pichirlash, qadamlar, ko‘cha yoki texnika shovqini) hozir fikrlashingizga qanday ta’sir qilyapti?",
    ["Xona tinch, hech qanday tovush chalg‘itmayapti", "Past fon tovushlari bor, lekin diqqatimni to‘liq ushlab tura olyapman", "Tovushlar vaqti-vaqti bilan fikr zanjirimni bo‘lib qo‘ymoqda", "Shovqin sababli shartlarni qayta-qayta o‘qishga va tekshirishga majbur bo‘lyapman"]);
  m4(35, 'medium', "Sinfxonadagi havo namligi yoki quruqligi hozirgi jismoniy holatingizda qanday sezilmoqda?",
    ["Me’yorida, hech qanday noqulaylik yo‘q", "Ozgina quruqlik yoki namlik bor, lekin e’tiborni tortmaydi", "Tomoq qurishi, ko‘z achishishi yoki terlab ketish sezilmoqda", "Kuchli quruqlik yoki namlik tufayli bezovtalik va chalg‘ish ortmoqda"]);
  m4(36, 'medium', "Ushbu sinfxonada o‘tirganingiz sayin aqliy tetikligingizda qanday o‘zgarish sezyapsiz?",
    ["Boshidan oxirigacha bir xil tetik va hushyorman", "Deyarli o‘zgarish yo‘q, odatdagidek ishlayapman", "Biroz mudroq bosishi yoki aqliy lanjlik paydo bo‘la boshladi", "Havo dimligi yoki harorat sababli fikrlashim sezilarli sekinlashdi"]);
  m4(37, 'medium', "Hozirgi sinfxona muhiti algebraik hisoblashlar va mantiqiy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, muhit juda qulay", "Odatdagidek ishlayapman, sharoit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Muhit noqulayligi sababli e’tiborsizlik xatosi qilish ehtimolim ortganini his qilyapman"]);
  m4(38, 'hard', "Odatda dars yoki nazorat ishi paytida sinfxona isib, havo dim bo‘lib ketsa, sizning aqliy faoliyatingizda birinchi bo‘lib qaysi jarayon o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, harorat o‘zgarishiga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin aniqlik saqlanadi", "Ishchi xotiram susayadi: oraliq sonlar va shartlarni yodda tutish qiyinlashib, qayta o‘qishga to‘g‘ri keladi", "Tezda aqliy charchoq bosadi va murakkab masalalarni oxirigacha tahlil qilishga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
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
  window.COGNITIVE_BANKS.grade7 = { key: 'grade7', modules: modules, questions: questions };
})();
