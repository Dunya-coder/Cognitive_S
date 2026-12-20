// 10-SINF (GRADE 10) QUESTION BANK — 4 modules, 40 questions.
// Scoring follows the researcher key supplied with the test (same rules as the other banks).
// Texts are provided in Uzbek (uz); missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G10_M1_PSYCH_STATE',
      name: { uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik testi", en: "Module 1: Psychological State & Cognitive Readiness", ru: "Модуль 1: Психологическое состояние и когнитивная готовность" },
      desc: { uz: "Joriy kayfiyat, xavotir, diqqat, aqliy charchoq, uyqu va tashqi chalg‘ituvchi omillarni aniqlash.", en: "Finds out your current mood, worry, focus, mental tiredness, sleep and outside distractions.", ru: "Определяет текущее настроение, тревогу, внимание, умственную усталость, сон и внешние отвлекающие факторы." },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingiz va odatiy kechinmalaringizdan kelib chiqib, eng mos variantni belgilang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning ilmiy aniqligi sizning samimiy javobingizga bog‘liq.",
        en: "Answer the 10 questions based on your current state and usual experiences and mark the option that suits you best. There are no right or wrong answers — the scientific accuracy of the result depends on your sincere answers.",
        ru: "Ответьте на 10 вопросов, исходя из вашего текущего состояния и привычных переживаний, и выберите наиболее подходящий вариант. Правильных и неправильных ответов нет — научная точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G10_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Logarifmlar, hosila, kombinatorika, stereometriya, fizika va kimyo asosidagi 10-sinf topshiriqlari.", en: "10th-grade tasks on logarithms, derivatives, combinatorics, geometry, physics and chemistry.", ru: "Задания для 10 класса по логарифмам, производной, комбинаторике, стереометрии, физике и химии." },
      instructions: {
        uz: "Quyidagi 10 ta topshiriqni 10-sinf bilim va mantiqiy tahlil asosida bajaring. Har bir savolda bitta to‘g‘ri javobni tanlang yoki kerakli natijani yozing.",
        en: "Complete the 10 tasks using your 10th-grade knowledge and logical analysis. For each question choose one correct answer or write the required result.",
        ru: "Выполните 10 заданий, опираясь на знания 10 класса и логический анализ. В каждом вопросе выберите один правильный ответ или впишите нужный результат."
      },
      estimatedMinutes: 15, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G10_M3_COGNITIVE_FLEXIBILITY',
      name: { uz: "3-Modul: Kognitiv moslashuvchanlik va qaror barqarorligi testi", en: "Module 3: Cognitive Flexibility & Decision Stability", ru: "Модуль 3: Когнитивная гибкость и устойчивость решений" },
      desc: { uz: "O‘quv, laboratoriya va OTMga tayyorgarlik vaziyatlarida yondashuv, xatodan keyingi harakat va moslashuv.", en: "Approach in study, laboratory and university-prep situations, reaction after a mistake and adaptability.", ru: "Подход в учебных, лабораторных и предвузовских ситуациях, действия после ошибки и адаптация." },
      instructions: {
        uz: "Quyidagi 10 ta o‘quv, laboratoriya va OTMga tayyorgarlik vaziyatini o‘qing hamda o‘zingizning odatiy harakat uslubingizga eng mos variantni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning ilmiy aniqligi sizning samimiy javobingizga bog‘liq.",
        en: "Read the 10 study, laboratory and university-prep situations and choose the option that best matches how you usually act. There are no right or wrong answers — the scientific accuracy of the result depends on your sincere answers.",
        ru: "Прочитайте 10 учебных, лабораторных и предвузовских ситуаций и выберите вариант, который лучше всего соответствует вашему обычному стилю действий. Правильных и неправильных ответов нет — научная точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G10_M4_MICROCLIMATE',
      name: { uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi", en: "Module 4: Classroom Microclimate & Sensitivity Test", ru: "Модуль 4: Микроклимат и чувствительность" },
      desc: { uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning diqqat, tezlik va aniqlikka ta’siri.", en: "How classroom temperature, air, light and noise affect focus, speed and accuracy.", ru: "Как температура, воздух, свет и шум в классе влияют на внимание, скорость и точность." },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona muhitidan hamda turli xona sharoitlarida aqliy ishlash va blok-test/imtihon topshirish tajribangizdan kelib chiqib, quyidagi 10 ta savolga eng mos variantni tanlang.",
        en: "Based on the classroom where the test is held now and your experience of working mentally and taking exams in different room conditions, choose the best option for the 10 questions.",
        ru: "Исходя из условий класса, в котором проходит тест, и вашего опыта умственной работы и сдачи экзаменов в разных условиях, выберите наиболее подходящий вариант на 10 вопросов."
      },
      estimatedMinutes: 5, color: 'from-sky-500 to-blue-600', questionsCount: 10
    }
  ];

  var S4 = [1, 2, 3, 4];
  var questions = [];
  function add(q) { questions.push(q); }

  // ============ MODULE 1 ============
  add({ id: 1, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Hozirgi daqiqada ichki psixologik holatingizni qanday baholaysiz?"),
    options: scored(["Juda xotirjam, muvozanatli va yengil", "Asosan xotirjam, ishchi holatdaman", "Biroz taranglik yoki ichki bezovtalik sezilyapti", "Kuchli taranglik, bezovtalik yoki hayajon holatidaman"], S4) });
  add({ id: 2, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Bugungi kun davomida umumiy kayfiyatingiz va emotsional foningiz qanday kechdi?"),
    options: scored(["Barqaror va ko‘tarinki", "Yaxshi, odatiy maromda", "O‘zgaruvchan, tez-tez kayfiyatim pasayib-ko‘tarildi", "Tushkun, asabiy yoki horg‘in holatda"], S4) });
  add({ id: 3, moduleId: 1, difficulty: 'easy', type: 'choice', text: T("Ushbu mantiqiy va tahliliy topshiriqlarni bajarishga bo‘lgan ichki munosabatingiz qanday?"),
    options: scored(["Qiziqish bilan, o‘z tahliliy salohiyatimni sinab ko‘rmoqchiman", "Oddiy ishchi qiziqish bor", "Unchalik qiziq emas, shunchaki bajarish kerak deb qarayman", "Umuman qiziqish yo‘q, majburiyat sifatida bajarayapman"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi yoki qanday baholanishi sizda hozir ichki xavotir uyg‘otyaptimi?"),
    options: scored(["Umuman xavotirlanmayapman", "Juda oz darajada hayajon bor", "O‘rtacha hayajon va natijadan xavotir bor", "Kuchli bosim, xavotir yoki o‘zimga nisbatan ikkilanish sezyapman"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir diqqatingizni murakkab topshiriqqa uzoqroq jamlash va boshqa o‘y-fikrlardan (o‘qish yuklamasi, kelajak rejalari, shaxsiy masalalar) chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim to‘liq boshqaruv ostida", "Asosan oson, jiddiy qiyinchilik yo‘q", "Biroz qiyinlashyapti, xayolim vaqti-vaqti bilan boshqa mavzularga ketyapti", "Juda qiyin, diqqatimni jamlab ushlab turishga qiynalyapman"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan tahliliy, fanlararo va mantiqiy savollarni muvaffaqiyatli bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Qiynalib qolishim yoki bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozirgi paytda aqliy charchoqni (bosh zo‘riqishi, fikr sekinlashishi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, aqlan tetikman", "Juda oz charchoq bor, lekin samaradorlikka ta’sir qilmaydi", "O‘rtacha aqliy charchoq sezilyapti", "Kuchli charchaganman, aqliy quvvatim va tezligim past"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim nazorat ishi, sinov imtihoni yoki vaqti qat’iy cheklangan murakkab topshiriqlarda odatda fikrlash jarayoningizda nima yuz beradi?"),
    options: scored(["Xotirjamligimni saqlayman, fikrim aniq va tizimli ishlaydi", "Biroz hayajonlanaman, ammo bu tahlil va hisob-kitobga xalaqit bermaydi", "Hayajon sabab ayrim formulalar, qoidalar yoki oraliq qadamlarni eslash qiyinlashadi", "Kuchli bosim tufayli fikrim chalkashib, bilgan narsalarim ham xayolimdan ko‘tariladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("So‘nggi kechada qancha uxladingiz va uyqu rejimi bugungi aqliy tetikligingizga qanday ta’sir qilmoqda?"),
    options: scored(["To‘liq va sifatli uxladim (8–9 soat), ertalabdan beri tetikman", "Yetarli uxladim (7 soat atrofida), holatim barqaror", "Kamroq uxladim (5–6 soat) yoki kech uxladim, biroz lanjlik bor", "Juda kam uxladim (5 soatdan kam) yoki uyqusizlik sababli mudroq va diqqat susayishi kuchli"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun (ayniqsa so‘nggi 2–3 soat ichida) kofe, achchiq choy, energetik/gazli ichimlik yoki ko‘p shirinlik iste’mol qildingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, muhim tashvish) bormi?"),
    options: scored(["Yo‘q, na stimulyator/shirinlik iste’mol qildim, na chalg‘ituvchi omil mavjud", "Faqat shirinlik, choy/kofe yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil bor", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 (key supplied by the teacher) ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Ifodaning qiymatini toping:\nlog₂ 8 + log₃ 9"),
    options: correctChoice(["4", "5", "6", "7"], 1), correctAnswerIndex: 1 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Qirrasi a = 4 sm ga teng bo‘lgan kubning hajmini (V = a³) toping."),
    options: correctChoice(["16 sm³", "48 sm³", "64 sm³", "96 sm³"], 2), correctAnswerIndex: 2 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Zanjirning bir qismidagi kuchlanish U = 12 V, qarshilik esa R = 4 Om ga teng. Om qonuniga ko‘ra (I = U / R) tok kuchini toping."),
    options: correctChoice(["2 A", "3 A", "8 A", "48 A"], 1), correctAnswerIndex: 1 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Agar sin α = 3/5 va α ∈ (0; π/2) bo‘lsa, cos α ning qiymatini toping."),
    options: correctChoice(["0,4", "0,6", "0,8", "−0,8"], 2), correctAnswerIndex: 2 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "8",
    text: T("f(x) = x³ − 4x + 5 funksiyaning x₀ = 2 nuqtadagi hosilasi qiymatini (f'(2)) toping.") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "24",
    text: T("1, 2, 3, 4 raqamlaridan raqamlarini takrorlamasdan nechta har xil uch xonali son tuzish mumkin?") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("Kimyo laboratoriya ishida o‘quvchi kislota konsentratsiyasining marmar bo‘laklari bilan reaksiya tezligiga ta’sirini tekshirdi. Birinchi tajribada past konsentratsiyali sovuq kislota, ikkinchi tajribada esa yuqori konsentratsiyali isitilgan kislota ishlatildi. Ikkinchi reaksiya ancha tez tugadi. Qaysi xulosa ilmiy jihatdan eng to‘g‘ri?"),
    options: correctChoice([
      "Reaksiya tezligi faqat idishning hajmiga bog‘liq",
      "Xulosa ishonchsiz, chunki tajribada konsentratsiya bilan birga harorat ham bir vaqtda o‘zgartirilgan",
      "Yuqori konsentratsiyali kislota har qanday haroratda bir xil tezlikda reaksiyaga kirishadi",
      "Harorat ortishi reaksiya tezligini sekinlashtiradi"], 1), correctAnswerIndex: 1 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice', text: T("Ko‘rsatkichli tenglamani yeching:\n2^(x+1) + 2^x = 24"),
    options: correctChoice(["2", "3", "4", "6"], 1), correctAnswerIndex: 1 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', singleNumber: true, correctAnswer: "13",
    text: T("To‘g‘ri burchakli parallelepipedning o‘lchamlari 3 sm, 4 sm va 12 sm ga teng. Uning asosiy (fazoviy) diagonali uzunligini toping.\n(Eslatma: d = √(a² + b² + c²))") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Fizika tajribasida berk idishdagi gazning hajmi (V) kamaytirilganda bosimi (P) o‘lchandi: V = 6 l da P = 100 kPa, V = 3 l da P = 200 kPa, V = 2 l da P = 300 kPa bo‘ldi. Qaysi xulosa ilmiy jihatdan eng asosli?"),
    options: correctChoice([
      "Gaz bosimi va hajmi o‘zaro teskari proporsional (P · V = const), lekin bu bog‘lanish faqat gaz temperaturasi va massasi o‘zgarmas saqlanganda o‘rinli",
      "Hajm 1 l ga tushsa, gaz bosimi 0 kPa ga teng bo‘ladi",
      "Harorat oshirilganda ham bosim va hajm ko‘paytmasi hech qachon o‘zgarmaydi",
      "Tajriba natijalari tasodifiy bo‘lib, gaz qonuniyatini ifodalamaydi"], 0), correctAnswerIndex: 0 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "OTM kirish imtihonlariga tayyorgarlik yoki murakkab ilmiy loyihani boshlashdan oldin odatda qanday yo‘l tutasiz?",
    ["Avval bilimlarimdagi bo‘shliqlarni aniqlab, aniq muddatli va bosqichli reja tuzaman", "Umumiy maqsadni belgilab olaman va tayyorgarlik davomida rejani moslashtirib boraman", "Aniq reja tuzmasdan, birinchi qo‘lga ilingan mavzu yoki test to‘plamidan boshlayman", "Avval do‘stlarim, repetitor yoki ustozlar tavsiya qilgan tayyor yo‘nalishni kutaman"]);
  m3(22, 'easy', "Logarifm, trigonometriya yoki hosilaga oid murakkab masalani yechishda tanlagan usulingiz natija bermasa, nima qilasiz?",
    ["Qaysi qadamda xato ketganini tahlil qilib, muqobil usulga (boshqa ayniyat yoki grafik tahlilga) o‘taman", "Xuddi o‘sha usulda yana bir marta qayta hisoblab ko‘raman", "Ikkilanib qolaman, o‘qituvchi yoki sinfdoshimdan tayyor yechim yo‘lini so‘rayman", "Tezda hafsalam pir bo‘lib, masalani keyinga qoldiraman"]);
  m3(23, 'easy', "Yangi laboratoriya ishi yoki chuqurlashtirilgan nazariy mavzu tushuntirilganda o‘rganishning qaysi usuli sizga qulayroq?",
    ["Avval asosiy qonuniyat, isbot va sabab-oqibat bog‘lanishini to‘liq tushunib olish", "Darhol test, masala yoki tajribada sinab ko‘rib, jarayonda anglash", "Aniq yozilgan bosqichma-bosqich algoritm va yo‘riqnomaga qarab bajarish", "Eng sodda va tanish qismidan boshlab kirishish"]);
  m3(24, 'medium', "Fizika yoki kimyo laboratoriya ishida vaqt chegaralangan bo‘lsa, siz uchun qaysi jihat ustuvor?",
    ["O‘lchovlar, birliklar va hisob-kitoblarni aniq, xatosiz va ilmiy asosda bajarish", "Natijaga tezroq olib boradigan sodda va amaliy tartibni tanlash", "Tajribani samaraliroq o‘tkazishning yangicha yo‘lini sinab ko‘rish", "Yo‘riqnomadagi har bir banddan zarracha chetga chiqmaslik"]);
  m3(25, 'medium', "Bir haftada maktab nazorat ishlari, repetitorlik sinov testlari va fan loyihasi ustma-ust kelsa, qanday qaror qabul qilasiz?",
    ["Muhimlik darajasi va muddatiga qarab ustuvorlikni belgilab, avval eng dolzarblarini puxta yakunlayman", "Birini tezroq tugatib, darhol keyingisiga kirishaman", "Hammasini navbatma-navbat, oz-ozdan parallel olib borishga harakat qilaman", "Qaysi biri menga osonroq yoki qiziqroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Dars muhokamasi yoki loyiha himoyasida sizning yechimingizga e’tiroz bildirilsa yoki hisob-kitobdagi xato ko‘rsatilsa, qanday munosabat bildirasiz?",
    ["Dalillarni xotirjam eshitib, o‘z yechimim va formulalarimni qayta tekshirib chiqaman", "O‘z fikrimni qaysi fakt yoki qonuniyatga tayanib tanlaganimni asoslab beraman", "Bahslashmasdan, indamay o‘z variantimda qolaman", "Tezda ranjib qolaman yoki muhokamadagi faolligimni susaytiraman"]);
  m3(27, 'medium', "Sinov imtihonida topshiriq sharti kutilmaganda murakkablashtirilsa yoki laboratoriyada rejalashtirilgan asbob ishlamay qolsa, holatingiz qanday kechadi?",
    ["Tezda muqobil yechim topib, strategiyamni yangi shartga moslayman", "Biroz vaqt o‘tgach vaziyatga ko‘nikib, ishlashda davom etaman", "Asabiylashaman, chunki avvalgi tayyorgarligim buzildi", "Qanday davom etishni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "Kelgusi OTM yo‘nalishini tanlash yoki muhim blok-testda vaqt yetmayotgan vaziyatda barcha ma’lumotlar to‘liq bo‘lmasa, qanday yo‘l tutasiz?",
    ["Mavjud ma’lumot, ball va imkoniyatlarni tahlil qilib, eng asosli va ehtimoli yuqori variantni tanlayman", "Xatosi kamroq va xavfsizroq yo‘lni tutaman", "Yetishmayotgan ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Taxminimga yoki atrofdagilarning gapiga tayanib, tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim blok-test, olimpiada yoki sinov imtihonida kutilganidan pastroq natija olsangiz, keyingi qadamingiz qanday bo‘ladi?",
    ["Xatolarni mavzular kesimida tahlil qilib, tayyorgarlik strategiyamni tubdan qayta ko‘rib chiqaman", "Biroz xafa bo‘laman, lekin maqsadimdan voz kechmay harakatda davom etaman", "O‘z qobiliyatimga va tanlagan OTM yo‘nalishimga shubha qila boshlayman", "Keyingi safar ham shunday bo‘ladi deb, harakatni susaytiraman"]);
  m3(30, 'hard', "Quyidagi fikrlardan qaysi biri murakkab dars, imtihon va loyihalardagi qaror uslubingizni eng aniq ifodalaydi?",
    ["Yangi va bosimli shartlarda ham o‘zimni yo‘qotmay, tahlil va mantiq orqali yechim topaman", "Aniq qoida, formula va barqaror tartibda eng yuqori natija ko‘rsataman", "Qisqa va qiziqarli topshiriqlarda tez ishlayman, lekin uzoq jarayonda tez charchayman", "Yonimda aniq yo‘l-yo‘riq ko‘rsatuvchi bo‘lsa, ishlashim ancha samarali bo‘ladi"]);

  // ============ MODULE 4 ============
  function m4(id, diff, text, opts, extra) {
    var q = { id: id, moduleId: 4, difficulty: diff, type: 'choice', text: T(text), options: scored(opts, S4) };
    if (extra) Object.keys(extra).forEach(function(k) { q[k] = extra[k]; });
    add(q);
  }
  m4(31, 'easy', "Hozir o‘tirgan joyingizda sinfxonadagi havo haroratini qanday baholaysiz?",
    ["Juda qulay va mo‘tadil, issiq yoki sovuq umuman sezilmayapti", "Biroz salqin yoki biroz iliq, lekin diqqat va fikrlashga xalaqit bermayapti", "Sezilarli darajada issiq (dim) yoki sovuq", "Juda issiq yoki juda sovuq, fikrni jamlashga jiddiy xalaqit bermoqda"]);
  m4(32, 'easy', "Sinfxonadagi havoning yangiligi va nafas olish yengilligi hozir qanday?",
    ["Havo toza va yengil, nafas olish erkin", "O‘rtacha, biroz turib qolgan havo seziladi", "Havo dim, toza havo almashinuvi yetishmayotgandek", "Juda dim va og‘ir havo, boshda og‘irlik yoki holsizlik sezilmoqda"]);
  m4(33, 'easy', "Partangiz (yoki ekran/doska) ustidagi yorug‘lik darajasi sizga qanchalik qulay?",
    ["Yorug‘lik yetarli va bir tekis, ko‘zga zo‘riqish tushmayapti", "Yaxshi, lekin ozgina soya yoki yaltirash bor", "Yorug‘lik xira yoki ko‘zni qamashtiradigan darajada o‘tkir", "Yorug‘lik noqulay, formula, jadval va chizmalarni o‘qishda ko‘z tez charchayapti"]);
  m4(34, 'medium', "Xonadagi tashqi va ichki tovushlar (pichirlash, qadamlar, ko‘cha yoki texnika shovqini) hozir fikrlashingizga qanday ta’sir qilyapti?",
    ["Xona tinch, hech qanday tovush chalg‘itmayapti", "Past fon tovushlari bor, lekin diqqatimni to‘liq saqlay olyapman", "Tovushlar vaqti-vaqti bilan fikr zanjirimni uzib qo‘ymoqda", "Shovqin sababli shartlarni va formulalarni qayta-qayta o‘qishga majbur bo‘lyapman"]);
  m4(35, 'medium', "Sinfxonadagi havo namligi yoki quruqligi hozirgi jismoniy holatingizda qanday sezilmoqda?",
    ["Me’yorida, hech qanday noqulaylik yo‘q", "Ozgina quruqlik yoki namlik bor, lekin e’tiborni tortmaydi", "Tomoq qurishi, ko‘z achishishi yoki terlab ketish sezilmoqda", "Kuchli quruqlik yoki namlik tufayli bezovtalik va chalg‘ish ortmoqda"]);
  m4(36, 'medium', "Ushbu sinfxonada o‘tirganingiz sayin aqliy tetikligingizda qanday o‘zgarish sezyapsiz?",
    ["Boshidan oxirigacha bir xil tetik va hushyorman", "Deyarli o‘zgarish yo‘q, odatdagidek ishlayapman", "Biroz mudroq bosishi yoki aqliy lanjlik paydo bo‘la boshladi", "Havo dimligi yoki harorat sababli fikrlashim sezilarli sekinlashdi"]);
  m4(37, 'medium', "Hozirgi sinfxona muhiti ko‘p bosqichli masalalar (logarifm, hosila, kombinatorika) va tahliliy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, muhit juda qulay", "Odatdagidek ishlayapman, sharoit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Muhit noqulayligi sababli ishora yoki hisob-kitob xatosi qilish ehtimolim ortgan"]);
  m4(38, 'hard', "Odatda dars, laboratoriya yoki blok-test/sinov imtihoni paytida xona isib, havo dim bo‘lib ketsa, aqliy faoliyatingizda birinchi bo‘lib qaysi jarayon o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, harorat o‘zgarishiga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin aniqlik saqlanadi", "Ishchi xotiram susayadi: oraliq natijalar, shartlar va formulalarni yodda tutish qiyinlashib, qayta o‘qishga to‘g‘ri keladi", "Tezda aqliy charchoq bosadi va murakkab masalalarni oxirigacha tahlil qilishga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq va shamollatilmagan xonada bir dars (45 daqiqa) davomida yoki uzoqroq sinov ishi (90 daqiqa+) davomida uzluksiz aqliy mehnat qilganingizda holatingiz qanday kechadi?",
    ["Mashg‘ulot oxirigacha diqqatim va fikrlash aniqligimni bir maromda saqlay olaman", "Dastlabki 30–35 daqiqa samarali ishlayman, keyingi bosqichda biroz toliqish seziladi", "20–25 daqiqadan so‘ng diqqatim tarqalib, oddiy hisob-kitoblarda ham chalg‘iy boshlayman", "Tezda boshim og‘irlashadi, mudroq bosadi va murakkab tahliliy vazifalarni davom ettirish qiyinlashadi"], { isSensitivity: true });
  add({ id: 40, moduleId: 4, difficulty: 'hard', type: 'choice', isEnvironmentalFactor: true,
    text: T("Quyidagi xona sharoitlaridan qaysi biri sizning imtihon va darsda murakkab masalalarni yechishingiz hamda to‘g‘ri qaror qabul qilishingizga eng ko‘p salbiy ta’sir ko‘rsatadi?"),
    options: [
      { text: T("Xona haroratining yuqori (issiq) va havoning dim bo‘lishi"), factor: "Heat / Air" },
      { text: T("Xonadagi ortiqcha shovqin va tovushli chalg‘ituvchilar"), factor: "Acoustic / Noise" },
      { text: T("Yorug‘likning xiraligi yoki doska/daftar/ekranda yaltirash bo‘lishi"), factor: "Lighting / Glare" },
      { text: T("Xonaning haddan tashqari sovuq yoki yelvizak bo‘lishi"), factor: "Cold / Drafts" }
    ] });

  window.COGNITIVE_BANKS = window.COGNITIVE_BANKS || {};
  window.COGNITIVE_BANKS.grade10 = { key: 'grade10', modules: modules, questions: questions };
})();
