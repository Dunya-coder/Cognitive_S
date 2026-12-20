// COGNITIVE PLATFORM - 4 MODULES, 40 RIGOROUS PSYCHOMETRIC QUESTIONS
// Trilingual: English (en), Uzbek (uz), Russian (ru)

window.COGNITIVE_MODULES = [
  {
    id: 1,
    code: "M1_PSYCH_STATE",
    name: {
      uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik",
      en: "Module 1: Psychological State & Cognitive Readiness",
      ru: "Модуль 1: Психологическое состояние и когнитивная готовность"
    },
    desc: {
      uz: "Testdan oldingi subyektiv stress, charchoq, xavotir, uyqu sifati va tashqi omillarni baholash.",
      en: "Evaluates current subjective stress, fatigue, anxiety, sleep quality, and environmental readiness.",
      ru: "Оценка текущего субъективного стресса, утомления, тревожности, сна и внешних факторов."
    },
    instructions: {
      uz: "Ushbu 10 ta savolga hozirgi paytda o'zingizni qanday his qilayotganingizga qarab javob bering. Bu yerda to'g'ri yoki noto'g'ri javob yo'q. Iltimos, xolis javob bering.",
      en: "Answer these 10 questions based on how you feel right now. There are no right or wrong answers. Please answer honestly. Your responses help calibrate assessment conditions.",
      ru: "Ответьте на эти 10 вопросов, исходя из вашего текущего самочувствия. Здесь нет правильных или неправильных ответов. Отвечайте честно."
    },
    estimatedMinutes: 5,
    icon: "heart-pulse",
    color: "from-rose-500 to-pink-600",
    questionsCount: 10
  },
  {
    id: 2,
    code: "M2_COGNITIVE_ABILITIES",
    name: {
      uz: "2-Modul: Kognitiv qobiliyatlarni baholash",
      en: "Module 2: Cognitive Abilities Assessment",
      ru: "Модуль 2: Оценка когнитивных способностей"
    },
    desc: {
      uz: "Mantiqiy xulosalash, ishchi xotira, diqqat, sonli mantiq va analitik fikrlash bo'yicha empirik testlar.",
      en: "Empirical battery assessing logical reasoning, working memory, attention, numerical patterns, and problem-solving.",
      ru: "Эмпирическая батарея тестов на логику, рабочую память, концентрацию, числовые закономерности и аналитику."
    },
    instructions: {
      uz: "Quyidagi 10 ta vazifani ketma-ket bajaring. Eng mos keluvchi javobni tanlang yoki so'ralgan ketma-ketlikni kiriting. Mustaqil va diqqatni jamlab ishlang.",
      en: "Complete the following 10 tasks in sequence. Select the most appropriate answer or enter the requested sequence. Try to focus and work independently.",
      ru: "Выполните следующие 10 заданий последовательно. Выберите верный вариант или введите требуемую последовательность. Сосредоточьтесь."
    },
    estimatedMinutes: 12,
    icon: "brain",
    color: "from-violet-600 to-indigo-600",
    questionsCount: 10
  },
  {
    id: 3,
    code: "M3_COGNITIVE_FLEXIBILITY",
    name: {
      uz: "3-Modul: Kognitiv moslashuvchanlik va qaror qabul qilish barqarorligi",
      en: "Module 3: Cognitive Flexibility & Decision-Making Stability",
      ru: "Модуль 3: Когнитивная гибкость и устойчивость принятия решений"
    },
    desc: {
      uz: "Noaniqlik sharoitida qaror qabul qilish, strategiyani o'zgartirish qobiliyati va psixologik bardoshlilik.",
      en: "Evaluates adaptability, decision strategies under uncertainty, resilience, and cognitive flexibility styles.",
      ru: "Оценка адаптивности, стратегий выбора в условиях неопределенности, гибкости мышления и стрессоустойчивости."
    },
    instructions: {
      uz: "Har xil vaziyatlarda qanday fikrlashingiz va harakat qilishingizni eng yaxshi ifodalaydigan javobni tanlang. Bu yerda to'g'ri yoki noto'g'ri javob yo'q.",
      en: "Choose the answer that best describes how you typically think and act in different situations. There are no right or wrong answers.",
      ru: "Выберите вариант, который лучше всего отражает ваш привычный стиль мышления и действий. Здесь нет правильных или неправильных ответов."
    },
    estimatedMinutes: 6,
    icon: "git-commit",
    color: "from-teal-500 to-emerald-600",
    questionsCount: 10
  },
  {
    id: 4,
    code: "M4_ENVIRONMENTAL_CONDITIONS",
    name: {
      uz: "4-Modul: Atrof-muhit sharoitlari va kognitiv ta'sir",
      en: "Module 4: Environmental Conditions & Cognitive Impact",
      ru: "Модуль 4: Условия окружающей среды и когнитивное влияние"
    },
    desc: {
      uz: "Xonadagi harorat, havo sifati, yoritish, shovqin darajasi va ularning aqliy unumdorlikka subyektiv ta'siri.",
      en: "Assesses perceived room temperature, air freshness, lighting, acoustic distractions, and subjective fatigue.",
      ru: "Оценка температуры, свежести воздуха, освещения, фонового шума и их субъективного влияния на продуктивность."
    },
    instructions: {
      uz: "Hozirgi test topshirayotgan xonangiz va atrof-muhit sharoitlarining diqqatingizga ta'siriga qarab javob bering.",
      en: "Answer the following questions based on your current testing environment and how environmental conditions affect your mental acuity.",
      ru: "Ответьте на вопросы, оценивая текущую обстановку в помещении и то, как окружающие факторы влияют на ваше внимание."
    },
    estimatedMinutes: 5,
    icon: "wind",
    color: "from-sky-500 to-blue-600",
    questionsCount: 10
  }
];

window.COGNITIVE_QUESTIONS = [
  // ================= MODULE 1 (Questions 1 - 10) =================
  {
    id: 1,
    moduleId: 1,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "1. Hozirgi paytda o'zingizni qanday his qilyapsiz?",
      en: "1. How do you feel at this moment?",
      ru: "1. Как вы чувствуете себя в данный момент?"
    },
    options: [
      { text: { uz: "A. Mutlaqo xotirjam va erkin", en: "A. Completely calm and relaxed", ru: "A. Абсолютно спокойно и расслабленно" }, score: 1 },
      { text: { uz: "B. Nisbatan xotirjam", en: "B. Relatively calm", ru: "B. Относительно спокойно" }, score: 2 },
      { text: { uz: "C. Biroz tarang yoki xavotirli", en: "C. Slightly tense or anxious", ru: "C. Слегка напряженно или тревожно" }, score: 3 },
      { text: { uz: "D. Juda tarang yoki kuchli xavotirda", en: "D. Very tense or anxious", ru: "D. Сильно напряженно или выраженная тревога" }, score: 4 }
    ]
  },
  {
    id: 2,
    moduleId: 1,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "2. Bugun umumiy kayfiyatingiz qanday bo'ldi?",
      en: "2. How has your overall mood been today?",
      ru: "2. Каким в целом было ваше настроение сегодня?"
    },
    options: [
      { text: { uz: "A. Asosan ijobiy va ko'tarinki", en: "A. Mostly positive and uplifting", ru: "A. Преимущественно позитивным и приподнятым" }, score: 1 },
      { text: { uz: "B. O'rtacha va barqaror", en: "B. Average and stable", ru: "B. Обычным и стабильным" }, score: 2 },
      { text: { uz: "C. Biroz tushkun yoki o'zgaruvchan", en: "C. Slightly low or changeable", ru: "C. Слегка подавленным или переменчивым" }, score: 3 },
      { text: { uz: "D. Juda tushkun yoki asabiy", en: "D. Very low or irritable", ru: "D. Очень подавленным или раздражительным" }, score: 4 }
    ]
  },
  {
    id: 3,
    moduleId: 1,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "3. Ushbu baholashda qatnashish sizga qanchalik qiziq?",
      en: "3. How interested are you in participating in this assessment?",
      ru: "3. Насколько вам интересно участие в этом тестировании?"
    },
    options: [
      { text: { uz: "A. Juda qiziq, o'zimni sinab ko'rmoqchiman", en: "A. Very interested; I want to challenge myself", ru: "A. Очень интересно, хочу проверить свои возможности" }, score: 1 },
      { text: { uz: "B. Qiziq", en: "B. Interested", ru: "B. Интересно" }, score: 2 },
      { text: { uz: "C. Unchalik qiziq emas, lekin qatnashyapman", en: "C. Not particularly interested, but I am participating", ru: "C. Не особо интересно, но участвую" }, score: 3 },
      { text: { uz: "D. Umuman qiziq emas", en: "D. Not interested at all", ru: "D. Совершенно неинтересно" }, score: 4 }
    ]
  },
  {
    id: 4,
    moduleId: 1,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "4. Test natijalaringiz qanday chiqishi haqida hozir xavotirlanyapsizmi?",
      en: "4. Are you currently worried about how your test results might turn out?",
      ru: "4. Беспокоитесь ли вы о том, какими окажутся результаты теста?"
    },
    options: [
      { text: { uz: "A. Umuman xavotirlanmayapman", en: "A. Not at all", ru: "A. Совершенно не беспокоюсь" }, score: 1 },
      { text: { uz: "B. Biroz", en: "B. Slightly", ru: "B. Слегка" }, score: 2 },
      { text: { uz: "C. O'rtacha darajada", en: "C. Moderately", ru: "C. Умеренно" }, score: 3 },
      { text: { uz: "D. Kuchli darajada", en: "D. Strongly", ru: "D. Очень сильно" }, score: 4 }
    ]
  },
  {
    id: 5,
    moduleId: 1,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "5. Hozirgi paytda diqqatingizni jamlash sizga qanchalik oson?",
      en: "5. How easy is it for you to concentrate right now?",
      ru: "5. Насколько легко вам сейчас сконцентрировать внимание?"
    },
    options: [
      { text: { uz: "A. Juda oson, diqqatim to'liq jamlangan", en: "A. Very easy; my attention is focused", ru: "A. Очень легко, полное сосредоточение" }, score: 1 },
      { text: { uz: "B. Asosan oson", en: "B. Mostly easy", ru: "B. В основном легко" }, score: 2 },
      { text: { uz: "C. Biroz qiyin", en: "C. Somewhat difficult", ru: "C. Довольно трудно" }, score: 3 },
      { text: { uz: "D. Juda qiyin, fikrim tarqoq", en: "D. Very difficult; my mind is distracted", ru: "D. Очень тяжело, мысли рассеяны" }, score: 4 }
    ]
  },
  {
    id: 6,
    moduleId: 1,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "6. Oldinda turgan mantiqiy va tahliliy topshiriqlarni bajara olishingizga qanchalik ishonasiz?",
      en: "6. How confident are you that you can complete the upcoming logical and analytical tasks?",
      ru: "6. Насколько вы уверены, что справитесь с предстоящими логическими задачами?"
    },
    options: [
      { text: { uz: "A. To'liq ishonaman", en: "A. Completely confident", ru: "A. Полностью уверен(а)" }, score: 1 },
      { text: { uz: "B. Asosan ishonaman", en: "B. Mostly confident", ru: "B. В основном уверен(а)" }, score: 2 },
      { text: { uz: "C. Ikkilanyapman", en: "C. Uncertain", ru: "C. Сомневаюсь" }, score: 3 },
      { text: { uz: "D. Uddasidan chiqishimga shubham bor", en: "D. I doubt that I can complete them successfully", ru: "D. Сильно сомневаюсь в успехе" }, score: 4 }
    ]
  },
  {
    id: 7,
    moduleId: 1,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "7. Ayni paytda aqliy charchoq yoki toliqish darajangiz qanday?",
      en: "7. How much mental fatigue or strain are you experiencing right now?",
      ru: "7. Какова ваша текущая степень умственного утомления?"
    },
    options: [
      { text: { uz: "A. Umuman charchoq yo'q, kuchga to'laman", en: "A. None; I feel energetic", ru: "A. Усталости нет, полон сил" }, score: 1 },
      { text: { uz: "B. Yengil charchoq bor", en: "B. Slight fatigue", ru: "B. Небольшое утомление" }, score: 2 },
      { text: { uz: "C. O'rtacha aqliy charchoq", en: "C. Moderate mental fatigue", ru: "C. Умеренная умственная усталость" }, score: 3 },
      { text: { uz: "D. Kuchli aqliy toliqish", en: "D. Severe mental fatigue", ru: "D. Выраженное переутомление" }, score: 4 }
    ]
  },
  {
    id: 8,
    moduleId: 1,
    difficulty: "hard",
    type: "choice",
    text: {
      uz: "8. Odatda muhim imtihon yoki sinovlar paytida o'zingizni qanday his qilasiz?",
      en: "8. How do you usually feel during important tests or assessments?",
      ru: "8. Как вы обычно чувствуете себя во время важных тестов или экзаменов?"
    },
    options: [
      { text: { uz: "A. Xotirjam qolaman va bilganlarimni aniq eslayman", en: "A. I remain calm and recall information accurately", ru: "A. Сохраняю хладнокровие и четко все вспоминаю" }, score: 1 },
      { text: { uz: "B. Biroz hayajonlanaman, lekin bu xalaqit bermaydi", en: "B. I become slightly nervous, but it does not interfere", ru: "B. Слегка волнуюсь, но это не мешает" }, score: 2 },
      { text: { uz: "C. Hayajon tufayli ma'lumotlarni eslash qiyinlashadi", en: "C. Nervousness makes it harder to recall information", ru: "C. Из-за волнения сложнее вспоминать материал" }, score: 3 },
      { text: { uz: "D. Kuchli xavotir bilganlarimni ham chalkashtirib yuboradi", en: "D. Strong anxiety prevents me from recalling what I know", ru: "D. Сильная тревога буквально блокирует память" }, score: 4 }
    ]
  },
  {
    id: 9,
    moduleId: 1,
    difficulty: "hard",
    type: "choice",
    text: {
      uz: "9. Oxirgi 24 soat ichida uyqu va jismoniy dam olishingiz qanday bo'ldi?",
      en: "9. How was your sleep and physical recovery during the last 24 hours?",
      ru: "9. Каким был ваш сон и восстановление за последние 24 часа?"
    },
    options: [
      { text: { uz: "A. 7-9 soat to'liq uxladim, o'zimni tetik his qilyapman", en: "A. I slept 7–9 hours and feel refreshed", ru: "A. Спал 7–9 часов, чувствую себя бодро" }, score: 1 },
      { text: { uz: "B. 6-7 soat uxladim, holatim qoniqarli", en: "B. I slept 6–7 hours and feel reasonably well", ru: "B. Спал 6–7 часов, состояние нормальное" }, score: 2 },
      { text: { uz: "C. 5-6 soat uxladim yoki uyqum notinch bo'ldi", en: "C. I slept 5–6 hours or my sleep was frequently interrupted", ru: "C. Спал 5–6 часов или сон был прерывистым" }, score: 3 },
      { text: { uz: "D. 5 soatdan kam uxladim yoki juda uyqum kelyapti", en: "D. I slept less than 5 hours or feel very sleepy", ru: "D. Менее 5 часов сна, сильная сонливость" }, score: 4 }
    ]
  },
  {
    id: 10,
    moduleId: 1,
    difficulty: "hard",
    type: "choice",
    isCovariate: true,
    text: {
      uz: "10. Oxirgi 3 soat ichida kofein/energetik ichimlik iste'mol qildingizmi yoki kuchli chalg'ituvchi omillar bormi?",
      en: "10. During the last 3 hours, have you consumed caffeine/energy drinks or experienced strong external distractions?",
      ru: "10. За последние 3 часа употребляли ли вы кофеин/энергетики, или присутствуют сильные отвлекающие факторы?"
    },
    options: [
      { text: { uz: "A. Yo'q, sokin va odatiy muhit", en: "A. No; the environment is calm and normal", ru: "A. Нет, спокойная привычная обстановка" }, score: 0 },
      { text: { uz: "B. Choy, kofe yoki energetik ichimlik ichdim", en: "B. I consumed tea, coffee, or an energy drink", ru: "B. Пил(а) чай, кофе или энергетик" }, score: 1 },
      { text: { uz: "C. Tashqi chalg'ituvchilar bor (shovqin, shoshilish)", en: "C. There are external distractions such as noise or rushing", ru: "C. Присутствуют помехи (шум, спешка)" }, score: 2 },
      { text: { uz: "D. Ham stimulyator iste'mol qildim, ham chalg'ituvchilar bor", en: "D. Both stimulants and external distractions are present", ru: "D. И стимуляторы, и отвлекающие факторы" }, score: 3 }
    ]
  },

  // ================= MODULE 2 (Questions 11 - 20) =================
  {
    id: 11,
    moduleId: 2,
    difficulty: "easy",
    weight: 1,
    type: "choice",
    text: {
      uz: "1. Keyingi sonni toping:\n3, 6, 12, 24, ?",
      en: "1. Find the next number:\n3, 6, 12, 24, ?",
      ru: "1. Найдите следующее число:\n3, 6, 12, 24, ?"
    },
    options: [
      { text: { uz: "A. 36", en: "A. 36", ru: "A. 36" }, isCorrect: false },
      { text: { uz: "B. 42", en: "B. 42", ru: "B. 42" }, isCorrect: false },
      { text: { uz: "C. 48", en: "C. 48", ru: "C. 48" }, isCorrect: true },
      { text: { uz: "D. 60", en: "D. 60", ru: "D. 60" }, isCorrect: false }
    ],
    correctAnswerIndex: 2,
    explanation: {
      uz: "Har bir son oldingisini 2 ga ko'paytirish orqali hosil bo'lmoqda: 24 × 2 = 48.",
      en: "Each number is multiplied by 2: 24 × 2 = 48.",
      ru: "Каждое число умножается на 2: 24 × 2 = 48."
    }
  },
  {
    id: 12,
    moduleId: 2,
    difficulty: "easy",
    weight: 1,
    type: "choice",
    text: {
      uz: "2. Quyidagi qatorda nechta 'T' harfi bor?\nR T S T P R T T K S T M R T",
      en: "2. How many letters 'T' are in the following sequence?\nR T S T P R T T K S T M R T",
      ru: "2. Сколько букв 'T' в следующей последовательности?\nR T S T P R T T K S T M R T"
    },
    options: [
      { text: { uz: "A. 4", en: "A. 4", ru: "A. 4" }, isCorrect: false },
      { text: { uz: "B. 5", en: "B. 5", ru: "B. 5" }, isCorrect: false },
      { text: { uz: "C. 6", en: "C. 6", ru: "C. 6" }, isCorrect: true },
      { text: { uz: "D. 7", en: "D. 7", ru: "D. 7" }, isCorrect: false }
    ],
    correctAnswerIndex: 2,
    explanation: {
      uz: "Qatorda aniq 6 ta 'T' harfi mavjud: R(T) S(T) P R(T)(T) K S(T) M R(T).",
      en: "There are exactly 6 'T' letters: R(T) S(T) P R(T)(T) K S(T) M R(T).",
      ru: "В ряду ровно 6 букв 'T'."
    }
  },
  {
    id: 13,
    moduleId: 2,
    difficulty: "easy",
    weight: 1,
    type: "choice",
    text: {
      uz: "3. Qaysi xulosa mantiqiy jihatdan qat'iy to'g'ri?\n\"Barcha muhandislar chizmalarni o'qiy oladi. Jasur — muhandis.\"",
      en: "3. Which statement is logically correct?\n\"All engineers can read technical drawings. Jasur is an engineer.\"",
      ru: "3. Какое утверждение логически строго следует?\n\"Все инженеры умеют читать чертежи. Жасур — инженер.\""
    },
    options: [
      { text: { uz: "A. Jasur faqat chizmalarni o'qiy oladi", en: "A. Jasur can only read technical drawings", ru: "A. Жасур умеет читать только чертежи" }, isCorrect: false },
      { text: { uz: "B. Jasur chizmalarni o'qiy oladi", en: "B. Jasur can read technical drawings", ru: "B. Жасур умеет читать чертежи" }, isCorrect: true },
      { text: { uz: "C. Chizmalarni o'qiy oladigan har bir kishi muhandisdir", en: "C. Everyone who can read technical drawings is an engineer", ru: "C. Каждый, кто умеет читать чертежи — инженер" }, isCorrect: false },
      { text: { uz: "D. Jasur loyiha menejeri emas", en: "D. Jasur is not a project manager", ru: "D. Жасур не является проектным менеджером" }, isCorrect: false }
    ],
    correctAnswerIndex: 1,
    explanation: {
      uz: "Deduktiv xulosa: Agar barcha muhandislar chizmani o'qiy olsa va Jasur muhandis bo'lsa, Jasur chizmalarni o'qiy oladi.",
      en: "Deductive logic: If all engineers read drawings and Jasur is an engineer, Jasur can read drawings.",
      ru: "Дедуктивный вывод: Жасур умеет читать чертежи."
    }
  },
  {
    id: 14,
    moduleId: 2,
    difficulty: "medium",
    weight: 2,
    type: "choice",
    text: {
      uz: "4. Keyingi ikkita sonni toping:\n2, 6, 5, 15, 14, 42, ?, ?",
      en: "4. Find the next two numbers:\n2, 6, 5, 15, 14, 42, ?, ?",
      ru: "4. Найдите следующие два числа:\n2, 6, 5, 15, 14, 42, ?, ?"
    },
    options: [
      { text: { uz: "A. 41, 123", en: "A. 41, 123", ru: "A. 41, 123" }, isCorrect: true },
      { text: { uz: "B. 40, 120", en: "B. 40, 120", ru: "B. 40, 120" }, isCorrect: false },
      { text: { uz: "C. 43, 129", en: "C. 43, 129", ru: "C. 43, 129" }, isCorrect: false },
      { text: { uz: "D. 41, 82", en: "D. 41, 82", ru: "D. 41, 82" }, isCorrect: false }
    ],
    correctAnswerIndex: 0,
    explanation: {
      uz: "Qonuniyat: (×3, -1). 2×3=6, 6-1=5, 5×3=15, 15-1=14, 14×3=42, 42-1=41, 41×3=123.",
      en: "Pattern: (×3, -1). 42 - 1 = 41; 41 × 3 = 123.",
      ru: "Закономерность: (×3, -1). 42 - 1 = 41; 41 × 3 = 123."
    }
  },
  {
    id: 15,
    moduleId: 2,
    difficulty: "medium",
    weight: 2,
    type: "input",
    text: {
      uz: "5. Faqat sonlarni ajratib oling va kamayish tartibida yozing (vergul bilan):\nN — 18 — K — 4 — D — 31 — S — 9",
      en: "5. Extract only the numbers and arrange them in descending order (separated by commas):\nN — 18 — K — 4 — D — 31 — S — 9",
      ru: "5. Извлеките только числа и запишите их по убыванию (через запятую):\nN — 18 — K — 4 — D — 31 — S — 9"
    },
    correctAnswer: "31, 18, 9, 4",
    correctVariants: ["31, 18, 9, 4", "31,18,9,4", "31 18 9 4"],
    placeholder: "31, 18, 9, 4",
    explanation: {
      uz: "Sonlar: 18, 4, 31, 9. Kamayish tartibida: 31, 18, 9, 4.",
      en: "Numbers: 18, 4, 31, 9. Descending: 31, 18, 9, 4.",
      ru: "Числа: 18, 4, 31, 9. По убыванию: 31, 18, 9, 4."
    }
  },
  {
    id: 16,
    moduleId: 2,
    difficulty: "medium",
    weight: 2,
    type: "input",
    text: {
      uz: "6. Qoidani qo'llang:\nAgar son juft bo'lsa, 5 qo'shing. Agar toq bo'lsa, 2 ayiring.\nQuyidagi sonlar natijasini vergul bilan yozing:\n10, 13, 8, 15",
      en: "6. Apply the following rule:\nIf the number is even, add 5. If odd, subtract 2.\nEnter the results for:\n10, 13, 8, 15",
      ru: "6. Примените правило:\nЕсли число четное, прибавьте 5. Если нечетное, вычтите 2.\nЗапишите результаты через запятую для:\n10, 13, 8, 15"
    },
    correctAnswer: "15, 11, 13, 13",
    correctVariants: ["15, 11, 13, 13", "15,11,13,13", "15 11 13 13"],
    placeholder: "15, 11, 13, 13",
    explanation: {
      uz: "10 (juft) + 5 = 15; 13 (toq) - 2 = 11; 8 (juft) + 5 = 13; 15 (toq) - 2 = 13. Natija: 15, 11, 13, 13.",
      en: "10+5=15; 13-2=11; 8+5=13; 15-2=13. Output: 15, 11, 13, 13.",
      ru: "10+5=15; 13-2=11; 8+5=13; 15-2=13. Результат: 15, 11, 13, 13."
    }
  },
  {
    id: 17,
    moduleId: 2,
    difficulty: "medium",
    weight: 2,
    type: "choice",
    text: {
      uz: "7. Qaysi omil quyidagi xulosani eng kuchli darajada shubha ostiga qo'yadi?\n\"Yangi ta'lim platformasi joriy etilgach, talabalarning yakuniy imtihon o'rtacha bali 74 dan 82 ga ko'tarildi. Demak, yangi platforma o'rganish sifatini oshirdi.\"",
      en: "7. Which factor most strongly challenges the following conclusion?\n\"After a new educational platform was introduced, students' average final test scores increased from 74 to 82. Therefore, the new platform improved students' learning.\"",
      ru: "7. Какой фактор сильнее всего ставит под сомнение следующий вывод?\n\"После внедрения новой платформы средний балл студентов вырос с 74 до 82. Следовательно, платформа повысила качество обучения.\""
    },
    options: [
      { text: { uz: "A. Talabalar semestr davomida darslarga muntazam qatnashdilar", en: "A. Students regularly attended lessons during the semester", ru: "A. Студенты регулярно посещали занятия" }, isCorrect: false },
      { text: { uz: "B. Yangi platforma bilan bir vaqtda yakuniy test savollari sezilarli darajada soddalashtirildi", en: "B. The final test questions were significantly simplified at the same time the new platform was introduced", ru: "B. Одновременно с новой платформой итоговые тесты были существенно упрощены" }, isCorrect: true },
      { text: { uz: "C. O'qituvchilar yangi uslubiy qo'llanmadan foydalanishdi", en: "C. Teachers used a new instructional manual", ru: "C. Преподаватели использовали новое пособие" }, isCorrect: false },
      { text: { uz: "D. Guruhda 24 nafar talaba tahsil olayotgan edi", en: "D. There were 24 students in the group", ru: "D. В группе училось 24 студента" }, isCorrect: false }
    ],
    correctAnswerIndex: 1,
    explanation: {
      uz: "Agar test savollari soddalashtirilgan bo'lsa, ball oshishi platformaning samaradorligidan emas, balki talabning pasayganidan kelib chiqqan (kovariat omil).",
      en: "Simplifying the exam directly confounds the causality of improved scores.",
      ru: "Упрощение экзаменационных заданий является прямой альтернативной причиной роста баллов."
    }
  },
  {
    id: 18,
    moduleId: 2,
    difficulty: "hard",
    weight: 3,
    type: "choice",
    text: {
      uz: "8. Qonuniyatni aniqlang va yetishmayotgan sonni toping:\n4 — 5 → 24\n3 — 6 → 21\n6 — 4 → ?",
      en: "8. Identify the pattern and find the missing number:\n4 — 5 → 24\n3 — 6 → 21\n6 — 4 → ?",
      ru: "8. Определите закономерность и найдите пропущенное число:\n4 — 5 → 24\n3 — 6 → 21\n6 — 4 → ?"
    },
    options: [
      { text: { uz: "A. 24", en: "A. 24", ru: "A. 24" }, isCorrect: false },
      { text: { uz: "B. 28", en: "B. 28", ru: "B. 28" }, isCorrect: false },
      { text: { uz: "C. 30", en: "C. 30", ru: "C. 30" }, isCorrect: true },
      { text: { uz: "D. 34", en: "D. 34", ru: "D. 34" }, isCorrect: false }
    ],
    correctAnswerIndex: 2,
    explanation: {
      uz: "Qoida: birinchi son × ikkinchi son + birinchi son. (4×5)+4 = 24; (3×6)+3 = 21; (6×4)+6 = 30.",
      en: "Rule: First number × Second number + First number. (6 × 4) + 6 = 30.",
      ru: "Правило: Первое × Второе + Первое. (6 × 4) + 6 = 30."
    }
  },
  {
    id: 19,
    moduleId: 2,
    difficulty: "hard",
    weight: 3,
    type: "input",
    text: {
      uz: "9. Uchinchi sondan boshlab, undan ikki pog'ona oldingi sonni ayiring. Barcha natijalarni ketma-ket yozing:\n5, 2, 9, 6, 3",
      en: "9. Starting from the third number, subtract the number that is two positions before it. Write all results in order (comma separated):\n5, 2, 9, 6, 3",
      ru: "9. Начиная с третьего числа, вычтите число, стоящее на две позиции раньше него. Запишите все результаты по порядку через запятую:\n5, 2, 9, 6, 3"
    },
    correctAnswer: "4, 4, -6",
    correctVariants: ["4, 4, -6", "4,4,-6", "4 4 -6"],
    placeholder: "4, 4, -6",
    explanation: {
      uz: "3-son: 9 - 5 = 4; 4-son: 6 - 2 = 4; 5-son: 3 - 9 = -6. Natija: 4, 4, -6.",
      en: "3rd: 9-5=4; 4th: 6-2=4; 5th: 3-9=-6. Result: 4, 4, -6.",
      ru: "3-е: 9-5=4; 4-е: 6-2=4; 5-е: 3-9=-6. Результат: 4, 4, -6."
    }
  },
  {
    id: 20,
    moduleId: 2,
    difficulty: "hard",
    weight: 3,
    type: "choice",
    text: {
      uz: "10. Qaysi vaziyatda talaba imtihonga ANIQ ruxsat oladi?\n\"Agar talaba amaliy mashg'ulotlarga qatnashsa YOKI kurs ishini topshirsa, u imtihonga kiradi. Biroq, agar talaba akademik halollikni buzsa, u hech qachon imtihonga kiritilmaydi.\"",
      en: "10. In which situation is a student definitely eligible for an examination?\n\"If a student attends practical sessions OR submits coursework, they are eligible for the exam. However, if the student violates academic integrity, they are never eligible.\"",
      ru: "10. В какой ситуации студент ТОЧНО получает допуск к экзамену?\n\"Если студент посещает практику ИЛИ сдал курсовую, он допускается. Однако, если студент нарушил академическую честность, он ни в коем случае не допускается.\""
    },
    options: [
      { text: { uz: "A. Amaliy mashg'ulotlarga qatnashgan, lekin kurs ishini topshirmagan; akademik halolligi noma'lum", en: "A. Attended practical sessions, but did not submit coursework; academic integrity is unknown", ru: "A. Посещал практику, но не сдал курсовую; статус честности неизвестен" }, isCorrect: false },
      { text: { uz: "B. Kurs ishini topshirgan, lekin amaliy mashg'ulotlarga bormagan; akademik halolligi noma'lum", en: "B. Submitted coursework, but did not attend practical sessions; academic integrity is unknown", ru: "B. Сдал курсовую, но не был на практике; статус честности неизвестен" }, isCorrect: false },
      { text: { uz: "C. Amaliy mashg'ulotlarga qatnashgan, kurs ishini topshirgan va akademik halollikni buzmagani tasdiqlangan", en: "C. Attended practical sessions, submitted coursework, and is confirmed not to have violated academic integrity", ru: "C. Посещал практику, сдал курсовую, и подтверждено отсутствие нарушений академической честности" }, isCorrect: true },
      { text: { uz: "D. Amaliy mashg'ulotlarga bormagan, lekin kurs ishini topshirgan va semestrda faol bo'lgan", en: "D. Did not attend practical sessions but submitted coursework and was active during the semester", ru: "D. Не был на практике, сдал курсовую и был активен в семестре" }, isCorrect: false }
    ],
    correctAnswerIndex: 2,
    explanation: {
      uz: "Akademik halollik buzilmaganligi qat'iy tasdiqlanmaguncha, talaba aniq ruxsat ololmaydi. C varianti barcha shartlarni mutlaq kafolatlaydi.",
      en: "Without confirmed academic integrity, eligibility cannot be guaranteed. Only Option C guarantees it.",
      ru: "Только вариант C однозначно подтверждает соблюдение всех необходимых и достаточных условий допуска."
    }
  },

  // ================= MODULE 3 (Questions 21 - 30) =================
  {
    id: 21,
    moduleId: 3,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "1. Odatda biror yangi vazifani bajarishga qanday yondashasiz?",
      en: "1. How do you usually approach a task?",
      ru: "1. Как вы обычно подходите к выполнению новой задачи?"
    },
    options: [
      { text: { uz: "A. Avval aniq reja tuzaman va shunga qarab boshlayman", en: "A. I create a clear plan first and then begin", ru: "A. Сначала составляю четкий план, затем приступаю" }, score: 4, style: "A" },
      { text: { uz: "B. Asosiy yo'nalishni belgilab, jarayon davomida moslashaman", en: "B. I establish the main direction and adapt during the process", ru: "B. Задаю общее направление и адаптируюсь по ходу" }, score: 3, style: "B" },
      { text: { uz: "C. Vaziyatga qarab tezda improvizatsiya qilaman", en: "C. I improvise quickly according to the situation", ru: "C. Быстро импровизирую по текущей ситуации" }, score: 2, style: "C" },
      { text: { uz: "D. Odatda boshqalar qanday boshlashini kuzataman", en: "D. I usually observe how others approach the task", ru: "D. Обычно смотрю, как начинают другие" }, score: 1, style: "D" }
    ]
  },
  {
    id: 22,
    moduleId: 3,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "2. Agar qo'llayotgan usulingiz kutilgan natijani bermasa, birinchi reaksiyangiz qanday bo'ladi?",
      en: "2. If your current method does not produce the expected result, what is your first reaction?",
      ru: "2. Если ваш метод не дает ожидаемого результата, какова первая реакция?"
    },
    options: [
      { text: { uz: "A. Sababini tahlil qilaman va boshqa usulni sinab ko'raman", en: "A. I analyze the reason and try another method", ru: "A. Анализирую причину и пробую другой метод" }, score: 4, style: "A" },
      { text: { uz: "B. To'xtab, shu usulni yana bir bor sinab ko'raman", en: "B. I pause and try the same method once more", ru: "B. Делаю паузу и пробую тот же метод еще раз" }, score: 3, style: "B" },
      { text: { uz: "C. Ikkilanib qolaman va yo'l-yo'riq izlayman", en: "C. I become uncertain and look for guidance", ru: "C. Теряюсь и ищу внешних подсказок" }, score: 2, style: "C" },
      { text: { uz: "D. Tezda motivatsiyani yo'qotib, boshqa narsaga chalg'iyman", en: "D. I quickly lose motivation and become distracted", ru: "D. Быстро теряю мотивацию и отвлекаюсь" }, score: 1, style: "D" }
    ]
  },
  {
    id: 23,
    moduleId: 3,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "3. Yangi yoki notanish mavzuni o'rganganda nima qilishni afzal ko'rasiz?",
      en: "3. When facing a new or unfamiliar topic, what do you prefer?",
      ru: "3. Сталкиваясь с новой незнакомой темой, что вы предпочитаете?"
    },
    options: [
      { text: { uz: "A. Avval umumiy mantiq va tizimni tushunishni", en: "A. Understanding the overall logic and system first", ru: "A. Сначала понять общую логику и структуру системы" }, score: 4, style: "A" },
      { text: { uz: "B. Amaliy misol orqali darhol sinab ko'rishni", en: "B. Immediately testing it through a practical example", ru: "B. Сразу опробовать на конкретном практическом примере" }, score: 3, style: "B" },
      { text: { uz: "C. Qisqa va tayyor ko'rsatmalar bilan ishlashni", en: "C. Working with short, clear instructions", ru: "C. Следовать коротким пошаговым инструкциям" }, score: 2, style: "C" },
      { text: { uz: "D. Eng oson va tanish qismidan boshlashni", en: "D. Starting with the easiest and most familiar part", ru: "D. Начать с самой легкой и привычной части" }, score: 1, style: "D" }
    ]
  },
  {
    id: 24,
    moduleId: 3,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "4. Murakkab muammoni hal qilishda siz uchun nima eng muhim?",
      en: "4. What is most important when solving a complex problem?",
      ru: "4. Что для вас наиболее важно при решении сложной проблемы?"
    },
    options: [
      { text: { uz: "A. Barcha omillarni solishtirib, eng to'g'ri yechimni topish", en: "A. Comparing all factors and finding the most accurate solution", ru: "A. Сопоставить все факторы и найти наиболее точное решение" }, score: 4, style: "A" },
      { text: { uz: "B. Amaliy va tez ishlaydigan yechim topish", en: "B. Finding a practical solution quickly", ru: "B. Быстро найти практичное работающее решение" }, score: 3, style: "B" },
      { text: { uz: "C. Noaniqlikni aniqlab, yangi g'oya yaratish", en: "C. Identifying uncertainty and developing a new idea", ru: "C. Выявить неопределенность и сгенерировать новую идею" }, score: 2, style: "C" },
      { text: { uz: "D. Mas'uliyatni bo'lishish yoki belgilangan qoidalarga tayanish", en: "D. Sharing responsibility or relying on established rules", ru: "D. Разделить ответственность или опереться на правила" }, score: 1, style: "D" }
    ]
  },
  {
    id: 25,
    moduleId: 3,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "5. Bir vaqtning o'zida ikkita muhim vazifa paydo bo'lganda, qanday qaror qilasiz?",
      en: "5. When two important tasks arise simultaneously, how do you decide?",
      ru: "5. Когда одновременно возникают две важные задачи, как вы поступаете?"
    },
    options: [
      { text: { uz: "A. Muhimligi va muddatiga qarab ustuvorlik belgilayman", en: "A. I prioritize them according to importance and deadlines", ru: "A. Приоритизирую по важности и срокам выполнения" }, score: 4, style: "A" },
      { text: { uz: "B. Bittasini tezroq tugatib, keyingisiga o'taman", en: "B. I finish one quickly and then move to the other", ru: "B. Быстро завершаю одну, затем перехожу ко второй" }, score: 3, style: "B" },
      { text: { uz: "C. Ikkalasini parallel olib borishga harakat qilaman", en: "C. I try to work on both in parallel", ru: "C. Пытаюсь вести обе параллельно" }, score: 2, style: "C" },
      { text: { uz: "D. Qaysi biri osonroq yoki yoqimliroq bo'lsa, shundan boshlayman", en: "D. I begin with whichever seems easier or more enjoyable", ru: "D. Начинаю с того, что проще или приятнее" }, score: 1, style: "D" }
    ]
  },
  {
    id: 26,
    moduleId: 3,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "6. Kimdir fikringizga e'tiroz bildirsa, qanday reaksiya qilasiz?",
      en: "6. When someone disagrees with your opinion, how do you react?",
      ru: "6. Как вы реагируете, когда кто-то не согласен с вашим мнением?"
    },
    options: [
      { text: { uz: "A. Dalillarni tinglayman va xulosamni qayta ko'rib chiqaman", en: "A. I listen to the evidence and reconsider my conclusion", ru: "A. Выслушиваю аргументы и объективно пересматриваю вывод" }, score: 4, style: "A" },
      { text: { uz: "B. O'z pozitsiyamni dalillar bilan himoya qilaman", en: "B. I defend my position with arguments", ru: "B. Защищаю свою позицию рациональными доводами" }, score: 3, style: "B" },
      { text: { uz: "C. Bahsni chetlab o'tib, o'z fikrimda qolaveraman", en: "C. I avoid discussion and keep my opinion", ru: "C. Уклоняюсь от спора, оставаясь при своем мнении" }, score: 2, style: "C" },
      { text: { uz: "D. Kelishuvga erishish uchun tezda yon beraman", en: "D. I quickly compromise to reach agreement", ru: "D. Быстро иду на уступки ради согласия" }, score: 1, style: "D" }
    ]
  },
  {
    id: 27,
    moduleId: 3,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "7. Kutilmagan o'zgarishlar sizga qanday ta'sir qiladi?",
      en: "7. How do unexpected changes affect you?",
      ru: "7. Как на вас влияют неожиданные изменения обстоятельств?"
    },
    options: [
      { text: { uz: "A. Yangi sharoitga tezda moslashib, harakatni davom ettiraman", en: "A. I quickly adapt and continue according to the new conditions", ru: "A. Быстро адаптируюсь и действую по новой обстановке" }, score: 4, style: "A" },
      { text: { uz: "B. Biroz vaqt kerak bo'ladi, lekin oxir-oqibat moslashaman", en: "B. I need some time, but eventually adapt", ru: "B. Требуется время, но в итоге приспосабливаюсь" }, score: 3, style: "B" },
      { text: { uz: "C. Rejam buzilganidan xafa bo'lib, noqulaylik sezaman", en: "C. I become frustrated because my original plan is disrupted", ru: "C. Раздражаюсь из-за срыва первоначального плана" }, score: 2, style: "C" },
      { text: { uz: "D. Nima qilishni bilmay, vaqtincha to'xtab qolaman", en: "D. I temporarily struggle to decide what to do", ru: "D. Впадаю в ступор, не зная, что предпринять" }, score: 1, style: "D" }
    ]
  },
  {
    id: 28,
    moduleId: 3,
    difficulty: "hard",
    type: "choice",
    text: {
      uz: "8. Yetarli ma'lumot bo'lmagan sharoitda qaror qabul qilishingiz kerak bo'lsa, nima qilasiz?",
      en: "8. When you must make a decision with insufficient information, what do you do?",
      ru: "8. Если нужно принять решение при дефиците информации, что вы делаете?"
    },
    options: [
      { text: { uz: "A. Mavjud faktlar va ehtimoliy ssenariylarni baholayman", en: "A. Evaluate available facts and possible scenarios before choosing", ru: "A. Оцениваю доступные факты и вероятные сценарии" }, score: 4, style: "A" },
      { text: { uz: "B. Eng kam xavfli va xavfsiz variantni tanlayman", en: "B. Choose the safest option with the lowest risk", ru: "B. Выбираю наиболее безопасный вариант с минимальным риском" }, score: 3, style: "B" },
      { text: { uz: "C. Qo'shimcha ma'lumot paydo bo'lguncha qarorni kechiktiraman", en: "C. Delay the decision until more information becomes available", ru: "C. Откладываю решение до появления новых данных" }, score: 2, style: "C" },
      { text: { uz: "D. Intuitsiyaga tayanib, tezda bir qarorga kelaman", en: "D. Rely on intuition and decide quickly", ru: "D. Полагаюсь на интуицию и решаю наугад" }, score: 1, style: "D" }
    ]
  },
  {
    id: 29,
    moduleId: 3,
    difficulty: "hard",
    type: "choice",
    text: {
      uz: "9. Uzoq muddatli maqsad yo'lida muvaffaqiyatsizlikka uchrasangiz, qanday javob berasiz?",
      en: "9. When you experience a setback while pursuing a long-term goal, how do you respond?",
      ru: "9. Когда вы сталкиваетесь с неудачей на пути к долгосрочной цели, как реагируете?"
    },
    options: [
      { text: { uz: "A. Xatoni saboq deb bilaman va strategiyamni o'zgartiraman", en: "A. I treat the mistake as a lesson and change my strategy", ru: "A. Воспринимаю ошибку как урок и меняю стратегию" }, score: 4, style: "A" },
      { text: { uz: "B. Biroz tushkunlikka tushsam-da, davom etaman", en: "B. I become slightly discouraged but continue", ru: "B. Немного огорчаюсь, но продолжаю двигаться дальше" }, score: 3, style: "B" },
      { text: { uz: "C. O'z qobiliyatimga shubha qila boshlayman", en: "C. I begin doubting my abilities", ru: "C. Начинаю сомневаться в собственных способностях" }, score: 2, style: "C" },
      { text: { uz: "D. Davom etishga qiynalib, qiziqishim so'nadi", en: "D. I struggle to continue and lose motivation", ru: "D. С трудом заставляю себя продолжать, интерес падает" }, score: 1, style: "D" }
    ]
  },
  {
    id: 30,
    moduleId: 3,
    difficulty: "hard",
    type: "choice",
    text: {
      uz: "10. Qaysi yondashuv sizning kognitiv va psixologik barqarorligingizni eng yaxshi ifodalaydi?",
      en: "10. Which approach best describes your cognitive and psychological stability?",
      ru: "10. Какой подход лучше всего описывает вашу когнитивную и психологическую устойчивость?"
    },
    options: [
      { text: { uz: "A. Murakkablik va noaniqlikda xotirjam qolib, analitik yechim izlayman", en: "A. I remain calm in complexity and uncertainty and look for analytical solutions", ru: "A. Сохраняю спокойствие в сложных условиях и ищу аналитические решения" }, score: 4, style: "A" },
      { text: { uz: "B. Barqaror va oldindan aytish mumkin bo'lgan sharoitda juda yaxshi ishlayman", en: "B. I perform very well in stable and predictable conditions", ru: "B. Очень продуктивно работаю в стабильных и предсказуемых условиях" }, score: 3, style: "B" },
      { text: { uz: "C. Qisqa muddatli vazifalarda shijoat bilan ishlayman, uzoq muddatda toliqaman", en: "C. I work intensely in short-term tasks but become tired during prolonged efforts", ru: "C. Энергичен в коротких спринтах, но устаю от длительной рутины" }, score: 2, style: "C" },
      { text: { uz: "D. Tashqi qo'llab-quvvatlash va aniq ko'rsatma bo'lgandagina samarali bo'laman", en: "D. I perform well when I have external support and clear direction", ru: "D. Эффективен только при внешней поддержке и четких инструкциях" }, score: 1, style: "D" }
    ]
  },

  // ================= MODULE 4 (Questions 31 - 40) =================
  {
    id: 31,
    moduleId: 4,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "1. O'tirgan joyingizdagi xona haroratini qanday his qilyapsiz?",
      en: "1. How do you perceive the temperature where you are sitting?",
      ru: "1. Как вы оцениваете температуру в помещении, где находитесь?"
    },
    options: [
      { text: { uz: "A. Qulay va mo''tadil", en: "A. Comfortable and moderate", ru: "A. Комфортная и умеренная" }, score: 1 },
      { text: { uz: "B. Biroz salqin yoki iliq, lekin xalaqit bermaydi", en: "B. Slightly cool or warm, but not distracting", ru: "B. Слегка прохладно или тепло, но не мешает" }, score: 2 },
      { text: { uz: "C. Sezilarli darajada issiq yoki sovuq", en: "C. Noticeably hot or cold", ru: "C. Ощутимо жарко или холодно" }, score: 3 },
      { text: { uz: "D. Juda issiq yoki juda sovuq, diqqatni jamlash qiyin", en: "D. Very hot or very cold, making it difficult to concentrate", ru: "D. Очень жарко или холодно, трудно сосредоточиться" }, score: 4 }
    ]
  },
  {
    id: 32,
    moduleId: 4,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "2. Xonadagi havoning tozaligi va yangiligi qanday?",
      en: "2. How fresh is the air in the room?",
      ru: "2. Насколько свеж воздух в комнате?"
    },
    options: [
      { text: { uz: "A. Toza va qulay", en: "A. Fresh and comfortable", ru: "A. Свежий и комфортный" }, score: 1 },
      { text: { uz: "B. O'rtacha, havo biroz dimlangan", en: "B. Average, with slightly stagnant air", ru: "B. Средний, воздух слегка застоялся" }, score: 2 },
      { text: { uz: "C. Havo og'ir yoki dim", en: "C. Heavy or stuffy air", ru: "C. Тяжелый или душный воздух" }, score: 3 },
      { text: { uz: "D. Juda dim, kuchli noqulaylik tug'dirmoqda", en: "D. Very stuffy, with significant discomfort", ru: "D. Сильная духота, ощутимый дискомфорт" }, score: 4 }
    ]
  },
  {
    id: 33,
    moduleId: 4,
    difficulty: "easy",
    type: "choice",
    text: {
      uz: "3. Stolingiz yoki ekranning yoritilishi qanchalik qulay?",
      en: "3. How comfortable is the lighting on your desk or screen?",
      ru: "3. Насколько комфортно освещение вашего стола или экрана?"
    },
    options: [
      { text: { uz: "A. Muvozanatli va yetarli", en: "A. Balanced and sufficient", ru: "A. Сбалансированное и достаточное" }, score: 1 },
      { text: { uz: "B. Umuman yaxshi, kichik soyalar yoki yaltirash bor", en: "B. Generally good, with minor shadows or glare", ru: "B. В целом хорошее, незначительные блики" }, score: 2 },
      { text: { uz: "C. Juda xira yoki haddan tashqari yorug'", en: "C. Too dim or too bright", ru: "C. Слишком тусклое или чересчур яркое" }, score: 3 },
      { text: { uz: "D. Noqulay, o'qishni qiyinlashtiryapti", en: "D. Uncomfortable and difficult for reading", ru: "D. Некомфортное, утомляет глаза при чтении" }, score: 4 }
    ]
  },
  {
    id: 34,
    moduleId: 4,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "4. Xonadagi tovushlar fikrlashingizga qanday ta'sir qilyapti?",
      en: "4. How do sounds in the room affect your thinking?",
      ru: "4. Как звуки вокруг влияют на ваше мышление?"
    },
    options: [
      { text: { uz: "A. Muhit mutlaqo sokin", en: "A. The environment is quiet", ru: "A. Обстановка полностью тихая" }, score: 1 },
      { text: { uz: "B. Yengil fon shovqini bor, lekin diqqat qila olaman", en: "B. Slight background noise, but I can concentrate", ru: "B. Легкий фоновый шум, но могу сосредоточиться" }, score: 2 },
      { text: { uz: "C. Tovushlar vaqti-vaqti bilan fikrimni bo'lyapti", en: "C. Sounds occasionally interrupt my thinking", ru: "C. Звуки периодически сбивают с мысли" }, score: 3 },
      { text: { uz: "D. Shovqin savollarni qayta-qayta o'qishga majbur qilyapti", en: "D. Noise forces me to reread questions repeatedly", ru: "D. Шум заставляет перечитывать задания по нескольку раз" }, score: 4 }
    ]
  },
  {
    id: 35,
    moduleId: 4,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "5. Havoning namligi yoki quruqligini qanday his qilyapsiz?",
      en: "5. How do you perceive the humidity or dryness of the air?",
      ru: "5. Как вы ощущаете влажность или сухость воздуха?"
    },
    options: [
      { text: { uz: "A. Qulay", en: "A. Comfortable", ru: "A. Комфортно" }, score: 1 },
      { text: { uz: "B. Biroz quruq yoki nam", en: "B. Slightly dry or humid", ru: "B. Слегка сухо или влажно" }, score: 2 },
      { text: { uz: "C. Noqulaylik tug'diruvchi quruqlik yoki namlik bor", en: "C. Noticeable dryness or humidity causing discomfort", ru: "C. Ощутимая сухость или влажность, вызывает дискомфорт" }, score: 3 },
      { text: { uz: "D. Quruqlik/namlik tufayli kuchli noqulaylik", en: "D. Strong discomfort due to dryness or humidity", ru: "D. Сильный дискомфорт из-за сухости или духоты" }, score: 4 }
    ]
  },
  {
    id: 36,
    moduleId: 4,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "6. Shu xonada o'tirganda aqliy tetikligingiz qanday o'zgaryapti?",
      en: "6. How does your mental alertness change while sitting in this room?",
      ru: "6. Как меняется ваша бодрость при нахождении в этом помещении?"
    },
    options: [
      { text: { uz: "A. Doimiy tetiklik saqlanmoqda", en: "A. I remain alert throughout", ru: "A. Постоянно сохраняю бодрость" }, score: 1 },
      { text: { uz: "B. Deyarli o'zgarishsiz", en: "B. Almost no change", ru: "B. Почти без изменений" }, score: 2 },
      { text: { uz: "C. Uyqu bosyapti yoki energiyam pasayyapti", en: "C. I begin to feel sleepy or less energetic", ru: "C. Начинаю чувствовать сонливость или упадок сил" }, score: 3 },
      { text: { uz: "D. Muhit aqliy tetikligimni sezilarli darajada pasaytirmoqda", en: "D. Environmental conditions noticeably reduce my mental alertness", ru: "D. Обстановка заметно притупляет умственную активность" }, score: 4 }
    ]
  },
  {
    id: 37,
    moduleId: 4,
    difficulty: "medium",
    type: "choice",
    text: {
      uz: "7. Hozirgi muhit murakkab mantiqiy masalalarni yechish tezligingizga qanday ta'sir qilyapti?",
      en: "7. How does the current environment affect your speed in solving difficult logical problems?",
      ru: "7. Как текущая обстановка влияет на скорость решения сложных логических задач?"
    },
    options: [
      { text: { uz: "A. Tezligim va aniqligim optimal darajada", en: "A. My speed and accuracy are optimal", ru: "A. Скорость и точность на оптимальном уровне" }, score: 1 },
      { text: { uz: "B. Odatdagidek ishlayapman", en: "B. I perform normally", ru: "B. Работаю в привычном темпе" }, score: 2 },
      { text: { uz: "C. Odatdagidan biroz sekinroqman", en: "C. I am somewhat slower than usual", ru: "C. Работаю чуть медленнее обычного" }, score: 3 },
      { text: { uz: "D. Noqulaylik tufayli ko'proq xato qilish ehtimolim bor", en: "D. I am more likely to make mistakes because of discomfort", ru: "D. Из-за дискомфорта выше вероятность ошибок" }, score: 4 }
    ]
  },
  {
    id: 38,
    moduleId: 4,
    difficulty: "hard",
    type: "choice",
    isSensitivity: true,
    text: {
      uz: "8. Dars yoki imtihonda xona issiq va dim bo'lib ketganda, fikrlashingizda birinchi bo'lib nima o'zgaradi?",
      en: "8. When the room becomes hot and stuffy during a lesson or exam, what changes first in your thinking?",
      ru: "8. Когда в аудитории становится жарко и душно, что в мышлении меняется в первую очередь?"
    },
    options: [
      { text: { uz: "A. Deyarli hech narsa, tezda ko'nikaman", en: "A. Almost nothing; I adapt quickly", ru: "A. Почти ничего, быстро адаптируюсь" }, score: 1 },
      { text: { uz: "B. O'qish va hisoblash tezligim biroz pasayadi", en: "B. My reading and calculation speed slightly decreases", ru: "B. Слегка падает скорость чтения и счета" }, score: 2 },
      { text: { uz: "C. Ishchi xotiram sustlashib, qayta o'qishga to'g'ri keladi", en: "C. My working memory becomes less effective and I need to reread information", ru: "C. Падает рабочая память, приходится перечитывать" }, score: 3 },
      { text: { uz: "D. Tez charchab, murakkab savollarga toqatim qolmaydi", en: "D. I become tired and impatient with complex questions", ru: "D. Быстро устаю, пропадает терпение к сложным задачам" }, score: 4 }
    ]
  },
  {
    id: 39,
    moduleId: 4,
    difficulty: "hard",
    type: "choice",
    isSensitivity: true,
    text: {
      uz: "9. Yomon shamollatilgan xonada 1 soatdan ortiq aqliy mehnat qilganda diqqatingiz qanday o'zgaradi?",
      en: "9. When working mentally for more than one hour in a poorly ventilated room, how does your attention change?",
      ru: "9. При умственной работе более 1 часа в душном помещении, как меняется ваше внимание?"
    },
    options: [
      { text: { uz: "A. Uzoq vaqt konsentratsiyani saqlay olaman", en: "A. I maintain concentration for a long time", ru: "A. Долго удерживаю концентрацию" }, score: 1 },
      { text: { uz: "B. 40-45 daqiqa yaxshi ishlayman, keyin tanaffus kerak bo'ladi", en: "B. I perform well for about 40–45 minutes and then need a break", ru: "B. Продуктивен 40–45 минут, затем требуется перерыв" }, score: 2 },
      { text: { uz: "C. 20-30 daqiqadan so'ng diqqatim tarqala boshlaydi", en: "C. After 20–30 minutes, I begin losing concentration", ru: "C. Через 20–30 минут внимание начинает рассеиваться" }, score: 3 },
      { text: { uz: "D. Tezda boshim og'irlashib, uyqu bosadi", en: "D. I quickly feel mentally heavy and sleepy", ru: "D. Быстро появляется тяжесть в голове и сонливость" }, score: 4 }
    ]
  },
  {
    id: 40,
    moduleId: 4,
    difficulty: "hard",
    type: "choice",
    isEnvironmentalFactor: true,
    text: {
      uz: "10. Qaysi tashqi omil aqliy faoliyatingizga eng kuchli salbiy ta'sir ko'rsatadi?",
      en: "10. Which environmental factor most affects your mental performance?",
      ru: "10. Какой внешний фактор сильнее всего снижает вашу умственную работоспособность?"
    },
    options: [
      { text: { uz: "A. Issiqlik va dim havo", en: "A. Heat and stuffy air", ru: "A. Жара и духота" }, factor: "Heat / Air" },
      { text: { uz: "B. Shovqin va ovozli chalg'ituvchilar", en: "B. Noise and sound distractions", ru: "B. Шум и посторонние звуки" }, factor: "Acoustic / Noise" },
      { text: { uz: "C. Yomon yoritish yoki ekranning yaltirashi", en: "C. Poor lighting or screen glare", ru: "C. Плохое освещение или блики экрана" }, factor: "Lighting / Glare" },
      { text: { uz: "D. Haddan tashqari sovuq yoki yelvizak (skvoznyak)", en: "D. Excessive cold or drafts", ru: "D. Холод или сквозняк" }, factor: "Cold / Drafts" }
    ]
  }
];

// SCORING ENGINE ACCORDING TO RIGOROUS SPECIFICATION
window.calculateCognitiveAssessmentScores = function(answers, bank) {
  const QS = bank || window.COGNITIVE_QUESTIONS;
  // answers: object { [questionId]: answerValue }

  // MODULE 1: Psychological State & Readiness
  // Questions 1-9: 1 to 4 points. Range: 9-36.
  let m1Score = 0;
  for (let qId = 1; qId <= 9; qId++) {
    const ans = answers[qId];
    if (ans !== undefined) {
      const q = QS.find(item => item.id === qId);
      const opt = q.options[ans];
      if (opt && opt.score) m1Score += opt.score;
    }
  }
  let m1Interpretation = "Optimal";
  if (m1Score > 25) m1Interpretation = "Elevated Stress / Fatigue";
  else if (m1Score >= 16) m1Interpretation = "Moderate / Attention Needed";
  else m1Interpretation = "Optimal Psychological Readiness";

  // Question 10 Covariate:
  const q10Ans = answers[10];
  let q10Covariate = 0;
  if (q10Ans !== undefined) {
    const q10 = QS.find(item => item.id === 10);
    q10Covariate = q10.options[q10Ans]?.score || 0;
  }

  // MODULE 2: Cognitive Abilities Assessment
  // Max score: 20 points
  // Q1-3 (easy): 1 pt each (total 3)
  // Q4-7 (medium): 2 pts each (total 8)
  // Q8-10 (hard): 3 pts each (total 9)
  let m2Score = 0;
  let m2CorrectCount = 0;
  const m2Breakdown = { easy: 0, medium: 0, hard: 0 };

  for (let qId = 11; qId <= 20; qId++) {
    const q = QS.find(item => item.id === qId);
    const userAns = answers[qId];
    let isCorrect = false;

    if (q.type === 'choice') {
      if (userAns !== undefined && userAns === q.correctAnswerIndex) {
        isCorrect = true;
      }
    } else if (q.type === 'input') {
      if (userAns && typeof userAns === 'string') {
        if (q.numericValue !== undefined) {
          // accepts decimal ("0.5", "0,5"), fraction ("1/2", "5/10"), or percentage ("50%")
          const s = userAns.trim().replace(/,/g, '.');
          let val = NaN;
          const pctMatch = s.match(/^(-?\d+(?:\.\d+)?)\s*%$/);
          const fracMatch = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
          if (pctMatch) val = parseFloat(pctMatch[1]) / 100;
          else if (fracMatch && parseFloat(fracMatch[2]) !== 0) val = parseFloat(fracMatch[1]) / parseFloat(fracMatch[2]);
          else if (/^-?\d+(?:\.\d+)?$/.test(s)) val = parseFloat(s);
          if (!isNaN(val) && Math.abs(val - q.numericValue) < 1e-6) isCorrect = true;
        } else if (q.singleNumber) {
          // one number answer: normalize Unicode minus, ignore spaces and units (e.g. "39 600", "80°", "−1")
          const typed1 = userAns.replace(/[−–]/g, '-').replace(/[^\d-]/g, '');
          const wanted1 = q.correctAnswer.replace(/[−–]/g, '-').replace(/[^\d-]/g, '');
          if (typed1 && typed1 === wanted1) isCorrect = true;
        } else if (q.unordered) {
          const typedArr = (userAns.match(/-?\d+/g) || []).slice().sort();
          const wantedArr = (q.correctAnswer.match(/-?\d+/g) || []).slice().sort();
          if (typedArr.length && typedArr.join(',') === wantedArr.join(',')) isCorrect = true;
        } else {
        // compare the numbers typed by the pupil/participant, ignoring separators and spaces
        const typed = (userAns.match(/-?\d+/g) || []).join(',');
        const wanted = (q.correctAnswer.match(/-?\d+/g) || []).join(',');
        if (typed && typed === wanted) isCorrect = true;
        }
      }
    }

    if (isCorrect) {
      m2Score += q.weight;
      m2CorrectCount++;
      if (q.difficulty === 'easy') m2Breakdown.easy += q.weight;
      if (q.difficulty === 'medium') m2Breakdown.medium += q.weight;
      if (q.difficulty === 'hard') m2Breakdown.hard += q.weight;
    }
  }

  let m2Interpretation = "Initial / Low Measured Performance";
  if (m2Score >= 15) m2Interpretation = "High Measured Analytical Performance";
  else if (m2Score >= 8) m2Interpretation = "Intermediate Analytical Performance";

  // MODULE 3: Cognitive Flexibility & Decision-Making
  // Scoring: A=4, B=3, C=2, D=1. Range: 10 - 40.
  let m3Score = 0;
  const styleCounts = { A: 0, B: 0, C: 0, D: 0 };
  for (let qId = 21; qId <= 30; qId++) {
    const q = QS.find(item => item.id === qId);
    const ansIdx = answers[qId];
    if (ansIdx !== undefined) {
      const opt = q.options[ansIdx];
      if (opt) {
        m3Score += opt.score;
        if (opt.style) styleCounts[opt.style] = (styleCounts[opt.style] || 0) + 1;
      }
    }
  }

  // Dominant Style:
  let dominantStyle = "A";
  let maxStyleCount = -1;
  for (const style in styleCounts) {
    if (styleCounts[style] > maxStyleCount) {
      maxStyleCount = styleCounts[style];
      dominantStyle = style;
    }
  }
  const styleDescriptions = {
    A: "Analytical-Flexible (Systematic, reflective, scenario-focused)",
    B: "Practical-Stable (Execution-oriented, prefers reliable methods)",
    C: "Dynamic-Reactive (Fast improviser, responsive to immediate cues)",
    D: "Structured / Support-Oriented (Values clear rules and guidance)"
  };

  let m3Interpretation = "Structured Support May Be Beneficial";
  if (m3Score >= 31) m3Interpretation = "Analytical-Flexible Tendency";
  else if (m3Score >= 21) m3Interpretation = "Intermediate / Practical & Dynamic";

  // MODULE 4: Environmental Conditions & Impact
  // Questions 1-7 (perceived discomfort): A=1, B=2, C=3, D=4. Range: 7 - 28
  let m4DiscomfortScore = 0;
  for (let qId = 31; qId <= 37; qId++) {
    const q = QS.find(item => item.id === qId);
    const ansIdx = answers[qId];
    if (ansIdx !== undefined && q.options[ansIdx]) {
      m4DiscomfortScore += q.options[ansIdx].score;
    }
  }
  let m4DiscomfortInterp = "Comfortable Perceived Environment";
  if (m4DiscomfortScore >= 20) m4DiscomfortInterp = "Elevated Environmental Discomfort";
  else if (m4DiscomfortScore >= 12) m4DiscomfortInterp = "Moderate Environmental Discomfort";

  // Questions 8-9 (sensitivity): Range: 2 - 8
  let m4SensitivityScore = 0;
  for (let qId = 38; qId <= 39; qId++) {
    const q = QS.find(item => item.id === qId);
    const ansIdx = answers[qId];
    if (ansIdx !== undefined && q.options[ansIdx]) {
      m4SensitivityScore += q.options[ansIdx].score;
    }
  }
  let m4SensitivityInterp = "Lower Self-Reported Sensitivity";
  if (m4SensitivityScore >= 6) m4SensitivityInterp = "Higher Self-Reported Sensitivity";
  else if (m4SensitivityScore >= 4) m4SensitivityInterp = "Moderate Self-Reported Sensitivity";

  // Question 40: Dominant Factor
  const q40Ans = answers[40];
  let dominantEnvironmentalFactor = "Heat / Air";
  if (q40Ans !== undefined) {
    const q40 = QS.find(item => item.id === 40);
    dominantEnvironmentalFactor = q40.options[q40Ans]?.factor || "Not Specified";
  }

  // Summary Radar Dimensions (Normalized 0-100 for visual radar):
  const dimensions = {
    logicalReasoning: Math.round((m2Score / 20) * 100),
    workingMemory: Math.round(((m2Breakdown.medium + m2Breakdown.hard) / 17) * 100),
    attentionFocus: Math.max(30, Math.round(100 - (m1Score / 36) * 60)),
    cognitiveFlexibility: Math.round((m3Score / 40) * 100),
    decisionStability: Math.round(((styleCounts.A * 4 + styleCounts.B * 3) / 40) * 100),
    environmentalComfort: Math.max(20, Math.round(100 - ((m4DiscomfortScore - 7) / 21) * 80))
  };

  return {
    module1: {
      score: m1Score,
      max: 36,
      interpretation: m1Interpretation,
      covariateStimulant: q10Covariate
    },
    module2: {
      score: m2Score,
      max: 20,
      correctCount: m2CorrectCount,
      breakdown: m2Breakdown,
      interpretation: m2Interpretation
    },
    module3: {
      score: m3Score,
      max: 40,
      dominantStyle: dominantStyle,
      dominantStyleName: styleDescriptions[dominantStyle],
      interpretation: m3Interpretation
    },
    module4: {
      discomfortScore: m4DiscomfortScore,
      discomfortMax: 28,
      discomfortInterp: m4DiscomfortInterp,
      sensitivityScore: m4SensitivityScore,
      sensitivityMax: 8,
      sensitivityInterp: m4SensitivityInterp,
      dominantFactor: dominantEnvironmentalFactor
    },
    dimensions: dimensions,
    timestamp: new Date().toISOString()
  };
};
