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

;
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

;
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

;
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

;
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

;
// 9-SINF (GRADE 9) QUESTION BANK — 4 modules, 40 questions.
// Scoring follows the researcher key supplied with the test (same rules as the other banks).
// Texts are provided in Uzbek (uz); missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G9_M1_PSYCH_STATE',
      name: { uz: "1-Modul: Psixologik holat va kognitiv tayyorgarlik testi", en: "Module 1: Psychological State & Cognitive Readiness", ru: "Модуль 1: Психологическое состояние и когнитивная готовность" },
      desc: { uz: "Joriy kayfiyat, xavotir, diqqat, aqliy charchoq, uyqu va tashqi chalg‘ituvchi omillarni aniqlash.", en: "Finds out your current mood, worry, focus, mental tiredness, sleep and outside distractions.", ru: "Определяет текущее настроение, тревогу, внимание, умственную усталость, сон и внешние отвлекающие факторы." },
      instructions: {
        uz: "Quyidagi 10 ta savolga hozirgi holatingiz va odatiy kechinmalaringizdan kelib chiqib, eng mos variantni belgilang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning ilmiy aniqligi sizning samimiy javobingizga bog‘liq.",
        en: "Answer the 10 questions based on your current state and usual experiences and mark the option that suits you best. There are no right or wrong answers — the scientific accuracy of the result depends on your sincere answers.",
        ru: "Ответьте на 10 вопросов, исходя из вашего текущего состояния и привычных переживаний, и отметьте наиболее подходящий вариант. Правильных и неправильных ответов нет — научная точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 5, color: 'from-rose-500 to-pink-600', questionsCount: 10
    },
    {
      id: 2, code: 'G9_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Progressiyalar, trigonometriya, ehtimollik, fizika va kimyo asosidagi 9-sinf topshiriqlari.", en: "9th-grade tasks on progressions, trigonometry, probability, physics and chemistry.", ru: "Задания для 9 класса по прогрессиям, тригонометрии, вероятности, физике и химии." },
      instructions: {
        uz: "Quyidagi 10 ta topshiriqni 9-sinf bilim va mantiqiy tahlil asosida bajaring. Har bir savolda bitta to‘g‘ri javobni tanlang yoki kerakli natijani yozing.",
        en: "Complete the 10 tasks using your 9th-grade knowledge and logical analysis. For each question choose one correct answer or write the required result.",
        ru: "Выполните 10 заданий, опираясь на знания 9 класса и логический анализ. В каждом вопросе выберите один правильный ответ или впишите нужный результат."
      },
      estimatedMinutes: 15, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G9_M3_COGNITIVE_FLEXIBILITY',
      name: { uz: "3-Modul: Kognitiv moslashuvchanlik va qaror barqarorligi testi", en: "Module 3: Cognitive Flexibility & Decision Stability", ru: "Модуль 3: Когнитивная гибкость и устойчивость решений" },
      desc: { uz: "O‘quv, laboratoriya va imtihon oldi vaziyatlarida yondashuv, xatodan keyingi harakat va moslashuv.", en: "Approach in study, laboratory and pre-exam situations, reaction after a mistake and adaptability.", ru: "Подход в учебных, лабораторных и предэкзаменационных ситуациях, действия после ошибки и адаптация." },
      instructions: {
        uz: "Quyidagi 10 ta o‘quv, laboratoriya va imtihon oldi vaziyatini o‘qing hamda o‘zingizning odatiy harakat uslubingizga eng mos variantni tanlang. Bu yerda «to‘g‘ri» yoki «noto‘g‘ri» javob yo‘q — natijaning ilmiy aniqligi sizning samimiy javobingizga bog‘liq.",
        en: "Read the 10 study, laboratory and pre-exam situations and choose the option that best matches how you usually act. There are no right or wrong answers — the scientific accuracy of the result depends on your sincere answers.",
        ru: "Прочитайте 10 учебных, лабораторных и предэкзаменационных ситуаций и выберите вариант, который лучше всего соответствует вашему обычному стилю действий. Правильных и неправильных ответов нет — научная точность результата зависит от ваших искренних ответов."
      },
      estimatedMinutes: 6, color: 'from-teal-500 to-emerald-600', questionsCount: 10
    },
    {
      id: 4, code: 'G9_M4_MICROCLIMATE',
      name: { uz: "4-Modul: Mikroiqlim sharoiti va sezgir-kognitiv ta’sir testi", en: "Module 4: Classroom Microclimate & Sensitivity Test", ru: "Модуль 4: Микроклимат и чувствительность" },
      desc: { uz: "Sinfxonadagi harorat, havo, yorug‘lik va shovqinning diqqat, tezlik va aniqlikka ta’siri.", en: "How classroom temperature, air, light and noise affect focus, speed and accuracy.", ru: "Как температура, воздух, свет и шум в классе влияют на внимание, скорость и точность." },
      instructions: {
        uz: "Hozir test o‘tkazilayotgan sinfxona muhitidan hamda turli xona sharoitlarida aqliy ishlash va imtihon topshirish tajribangizdan kelib chiqib, quyidagi 10 ta savolga eng mos variantni tanlang.",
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
    options: scored(["Qiziqish bilan, o‘z imkoniyatim va fikrlash darajamni sinab ko‘rmoqchiman", "Oddiy ishchi qiziqish bor", "Unchalik qiziq emas, shunchaki bajarish kerak deb qarayman", "Umuman qiziqish yo‘q, majburiyat sifatida bajarayapman"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi yoki qanday baholanishi sizda hozir ichki xavotir uyg‘otyaptimi?"),
    options: scored(["Umuman xavotirlanmayapman", "Juda oz darajada hayajon bor", "O‘rtacha hayajon va natijadan xavotir bor", "Kuchli bosim, xavotir yoki o‘zimga nisbatan ikkilanish sezyapman"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir diqqatingizni murakkab topshiriqqa uzoqroq jamlash va boshqa o‘y-fikrlardan (o‘qish, imtihonlar, shaxsiy masalalar) chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim to‘liq boshqaruv ostida", "Asosan oson, jiddiy qiyinchilik yo‘q", "Biroz qiyinlashyapti, xayolim vaqti-vaqti bilan boshqa mavzularga ketyapti", "Juda qiyin, diqqatimni jamlab ushlab turishga qiynalyapman"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan tahliliy, fanlararo va mantiqiy savollarni muvaffaqiyatli bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Qiynalib qolishim yoki bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozirgi paytda aqliy charchoqni (bosh zo‘riqishi, fikr sekinlashishi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, aqlan tetikman", "Juda oz charchoq bor, lekin samaradorlikka ta’sir qilmaydi", "O‘rtacha aqliy charchoq sezilyapti", "Kuchli charchaganman, aqliy quvvatim va tezligim past"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim yakuniy nazorat ishi, imtihon yoki vaqti qat’iy cheklangan topshiriqlarda odatda fikrlash jarayoningizda nima yuz beradi?"),
    options: scored(["Xotirjamligimni saqlayman, fikrim aniq va tizimli ishlaydi", "Biroz hayajonlanaman, ammo bu tahlil va hisob-kitobga xalaqit bermaydi", "Hayajon sabab ayrim formulalar, qoidalar yoki oraliq qadamlarni eslash qiyinlashadi", "Kuchli bosim tufayli fikrim chalkashib, bilgan narsalarim ham xayolimdan ko‘tariladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("So‘nggi kechada qancha uxladingiz va uyqu rejimi bugungi aqliy tetikligingizga qanday ta’sir qilmoqda?"),
    options: scored(["To‘liq va sifatli uxladim (8–9 soat), ertalabdan beri tetikman", "Yetarli uxladim (7 soat atrofida), holatim barqaror", "Kamroq uxladim (5–6 soat) yoki kech uxladim, biroz lanjlik bor", "Juda kam uxladim (5 soatdan kam) yoki uyqusizlik sababli mudroq va diqqat susayishi kuchli"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun (ayniqsa so‘nggi 2–3 soat ichida) kofe, achchiq choy, energetik/gazli ichimlik yoki ko‘p shirinlik iste’mol qildingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, muhim tashvish) bormi?"),
    options: scored(["Yo‘q, na stimulyator/shirinlik iste’mol qildim, na chalg‘ituvchi omil mavjud", "Faqat shirinlik, choy/kofe yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil bor", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 (key supplied by the teacher) ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Arifmetik progressiyada birinchi had a₁ = 5 va ayirmasi d = 3 ga teng. Progressiyaning oltinchi hadini (a₆) toping."),
    options: correctChoice(["18", "20", "23", "25"], 1), correctAnswerIndex: 1 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("To‘g‘ri burchakli uchburchakda gipotenuza c = 10 sm va o‘tkir burchak sinusi sin α = 0,6 ga teng. Ushbu α burchak qarshisidagi katet uzunligini toping."),
    options: correctChoice(["4 sm", "6 sm", "8 sm", "12 sm"], 1), correctAnswerIndex: 1 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Tinch holatdan (v₀ = 0) a = 2 m/s² tezlanish bilan harakat boshlagan jism t = 5 s dan so‘ng qanday tezlikka (v = v₀ + at) erishadi?"),
    options: correctChoice(["7 m/s", "10 m/s", "12 m/s", "25 m/s"], 1), correctAnswerIndex: 1 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Kvadrat funksiyaning eng kichik qiymatini toping:\ny = x² − 6x + 11"),
    options: correctChoice(["2", "3", "5", "11"], 0), correctAnswerIndex: 0 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "4",
    text: T("Quyidagi tengsizliklar sistemasini qanoatlantiradigan butun sonlar nechta?\n2x − 1 > 3\nx ≤ 6") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', numericValue: 0.5, correctAnswer: "0,5",
    text: T("Qutida 4 ta qizil, 5 ta ko‘k va 1 ta yashil shar bor. Tasodifiy olingan bitta sharning ko‘k rangda bo‘lish ehtimolini toping.") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("O‘quvchi jismning erkin tushish vaqtini o‘rganish uchun ikkita tajriba o‘tkazdi: birinchisida 100 g li metall sharcha 2 m balandlikdan tashlandi, ikkinchisida esa 100 g li qog‘oz varag‘i 2 m balandlikdan tashlandi. Qog‘oz ancha sekinroq tushdi. Quyidagi xulosalardan qaysi biri ilmiy jihatdan eng to‘g‘ri?"),
    options: correctChoice([
      "Metall sharchaning massasi qog‘oznikidan katta bo‘lgani uchun u tezroq tushdi",
      "Tajribada havo qarshiligi nazorat qilinmagani (yuzalar maydoni har xil bo‘lgani) sababli natijani faqat gravitatsiya bilan izohlab bo‘lmaydi",
      "Yerning tortish kuchi qog‘ozga ta’sir qilmaydi",
      "Tushish vaqti har doim jismning shakliga emas, rangiga bog‘liq"], 1), correctAnswerIndex: 1 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice', text: T("Geometrik progressiyaning birinchi hadi b₁ = 2, maxraji q = 3 ga teng. Dastlabki 4 ta hadining yig‘indisini (S₄) toping."),
    options: correctChoice(["54", "72", "80", "82"], 2), correctAnswerIndex: 2 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', singleNumber: true, correctAnswer: "60",
    text: T("Ikki o‘xshash uchburchakning o‘xshashlik koeffitsiyenti k = 2 ga teng. Agar kichik uchburchakning yuzi 15 sm² bo‘lsa, katta uchburchakning yuzi necha kvadrat santimetrga teng?") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Kimyo tajribasida rux (Zn) bo‘lakchasi va xlorid kislota (HCl) reaksiyasida ajralib chiqqan gaz tezligi o‘lchandi. Birinchi idishda yirik rux bo‘laklari (20 g), ikkinchi idishda esa xuddi shunday massadagi (20 g) maydalangan rux kukuni ishlatildi. Ikkinchi idishda reaksiya 3 baravar tezroq tugadi. Tajriba natijasini eng aniq tushuntiradigan va ilmiy nazoratni saqlaydigan xulosa qaysi?"),
    options: correctChoice([
      "Reaksiya tezligi qattiq moddaning sirt yuzasi kattalashgani sari ortadi, lekin ikkala idishda kislota konsentratsiyasi, hajmi va harorati bir xil bo‘lishi shart",
      "Rux kukuni kislota bilan reaksiyada ko‘proq mahsulot hosil qiladi, chunki u tezroq tugaydi",
      "Yirik rux bo‘laklari kislota bilan umuman reaksiyaga kirishmaydi",
      "Kislota hajmi o‘zgartirilsa ham, reaksiya tezligiga ta’sir qilmaydi"], 0), correctAnswerIndex: 0 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "Yakuniy imtihonlarga yoki murakkab fan loyihasiga tayyorgarlikni boshlashdan oldin odatda qanday yo‘l tutasiz?",
    ["Avval zaif va kuchli mavzularimni aniqlab, bosqichma-bosqich tayyorgarlik rejasini tuzaman", "Umumiy maqsadni belgilab olaman va tayyorgarlik davomida rejani moslashtirib boraman", "Aniq reja tuzmasdan, birinchi qo‘lga ilingan yoki eng oson mavzudan boshlayman", "Avval sinfdoshlarim yoki ustozlar qanday tayyorlanayotganini kuzatib, shunga qarayman"]);
  m3(22, 'easy', "Progressiya, kvadrat funksiya yoki trigonometriyaga oid masalani yechishda tanlagan usulingiz noto‘g‘ri natija bersa, nima qilasiz?",
    ["Qaysi bosqichda xato ketganini tahlil qilib, boshqa yechim usuliga (boshqa formula yoki grafik yondashuvga) o‘taman", "Xuddi o‘sha usulda yana bir marta qayta hisoblab ko‘raman", "Ikkilanib qolaman, o‘qituvchidan yoki sinfdoshimdan tayyor yo‘l so‘rayman", "Tezda hafsalam pir bo‘lib, masalani keyinga qoldiraman"]);
  m3(23, 'easy', "Yangi laboratoriya ishi yoki murakkab nazariy mavzu tushuntirilganda o‘rganishning qaysi usuli sizga qulayroq?",
    ["Avval asosiy qonuniyat, formula va sabab-oqibat bog‘lanishini to‘liq tushunib olish", "Darhol amaliy mashq yoki tajribada sinab ko‘rib, jarayonda anglash", "Aniq yozilgan bosqichma-bosqich yo‘riqnomaga qarab ketma-ket bajarish", "Eng sodda va tanish qismidan boshlab kirishish"]);
  m3(24, 'medium', "Fizika yoki kimyo laboratoriya ishida vaqt chegaralangan bo‘lsa, siz uchun qaysi jihat ustuvor?",
    ["O‘lchovlar, birliklar va hisob-kitoblarni aniq, xatosiz va ilmiy asosda bajarish", "Natijaga tezroq olib boradigan sodda va amaliy tartibni tanlash", "Tajribani samaraliroq o‘tkazishning yangicha yo‘lini sinab ko‘rish", "Yo‘riqnomadagi har bir banddan zarracha chetga chiqmaslik"]);
  m3(25, 'medium', "Bir haftada ham bir nechta muhim nazorat ishi, ham yakuniy imtihonga tayyorgarlik, ham guruh loyihasi ustma-ust kelsa, qanday qaror qabul qilasiz?",
    ["Muhimlik darajasi va muddatiga qarab vazifalarni tartiblab, avval eng dolzarblarini puxta yakunlayman", "Birini tezroq tugatib, darhol keyingisiga kirishaman", "Hammasini navbatma-navbat, oz-ozdan parallel olib borishga harakat qilaman", "Qaysi biri menga osonroq yoki qiziqroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Dars muhokamasi yoki loyiha himoyasida sizning yechimingizga e’tiroz bildirilsa yoki hisob-kitobdagi xato ko‘rsatilsa, qanday munosabat bildirasiz?",
    ["Dalillarni xotirjam eshitib, o‘z yechimim va formulalarimni qayta tekshirib chiqaman", "O‘z fikrimni qaysi fakt yoki qonuniyatga tayanib tanlaganimni asoslab beraman", "Bahslashmasdan, indamay o‘z variantimda qolaman", "Tezda ranjib qolaman yoki muhokamadagi faolligimni susaytiraman"]);
  m3(27, 'medium', "Imtihon oldi repetitsiyasida topshiriq sharti kutilmaganda o‘zgartirilsa yoki laboratoriyada rejalashtirilgan asbob ishlamay qolsa, holatingiz qanday kechadi?",
    ["Tezda muqobil yechim topib, rejamni yangi shartga moslayman", "Biroz vaqt o‘tgach vaziyatga ko‘nikib, ishlashda davom etaman", "Asabiylashaman, chunki avvalgi tayyorgarligim buzildi", "Qanday davom etishni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "Sinov imtihoni yoki kelgusi o‘quv yo‘nalishingiz bilan bog‘liq muhim qaror oldida barcha ma’lumotlar to‘liq bo‘lmasa, qanday yo‘l tutasiz?",
    ["Mavjud ma’lumot va imkoniyatlarni tahlil qilib, eng asosli va ehtimoli yuqori variantni tanlayman", "Xatosi kamroq va xavfsizroq yo‘lni tutaman", "Yetishmayotgan ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Taxminimga yoki atrofdagilarning gapiga tayanib, tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim yakuniy nazorat ishi, olimpiada yoki sinov imtihonida kutilganidan pastroq natija olsangiz, keyingi qadamingiz qanday bo‘ladi?",
    ["Xatolarni mavzular kesimida tahlil qilib, tayyorgarlik strategiyamni tubdan qayta ko‘rib chiqaman", "Biroz xafa bo‘laman, lekin maqsadimdan voz kechmay harakatda davom etaman", "O‘z qobiliyatimga va tanlagan yo‘nalishimga shubha qila boshlayman", "Keyingi safar ham shunday bo‘ladi deb, harakatni susaytiraman"]);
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
  m4(37, 'medium', "Hozirgi sinfxona muhiti ko‘p bosqichli masalalar, ehtimollik va tahliliy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, muhit juda qulay", "Odatdagidek ishlayapman, sharoit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Muhit noqulayligi sababli e’tiborsizlik yoki hisob-kitob xatosi qilish ehtimolim ortgan"]);
  m4(38, 'hard', "Odatda dars, laboratoriya yoki sinov imtihoni paytida xona isib, havo dim bo‘lib ketsa, aqliy faoliyatingizda birinchi bo‘lib qaysi jarayon o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, harorat o‘zgarishiga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin aniqlik saqlanadi", "Ishchi xotiram susayadi: oraliq natijalar, shartlar va formulalarni yodda tutish qiyinlashib, qayta o‘qishga to‘g‘ri keladi", "Tezda aqliy charchoq bosadi va murakkab masalalarni oxirigacha tahlil qilishga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq va shamollatilmagan xonada bir dars (45 daqiqa) davomida uzluksiz aqliy mehnat qilganingizda holatingiz qanday kechadi?",
    ["Mashg‘ulot oxirigacha diqqatim va fikrlash aniqligimni bir maromda saqlay olaman", "Dastlabki 30–35 daqiqa samarali ishlayman, oxirgi 10 daqiqada biroz toliqish seziladi", "20–25 daqiqadan so‘ng diqqatim tarqalib, oddiy hisob-kitoblarda ham chalg‘iy boshlayman", "Tezda boshim og‘irlashadi, mudroq bosadi va murakkab tahliliy vazifalarni davom ettirish qiyinlashadi"], { isSensitivity: true });
  add({ id: 40, moduleId: 4, difficulty: 'hard', type: 'choice', isEnvironmentalFactor: true,
    text: T("Quyidagi xona sharoitlaridan qaysi biri sizning imtihon va darsda murakkab masalalarni yechishingiz hamda to‘g‘ri qaror qabul qilishingizga eng ko‘p salbiy ta’sir ko‘rsatadi?"),
    options: [
      { text: T("Xona haroratining yuqori (issiq) va havoning dim bo‘lishi"), factor: "Heat / Air" },
      { text: T("Xonadagi ortiqcha shovqin va tovushli chalg‘ituvchilar"), factor: "Acoustic / Noise" },
      { text: T("Yorug‘likning xiraligi yoki doska/daftar/ekranda yaltirash bo‘lishi"), factor: "Lighting / Glare" },
      { text: T("Xonaning haddan tashqari sovuq yoki yelvizak bo‘lishi"), factor: "Cold / Drafts" }
    ] });

  window.COGNITIVE_BANKS = window.COGNITIVE_BANKS || {};
  window.COGNITIVE_BANKS.grade9 = { key: 'grade9', modules: modules, questions: questions };
})();

;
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

;
// 11-SINF (GRADE 11) QUESTION BANK — 4 modules, 40 questions.
// Scoring follows the researcher key supplied with the test (same rules as the other banks).
// Texts are provided in Uzbek (uz); missing en/ru texts fall back to Uzbek in the UI.
(function() {
  function T(uz) { return { uz: uz }; }
  function scored(texts, scores) { return texts.map(function(t, i) { return { text: T(t), score: scores[i] }; }); }
  function styled(texts) { return texts.map(function(t, i) { return { text: T(t), score: 4 - i, style: 'ABCD'[i] }; }); }
  function correctChoice(texts, idx) { return texts.map(function(t, i) { return { text: T(t), isCorrect: i === idx }; }); }

  var modules = [
    {
      id: 1, code: 'G11_M1_PSYCH_STATE',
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
      id: 2, code: 'G11_M2_COGNITIVE_ABILITIES',
      name: { uz: "2-Modul: Kognitiv qobiliyatlar testi", en: "Module 2: Cognitive Abilities Test", ru: "Модуль 2: Тест когнитивных способностей" },
      desc: { uz: "Integrallar, ekstremum, logarifmlar, stereometriya, fizika va kimyo asosidagi 11-sinf topshiriqlari.", en: "11th-grade tasks on integrals, extrema, logarithms, solid geometry, physics and chemistry.", ru: "Задания для 11 класса по интегралам, экстремумам, логарифмам, стереометрии, физике и химии." },
      instructions: {
        uz: "Quyidagi 10 ta topshiriqni 11-sinf bilim va mantiqiy tahlil asosida bajaring. Har bir savolda bitta to‘g‘ri javobni tanlang yoki kerakli natijani yozing.",
        en: "Complete the 10 tasks using your 11th-grade knowledge and logical analysis. For each question choose one correct answer or write the required result.",
        ru: "Выполните 10 заданий, опираясь на знания 11 класса и логический анализ. В каждом вопросе выберите один правильный ответ или впишите нужный результат."
      },
      estimatedMinutes: 15, color: 'from-violet-600 to-indigo-600', questionsCount: 10
    },
    {
      id: 3, code: 'G11_M3_COGNITIVE_FLEXIBILITY',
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
      id: 4, code: 'G11_M4_MICROCLIMATE',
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
    options: scored(["Qiziqish bilan, o‘z tahliliy salohiyatim va tayyorgarlik darajamni sinab ko‘rmoqchiman", "Oddiy ishchi qiziqish bor", "Unchalik qiziq emas, shunchaki bajarish kerak deb qarayman", "Umuman qiziqish yo‘q, majburiyat sifatida bajarayapman"], S4) });
  add({ id: 4, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Test natijasi qanday chiqishi yoki qanday baholanishi sizda hozir ichki xavotir uyg‘otyaptimi?"),
    options: scored(["Umuman xavotirlanmayapman", "Juda oz darajada hayajon bor", "O‘rtacha hayajon va natijadan xavotir bor", "Kuchli bosim, xavotir yoki o‘zimga nisbatan ikkilanish sezyapman"], S4) });
  add({ id: 5, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozir diqqatingizni murakkab topshiriqqa uzoqroq jamlash va boshqa o‘y-fikrlardan (yakuniy imtihonlar, OTM tanlovi, shaxsiy masalalar) chalg‘imaslik qanchalik oson?"),
    options: scored(["Juda oson, diqqatim to‘liq boshqaruv ostida", "Asosan oson, jiddiy qiyinchilik yo‘q", "Biroz qiyinlashyapti, xayolim vaqti-vaqti bilan boshqa mavzularga ketyapti", "Juda qiyin, diqqatimni jamlab ushlab turishga qiynalyapman"], S4) });
  add({ id: 6, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Oldinda turgan tahliliy, fanlararo va mantiqiy savollarni muvaffaqiyatli bajara olishingizga ishonchingiz qanday?"),
    options: scored(["To‘liq ishonaman", "Ko‘proq ishonaman", "Biroz ikkilanyapman", "Qiynalib qolishim yoki bajara olmasligim mumkin deb o‘ylayman"], S4) });
  add({ id: 7, moduleId: 1, difficulty: 'medium', type: 'choice', text: T("Hozirgi paytda aqliy charchoqni (bosh zo‘riqishi, fikr sekinlashishi yoki lanjlikni) qay darajada sezyapsiz?"),
    options: scored(["Mutlaqo charchamaganman, aqlan tetikman", "Juda oz charchoq bor, lekin samaradorlikka ta’sir qilmaydi", "O‘rtacha aqliy charchoq sezilyapti", "Kuchli charchaganman, aqliy quvvatim va tezligim past"], S4) });
  add({ id: 8, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("Muhim blok-test, kirish imtihonlari yoki vaqti qat’iy cheklangan murakkab topshiriqlarda odatda fikrlash jarayoningizda nima yuz beradi?"),
    options: scored(["Xotirjamligimni saqlayman, fikrim aniq va tizimli ishlaydi", "Biroz hayajonlanaman, ammo bu tahlil va hisob-kitobga xalaqit bermaydi", "Hayajon sabab ayrim formulalar, qoidalar yoki oraliq qadamlarni eslash qiyinlashadi", "Kuchli bosim tufayli fikrim chalkashib, bilgan narsalarim ham xayolimdan ko‘tariladi"], S4) });
  add({ id: 9, moduleId: 1, difficulty: 'hard', type: 'choice', text: T("So‘nggi kechada qancha uxladingiz va uyqu rejimi bugungi aqliy tetikligingizga qanday ta’sir qilmoqda?"),
    options: scored(["To‘liq va sifatli uxladim (8–9 soat), ertalabdan beri tetikman", "Yetarli uxladim (7 soat atrofida), holatim barqaror", "Kamroq uxladim (5–6 soat) yoki kech uxladim, biroz lanjlik bor", "Juda kam uxladim (5 soatdan kam) yoki uyqusizlik sababli mudroq va diqqat susayishi kuchli"], S4) });
  add({ id: 10, moduleId: 1, difficulty: 'hard', type: 'choice', isCovariate: true,
    text: T("Bugun (ayniqsa so‘nggi 2–3 soat ichida) kofe, achchiq choy, energetik/gazli ichimlik yoki ko‘p shirinlik iste’mol qildingizmi yoki hozir sizni chalg‘itayotgan tashqi omil (shovqin, shoshilish, muhim tashvish) bormi?"),
    options: scored(["Yo‘q, na stimulyator/shirinlik iste’mol qildim, na chalg‘ituvchi omil mavjud", "Faqat shirinlik, choy/kofe yoki ichimlik iste’mol qildim", "Ha, chalg‘itayotgan yoki shoshiltirayotgan tashqi omil bor", "Ikkalasi ham (stimulyator/shirinlik ham, tashqi chalg‘ituvchi omil ham) bor"], [0, 1, 2, 3]) });

  // ============ MODULE 2 (key supplied by the teacher) ============
  add({ id: 11, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Funksiyaning boshlang‘ich funksiyalaridan birini toping:\nf(x) = 3x² + 2x"),
    options: correctChoice(["x³ + x² + C", "6x + 2 + C", "x³ + 2x² + C", "3x³ + x² + C"], 0), correctAnswerIndex: 0 });
  add({ id: 12, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Asosining radiusi r = 3 sm va balandligi h = 5 sm bo‘lgan silindrning hajmini (V = πr²h) toping."),
    options: correctChoice(["15π sm³", "30π sm³", "45π sm³", "75π sm³"], 2), correctAnswerIndex: 2 });
  add({ id: 13, moduleId: 2, difficulty: 'easy', weight: 1, type: 'choice', text: T("Kontur orqali Δt = 0,2 s vaqt ichida magnit oqimi ΔΦ = 0,4 Wb ga o‘zgardi. Faradey qonuniga ko‘ra (ℰᵢ = |ΔΦ / Δt|) induksiya EYuK modulini toping."),
    options: correctChoice(["0,08 V", "0,2 V", "2 V", "8 V"], 2), correctAnswerIndex: 2 });
  add({ id: 14, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice', text: T("Aniq integralni hisoblang:\n∫₀² 3x² dx"),
    options: correctChoice(["4", "6", "8", "12"], 2), correctAnswerIndex: 2 });
  add({ id: 15, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "-1",
    text: T("f(x) = x³ − 3x + 2 funksiyaning kritik nuqtalaridan biri (masalan, lokal maksimum nuqtasi x_max) qaysi qiymatga teng?") });
  add({ id: 16, moduleId: 2, difficulty: 'medium', weight: 2, type: 'input', singleNumber: true, correctAnswer: "5",
    text: T("Logarifmik tenglamani yeching:\nlog₃(2x − 1) = 2") });
  add({ id: 17, moduleId: 2, difficulty: 'medium', weight: 2, type: 'choice',
    text: T("Kimyo laboratoriya ishida qaytar reaksiyada (N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0) muvozanatga harorat va bosim ta’siri o‘rganildi. Birinchi tajribada bosim oshirildi va harorat ko‘tarildi; ammiak ulushi o‘zgarmay qoldi. Qaysi xulosa ilmiy jihatdan eng asosli?"),
    options: correctChoice([
      "Bosim ortishi muvozanatni o‘ngga suradi, lekin harorat ko‘tarilishi ekzotermik reaksiyada muvozanatni chapga surgani sababli ikki omilning ta’siri o‘zaro kompensatsiyalangan bo‘lishi mumkin",
      "Qaytar reaksiyalarda harorat muvozanatga umuman ta’sir qilmaydi",
      "Bosim ortishi har doim gazlar miqdorini kamaytirib, ΔH ishorasini o‘zgartiradi",
      "Tajriba natijasi katalizator ishlatilmagani uchun faqat kinetik xato hisoblanadi"], 0), correctAnswerIndex: 0 });
  add({ id: 18, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice', text: T("Agar ∫₁³ f(x) dx = 5 va ∫₁³ g(x) dx = −2 bo‘lsa, ∫₁³ (2f(x) − 3g(x)) dx integralning qiymatini toping."),
    options: correctChoice(["4", "10", "16", "18"], 2), correctAnswerIndex: 2 });
  add({ id: 19, moduleId: 2, difficulty: 'hard', weight: 3, type: 'input', singleNumber: true, correctAnswer: "24",
    text: T("Radiusi R = 6 sm bo‘lgan sharning hajmi (V = 4/3 πR³) bilan bir xil hajmga ega bo‘lgan konusning asos yuzi S = 36π sm² ga teng. Konusning balandligini (h) toping.\n(Eslatma: V_konus = 1/3 · S · h)") });
  add({ id: 20, moduleId: 2, difficulty: 'hard', weight: 3, type: 'choice',
    text: T("Fizika tajribasida prujinali mayatnikning tebranish davri (T = 2π√(m/k)) o‘lchandi. Yuk massasi 4 marta oshirildi, lekin tajribachi prujina bikrligini ham tasodifan 4 marta oshirib yubordi. Natijada tebranish davri o‘zgarmadi. Qaysi xulosa ilmiy jihatdan eng aniq?"),
    options: correctChoice([
      "Massaning ortishi davrni 2 marta oshirishi, bikrlikning 4 marta ortishi esa uni 2 marta kamaytirishi kerak edi — ikki o‘zgaruvchi bir vaqtda nazoratsiz o‘zgartirilgani uchun m ning sof ta’sirini isbotlab bo‘lmaydi",
      "Tebranish davri faqat tebranish amplitudasiga bog‘liq",
      "Bikrlik ortganda davr har doim kvadratik o‘sadi",
      "Massani oshirish amaliy tajribada ishqalanishni nolga tenglashtiradi"], 0), correctAnswerIndex: 0 });

  // ============ MODULE 3 ============
  function m3(id, diff, text, opts) { add({ id: id, moduleId: 3, difficulty: diff, type: 'choice', text: T(text), options: styled(opts) }); }
  m3(21, 'easy', "OTM kirish imtihonlariga yakuniy tayyorgarlikni yoki murakkab ilmiy loyihani boshlashdan oldin odatda qanday yo‘l tutasiz?",
    ["Avval bilimlarimdagi bo‘shliqlarni diagnostika qilib, aniq muddatli va bosqichli reja tuzaman", "Umumiy maqsadni belgilab olaman va tayyorgarlik davomida rejani moslashtirib boraman", "Aniq reja tuzmasdan, birinchi qo‘lga ilingan mavzu yoki test to‘plamidan boshlayman", "Avval do‘stlarim, repetitor yoki ustozlar tavsiya qilgan tayyor yo‘nalishni kutaman"]);
  m3(22, 'easy', "Integral, ekstremum, logarifmik tenglama yoki stereometriyaga oid murakkab masalani yechishda tanlagan usulingiz natija bermasa, nima qilasiz?",
    ["Qaysi qadamda xato ketganini tahlil qilib, muqobil yechim usuliga (boshqa formula yoki geometrik/grafik tahlilga) o‘taman", "Xuddi o‘sha usulda yana bir marta qayta hisoblab ko‘raman", "Ikkilanib qolaman, o‘qituvchi yoki sinfdoshimdan tayyor yechim yo‘lini so‘rayman", "Tezda hafsalam pir bo‘lib, masalani keyinga qoldiraman"]);
  m3(23, 'easy', "Yangi laboratoriya ishi yoki chuqurlashtirilgan nazariy mavzu tushuntirilganda o‘rganishning qaysi usuli sizga qulayroq?",
    ["Avval asosiy qonuniyat, isbot va sabab-oqibat bog‘lanishini to‘liq tushunib olish", "Darhol blok-test, masala yoki tajribada sinab ko‘rib, jarayonda anglash", "Aniq yozilgan bosqichma-bosqich algoritm va yo‘riqnomaga qarab bajarish", "Eng sodda va tanish qismidan boshlab kirishish"]);
  m3(24, 'medium', "Fizika yoki kimyo laboratoriya ishida vaqt chegaralangan bo‘lsa, siz uchun qaysi jihat ustuvor?",
    ["O‘lchovlar, birliklar va hisob-kitoblarni aniq, xatosiz va ilmiy asosda bajarish", "Natijaga tezroq olib boradigan sodda va amaliy tartibni tanlash", "Tajribani samaraliroq o‘tkazishning yangicha yo‘lini sinab ko‘rish", "Yo‘riqnomadagi har bir banddan zarracha chetga chiqmaslik"]);
  m3(25, 'medium', "Bir haftada bitiruv nazorat ishlari, repetitorlik sinov testlari va fan loyihasi ustma-ust kelsa, qanday qaror qabul qilasiz?",
    ["Muhimlik darajasi va muddatiga qarab ustuvorlikni belgilab, avval eng dolzarblarini puxta yakunlayman", "Birini tezroq tugatib, darhol keyingisiga kirishaman", "Hammasini navbatma-navbat, oz-ozdan parallel olib borishga harakat qilaman", "Qaysi biri menga osonroq yoki qiziqroq bo‘lsa, o‘shasidan boshlayman"]);
  m3(26, 'medium', "Dars muhokamasi yoki loyiha himoyasida sizning yechimingizga e’tiroz bildirilsa yoki hisob-kitobdagi xato ko‘rsatilsa, qanday munosabat bildirasiz?",
    ["Dalillarni xotirjam eshitib, o‘z yechimim va formulalarimni qayta tekshirib chiqaman", "O‘z fikrimni qaysi fakt yoki qonuniyatga tayanib tanlaganimni asoslab beraman", "Bahslashmasdan, indamay o‘z variantimda qolaman", "Tezda ranjib qolaman yoki muhokamadagi faolligimni susaytiraman"]);
  m3(27, 'medium', "Sinov imtihonida topshiriq sharti kutilmaganda murakkablashtirilsa yoki laboratoriyada rejalashtirilgan asbob ishlamay qolsa, holatingiz qanday kechadi?",
    ["Tezda muqobil yechim topib, strategiyamni yangi shartga moslayman", "Biroz vaqt o‘tgach vaziyatga ko‘nikib, ishlashda davom etaman", "Asabiylashaman, chunki avvalgi tayyorgarligim buzildi", "Qanday davom etishni bilmay, vaqtincha to‘xtab qolaman"]);
  m3(28, 'hard', "OTM yo‘nalishini tanlash yoki muhim kirish blok-testida vaqt tugab borayotgan vaziyatda barcha ma’lumotlar to‘liq bo‘lmasa, qanday yo‘l tutasiz?",
    ["Mavjud ma’lumot, ball va imkoniyatlarni tahlil qilib, eng asosli va ehtimoli yuqori variantni tanlayman", "Xatosi kamroq va xavfsizroq yo‘lni tutaman", "Yetishmayotgan ma’lumot aniqlanguncha qarorni biroz kechiktiraman", "Taxminimga yoki atrofdagilarning gapiga tayanib, tezda bir variantni tanlab qo‘ya qolaman"]);
  m3(29, 'hard', "Muhim blok-test, olimpiada yoki kirish oldi sinov imtihonida kutilganidan pastroq natija olsangiz, keyingi qadamingiz qanday bo‘ladi?",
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
  m4(37, 'medium', "Hozirgi sinfxona muhiti ko‘p bosqichli masalalar (integral, ekstremum, logarifmik tenglama, stereometriya) va tahliliy topshiriqlarni bajarish tezligingizga qanday ta’sir ko‘rsatmoqda?",
    ["Tezligim va aniqligim yuqori, muhit juda qulay", "Odatdagidek ishlayapman, sharoit xalaqit bermayapti", "Odatdagidan biroz sekinroq fikrlayotganimni sezyapman", "Muhit noqulayligi sababli ishora yoki hisob-kitob xatosi qilish ehtimolim ortgan"]);
  m4(38, 'hard', "Odatda dars, laboratoriya yoki blok-test/kirish imtihoni paytida xona isib, havo dim bo‘lib ketsa, aqliy faoliyatingizda birinchi bo‘lib qaysi jarayon o‘zgaradi?",
    ["Deyarli hech narsa o‘zgarmaydi, harorat o‘zgarishiga tez moslashaman", "O‘qish va hisoblash tezligim biroz pasayadi, lekin aniqlik saqlanadi", "Ishchi xotiram susayadi: oraliq natijalar, shartlar va formulalarni yodda tutish qiyinlashib, qayta o‘qishga to‘g‘ri keladi", "Tezda aqliy charchoq bosadi va murakkab masalalarni oxirigacha tahlil qilishga sabrim yetmay, shoshilinch javob belgilayman"], { isSensitivity: true });
  m4(39, 'hard', "Derazalari yopiq va shamollatilmagan xonada bir dars (45 daqiqa) davomida yoki uzoqroq sinov ishi (90–180 daqiqa) davomida uzluksiz aqliy mehnat qilganingizda holatingiz qanday kechadi?",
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
  window.COGNITIVE_BANKS.grade11 = { key: 'grade11', modules: modules, questions: questions };
})();

;
// REAL SQL CLIENT — connects browser to PostgreSQL (Supabase REST API) or a custom SQL REST API.
// Stores config in localStorage (or window.COGNITIVE_SQL_CONFIG for site-wide deployment).
(function() {
  var CONFIG_KEY = 'cognitive_sql_config';

  function loadConfig() {
    if (window.COGNITIVE_SQL_CONFIG && window.COGNITIVE_SQL_CONFIG.url) {
      return window.COGNITIVE_SQL_CONFIG;
    }
    try {
      var raw = localStorage.getItem(CONFIG_KEY);
      return raw ? JSON.parse(raw) : { mode: 'supabase', url: '', apiKey: '' };
    } catch (e) {
      return { mode: 'supabase', url: '', apiKey: '' };
    }
  }

  function cleanUrl(u) {
    return String(u || '').trim().replace(/\/+$/, '');
  }

  function isConfigured(cfg) {
    cfg = cfg || loadConfig();
    if (!cfg || !cleanUrl(cfg.url)) return false;
    if (cfg.mode === 'supabase' && !String(cfg.apiKey || '').trim()) return false;
    return true;
  }

  function headers(cfg, extra) {
    var h = { 'Content-Type': 'application/json' };
    if (cfg.mode === 'supabase') {
      h['apikey'] = cfg.apiKey;
      h['Authorization'] = 'Bearer ' + cfg.apiKey;
    } else if (cfg.apiKey) {
      h['Authorization'] = 'Bearer ' + cfg.apiKey;
    }
    if (extra) {
      Object.keys(extra).forEach(function(k) { h[k] = extra[k]; });
    }
    return h;
  }

  // Convert JS user <-> SQL row
  function userToRow(u) {
    return {
      id: u.id,
      name: u.name,
      username: u.username,
      email: u.email,
      role: u.role || 'participant',
      level: u.level || 'grade5',
      dob: u.dob || null,
      gender: u.gender || null,
      institution: u.institution || null,
      password_hash: u.passwordHash || null,
      created_at: u.createdAt || new Date().toISOString()
    };
  }

  function rowToUser(r) {
    return {
      id: r.id,
      name: r.name,
      username: r.username,
      email: r.email,
      role: r.role || 'participant',
      level: r.level || 'grade5',
      dob: r.dob || '',
      gender: r.gender || '',
      institution: r.institution || '',
      passwordHash: r.password_hash || '',
      createdAt: r.created_at || ''
    };
  }

  // Convert JS session <-> SQL row
  function sessionToRow(s) {
    return {
      session_id: s.sessionId,
      user_id: s.userId,
      participant_name: s.participantName,
      level: s.level || 'adult',
      completed_at: s.completedAt || new Date().toISOString(),
      duration_seconds: s.durationSeconds || 0,
      m1_score: s.module1.score,
      m1_interpretation: s.module1.interpretation || '',
      m1_covariate: s.module1.covariateStimulant || 0,
      m2_score: s.module2.score,
      m2_correct_count: s.module2.correctCount,
      m2_interpretation: s.module2.interpretation || '',
      m3_score: s.module3.score,
      m3_dominant_style: s.module3.dominantStyle || '',
      m3_interpretation: s.module3.interpretation || '',
      m4_discomfort_score: s.module4.discomfortScore,
      m4_discomfort_interp: s.module4.discomfortInterp || '',
      m4_sensitivity_score: s.module4.sensitivityScore,
      m4_sensitivity_interp: s.module4.sensitivityInterp || '',
      m4_dominant_factor: s.module4.dominantFactor || '',
      dimensions: s.dimensions,
      camera: s.camera || null,
      answers: s.answers || null
    };
  }

  function rowToSession(r) {
    return {
      sessionId: r.session_id,
      userId: r.user_id,
      participantName: r.participant_name,
      level: r.level || 'adult',
      completedAt: r.completed_at,
      durationSeconds: r.duration_seconds || 0,
      module1: { score: r.m1_score, max: 36, interpretation: r.m1_interpretation, covariateStimulant: r.m1_covariate },
      module2: { score: r.m2_score, max: 20, correctCount: r.m2_correct_count, interpretation: r.m2_interpretation },
      module3: { score: r.m3_score, max: 40, dominantStyle: r.m3_dominant_style, interpretation: r.m3_interpretation },
      module4: {
        discomfortScore: r.m4_discomfort_score, discomfortMax: 28, discomfortInterp: r.m4_discomfort_interp,
        sensitivityScore: r.m4_sensitivity_score, sensitivityMax: 8, sensitivityInterp: r.m4_sensitivity_interp,
        dominantFactor: r.m4_dominant_factor
      },
      dimensions: r.dimensions || {},
      camera: r.camera || undefined,
      answers: r.answers || undefined
    };
  }

  window.SqlClient = {
    lastStatus: 'unconfigured', // 'unconfigured' | 'connected' | 'error'
    lastError: '',

    getConfig: loadConfig,
    saveConfig: function(cfg) {
      var clean = {
        mode: cfg.mode === 'custom' ? 'custom' : 'supabase',
        url: cleanUrl(cfg.url),
        apiKey: String(cfg.apiKey || '').trim()
      };
      localStorage.setItem(CONFIG_KEY, JSON.stringify(clean));
      this.lastStatus = isConfigured(clean) ? 'connected' : 'unconfigured';
      return clean;
    },
    isConfigured: function() { return isConfigured(); },

    endpoint: function(table) {
      var cfg = loadConfig();
      var base = cleanUrl(cfg.url);
      if (cfg.mode === 'supabase') return base + '/rest/v1/' + table;
      return base + '/' + table.replace('cognitive_', '');
    },

    testConnection: async function() {
      var cfg = loadConfig();
      if (!isConfigured(cfg)) {
        this.lastStatus = 'unconfigured';
        return { ok: false, error: 'SQL URL / API key kiritilmagan' };
      }
      try {
        var url = cfg.mode === 'supabase'
          ? this.endpoint('cognitive_sessions') + '?select=session_id&limit=1'
          : this.endpoint('cognitive_sessions') + '?limit=1';
        var res = await fetch(url, { method: 'GET', headers: headers(cfg) });
        if (!res.ok) {
          var txt = await res.text();
          this.lastStatus = 'error';
          this.lastError = 'HTTP ' + res.status + ': ' + txt.slice(0, 140);
          return { ok: false, error: this.lastError };
        }
        this.lastStatus = 'connected';
        this.lastError = '';
        return { ok: true };
      } catch (e) {
        this.lastStatus = 'error';
        this.lastError = e && e.message ? e.message : 'Network error';
        return { ok: false, error: this.lastError };
      }
    },

    fetchUsers: async function() {
      var cfg = loadConfig();
      if (!isConfigured(cfg)) return null;
      var url = cfg.mode === 'supabase'
        ? this.endpoint('cognitive_users') + '?select=*&order=created_at.desc'
        : this.endpoint('cognitive_users');
      var res = await fetch(url, { method: 'GET', headers: headers(cfg) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var rows = await res.json();
      this.lastStatus = 'connected';
      return Array.isArray(rows) ? rows.map(rowToUser) : [];
    },

    upsertUser: async function(user) {
      var cfg = loadConfig();
      if (!isConfigured(cfg)) return false;
      var row = userToRow(user);
      var url = this.endpoint('cognitive_users');
      var extra = cfg.mode === 'supabase' ? { 'Prefer': 'resolution=merge-duplicates,return=minimal' } : {};
      var res = await fetch(url, { method: 'POST', headers: headers(cfg, extra), body: JSON.stringify(row) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      this.lastStatus = 'connected';
      return true;
    },

    fetchSessions: async function() {
      var cfg = loadConfig();
      if (!isConfigured(cfg)) return null;
      var url = cfg.mode === 'supabase'
        ? this.endpoint('cognitive_sessions') + '?select=*&order=completed_at.desc'
        : this.endpoint('cognitive_sessions');
      var res = await fetch(url, { method: 'GET', headers: headers(cfg) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      var rows = await res.json();
      this.lastStatus = 'connected';
      return Array.isArray(rows) ? rows.map(rowToSession) : [];
    },

    insertSession: async function(session) {
      var cfg = loadConfig();
      if (!isConfigured(cfg)) return false;
      var row = sessionToRow(session);
      var url = this.endpoint('cognitive_sessions');
      var extra = cfg.mode === 'supabase' ? { 'Prefer': 'resolution=merge-duplicates,return=minimal' } : {};
      var res = await fetch(url, { method: 'POST', headers: headers(cfg, extra), body: JSON.stringify(row) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      this.lastStatus = 'connected';
      return true;
    }
  };
})();

;
// COGNITIVE PLATFORM — REAL DATA STORE (SQL Server / PostgreSQL via SqlClient + localStorage cache)
// No hardcoded demo users or fake sessions are seeded: only real registrations and real test sessions are stored.
(function() {
  var STORAGE_KEYS = {
    USER: 'cognitive_user_session',
    LANG: 'cognitive_language',
    THEME: 'cognitive_theme',
    SESSIONS: 'cognitive_assessment_sessions',
    USERS_LIST: 'cognitive_registered_users',
    CLEANED: 'cognitive_demo_purged_v1'
  };

  // One-time cleanup of old seeded demo records from earlier versions
  function purgeOldSeededDemos() {
    try {
      if (localStorage.getItem(STORAGE_KEYS.CLEANED)) return;
      var demoSessionIds = { 'SESS-9001': 1, 'SESS-9002': 1, 'SESS-9003': 1 };
      var demoUserIds = { 'USR-001': 1, 'USR-002': 1, 'USR-003': 1 };

      var rawS = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (rawS) {
        var sList = JSON.parse(rawS);
        if (Array.isArray(sList)) {
          sList = sList.filter(function(s) { return s && !demoSessionIds[s.sessionId]; });
          localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sList));
        }
      }
      var rawU = localStorage.getItem(STORAGE_KEYS.USERS_LIST);
      if (rawU) {
        var uList = JSON.parse(rawU);
        if (Array.isArray(uList)) {
          uList = uList.filter(function(u) { return u && !demoUserIds[u.id]; });
          localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(uList));
        }
      }
      localStorage.setItem(STORAGE_KEYS.CLEANED, '1');
    } catch (e) {}
  }

  purgeOldSeededDemos();

  window.CognitiveStore = {
    getLanguage: function() { return localStorage.getItem(STORAGE_KEYS.LANG) || 'uz'; },
    setLanguage: function(lang) { localStorage.setItem(STORAGE_KEYS.LANG, lang); },
    getTheme: function() { return localStorage.getItem(STORAGE_KEYS.THEME) || 'light'; },
    setTheme: function(theme) { localStorage.setItem(STORAGE_KEYS.THEME, theme); },

    getCurrentUser: function() {
      var data = localStorage.getItem(STORAGE_KEYS.USER);
      if (!data) return null;
      try { return JSON.parse(data); } catch (e) { return null; }
    },
    setCurrentUser: function(user) {
      var copy = Object.assign({}, user);
      delete copy.passwordHash;
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(copy));
    },
    logout: function() { localStorage.removeItem(STORAGE_KEYS.USER); },

    hashPassword: async function(pw) {
      var s = String(pw || '');
      if (window.crypto && window.crypto.subtle && window.TextEncoder) {
        var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
        return Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
      }
      // Fallback hash for non-HTTPS local contexts
      var h = 0;
      for (var i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; }
      return 'h_' + h;
    },

    getUsers: function() {
      try {
        var data = localStorage.getItem(STORAGE_KEYS.USERS_LIST);
        var arr = data ? JSON.parse(data) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    },

    saveUser: function(newUser) {
      var users = this.getUsers();
      var idx = users.findIndex(function(u) { return u.id === newUser.id || u.email.toLowerCase() === newUser.email.toLowerCase(); });
      if (idx >= 0) users[idx] = Object.assign({}, users[idx], newUser);
      else users.unshift(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(users));
      if (window.SqlClient && SqlClient.isConfigured()) {
        SqlClient.upsertUser(newUser).catch(function(err) { console.warn('SQL saveUser:', err); });
      }
      return newUser;
    },

    updateUser: function(user) {
      var users = this.getUsers();
      var i = users.findIndex(function(u) { return u.id === user.id; });
      var clean = Object.assign({}, user);
      var updated = i >= 0 ? Object.assign({}, users[i], clean) : clean;
      if (i >= 0) users[i] = updated; else users.unshift(updated);
      localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(users));
      if (window.SqlClient && SqlClient.isConfigured()) {
        SqlClient.upsertUser(updated).catch(function(err) { console.warn('SQL updateUser:', err); });
      }
    },

    getSessions: function() {
      try {
        var data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
        var arr = data ? JSON.parse(data) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    },

    saveSession: function(session) {
      var sessions = this.getSessions();
      sessions.unshift(session);
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
      if (window.SqlClient && SqlClient.isConfigured()) {
        return SqlClient.insertSession(session).then(function() { return true; }).catch(function(err) {
          console.warn('SQL saveSession:', err);
          return false;
        });
      }
      return Promise.resolve(false);
    },

    getUserSessions: function(userId) {
      return this.getSessions().filter(function(s) { return s.userId === userId; });
    },

    // Pull latest users & sessions from SQL server into local cache
    syncFromSql: async function() {
      if (!window.SqlClient || !SqlClient.isConfigured()) return false;
      try {
        var results = await Promise.all([SqlClient.fetchUsers(), SqlClient.fetchSessions()]);
        if (Array.isArray(results[0])) {
          localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(results[0]));
        }
        if (Array.isArray(results[1])) {
          localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(results[1]));
        }
        return true;
      } catch (e) {
        console.warn('SQL syncFromSql error:', e);
        return false;
      }
    },

    // Push any local users & sessions to SQL server, then pull fresh list
    pushLocalToSql: async function() {
      if (!window.SqlClient || !SqlClient.isConfigured()) return { ok: false, count: 0 };
      var users = this.getUsers();
      var sessions = this.getSessions();
      var pushed = 0;
      for (var i = 0; i < users.length; i++) {
        await SqlClient.upsertUser(users[i]);
        pushed++;
      }
      for (var j = 0; j < sessions.length; j++) {
        await SqlClient.insertSession(sessions[j]);
        pushed++;
      }
      await this.syncFromSql();
      return { ok: true, count: pushed };
    }
  };
})();

;
// COGNITIVE PLATFORM - CENTRAL TRANSLATION DICTIONARIES (uz / en / ru)
// All interface text lives here. Use t('key', {param: value}) in code and
// data-i18n / data-i18n-ph / data-i18n-title attributes in static HTML.
window.I18N = {
  uz: {
    'lang.changed': "Til o‘zgartirildi: {lang}",
    'cam.optTitle': "Kamera orqali tahlil (ixtiyoriy)",
    'cam.optDesc': "Test davomida diqqat, charchoq belgilari va taranglikni taxminiy baholash uchun kamerani yoqishingiz mumkin. Video yozilmaydi va hech qayerga yuborilmaydi — hisob shu qurilmada bajariladi, faqat umumlashgan raqamlar saqlanadi.",
    'cam.optMinor': "18 yoshgacha bo‘lgan o‘quvchilar uchun ota-ona yoki o‘qituvchining roziligi kerak.",
    'cam.optNotDiag': "Bu tibbiy yoki psixologik tashxis emas; ko‘rsatkichlar taxminiy.",
    'cam.optCheck': "Kamera tahlilini yoqishga roziman",
    'cam.stopTitle': "Kamerani o‘chirish",
    'cam.stoppedManual': "Kamera o‘chirildi. Test davom etadi.",
    'cam.st.loading': "Kamera yuklanmoqda...",
    'cam.st.calibrating': "Ekranga to‘g‘ri qarang...",
    'cam.st.running': "Tahlil faol",
    'cam.st.noface': "Yuz ko‘rinmayapti",
    'cam.err.denied': "Kameraga ruxsat berilmadi. Test kamerasiz davom etadi.",
    'cam.err.nocamera': "Kamera topilmadi. Test kamerasiz davom etadi.",
    'cam.err.unsupported': "Brauzer kamerani qo‘llab-quvvatlamaydi. Test kamerasiz davom etadi.",
    'cam.err.model': "Tahlil modeli yuklanmadi (internetni tekshiring). Test kamerasiz davom etadi.",
    'cam.err.generic': "Kamerani ishga tushirib bo‘lmadi. Test kamerasiz davom etadi.",
    'cam.res.title': "Kamera orqali tahlil (taxminiy)",
    'cam.res.privacy': "Video yozilmagan va yuborilmagan; faqat umumlashgan raqamlar saqlandi. Bu tibbiy tashxis emas.",
    'cam.res.off': "Bu safar kamera tahlili yoqilmagan. Keyingi testdan oldin ixtiyoriy yoqishingiz mumkin.",
    'cam.res.noData': "Kamera yoqilgan, lekin ishonchli xulosa uchun yetarli ma’lumot yig‘ilmadi (yuz kamida 20 soniya ko‘rinishi kerak).",
    'cam.res.attention': "Diqqat (ekranga qarash)",
    'cam.res.presence': "Kadrda ko‘rinish",
    'cam.res.fatigue': "Charchoq belgilari",
    'cam.res.fatigueDetail': "Ko‘z yumilgan vaqt: {c}%, uzoq yumilish: {l} marta",
    'cam.res.blinks': "Ko‘z qisish: daqiqasiga {n} marta",
    'cam.res.tension': "Qosh chimirish (tarang ifoda)",
    'cam.res.positive': "Tabassum ulushi",
    'cam.res.perModule': "Modullar bo‘yicha diqqat",
    'cam.lvl.low': "past",
    'cam.lvl.mid': "o‘rtacha",
    'cam.lvl.high': "yuqori",
    'cam.tips.title': "Sizga tavsiyalar",
    'cam.tip.frame': "Yuzingiz kadrda ko‘p vaqt ko‘rinmadi. Kamerani ko‘z darajasiga qo‘ying va yaxshi yoritilgan joyda o‘tiring.",
    'cam.tip.focus': "Diqqatingiz ko‘p chalg‘idi. Telefon va ortiqcha narsalarni olib qo‘ying, har 20–25 daqiqada 3–5 daqiqa tanaffus qiling.",
    'cam.tip.focusMid': "Diqqatingiz ba’zan chalg‘idi. Savolni o‘qiyotganda butun e’tiborni ekranga qaratishga harakat qiling.",
    'cam.tip.rest': "Charchoq belgilari sezildi. Biroz dam oling, yuzingizni yuving, ko‘zlaringizga 20 soniya uzoqqa qarab dam bering.",
    'cam.tip.tension': "Yuzingizda taranglik ko‘p kuzatildi. Yelkalarni bo‘shating, chuqur nafas oling — qiyin savolda shoshilmang.",
    'cam.tip.mood': "Anketa javoblaringizga ko‘ra stress yoki charchoq yuqori bo‘lgan. Quyidagi usullar kayfiyatni yaxshilashga yordam beradi. Bu holat doimiy emas.",
    'cam.tip.good': "Yaxshi natija: diqqat va holat barqaror ko‘rindi. Shu ritmni davom ettiring.",
    'cam.mood.title': "Kayfiyat va diqqatni qo‘llab-quvvatlash usullari",
    'cam.mood.1': "4-7-8 nafas mashqi: 4 soniya nafas oling, 7 soniya ushlang, 8 soniyada chiqaring (3–4 marta).",
    'cam.mood.2': "2–3 daqiqa yuring, qo‘llaringizni cho‘zing yoki yengil mashq qiling.",
    'cam.mood.3': "Bir stakan suv iching va derazani ochib, toza havo oling.",
    'cam.mood.4': "Sevimli musiqangizni tinglang yoki yoqimli qo‘shiq ayting.",
    'cam.mood.5': "Yaqin odam (do‘st, ota-ona, o‘qituvchi) bilan gaplashing.",
    'cam.mood.6': "Bugun yaxshi bo‘lgan 3 ta narsani daftarga yozing.",
    'analyst.s7': "7. Kamera (qurilmada hisoblangan, taxminiy): diqqat {att}%, kadrda ko‘rinish {pres}%, ko‘z yumilgan vaqt {closed}%, qosh chimirish {ten}%. Bu ko‘rsatkichlar tashxis emas.",
    'analyst.noCam': "Kamera tahlili yoqilmagan.",
    'level.adult': "Talaba / kattalar",
    'level.grade5': "5-sinf",
    'level.grade6': "6-sinf",
    'level.grade7': "7-sinf",
    'level.grade8': "8-sinf",
    'level.grade9': "9-sinf",
    'level.grade10': "10-sinf",
    'level.grade11': "11-sinf",
    'student.level': "Test darajasi",
    'auth.level': "Test darajasi",
    'test.instructions': "Yo‘riqnoma",
    'test.begin': "Boshlash",
    'toast.levelChanged': "Test darajasi o‘zgardi: {level}",
    'theme.toDark': "Tungi rejim",
    'theme.toLight': "Kunduzgi rejim",
    'theme.darkOn': "Tungi rejim yoqildi",
    'theme.lightOn': "Kunduzgi rejim yoqildi",

    'role.participant': "Talaba",
    'role.analyst': "Mutaxassis",
    'role.admin': "Admin",
    'role.participantFull': "Talaba / Ishtirokchi",
    'role.analystFull': "Kognitiv mutaxassis",
    'role.adminFull': "Administrator",
    'badge.participant': "Talaba paneli",
    'badge.analyst': "Mutaxassis paneli",
    'badge.admin': "Administrator paneli",
    'role.switched': "Rol almashtirildi: {role}",

    'nav.signIn': "Kirish",
    'nav.logout': "Chiqish",
    'nav.profile': "Profil",

    'toast.info': "Ma’lumot",
    'toast.success': "Muvaffaqiyat",
    'toast.error': "Xatolik",
    'toast.loggedOut': "Tizimdan chiqildi.",
    'toast.welcome': "Xush kelibsiz, {name}!",
    'toast.registered': "Hisob yaratildi! Xush kelibsiz, {name}!",
    'toast.pwMismatch': "Parollar bir-biriga mos kelmadi!",
    'toast.assessmentDone': "Baholash yakunlandi!",
    'toast.csvDone': "CSV fayl yuklab olindi.",
    'toast.aiDone': "Tahlil yangilandi.",
    'toast.achievements': "Yutuqlar haqiqiy faoliyatingiz asosida beriladi.",
    'toast.forgot': "Parolni tiklash funksiyasi hozircha mavjud emas.",
    'toast.terms': "Foydalanish shartlari sahifasi tayyorlanmoqda.",
    'toast.privacy': "Maxfiylik siyosati sahifasi tayyorlanmoqda.",
    'toast.method': "Metodologiya sahifasi tayyorlanmoqda.",
    'toast.builderSoon': "Test konstruktori keyingi versiyada qo‘shiladi.",
    'toast.permChecked': "{name} ruxsatlari ko‘rib chiqildi.",
    'toast.noAccount': "Bunday hisob topilmadi. Iltimos, avval ro‘yxatdan o‘ting.",
    'toast.wrongPassword': "Parol noto‘g‘ri!",
    'toast.sqlSavedOk': "SQL Server ulandi va tekshirildi!",
    'toast.sqlSaveErr': "SQL Serverga ulanib bo‘lmadi: {err}",
    'toast.sqlSynced': "SQL bilan sinxronlandi ({n} ta yozuv).",
    'toast.schemaCopied': "SQL jadval yaratish skripti nusxalandi.",

    'guest.title': "COGNITIVE platformasiga xush kelibsiz",
    'guest.desc': "Kognitiv qobiliyatlar, psixologik tayyorgarlik, qaror qabul qilish uslubi va atrof-muhit ta’sirini baholovchi 4 modulli, 40 savollik platforma. Davom etish uchun tizimga kiring yoki ro‘yxatdan o‘ting.",
    'guest.login': "Kirish",
    'guest.register': "Ro‘yxatdan o‘tish",

    'student.phase': "Kognitiv rivojlanish bosqichi",
    'student.welcome': "Xush kelibsiz, {name}!",
    'student.sub': "Aqliy qobiliyatlaringiz qanday ishlashini kashf eting. Har bir baholash fikrlash uslubingizni chuqurroq anglashga yordam beradi.",
    'student.start': "Kognitiv baholashni boshlash (40 savol)",
    'student.profileBtn': "Mening kognitiv profilim",
    'student.cardTests': "Tugallangan testlar",
    'student.sessions': "{n} ta sessiya",
    'student.fourModules': "4 ta modul",
    'student.cardFlex': "Kognitiv moslashuvchanlik",
    'student.cardLogic': "Mantiqiy unumdorlik",
    'student.cardPsych': "Psixologik tayyorgarlik",
    'student.noData': "Hali ma’lumot yo‘q",
    'student.lastResult': "So‘nggi natija",
    'student.journey': "Sizning kognitiv sayohatingiz",
    'student.journeySub': "Baholash 4 ta modul va 40 ta savoldan iborat.",
    'student.badge40': "40 savol",
    'student.minutes': "~{n} daqiqa",
    'student.tenQ': "10 ta savol",
    'student.startModule': "Modulni boshlash",
    'student.achTitle': "Kognitiv izlanuvchi",
    'student.achQuote': "O‘sish mukammallikdan emas, o‘z fikrlash jarayonlaringizni tushunishdan boshlanadi.",
    'student.details': "Batafsil",

    'test.moduleOf': "Savol {n} / {total} (modul bo‘yicha {m} / 10)",
    'test.answered': "Javob berildi: {n} / {total}",
    'test.stop': "To‘xtatish",
    'test.done': "Bajarildi",
    'test.current': "Jarayonda",
    'test.waiting': "Kutilmoqda",
    'test.difficulty': "Qiyinchilik: {d}",
    'test.inputLabel': "Javobingizni kiriting",
    'test.inputHint': "Javoblarni vergul bilan ajrating.",
    'test.inputPh': "Javobingiz...",
    'test.prev': "Oldingi",
    'test.next': "Keyingisi",
    'test.reviewFinish': "Ko‘rib chiqish va yakunlash",
    'test.cancelConfirm': "Rostdan ham baholashni to‘xtatmoqchimisiz? Natijalar saqlanmaydi.",
    'diff.easy': "OSON",
    'diff.medium': "O‘RTA",
    'diff.hard': "QIYIN",

    'review.title': "Yakunlashdan oldin tekshiruv",
    'review.desc': "Barcha savollar holatini ko‘ring. Javobsiz savollarga qaytishingiz mumkin.",
    'review.answered': "Javob berilgan",
    'review.skipped': "Qoldirilgan",
    'review.count': "{n} ta",
    'review.allQ': "Barcha savollar holati:",
    'review.back': "Savollarga qaytish",
    'review.submit': "Yakunlash va natijani hisoblash",
    'review.confirm': "{n} ta savol javobsiz qoldi. Baribir yakunlaysizmi?",

    'results.title': "Kognitiv baholashingiz yakunlandi!",
    'results.desc': "Bu natijalar doimiy qobiliyatingizni emas, ayni paytdagi holatingiz va fikrlash uslubingizni aks ettiradi.",
    'results.session': "Sessiya",
    'results.m1': "1-modul: Psixologik holat",
    'results.m2': "2-modul: Kognitiv qobiliyatlar",
    'results.m3': "3-modul: Moslashuvchanlik",
    'results.m4': "4-modul: Atrof-muhit ta’siri",
    'results.range': "Oraliq: {a}–{b}",
    'results.max': "Maksimum: {n}",
    'results.points': "ball",
    'results.discomfort': "noqulaylik",
    'results.covariate': "Stimulyator/chalg‘ituvchi omillar (alohida kovariat): {n} / 3",
    'results.correct': "To‘g‘ri javoblar: {n} / 10",
    'results.dominantStyle': "Yetakchi uslub: {s}",
    'results.dominantFactor': "Asosiy ta’sir omili: {f}",
    'results.sensitivity': "Sezgirlik: {n} / 8 — {s}",
    'results.radarTitle': "Kognitiv profil (radar)",
    'results.radarSub': "Har bir o‘lchov alohida aspektni ko‘rsatadi",
    'results.print': "Chop etish / PDF",
    'results.home': "Bosh sahifaga qaytish",
    'results.disclaimer': "Natijalar tibbiy tashxis emas va aqliy qobiliyatingizning to‘liq yoki doimiy o‘lchovi hisoblanmaydi.",

    'dim.logicalReasoning': "Mantiqiy tafakkur",
    'dim.workingMemory': "Ishchi xotira",
    'dim.attentionFocus': "Diqqat",
    'dim.cognitiveFlexibility': "Kognitiv moslashuvchanlik",
    'dim.decisionStability': "Qaror barqarorligi",
    'dim.environmentalComfort': "Muhit qulayligi",
    'chart.self': "Shaxsiy ko‘rsatkich",
    'chart.norm': "Namuna o‘rtachasi",
    'chart.cohortNorm': "Kohorta o‘rtachasi",
    'chart.count': "Ishtirokchilar soni",
    'chart.selected': "{name} (tanlangan)",
    'chart.range': "{a}–{b} ball",

    'profile.id': "ID: {id}",
    'profile.dob': "Tug‘ilgan sana: {d}",
    'profile.active': "Faol ishtirokchi",
    'profile.newTest': "Yangi test topshirish",
    'profile.title': "Shaxsiy kognitiv profil",
    'profile.dims': "O‘lchovlar",
    'profile.empty': "Profil hosil bo‘lishi uchun avval baholashni topshiring.",

    'analyst.title': "Mutaxassis va tadqiqotchi konsoli",
    'analyst.sub': "4 modul tahlili, kohorta statistikasi va avtomatik xulosa",
    'analyst.runSummary': "Avtomatik xulosa",
    'analyst.csv': "CSV yuklash",
    'analyst.cardParticipants': "Ishtirokchilar",
    'analyst.cardSessions': "Baholash sessiyalari",
    'analyst.cardM2': "2-modul o‘rtachasi",
    'analyst.cardM4': "Muhit noqulayligi o‘rtachasi",
    'analyst.people': "{n} nafar",
    'analyst.times': "{n} ta",
    'analyst.chartDist': "2-modul ballari taqsimoti",
    'analyst.chartCmp': "Taqqoslash: ishtirokchi va kohorta",
    'analyst.aiTitle': "Ma’lumotlarga asoslangan xulosa",
    'analyst.aiTarget': "Tahlil obyekti: {name} ({id})",
    'analyst.aiNote': "Bu qoidalarga asoslangan avtomatik xulosa. Tashqi AI xizmati ulanmagan; tibbiy tashxis emas.",
    'analyst.aiBusy': "Xulosa tayyorlanmoqda...",
    'analyst.tableTitle': "Ishtirokchilar va sessiyalar",
    'analyst.total': "Jami: {n} ta natija",
    'analyst.colPart': "Ishtirokchi / sessiya",
    'analyst.colM1': "M1 (stress)",
    'analyst.colM2': "M2 (mantiq)",
    'analyst.colM3': "M3 (moslashuv)",
    'analyst.colM4': "M4 (muhit)",
    'analyst.colDate': "Sana",
    'analyst.colAction': "Amal",
    'analyst.summaryBtn': "Xulosa",
    'analyst.empty': "Hozircha sessiyalar yo‘q.",
    'analyst.s1': "1. Umumiy ko‘rinish: ishtirokchi 40 savollik batareyani {min} daqiqada yakunlagan.",
    'analyst.s2': "2. Kognitiv ko‘rsatkich (M2): {score} / 20 — {interp}.",
    'analyst.s3': "3. Psixologik tayyorgarlik (M1): {score} / 36 — {interp}. Stimulyator/chalg‘ituvchi kovariat: {cov} / 3 (umumiy ballga kirmaydi).",
    'analyst.s4': "4. Moslashuvchanlik (M3): {score} / 40 — {interp}. Yetakchi uslub: {style}.",
    'analyst.s5': "5. Atrof-muhit (M4): noqulaylik {score} / 28 — {interp}; sezgirlik {sens} / 8. Eng ta’sirli omil: {factor}.",
    'analyst.s6': "6. Cheklov: bu bitta sessiya asosidagi tavsifiy xulosa. Modullar orasidagi bog‘liqlik sababiyatni isbotlamaydi; natijalar doimiy qobiliyatni bildirmaydi.",

    'admin.title': "Administrator boshqaruv markazi",
    'admin.sub': "Foydalanuvchilar, rollar va tizim sozlamalari",
    'admin.newTest': "Yangi test / modul yaratish",
    'admin.usersTitle': "Foydalanuvchilar va rollar",
    'admin.total': "Jami: {n} nafar",
    'admin.colName': "Ism / login",
    'admin.colEmail': "Email",
    'admin.colRole': "Rol",
    'admin.colOrg': "Muassasa",
    'admin.colAction': "Amal",
    'admin.edit': "Tahrirlash",
    'admin.noOrg': "Ko‘rsatilmagan",
    'admin.usersEmpty': "Hozircha ro‘yxatdan o‘tgan foydalanuvchilar yo‘q.",
    'admin.sqlTitle': "SQL Server / Ma’lumotlar bazasi",
    'admin.sqlDesc': "Haqiqiy ma’lumotlarni PostgreSQL (Supabase) yoki shaxsiy SQL API serverda saqlash uchun ulanish sozlamalari.",
    'admin.sqlMode': "Ulanish turi",
    'admin.sqlModeSupa': "Supabase (PostgreSQL REST)",
    'admin.sqlModeCustom': "Shaxsiy SQL REST API",
    'admin.sqlUrl': "Server / Loyiha URL manzili",
    'admin.sqlKey': "API / Anon kalit",
    'admin.sqlSaveTest': "Saqlash va ulanishni tekshirish",
    'admin.sqlSync': "SQL bilan sinxronlash",
    'admin.sqlSchema': "SQL Schema nusxalash",
    'admin.sqlStatusConnected': "SQL Server: Ulangan",
    'admin.sqlStatusError': "SQL Server: Xatolik",
    'admin.sqlStatusOffline': "SQL ulanmagan (faqat brauzerda saqlanmoqda)",

    'auth.portal': "Avtorizatsiya",
    'auth.tabLogin': "Kirish",
    'auth.tabRegister': "Ro‘yxatdan o‘tish",
    'auth.identifier': "Email yoki foydalanuvchi nomi",
    'auth.password': "Parol",
    'auth.forgot': "Unutdingizmi?",
    'auth.role': "Tizimdagi rol",
    'auth.remember': "Meni eslab qolish",
    'auth.submitLogin': "Tizimga kirish",
    'auth.fullName': "To‘liq ism-familiya",
    'auth.fullNamePh': "Ism Familiya",
    'auth.username': "Foydalanuvchi nomi",
    'auth.usernamePh': "foydalanuvchi",
    'auth.dob': "Tug‘ilgan sana",
    'auth.email': "Email",
    'auth.gender': "Jinsi (ixtiyoriy)",
    'auth.male': "Erkak",
    'auth.female': "Ayol",
    'auth.other': "Ko‘rsatmayman",
    'auth.accountType': "Hisob turi",
    'auth.confirm': "Tasdiqlash",
    'auth.pwHint': "Kamida 8 ta belgi",
    'auth.pwWeak': "Zaif parol",
    'auth.pwMedium': "O‘rtacha mustahkamlik",
    'auth.pwStrong': "Kuchli parol",
    'auth.agree': "Maxfiylik siyosati va tadqiqot etikasi qoidalariga roziman",
    'auth.submitRegister': "Hisob yaratish",

    'footer.rights': "© 2026 Barcha huquqlar himoyalangan.",
    'footer.terms': "Shartlar",
    'footer.privacy': "Maxfiylik",
    'footer.method': "Metodologiya",

    'interp.m1_opt': "Optimal subyektiv holat",
    'interp.m1_mod': "O‘rtacha holat; e’tibor talab qilinishi mumkin",
    'interp.m1_high': "Yuqori stress, charchoq yoki noqulaylik",
    'interp.m2_high': "Yuqori o‘lchangan analitik natija",
    'interp.m2_mid': "O‘rta darajadagi natija",
    'interp.m2_low': "Boshlang‘ich / past o‘lchangan natija",
    'interp.m3_high': "Analitik-moslashuvchan yo‘nalish",
    'interp.m3_mid': "O‘rta / amaliy yoki dinamik yo‘nalish",
    'interp.m3_low': "Qo‘shimcha tuzilma yoki qo‘llab-quvvatlash foydali bo‘lishi mumkin",
    'interp.m4_ok': "Qulay deb baholangan muhit",
    'interp.m4_mod': "O‘rtacha muhit noqulayligi",
    'interp.m4_high': "Yuqori muhit noqulayligi",
    'interp.s_low': "Past o‘z-o‘zini baholagan sezgirlik",
    'interp.s_mid': "O‘rtacha sezgirlik",
    'interp.s_high': "Yuqori sezgirlik",
    'style.A': "Analitik-moslashuvchan",
    'style.B': "Amaliy-barqaror",
    'style.C': "Dinamik-reaktiv",
    'style.D': "Tuzilma/qo‘llab-quvvatlashga yo‘nalgan",
    'factor.heat': "Issiqlik / havo",
    'factor.noise': "Shovqin",
    'factor.light': "Yoritish / yaltirash",
    'factor.cold': "Sovuq / shamol",

    'career.title': "Sizga mos keladigan kasblar va yo‘nalishlar",
    'career.sub': "Hozirgi kognitiv ko‘rsatkichlaringiz va qaror qabul qilish uslubingiz asosidagi yo‘naltiruvchi tavsiyalar.",
    'career.match': "Moslik: {n}%",
    'career.note': "Bu tavsiyalar faqat yo‘naltiruvchi xarakterga ega bo‘lib, kelajakdagi imkoniyatlaringizni cheklamaydi.",
    'career.it.name': "IT, Dasturlash va Sun’iy intellekt",
    'career.it.jobs': "Dasturchi, ma’lumotlar tahlilchisi, kiberxavfsizlik mutaxassisi, QA muhandis",
    'career.it.why': "Mantiqiy tafakkur, ishchi xotira va muammolarga moslashuvchan yondashuv kuchli.",
    'career.eng.name': "Muhandislik, Arxitektura va Texnika",
    'career.eng.jobs': "Muhandis-konstruktor, mexatronika, arxitektor, energetika mutaxassisi",
    'career.eng.why': "Aniq hisob-kitob, diqqat va barqaror qaror qabul qilish qobiliyati mos keladi.",
    'career.med.name': "Tibbiyot, Biologiya va Tabiiy fanlar",
    'career.med.jobs': "Shifokor, farmatsevt, biotexnolog, laboratoriya tadqiqotchisi",
    'career.med.why': "Diqqatni jamlash, ma’lumotlarni yodda tutish va mas’uliyatli qaror qabul qilish muhim.",
    'career.econ.name': "Iqtisodiyot, Moliya va Boshqaruv",
    'career.econ.jobs': "Moliyaviy tahlilchi, iqtisodchi, loyiha menejeri, biznes-tahlilchi",
    'career.econ.why': "Vaziyatga moslashish, ustuvorlikni belgilash va tahliliy qaror chiqarish kuchli.",
    'career.design.name': "Dizayn, Media va Ijodiy sohalar",
    'career.design.jobs': "UX/UI dizayner, grafik dizayner, jurnalist, media mutaxassisi",
    'career.design.why': "Kognitiv moslashuvchanlik va yangicha yechim topishga moyillik yuqori.",
    'career.edu.name': "Pedagogika, Psixologiya va Huquq",
    'career.edu.jobs': "O‘qituvchi, psixolog, huquqshunos, HR mutaxassis",
    'career.edu.why': "Barqaror muloqot, diqqat va tizimli yondashuv ustunlik qiladi.",

    'cause.title': "Nima uchun ba’zi ko‘rsatkichlar past chiqqan bo‘lishi mumkin va tavsiyalar",
    'cause.sub': "4 ta modul va kamera ko‘rsatkichlarini birgalikda tahlil qilish natijasi.",
    'cause.weakDims': "Rivojlantirish uchun e’tibor qaratiladigan sohalar:",
    'cause.allStrong': "Barcha asosiy o‘lchovlar me’yorida (65% dan yuqori).",
    'cause.stress.why': "1-modulda stress, hayajon yoki uyqu yetishmovchiligi yuqori chiqqan. Psixologik zo‘riqish ishchi xotira va diqqatni vaqtincha pasaytiradi — bu bilim yetishmovchiligi emas, holat ta’siri bo‘lishi mumkin.",
    'cause.stress.tip': "Tavsiya: Testdan oldin 8 soat uxlang, 4-7-8 nafas mashqini bajaring va savollarni shoshilmasdan o‘qing.",
    'cause.microclimate.why': "4-modulda xona mikroiqlimi noqulay deb baholangan (asosiy omil: {factor}). Dim havo, issiqlik yoki shovqin murakkab masalalarda xato qilish xavfini oshiradi.",
    'cause.microclimate.tip': "Tavsiya: Xonani shamollating, yorug‘lik va tinchlikni ta’minlab, qulay sharoitda qayta sinab ko‘ring.",
    'cause.distraction.why': "Testdan oldin tashqi chalg‘ituvchilar (shovqin, shoshilish) yoki stimulyatorlar qayd etilgan.",
    'cause.distraction.tip': "Tavsiya: Sokin muhitda, shoshilmasdan va chalg‘ituvchilarni olib tashlab ishlang.",
    'cause.camera.why': "Kamera tahlili test davomida ekrandan chalg‘ish yoki ko‘z charchashi belgilari bo‘lganini ko‘rsatdi.",
    'cause.camera.tip': "Tavsiya: Har 20–25 daqiqada 3–5 daqiqa tanaffus qiling va ko‘zingizga dam bering.",
    'cause.multistep.why': "2-modulda ko‘p bosqichli yoki analitik masalalarda xatolar kuzatildi — oraliq shartlarni yodda tutish (ishchi xotira) yuklamasi yuqori bo‘lgan bo‘lishi mumkin.",
    'cause.multistep.tip': "Tavsiya: Murakkab masalalarni kichik qadamlarga bo‘lib, oraliq hisoblarni qog‘ozga yozib boring.",
    'cause.flexibility.why': "3-modulda reja o‘zgarganda yoki noaniqlikda ikkilanish tendensiyasi kuzatildi.",
    'cause.flexibility.tip': "Tavsiya: Ish boshlashdan oldin 3 qadamli reja tuzing va xato chiqqanda muqobil usulni sinab ko‘ring.",
    'cause.strong.why': "Barcha asosiy kognitiv ko‘rsatkichlar va shart-sharoitlar barqaror hamda yuqori darajada.",
    'cause.strong.tip': "Tavsiya: Olimpiada masalalari va amaliy loyihalar orqali tahliliy salohiyatingizni yanada oshiring."
  },

  en: {
    'lang.changed': "Language changed: {lang}",
    'cam.optTitle': "Camera analysis (optional)",
    'cam.optDesc': "You can turn on the camera during the test to roughly estimate attention, signs of tiredness and tension. Video is not recorded or sent anywhere — everything is calculated on this device and only summary numbers are saved.",
    'cam.optMinor': "Pupils under 18 need the consent of a parent or teacher.",
    'cam.optNotDiag': "This is not a medical or psychological diagnosis; the figures are approximate.",
    'cam.optCheck': "I agree to turn on camera analysis",
    'cam.stopTitle': "Turn camera off",
    'cam.stoppedManual': "Camera turned off. The test continues.",
    'cam.st.loading': "Starting camera...",
    'cam.st.calibrating': "Look straight at the screen...",
    'cam.st.running': "Analysis active",
    'cam.st.noface': "Face not visible",
    'cam.err.denied': "Camera permission was denied. The test continues without the camera.",
    'cam.err.nocamera': "No camera found. The test continues without the camera.",
    'cam.err.unsupported': "This browser does not support the camera. The test continues without it.",
    'cam.err.model': "The analysis model could not be loaded (check your internet). The test continues without the camera.",
    'cam.err.generic': "The camera could not be started. The test continues without it.",
    'cam.res.title': "Camera analysis (approximate)",
    'cam.res.privacy': "No video was recorded or sent; only summary numbers were saved. This is not a medical diagnosis.",
    'cam.res.off': "Camera analysis was not turned on this time. You can optionally enable it before the next test.",
    'cam.res.noData': "The camera was on, but not enough data was collected for a reliable summary (your face must be visible for at least 20 seconds).",
    'cam.res.attention': "Attention (looking at the screen)",
    'cam.res.presence': "Visible in frame",
    'cam.res.fatigue': "Signs of tiredness",
    'cam.res.fatigueDetail': "Eyes closed: {c}% of the time, long closures: {l}",
    'cam.res.blinks': "Blinks: {n} per minute",
    'cam.res.tension': "Brow furrowing (tense expression)",
    'cam.res.positive': "Share of smiling",
    'cam.res.perModule': "Attention by module",
    'cam.lvl.low': "low",
    'cam.lvl.mid': "moderate",
    'cam.lvl.high': "high",
    'cam.tips.title': "Tips for you",
    'cam.tip.frame': "Your face was out of frame for a long time. Put the camera at eye level and sit in a well-lit place.",
    'cam.tip.focus': "Your attention drifted a lot. Put away your phone and extra items, and take a 3–5 minute break every 20–25 minutes.",
    'cam.tip.focusMid': "Your attention drifted at times. Try to give the screen your full attention while reading each question.",
    'cam.tip.rest': "Signs of tiredness were noticed. Take a short rest, wash your face and look at something far away for 20 seconds.",
    'cam.tip.tension': "A lot of facial tension was seen. Relax your shoulders and breathe deeply — don't rush hard questions.",
    'cam.tip.mood': "Your questionnaire answers showed high stress or tiredness. The methods below can help lift your mood. This state is not permanent.",
    'cam.tip.good': "Good result: your attention and state looked steady. Keep up this rhythm.",
    'cam.mood.title': "Ways to support mood and focus",
    'cam.mood.1': "4-7-8 breathing: breathe in for 4 seconds, hold for 7, breathe out for 8 (3–4 times).",
    'cam.mood.2': "Walk for 2–3 minutes, stretch your arms or do light exercise.",
    'cam.mood.3': "Drink a glass of water and open a window for fresh air.",
    'cam.mood.4': "Listen to your favourite music or sing a song you like.",
    'cam.mood.5': "Talk with someone close (a friend, parent or teacher).",
    'cam.mood.6': "Write down 3 good things that happened today.",
    'analyst.s7': "7. Camera (calculated on the device, approximate): attention {att}%, visible in frame {pres}%, eyes closed {closed}%, brow furrowing {ten}%. These figures are not a diagnosis.",
    'analyst.noCam': "Camera analysis was not enabled.",
    'level.adult': "Student / adult",
    'level.grade5': "Grade 5",
    'level.grade6': "Grade 6",
    'level.grade7': "Grade 7",
    'level.grade8': "Grade 8",
    'level.grade9': "Grade 9",
    'level.grade10': "Grade 10",
    'level.grade11': "Grade 11",
    'student.level': "Test level",
    'auth.level': "Test level",
    'test.instructions': "Instructions",
    'test.begin': "Begin",
    'toast.levelChanged': "Test level changed: {level}",
    'theme.toDark': "Dark mode",
    'theme.toLight': "Light mode",
    'theme.darkOn': "Dark mode enabled",
    'theme.lightOn': "Light mode enabled",

    'role.participant': "Student",
    'role.analyst': "Analyst",
    'role.admin': "Admin",
    'role.participantFull': "Student / Participant",
    'role.analystFull': "Cognitive Analyst",
    'role.adminFull': "Administrator",
    'badge.participant': "Student panel",
    'badge.analyst': "Analyst panel",
    'badge.admin': "Administrator panel",
    'role.switched': "Role switched: {role}",

    'nav.signIn': "Sign in",
    'nav.logout': "Sign out",
    'nav.profile': "Profile",

    'toast.info': "Info",
    'toast.success': "Success",
    'toast.error': "Error",
    'toast.loggedOut': "You have been signed out.",
    'toast.welcome': "Welcome, {name}!",
    'toast.registered': "Account created! Welcome, {name}!",
    'toast.pwMismatch': "Passwords do not match!",
    'toast.assessmentDone': "Assessment completed!",
    'toast.csvDone': "CSV file downloaded.",
    'toast.aiDone': "Summary updated.",
    'toast.achievements': "Achievements are based on your real activity.",
    'toast.forgot': "Password recovery is not available yet.",
    'toast.terms': "The terms page is being prepared.",
    'toast.privacy': "The privacy policy page is being prepared.",
    'toast.method': "The methodology page is being prepared.",
    'toast.builderSoon': "The test builder will be added in a future version.",
    'toast.permChecked': "Permissions for {name} reviewed.",
    'toast.noAccount': "Account not found. Please register first.",
    'toast.wrongPassword': "Incorrect password!",
    'toast.sqlSavedOk': "SQL Server connected and verified!",
    'toast.sqlSaveErr': "Could not connect to SQL Server: {err}",
    'toast.sqlSynced': "Synced with SQL ({n} records).",
    'toast.schemaCopied': "SQL schema script copied to clipboard.",

    'guest.title': "Welcome to COGNITIVE",
    'guest.desc': "A 4-module, 40-question platform that assesses cognitive abilities, psychological readiness, decision-making style and the effect of the environment. Sign in or register to continue.",
    'guest.login': "Sign in",
    'guest.register': "Register",

    'student.phase': "Cognitive journey",
    'student.welcome': "Welcome back, {name}!",
    'student.sub': "Discover how your mind works. Every assessment helps you understand your thinking better.",
    'student.start': "Start cognitive assessment (40 questions)",
    'student.profileBtn': "My cognitive profile",
    'student.cardTests': "Completed assessments",
    'student.sessions': "{n} sessions",
    'student.fourModules': "4 modules",
    'student.cardFlex': "Cognitive flexibility",
    'student.cardLogic': "Logical performance",
    'student.cardPsych': "Psychological readiness",
    'student.noData': "No data yet",
    'student.lastResult': "Latest result",
    'student.journey': "Your cognitive journey",
    'student.journeySub': "The assessment has 4 modules and 40 questions.",
    'student.badge40': "40 questions",
    'student.minutes': "~{n} min",
    'student.tenQ': "10 questions",
    'student.startModule': "Start module",
    'student.achTitle': "Cognitive explorer",
    'student.achQuote': "Progress comes from understanding your own thinking, not from perfection.",
    'student.details': "Details",

    'test.moduleOf': "Question {n} / {total} (module {m} / 10)",
    'test.answered': "Answered: {n} / {total}",
    'test.stop': "Stop",
    'test.done': "Done",
    'test.current': "In progress",
    'test.waiting': "Pending",
    'test.difficulty': "Difficulty: {d}",
    'test.inputLabel': "Enter your answer",
    'test.inputHint': "Separate answers with commas.",
    'test.inputPh': "Your answer...",
    'test.prev': "Previous",
    'test.next': "Next",
    'test.reviewFinish': "Review and finish",
    'test.cancelConfirm': "Do you really want to stop the assessment? Results will not be saved.",
    'diff.easy': "EASY",
    'diff.medium': "MEDIUM",
    'diff.hard': "HARD",

    'review.title': "Review before submitting",
    'review.desc': "Check the status of all questions. You can go back to unanswered ones.",
    'review.answered': "Answered",
    'review.skipped': "Unanswered",
    'review.count': "{n}",
    'review.allQ': "Status of all questions:",
    'review.back': "Back to questions",
    'review.submit': "Submit and calculate results",
    'review.confirm': "{n} question(s) are unanswered. Submit anyway?",

    'results.title': "Your cognitive assessment is complete!",
    'results.desc': "These results describe your performance during this assessment, not your permanent ability.",
    'results.session': "Session",
    'results.m1': "Module 1: Psychological state",
    'results.m2': "Module 2: Cognitive abilities",
    'results.m3': "Module 3: Flexibility",
    'results.m4': "Module 4: Environmental impact",
    'results.range': "Range: {a}–{b}",
    'results.max': "Maximum: {n}",
    'results.points': "points",
    'results.discomfort': "discomfort",
    'results.covariate': "Stimulants/distractions (separate covariate): {n} / 3",
    'results.correct': "Correct answers: {n} / 10",
    'results.dominantStyle': "Dominant style: {s}",
    'results.dominantFactor': "Main influencing factor: {f}",
    'results.sensitivity': "Sensitivity: {n} / 8 — {s}",
    'results.radarTitle': "Cognitive profile (radar)",
    'results.radarSub': "Each dimension shows a different aspect of your thinking",
    'results.print': "Print / PDF",
    'results.home': "Back to home",
    'results.disclaimer': "Results are not a medical diagnosis and are not a complete or permanent measure of your abilities.",

    'dim.logicalReasoning': "Logical reasoning",
    'dim.workingMemory': "Working memory",
    'dim.attentionFocus': "Attention",
    'dim.cognitiveFlexibility': "Cognitive flexibility",
    'dim.decisionStability': "Decision stability",
    'dim.environmentalComfort': "Environmental comfort",
    'chart.self': "Your score",
    'chart.norm': "Sample average",
    'chart.cohortNorm': "Cohort average",
    'chart.count': "Participants",
    'chart.selected': "{name} (selected)",
    'chart.range': "{a}–{b} pts",

    'profile.id': "ID: {id}",
    'profile.dob': "Date of birth: {d}",
    'profile.active': "Active participant",
    'profile.newTest': "Take a new test",
    'profile.title': "Personal cognitive profile",
    'profile.dims': "Dimensions",
    'profile.empty': "Complete an assessment first to generate your profile.",

    'analyst.title': "Analyst & research console",
    'analyst.sub': "4-module analysis, cohort statistics and automatic summary",
    'analyst.runSummary': "Automatic summary",
    'analyst.csv': "Download CSV",
    'analyst.cardParticipants': "Participants",
    'analyst.cardSessions': "Assessment sessions",
    'analyst.cardM2': "Module 2 average",
    'analyst.cardM4': "Environmental discomfort average",
    'analyst.people': "{n} people",
    'analyst.times': "{n}",
    'analyst.chartDist': "Module 2 score distribution",
    'analyst.chartCmp': "Comparison: participant vs cohort",
    'analyst.aiTitle': "Data-driven summary",
    'analyst.aiTarget': "Subject: {name} ({id})",
    'analyst.aiNote': "This is a rule-based automatic summary. No external AI service is connected; it is not a medical diagnosis.",
    'analyst.aiBusy': "Preparing summary...",
    'analyst.tableTitle': "Participants and sessions",
    'analyst.total': "Total: {n} results",
    'analyst.colPart': "Participant / session",
    'analyst.colM1': "M1 (stress)",
    'analyst.colM2': "M2 (logic)",
    'analyst.colM3': "M3 (flexibility)",
    'analyst.colM4': "M4 (environment)",
    'analyst.colDate': "Date",
    'analyst.colAction': "Action",
    'analyst.summaryBtn': "Summary",
    'analyst.empty': "No sessions yet.",
    'analyst.s1': "1. Overview: the participant completed the 40-question battery in {min} min.",
    'analyst.s2': "2. Cognitive performance (M2): {score} / 20 — {interp}.",
    'analyst.s3': "3. Psychological readiness (M1): {score} / 36 — {interp}. Stimulant/distraction covariate: {cov} / 3 (not included in the main score).",
    'analyst.s4': "4. Flexibility (M3): {score} / 40 — {interp}. Dominant style: {style}.",
    'analyst.s5': "5. Environment (M4): discomfort {score} / 28 — {interp}; sensitivity {sens} / 8. Most influential factor: {factor}.",
    'analyst.s6': "6. Limitation: this is a descriptive summary of a single session. Associations between modules do not prove causation; results do not represent permanent ability.",

    'admin.title': "Administrator control center",
    'admin.sub': "Users, roles and system settings",
    'admin.newTest': "Create new test / module",
    'admin.usersTitle': "Users and roles",
    'admin.total': "Total: {n} users",
    'admin.colName': "Name / login",
    'admin.colEmail': "Email",
    'admin.colRole': "Role",
    'admin.colOrg': "Institution",
    'admin.colAction': "Action",
    'admin.edit': "Edit",
    'admin.noOrg': "Not specified",
    'admin.usersEmpty': "No registered users yet.",
    'admin.sqlTitle': "SQL Server / Database",
    'admin.sqlDesc': "Connect PostgreSQL (Supabase) or a custom SQL REST API server to store real participant data persistently.",
    'admin.sqlMode': "Connection type",
    'admin.sqlModeSupa': "Supabase (PostgreSQL REST)",
    'admin.sqlModeCustom': "Custom SQL REST API",
    'admin.sqlUrl': "Server / Project URL",
    'admin.sqlKey': "API / Anon key",
    'admin.sqlSaveTest': "Save & test connection",
    'admin.sqlSync': "Sync with SQL",
    'admin.sqlSchema': "Copy SQL Schema",
    'admin.sqlStatusConnected': "SQL Server: Connected",
    'admin.sqlStatusError': "SQL Server: Error",
    'admin.sqlStatusOffline': "SQL not connected (saving in browser only)",

    'auth.portal': "Authentication",
    'auth.tabLogin': "Sign in",
    'auth.tabRegister': "Register",
    'auth.identifier': "Email or username",
    'auth.password': "Password",
    'auth.forgot': "Forgot?",
    'auth.role': "Account role",
    'auth.remember': "Remember me",
    'auth.submitLogin': "Sign in",
    'auth.fullName': "Full name",
    'auth.fullNamePh': "First Last",
    'auth.username': "Username",
    'auth.usernamePh': "username",
    'auth.dob': "Date of birth",
    'auth.email': "Email",
    'auth.gender': "Gender (optional)",
    'auth.male': "Male",
    'auth.female': "Female",
    'auth.other': "Prefer not to say",
    'auth.accountType': "Account type",
    'auth.confirm': "Confirm",
    'auth.pwHint': "At least 8 characters",
    'auth.pwWeak': "Weak password",
    'auth.pwMedium': "Medium strength",
    'auth.pwStrong': "Strong password",
    'auth.agree': "I agree to the privacy policy and research ethics rules",
    'auth.submitRegister': "Create account",

    'footer.rights': "© 2026 All rights reserved.",
    'footer.terms': "Terms",
    'footer.privacy': "Privacy",
    'footer.method': "Methodology",

    'interp.m1_opt': "Optimal subjective state",
    'interp.m1_mod': "Moderate state; attention may be required",
    'interp.m1_high': "Elevated stress, fatigue or discomfort",
    'interp.m2_high': "High measured analytical performance",
    'interp.m2_mid': "Intermediate performance",
    'interp.m2_low': "Initial / low measured performance",
    'interp.m3_high': "Analytical-flexible tendency",
    'interp.m3_mid': "Intermediate / practical or dynamic tendency",
    'interp.m3_low': "May benefit from additional structure or support",
    'interp.m4_ok': "Comfortable perceived environment",
    'interp.m4_mod': "Moderate environmental discomfort",
    'interp.m4_high': "Elevated environmental discomfort",
    'interp.s_low': "Lower self-reported sensitivity",
    'interp.s_mid': "Moderate self-reported sensitivity",
    'interp.s_high': "Higher self-reported sensitivity",
    'style.A': "Analytical-flexible",
    'style.B': "Practical-stable",
    'style.C': "Dynamic / reactive",
    'style.D': "Structure / support-oriented",
    'factor.heat': "Heat / air",
    'factor.noise': "Noise",
    'factor.light': "Lighting / glare",
    'factor.cold': "Cold / drafts",

    'career.title': "Recommended careers & study tracks",
    'career.sub': "Orientation suggestions based on your current cognitive profile and decision-making style.",
    'career.match': "Match: {n}%",
    'career.note': "These suggestions are exploratory guidance only and do not limit your future potential.",
    'career.it.name': "IT, Software & Artificial Intelligence",
    'career.it.jobs': "Software developer, data analyst, cybersecurity specialist, QA engineer",
    'career.it.why': "Matches strong logical reasoning, working memory and adaptable problem solving.",
    'career.eng.name': "Engineering, Architecture & Technology",
    'career.eng.jobs': "Design engineer, mechatronics, architect, energy systems engineer",
    'career.eng.why': "Matches accurate calculation, attention and steady decision making.",
    'career.med.name': "Medicine, Biology & Natural Sciences",
    'career.med.jobs': "Physician, pharmacist, biotechnologist, laboratory researcher",
    'career.med.why': "Relies on sustained focus, memory for details and careful decision stability.",
    'career.econ.name': "Economics, Finance & Management",
    'career.econ.jobs': "Financial analyst, economist, project manager, business analyst",
    'career.econ.why': "Matches prioritisation, cognitive flexibility and analytical decision making.",
    'career.design.name': "Design, Media & Creative Fields",
    'career.design.jobs': "UX/UI designer, graphic designer, journalist, media producer",
    'career.design.why': "Matches high cognitive flexibility and openness to novel approaches.",
    'career.edu.name': "Education, Psychology & Law",
    'career.edu.jobs': "Teacher, psychologist, lawyer, HR specialist",
    'career.edu.why': "Matches steady judgement, attention and structured communication.",

    'cause.title': "Why some abilities may have scored lower & recommendations",
    'cause.sub': "Cross-module analysis combining all 4 modules and camera metrics.",
    'cause.weakDims': "Areas to focus on developing:",
    'cause.allStrong': "All core dimensions are in a healthy range (above 65%).",
    'cause.stress.why': "Module 1 showed elevated stress, anxiety or lack of sleep. Psychological strain temporarily lowers working memory and focus — this may reflect your state rather than lack of knowledge.",
    'cause.stress.tip': "Tip: Get 8 hours of sleep before tests, try 4-7-8 breathing, and read questions without rushing.",
    'cause.microclimate.why': "Module 4 reported uncomfortable room conditions (main factor: {factor}). Stuffy air, heat or noise increases errors on multi-step tasks.",
    'cause.microclimate.tip': "Tip: Ventilate the room, adjust lighting and noise, and retest under comfortable conditions.",
    'cause.distraction.why': "External distractions (noise, rushing) or stimulants were reported right before the test.",
    'cause.distraction.tip': "Tip: Work in a quiet space without rushing and remove distractions from your desk.",
    'cause.camera.why': "Camera metrics showed attention drifting from the screen or signs of eye fatigue during the test.",
    'cause.camera.tip': "Tip: Take a 3–5 minute break every 20–25 minutes and rest your eyes.",
    'cause.multistep.why': "Module 2 showed mistakes on multi-step analytical tasks — holding intermediate steps in working memory may have been demanding.",
    'cause.multistep.tip': "Tip: Break complex problems into small steps and write intermediate calculations on paper.",
    'cause.flexibility.why': "Module 3 showed hesitation when plans changed or under uncertainty.",
    'cause.flexibility.tip': "Tip: Write a quick 3-step plan before starting and practise trying an alternative method when stuck.",
    'cause.strong.why': "All core cognitive metrics and testing conditions were steady and strong.",
    'cause.strong.tip': "Tip: Keep challenging yourself with olympiad problems and hands-on projects."
  },

  ru: {
    'lang.changed': "Язык изменён: {lang}",
    'cam.optTitle': "Анализ с помощью камеры (по желанию)",
    'cam.optDesc': "Во время теста можно включить камеру, чтобы приблизительно оценить внимание, признаки усталости и напряжение. Видео не записывается и никуда не отправляется — все расчёты идут на этом устройстве, сохраняются только итоговые числа.",
    'cam.optMinor': "Ученикам младше 18 лет нужно согласие родителей или учителя.",
    'cam.optNotDiag': "Это не медицинский и не психологический диагноз; показатели приблизительные.",
    'cam.optCheck': "Я согласен(а) включить анализ с камеры",
    'cam.stopTitle': "Выключить камеру",
    'cam.stoppedManual': "Камера выключена. Тест продолжается.",
    'cam.st.loading': "Запуск камеры...",
    'cam.st.calibrating': "Смотрите прямо на экран...",
    'cam.st.running': "Анализ активен",
    'cam.st.noface': "Лицо не видно",
    'cam.err.denied': "Доступ к камере не разрешён. Тест продолжается без камеры.",
    'cam.err.nocamera': "Камера не найдена. Тест продолжается без камеры.",
    'cam.err.unsupported': "Браузер не поддерживает камеру. Тест продолжается без неё.",
    'cam.err.model': "Не удалось загрузить модель анализа (проверьте интернет). Тест продолжается без камеры.",
    'cam.err.generic': "Не удалось запустить камеру. Тест продолжается без неё.",
    'cam.res.title': "Анализ с камеры (приблизительный)",
    'cam.res.privacy': "Видео не записывалось и не отправлялось; сохранены только итоговые числа. Это не медицинский диагноз.",
    'cam.res.off': "В этот раз анализ с камеры не был включён. Его можно включить по желанию перед следующим тестом.",
    'cam.res.noData': "Камера была включена, но для надёжного вывода данных недостаточно (лицо должно быть видно не менее 20 секунд).",
    'cam.res.attention': "Внимание (взгляд на экран)",
    'cam.res.presence': "Лицо в кадре",
    'cam.res.fatigue': "Признаки усталости",
    'cam.res.fatigueDetail': "Глаза закрыты: {c}% времени, долгих закрытий: {l}",
    'cam.res.blinks': "Морганий: {n} в минуту",
    'cam.res.tension': "Нахмуренные брови (напряжённое выражение)",
    'cam.res.positive': "Доля улыбки",
    'cam.res.perModule': "Внимание по модулям",
    'cam.lvl.low': "низкий",
    'cam.lvl.mid': "средний",
    'cam.lvl.high': "высокий",
    'cam.tips.title': "Рекомендации для вас",
    'cam.tip.frame': "Ваше лицо долго не было в кадре. Поставьте камеру на уровень глаз и сядьте в хорошо освещённом месте.",
    'cam.tip.focus': "Внимание часто отвлекалось. Уберите телефон и лишнее со стола, делайте перерыв 3–5 минут каждые 20–25 минут.",
    'cam.tip.focusMid': "Внимание иногда отвлекалось. Старайтесь полностью сосредоточиваться на экране, пока читаете вопрос.",
    'cam.tip.rest': "Заметны признаки усталости. Немного отдохните, умойтесь и 20 секунд посмотрите вдаль.",
    'cam.tip.tension': "Заметно много напряжения на лице. Расслабьте плечи и глубоко подышите — не торопитесь с трудными вопросами.",
    'cam.tip.mood': "По ответам анкеты у вас высокий стресс или усталость. Методы ниже помогут поднять настроение. Это состояние не постоянно.",
    'cam.tip.good': "Хороший результат: внимание и состояние выглядели стабильно. Продолжайте в том же ритме.",
    'cam.mood.title': "Как поддержать настроение и концентрацию",
    'cam.mood.1': "Дыхание 4-7-8: вдох 4 секунды, задержка 7, выдох 8 секунд (3–4 раза).",
    'cam.mood.2': "Пройдитесь 2–3 минуты, потянитесь или сделайте лёгкую разминку.",
    'cam.mood.3': "Выпейте стакан воды и откройте окно для свежего воздуха.",
    'cam.mood.4': "Послушайте любимую музыку или спойте приятную песню.",
    'cam.mood.5': "Поговорите с близким человеком (другом, родителем, учителем).",
    'cam.mood.6': "Запишите 3 хороших события, которые случились сегодня.",
    'analyst.s7': "7. Камера (расчёт на устройстве, приблизительно): внимание {att}%, лицо в кадре {pres}%, глаза закрыты {closed}%, нахмуренные брови {ten}%. Эти показатели не являются диагнозом.",
    'analyst.noCam': "Анализ с камеры не был включён.",
    'level.adult': "Студент / взрослый",
    'level.grade5': "5 класс",
    'level.grade6': "6 класс",
    'level.grade7': "7 класс",
    'level.grade8': "8 класс",
    'level.grade9': "9 класс",
    'level.grade10': "10 класс",
    'level.grade11': "11 класс",
    'student.level': "Уровень теста",
    'auth.level': "Уровень теста",
    'test.instructions': "Инструкция",
    'test.begin': "Начать",
    'toast.levelChanged': "Уровень теста изменён: {level}",
    'theme.toDark': "Тёмная тема",
    'theme.toLight': "Светлая тема",
    'theme.darkOn': "Тёмная тема включена",
    'theme.lightOn': "Светлая тема включена",

    'role.participant': "Студент",
    'role.analyst': "Аналитик",
    'role.admin': "Админ",
    'role.participantFull': "Студент / Участник",
    'role.analystFull': "Когнитивный аналитик",
    'role.adminFull': "Администратор",
    'badge.participant': "Панель студента",
    'badge.analyst': "Панель аналитика",
    'badge.admin': "Панель администратора",
    'role.switched': "Роль изменена: {role}",

    'nav.signIn': "Войти",
    'nav.logout': "Выйти",
    'nav.profile': "Профиль",

    'toast.info': "Информация",
    'toast.success': "Успешно",
    'toast.error': "Ошибка",
    'toast.loggedOut': "Вы вышли из системы.",
    'toast.welcome': "Добро пожаловать, {name}!",
    'toast.registered': "Аккаунт создан! Добро пожаловать, {name}!",
    'toast.pwMismatch': "Пароли не совпадают!",
    'toast.assessmentDone': "Оценка завершена!",
    'toast.csvDone': "CSV-файл загружен.",
    'toast.aiDone': "Сводка обновлена.",
    'toast.achievements': "Достижения основаны на вашей реальной активности.",
    'toast.forgot': "Восстановление пароля пока недоступно.",
    'toast.terms': "Страница условий готовится.",
    'toast.privacy': "Страница политики конфиденциальности готовится.",
    'toast.method': "Страница методологии готовится.",
    'toast.builderSoon': "Конструктор тестов появится в следующей версии.",
    'toast.permChecked': "Права пользователя {name} проверены.",
    'toast.noAccount': "Аккаунт не найден. Пожалуйста, сначала зарегистрируйтесь.",
    'toast.wrongPassword': "Неверный пароль!",
    'toast.sqlSavedOk': "SQL-сервер подключён и проверен!",
    'toast.sqlSaveErr': "Не удалось подключиться к SQL-серверу: {err}",
    'toast.sqlSynced': "Синхронизировано с SQL ({n} записей).",
    'toast.schemaCopied': "SQL-скрипт схемы скопирован.",

    'guest.title': "Добро пожаловать в COGNITIVE",
    'guest.desc': "Платформа из 4 модулей и 40 вопросов для оценки когнитивных способностей, психологической готовности, стиля принятия решений и влияния среды. Войдите или зарегистрируйтесь, чтобы продолжить.",
    'guest.login': "Войти",
    'guest.register': "Регистрация",

    'student.phase': "Когнитивный путь",
    'student.welcome': "С возвращением, {name}!",
    'student.sub': "Узнайте, как работает ваше мышление. Каждая оценка помогает лучше понять себя.",
    'student.start': "Начать когнитивную оценку (40 вопросов)",
    'student.profileBtn': "Мой когнитивный профиль",
    'student.cardTests': "Завершённые оценки",
    'student.sessions': "Сессий: {n}",
    'student.fourModules': "4 модуля",
    'student.cardFlex': "Когнитивная гибкость",
    'student.cardLogic': "Логическая результативность",
    'student.cardPsych': "Психологическая готовность",
    'student.noData': "Данных пока нет",
    'student.lastResult': "Последний результат",
    'student.journey': "Ваш когнитивный путь",
    'student.journeySub': "Оценка состоит из 4 модулей и 40 вопросов.",
    'student.badge40': "40 вопросов",
    'student.minutes': "~{n} мин",
    'student.tenQ': "10 вопросов",
    'student.startModule': "Начать модуль",
    'student.achTitle': "Когнитивный исследователь",
    'student.achQuote': "Прогресс — это понимание собственного мышления, а не совершенство.",
    'student.details': "Подробнее",

    'test.moduleOf': "Вопрос {n} / {total} (в модуле {m} / 10)",
    'test.answered': "Отвечено: {n} / {total}",
    'test.stop': "Прервать",
    'test.done': "Готово",
    'test.current': "В процессе",
    'test.waiting': "Ожидает",
    'test.difficulty': "Сложность: {d}",
    'test.inputLabel': "Введите ваш ответ",
    'test.inputHint': "Разделяйте ответы запятыми.",
    'test.inputPh': "Ваш ответ...",
    'test.prev': "Назад",
    'test.next': "Далее",
    'test.reviewFinish': "Проверить и завершить",
    'test.cancelConfirm': "Вы действительно хотите прервать оценку? Результаты не сохранятся.",
    'diff.easy': "ЛЁГКИЙ",
    'diff.medium': "СРЕДНИЙ",
    'diff.hard': "СЛОЖНЫЙ",

    'review.title': "Проверка перед завершением",
    'review.desc': "Посмотрите статус всех вопросов. Можно вернуться к пропущенным.",
    'review.answered': "Отвечено",
    'review.skipped': "Пропущено",
    'review.count': "{n}",
    'review.allQ': "Статус всех вопросов:",
    'review.back': "Вернуться к вопросам",
    'review.submit': "Завершить и рассчитать результат",
    'review.confirm': "Без ответа осталось вопросов: {n}. Всё равно завершить?",

    'results.title': "Ваша когнитивная оценка завершена!",
    'results.desc': "Эти результаты описывают вашу работу во время этой оценки, а не ваши постоянные способности.",
    'results.session': "Сессия",
    'results.m1': "Модуль 1: Психологическое состояние",
    'results.m2': "Модуль 2: Когнитивные способности",
    'results.m3': "Модуль 3: Гибкость",
    'results.m4': "Модуль 4: Влияние среды",
    'results.range': "Диапазон: {a}–{b}",
    'results.max': "Максимум: {n}",
    'results.points': "баллов",
    'results.discomfort': "дискомфорт",
    'results.covariate': "Стимуляторы/отвлечения (отдельная ковариата): {n} / 3",
    'results.correct': "Правильных ответов: {n} / 10",
    'results.dominantStyle': "Ведущий стиль: {s}",
    'results.dominantFactor': "Главный фактор влияния: {f}",
    'results.sensitivity': "Чувствительность: {n} / 8 — {s}",
    'results.radarTitle': "Когнитивный профиль (радар)",
    'results.radarSub': "Каждое измерение показывает отдельный аспект мышления",
    'results.print': "Печать / PDF",
    'results.home': "На главную",
    'results.disclaimer': "Результаты не являются медицинским диагнозом и не служат полной или постоянной мерой ваших способностей.",

    'dim.logicalReasoning': "Логическое мышление",
    'dim.workingMemory': "Рабочая память",
    'dim.attentionFocus': "Внимание",
    'dim.cognitiveFlexibility': "Когнитивная гибкость",
    'dim.decisionStability': "Устойчивость решений",
    'dim.environmentalComfort': "Комфорт среды",
    'chart.self': "Ваш показатель",
    'chart.norm': "Среднее по выборке",
    'chart.cohortNorm': "Среднее по когорте",
    'chart.count': "Число участников",
    'chart.selected': "{name} (выбран)",
    'chart.range': "{a}–{b} баллов",

    'profile.id': "ID: {id}",
    'profile.dob': "Дата рождения: {d}",
    'profile.active': "Активный участник",
    'profile.newTest': "Пройти новый тест",
    'profile.title': "Личный когнитивный профиль",
    'profile.dims': "Измерения",
    'profile.empty': "Пройдите оценку, чтобы сформировать профиль.",

    'analyst.title': "Консоль аналитика и исследователя",
    'analyst.sub': "Анализ 4 модулей, статистика когорты и автоматическая сводка",
    'analyst.runSummary': "Автоматическая сводка",
    'analyst.csv': "Скачать CSV",
    'analyst.cardParticipants': "Участники",
    'analyst.cardSessions': "Сессии оценки",
    'analyst.cardM2': "Среднее по модулю 2",
    'analyst.cardM4': "Среднее неудобство среды",
    'analyst.people': "{n} чел.",
    'analyst.times': "{n}",
    'analyst.chartDist': "Распределение баллов модуля 2",
    'analyst.chartCmp': "Сравнение: участник и когорта",
    'analyst.aiTitle': "Сводка на основе данных",
    'analyst.aiTarget': "Объект анализа: {name} ({id})",
    'analyst.aiNote': "Это автоматическая сводка по правилам. Внешний ИИ-сервис не подключён; это не медицинский диагноз.",
    'analyst.aiBusy': "Готовится сводка...",
    'analyst.tableTitle': "Участники и сессии",
    'analyst.total': "Всего: {n} результатов",
    'analyst.colPart': "Участник / сессия",
    'analyst.colM1': "М1 (стресс)",
    'analyst.colM2': "М2 (логика)",
    'analyst.colM3': "М3 (гибкость)",
    'analyst.colM4': "М4 (среда)",
    'analyst.colDate': "Дата",
    'analyst.colAction': "Действие",
    'analyst.summaryBtn': "Сводка",
    'analyst.empty': "Сессий пока нет.",
    'analyst.s1': "1. Обзор: участник завершил батарею из 40 вопросов за {min} мин.",
    'analyst.s2': "2. Когнитивный результат (М2): {score} / 20 — {interp}.",
    'analyst.s3': "3. Психологическая готовность (М1): {score} / 36 — {interp}. Ковариата стимуляторы/отвлечения: {cov} / 3 (не входит в основной балл).",
    'analyst.s4': "4. Гибкость (М3): {score} / 40 — {interp}. Ведущий стиль: {style}.",
    'analyst.s5': "5. Среда (М4): неудобство {score} / 28 — {interp}; чувствительность {sens} / 8. Наиболее влиятельный фактор: {factor}.",
    'analyst.s6': "6. Ограничение: это описательная сводка по одной сессии. Связи между модулями не доказывают причинность; результаты не отражают постоянные способности.",

    'admin.title': "Центр управления администратора",
    'admin.sub': "Пользователи, роли и системные настройки",
    'admin.newTest': "Создать новый тест / модуль",
    'admin.usersTitle': "Пользователи и роли",
    'admin.total': "Всего: {n} пользователей",
    'admin.colName': "Имя / логин",
    'admin.colEmail': "Email",
    'admin.colRole': "Роль",
    'admin.colOrg': "Учреждение",
    'admin.colAction': "Действие",
    'admin.edit': "Изменить",
    'admin.noOrg': "Не указано",
    'admin.usersEmpty': "Зарегистрированных пользователей пока нет.",
    'admin.sqlTitle': "SQL-сервер / База данных",
    'admin.sqlDesc': "Подключите PostgreSQL (Supabase) или свой SQL REST API-сервер для постоянного хранения реальных данных.",
    'admin.sqlMode': "Тип подключения",
    'admin.sqlModeSupa': "Supabase (PostgreSQL REST)",
    'admin.sqlModeCustom': "Свой SQL REST API",
    'admin.sqlUrl': "URL сервера / проекта",
    'admin.sqlKey': "API / Anon ключ",
    'admin.sqlSaveTest': "Сохранить и проверить",
    'admin.sqlSync': "Синхронизировать с SQL",
    'admin.sqlSchema': "Копировать SQL-схему",
    'admin.sqlStatusConnected': "SQL-сервер: подключён",
    'admin.sqlStatusError': "SQL-сервер: ошибка",
    'admin.sqlStatusOffline': "SQL не подключён (сохранение в браузере)",

    'auth.portal': "Авторизация",
    'auth.tabLogin': "Вход",
    'auth.tabRegister': "Регистрация",
    'auth.identifier': "Email или имя пользователя",
    'auth.password': "Пароль",
    'auth.forgot': "Забыли?",
    'auth.role': "Роль в системе",
    'auth.remember': "Запомнить меня",
    'auth.submitLogin': "Войти",
    'auth.fullName': "Полное имя",
    'auth.fullNamePh': "Имя Фамилия",
    'auth.username': "Имя пользователя",
    'auth.usernamePh': "username",
    'auth.dob': "Дата рождения",
    'auth.email': "Email",
    'auth.gender': "Пол (необязательно)",
    'auth.male': "Мужской",
    'auth.female': "Женский",
    'auth.other': "Не указывать",
    'auth.accountType': "Тип аккаунта",
    'auth.confirm': "Подтверждение",
    'auth.pwHint': "Не менее 8 символов",
    'auth.pwWeak': "Слабый пароль",
    'auth.pwMedium': "Средняя надёжность",
    'auth.pwStrong': "Надёжный пароль",
    'auth.agree': "Согласен с политикой конфиденциальности и правилами этики исследований",
    'auth.submitRegister': "Создать аккаунт",

    'footer.rights': "© 2026 Все права защищены.",
    'footer.terms': "Условия",
    'footer.privacy': "Конфиденциальность",
    'footer.method': "Методология",

    'interp.m1_opt': "Оптимальное субъективное состояние",
    'interp.m1_mod': "Умеренное состояние; может потребоваться внимание",
    'interp.m1_high': "Повышенный стресс, утомление или дискомфорт",
    'interp.m2_high': "Высокий измеренный аналитический результат",
    'interp.m2_mid': "Результат среднего уровня",
    'interp.m2_low': "Начальный / низкий измеренный результат",
    'interp.m3_high': "Аналитико-гибкая тенденция",
    'interp.m3_mid': "Промежуточная / практическая или динамичная тенденция",
    'interp.m3_low': "Может быть полезна дополнительная структура или поддержка",
    'interp.m4_ok': "Комфортная воспринимаемая среда",
    'interp.m4_mod': "Умеренный дискомфорт среды",
    'interp.m4_high': "Повышенный дискомфорт среды",
    'interp.s_low': "Низкая самооценённая чувствительность",
    'interp.s_mid': "Умеренная чувствительность",
    'interp.s_high': "Высокая чувствительность",
    'style.A': "Аналитико-гибкий",
    'style.B': "Практично-стабильный",
    'style.C': "Динамично-реактивный",
    'style.D': "Ориентированный на структуру/поддержку",
    'factor.heat': "Жара / воздух",
    'factor.noise': "Шум",
    'factor.light': "Освещение / блики",
    'factor.cold': "Холод / сквозняк",

    'career.title': "Подходящие профессии и направления",
    'career.sub': "Ориентировочные рекомендации на основе ваших когнитивных показателей и стиля принятия решений.",
    'career.match': "Совпадение: {n}%",
    'career.note': "Эти рекомендации носят ознакомительный характер и не ограничивают ваш будущий потенциал.",
    'career.it.name': "ИТ, программирование и искусственный интеллект",
    'career.it.jobs': "Разработчик, аналитик данных, специалист по кибербезопасности, QA-инженер",
    'career.it.why': "Опирается на логическое мышление, рабочую память и гибкий подход к задачам.",
    'career.eng.name': "Инженерия, архитектура и техника",
    'career.eng.jobs': "Инженер-конструктор, мехатроника, архитектор, специалист по энергетике",
    'career.eng.why': "Подходит при точном счёте, внимательности и устойчивости решений.",
    'career.med.name': "Медицина, биология и естественные науки",
    'career.med.jobs': "Врач, фармацевт, биотехнолог, лабораторный исследователь",
    'career.med.why': "Важны концентрация, память на детали и взвешенные решения.",
    'career.econ.name': "Экономика, финансы и управление",
    'career.econ.jobs': "Финансовый аналитик, экономист, проектный менеджер, бизнес-аналитик",
    'career.econ.why': "Соответствует умению расставлять приоритеты и принимать аналитические решения.",
    'career.design.name': "Дизайн, медиа и креативные индустрии",
    'career.design.jobs': "UX/UI-дизайнер, графический дизайнер, журналист, медиа-продюсер",
    'career.design.why': "Подходит при высокой когнитивной гибкости и поиске нестандартных решений.",
    'career.edu.name': "Педагогика, психология и право",
    'career.edu.jobs': "Учитель, психолог, юрист, HR-специалист",
    'career.edu.why': "Опирается на устойчивость суждений, внимание и системную коммуникацию.",

    'cause.title': "Почему некоторые показатели могли быть ниже и рекомендации",
    'cause.sub': "Совместный анализ всех 4 модулей и показателей камеры.",
    'cause.weakDims': "Направления для дополнительного развития:",
    'cause.allStrong': "Все основные показатели в хорошем диапазоне (выше 65%).",
    'cause.stress.why': "В 1-м модуле отмечены повышенный стресс, волнение или недосып. Напряжение временно снижает рабочую память и внимание — это может быть влиянием состояния, а не нехваткой знаний.",
    'cause.stress.tip': "Рекомендация: спите 8 часов перед тестом, используйте дыхание 4-7-8 и не торопитесь при чтении.",
    'cause.microclimate.why': "В 4-м модуле отмечены некомфортные условия в классе (главный фактор: {factor}). Духота, жара или шум повышают риск ошибок.",
    'cause.microclimate.tip': "Рекомендация: проветрите помещение, настройте свет и тишину и пройдите тест в комфортных условиях.",
    'cause.distraction.why': "Перед тестом отмечены внешние отвлечения (шум, спешка) или стимуляторы.",
    'cause.distraction.tip': "Рекомендация: работайте в тихой обстановке без спешки и уберите лишнее со стола.",
    'cause.camera.why': "Анализ камеры зафиксировал отвлечения от экрана или признаки усталости глаз во время теста.",
    'cause.camera.tip': "Рекомендация: делайте перерыв 3–5 минут каждые 20–25 минут и давайте глазам отдых.",
    'cause.multistep.why': "Во 2-м модуле были ошибки в многошаговых задачах — удержание промежуточных шагов в рабочей памяти могло вызывать нагрузку.",
    'cause.multistep.tip': "Рекомендация: разбивайте сложные задачи на маленькие шаги и записывайте промежуточные вычисления на бумаге.",
    'cause.flexibility.why': "В 3-м модуле проявилась нерешительность при смене плана или неопределённости.",
    'cause.flexibility.tip': "Рекомендация: составляйте краткий план из 3 шагов и тренируйтесь пробовать другой способ при затруднении.",
    'cause.strong.why': "Все основные когнитивные показатели и условия тестирования были стабильными и высокими.",
    'cause.strong.tip': "Рекомендация: продолжайте развивать потенциал через олимпиадные задачи и проекты."
  }
};

window.I18N_LOCALES = { uz: 'uz-UZ', en: 'en-GB', ru: 'ru-RU' };

window.t = function(key, params) {
  var lang = (window.App && window.App.lang) || (window.CognitiveStore && CognitiveStore.getLanguage()) || 'uz';
  var dict = window.I18N[lang] || window.I18N.uz;
  var s = dict[key];
  if (s === undefined) s = window.I18N.en[key];
  if (s === undefined) s = window.I18N.uz[key];
  if (s === undefined) return key;
  if (params) {
    Object.keys(params).forEach(function(k) {
      s = s.split('{' + k + '}').join(params[k]);
    });
  }
  return s;
};

// Apply translations to static HTML (index.html)
window.applyStaticI18n = function() {
  document.querySelectorAll('[data-i18n]').forEach(function(el) { el.textContent = t(el.getAttribute('data-i18n')); });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
  document.querySelectorAll('[data-i18n-title]').forEach(function(el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
  document.documentElement.setAttribute('lang', (window.App && App.lang) || 'uz');
};

;
// CAMERA ANALYSIS — pure aggregation logic (ES5, no DOM). Used by camera-engine.js and the results UI.
// No images or video are stored: only these aggregated counters/percentages.
(function(root) {
  var Logic = {
    MIN_PRESENT_SECONDS: 20, // below this we do not report percentages (not enough data)
    ATT_YAW: 22,             // degrees from calibrated "looking at the screen" pose
    ATT_PITCH: 20,
    SMILE_T: 0.35,
    BROW_T: 0.35,
    BLINK_T: 0.5,
    LONG_CLOSURE_S: 0.8,

    newAcc: function() {
      return { time: 0, present: 0, attentive: 0, closed: 0, blinks: 0, longClosures: 0, smileTime: 0, browTime: 0 };
    },

    // m: { present, attentive, eyesClosed, blink, longClosure, smile, brow } for one analysed frame
    addFrame: function(acc, dt, m) {
      acc.time += dt;
      if (!m.present) return;
      acc.present += dt;
      if (m.attentive) acc.attentive += dt;
      if (m.eyesClosed) acc.closed += dt;
      if (m.blink) acc.blinks += 1;
      if (m.longClosure) acc.longClosures += 1;
      if (m.smile >= Logic.SMILE_T) acc.smileTime += dt;
      if (m.brow >= Logic.BROW_T) acc.browTime += dt;
    },

    pct: function(a, b) { return b > 0 ? Math.round((a / b) * 100) : 0; },

    level3: function(value, midAt, highAt) { return value >= highAt ? 'high' : (value >= midAt ? 'mid' : 'low'); },

    // accs: array of accumulators (one per module); returns null if the camera never produced data
    summarize: function(accs) {
      var tot = Logic.newAcc();
      var i, k;
      for (i = 0; i < accs.length; i++) {
        for (k in tot) { if (tot.hasOwnProperty(k)) tot[k] += accs[i][k]; }
      }
      if (tot.time <= 0) return null;

      var valid = tot.present >= Logic.MIN_PRESENT_SECONDS;
      var perModule = [];
      for (i = 0; i < accs.length; i++) {
        perModule.push(accs[i].time >= 5 ? Logic.pct(accs[i].attentive, accs[i].time) : null);
      }
      var out = {
        valid: valid,
        durationSec: Math.round(tot.time),
        presentSec: Math.round(tot.present),
        presencePct: Logic.pct(tot.present, tot.time),
        attentionPct: Logic.pct(tot.attentive, tot.time),
        perModuleAttention: perModule
      };
      if (valid) {
        out.eyeClosurePct = Logic.pct(tot.closed, tot.present);
        out.longClosures = tot.longClosures;
        out.blinksPerMin = Math.round((tot.blinks / (tot.present / 60)) * 10) / 10;
        out.tensionPct = Logic.pct(tot.browTime, tot.present);
        out.positivePct = Logic.pct(tot.smileTime, tot.present);
        out.attentionLevel = out.attentionPct >= 80 ? 'high' : (out.attentionPct >= 55 ? 'mid' : 'low');
        out.fatigueLevel = (out.eyeClosurePct >= 12 || out.longClosures >= 4) ? 'high'
          : ((out.eyeClosurePct >= 6 || out.longClosures >= 2 || out.blinksPerMin >= 28) ? 'mid' : 'low');
        out.tensionLevel = Logic.level3(out.tensionPct, 15, 35);
      }
      return out;
    },

    // returns tip keys (suffix of cam.tip.*) based on camera summary and the Module 1 self-report score (9..36)
    tips: function(cam, m1Score) {
      var tips = [];
      if (cam && cam.valid) {
        if (cam.presencePct < 70) tips.push('frame');
        if (cam.attentionLevel === 'low') tips.push('focus');
        else if (cam.attentionLevel === 'mid') tips.push('focusMid');
        if (cam.fatigueLevel !== 'low') tips.push('rest');
        if (cam.tensionLevel !== 'low') tips.push('tension');
      }
      if (typeof m1Score === 'number' && m1Score >= 16) tips.push('mood');
      if (!tips.length) tips.push('good');
      return tips;
    }
  };
  root.CameraLogic = Logic;
})(typeof window !== 'undefined' ? window : this);

;
// CAMERA ENGINE — opt-in, on-device face analysis during an assessment.
// Uses MediaPipe Face Landmarker (loaded from CDN) in the browser. Video frames never leave the device
// and are never stored; only aggregated numbers (see camera-logic.js) are kept.
(function() {
  var CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
  var MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
  var L = window.CameraLogic;

  function median(a) { var s = a.slice().sort(function(x, y) { return x - y; }); return s[Math.floor(s.length / 2)]; }
  function deg(r) { return r * 180 / Math.PI; }

  var Engine = {
    state: 'idle', // idle | loading | calibrating | running
    supported: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
    accs: [], moduleIdx: 0, stream: null, lm: null, raf: 0, lastProc: 0,
    baseYaw: 0, basePitch: 0, calib: [], closedSince: null, onStatus: null,

    emit: function(status, info) { if (typeof this.onStatus === 'function') { try { this.onStatus(status, info); } catch (e) {} } },

    fail: function(code) { this.cleanup(); this.state = 'idle'; this.emit('error', code); },

    start: async function(onStatus) {
      if (this.state !== 'idle') return true;
      this.onStatus = onStatus;
      if (!this.supported) { this.emit('error', 'unsupported'); return false; }
      this.accs = [L.newAcc(), L.newAcc(), L.newAcc(), L.newAcc()];
      this.calib = []; this.closedSince = null; this.lastProc = 0;
      this.state = 'loading';
      this.emit('loading');
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' }, audio: false });
      } catch (e) {
        this.fail(e && e.name === 'NotAllowedError' ? 'denied' : (e && e.name === 'NotFoundError' ? 'nocamera' : 'generic'));
        return false;
      }
      if (this.state !== 'loading') { this.cleanup(); return false; } // cancelled while waiting for permission
      var video = document.getElementById('cameraVideo');
      video.srcObject = this.stream;
      try { await video.play(); } catch (e) {}
      try {
        var vision = await import(CDN + '/vision_bundle.mjs');
        var fileset = await vision.FilesetResolver.forVisionTasks(CDN + '/wasm');
        var opts = function(delegate) {
          return { baseOptions: { modelAssetPath: MODEL, delegate: delegate }, runningMode: 'VIDEO', numFaces: 1,
                   outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true };
        };
        try { this.lm = await vision.FaceLandmarker.createFromOptions(fileset, opts('GPU')); }
        catch (gpuErr) { this.lm = await vision.FaceLandmarker.createFromOptions(fileset, opts('CPU')); }
      } catch (e) {
        console.error('Camera model failed to load:', e);
        this.fail('model');
        return false;
      }
      if (this.state !== 'loading') { this.cleanup(); return false; }
      this.state = 'calibrating';
      this.emit('calibrating');
      var self = this;
      this._tick = function(ts) { self.tick(ts); };
      this.raf = requestAnimationFrame(this._tick);
      return true;
    },

    setModule: function(idx) { if (idx >= 0 && idx < 4) this.moduleIdx = idx; },

    tick: function(ts) {
      if (this.state !== 'calibrating' && this.state !== 'running') return;
      this.raf = requestAnimationFrame(this._tick);
      if (ts - this.lastProc < 100) return;
      var video = document.getElementById('cameraVideo');
      if (!video || video.readyState < 2) return;
      var dt = this.lastProc ? Math.min((ts - this.lastProc) / 1000, 0.5) : 0.1;
      this.lastProc = ts;

      var res;
      try { res = this.lm.detectForVideo(video, ts); } catch (e) { return; }
      var present = !!(res && res.faceLandmarks && res.faceLandmarks.length > 0);

      if (!present) {
        this.closedSince = null;
        if (this.state === 'running') {
          L.addFrame(this.accs[this.moduleIdx], dt, { present: false });
          this.emit('noface');
        }
        return;
      }

      // blendshapes -> name map
      var bs = {};
      var cats = (res.faceBlendshapes && res.faceBlendshapes[0] && res.faceBlendshapes[0].categories) || [];
      for (var i = 0; i < cats.length; i++) bs[cats[i].categoryName] = cats[i].score;

      // head pose from the facial transformation matrix (column-major 4x4)
      var yaw = 0, pitch = 0;
      var mat = res.facialTransformationMatrixes && res.facialTransformationMatrixes[0];
      if (mat && mat.data) {
        var d = mat.data;
        yaw = deg(Math.atan2(d[8], d[10]));
        pitch = deg(Math.asin(Math.max(-1, Math.min(1, -d[9]))));
      }

      if (this.state === 'calibrating') {
        this.calib.push({ yaw: yaw, pitch: pitch });
        if (this.calib.length >= 20) {
          this.baseYaw = median(this.calib.map(function(c) { return c.yaw; }));
          this.basePitch = median(this.calib.map(function(c) { return c.pitch; }));
          this.state = 'running';
          this.emit('running');
        }
        return;
      }

      var now = ts / 1000;
      var blinkAvg = ((bs.eyeBlinkLeft || 0) + (bs.eyeBlinkRight || 0)) / 2;
      var closed = blinkAvg > L.BLINK_T;
      var blink = false, longClosure = false;
      if (closed && this.closedSince === null) this.closedSince = now;
      if (!closed && this.closedSince !== null) {
        var dur = now - this.closedSince;
        if (dur >= L.LONG_CLOSURE_S) longClosure = true; else blink = true;
        this.closedSince = null;
      }
      var attentive = Math.abs(yaw - this.baseYaw) <= L.ATT_YAW && Math.abs(pitch - this.basePitch) <= L.ATT_PITCH;
      var smile = ((bs.mouthSmileLeft || 0) + (bs.mouthSmileRight || 0)) / 2;
      var brow = ((bs.browDownLeft || 0) + (bs.browDownRight || 0)) / 2;

      L.addFrame(this.accs[this.moduleIdx], dt, {
        present: true, attentive: attentive && !(closed && this.closedSince !== null && now - this.closedSince > L.LONG_CLOSURE_S),
        eyesClosed: closed, blink: blink, longClosure: longClosure, smile: smile, brow: brow
      });
      this.emit('running', { attentive: attentive });
    },

    cleanup: function() {
      if (this.raf) { cancelAnimationFrame(this.raf); this.raf = 0; }
      if (this.stream) { this.stream.getTracks().forEach(function(t) { t.stop(); }); this.stream = null; }
      var video = document.getElementById('cameraVideo');
      if (video) { try { video.pause(); } catch (e) {} video.srcObject = null; }
      if (this.lm) { try { this.lm.close(); } catch (e) {} this.lm = null; }
    },

    // stops the camera and returns the aggregated summary (or null if nothing was analysed)
    stop: function() {
      if (this.state === 'idle') return null;
      var summary = this.state === 'running' || this.accs.some(function(a) { return a.time > 0; }) ? L.summarize(this.accs) : null;
      this.cleanup();
      this.state = 'idle';
      this.emit('stopped');
      return summary;
    }
  };

  window.CameraEngine = Engine;
})();

;
// CAREER & ROOT-CAUSE ADVISOR — pure deterministic logic (ES5, no DOM).
// 1) Recommends top 3 career clusters based on cognitive dimensions + M3 style.
// 2) Identifies cross-module reasons why any abilities scored lower and gives actionable tips.
(function(root) {
  var CAREERS = [
    {
      id: 'it',
      weights: { logicalReasoning: 0.40, workingMemory: 0.25, cognitiveFlexibility: 0.20, attentionFocus: 0.15 },
      styleBonus: { A: 5, B: 2, C: 2, D: 0 }
    },
    {
      id: 'eng',
      weights: { logicalReasoning: 0.35, attentionFocus: 0.25, decisionStability: 0.25, workingMemory: 0.15 },
      styleBonus: { A: 4, B: 5, C: 0, D: 2 }
    },
    {
      id: 'med',
      weights: { attentionFocus: 0.35, workingMemory: 0.30, decisionStability: 0.25, logicalReasoning: 0.10 },
      styleBonus: { A: 3, B: 5, C: 0, D: 2 }
    },
    {
      id: 'econ',
      weights: { cognitiveFlexibility: 0.30, decisionStability: 0.30, logicalReasoning: 0.25, workingMemory: 0.15 },
      styleBonus: { A: 5, B: 3, C: 3, D: 0 }
    },
    {
      id: 'design',
      weights: { cognitiveFlexibility: 0.45, attentionFocus: 0.25, environmentalComfort: 0.15, workingMemory: 0.15 },
      styleBonus: { A: 3, B: 1, C: 5, D: 0 }
    },
    {
      id: 'edu',
      weights: { decisionStability: 0.35, attentionFocus: 0.30, workingMemory: 0.20, cognitiveFlexibility: 0.15 },
      styleBonus: { A: 3, B: 4, C: 2, D: 3 }
    }
  ];

  var Advisor = {
    recommendCareers: function(session) {
      if (!session || !session.dimensions) return [];
      var d = session.dimensions;
      var style = (session.module3 && session.module3.dominantStyle) || 'A';

      var scored = CAREERS.map(function(c) {
        var total = 0;
        var k;
        for (k in c.weights) {
          if (c.weights.hasOwnProperty(k)) {
            total += (Number(d[k]) || 0) * c.weights[k];
          }
        }
        total += (c.styleBonus[style] || 0);
        var pct = Math.max(0, Math.min(99, Math.round(total)));
        return { id: c.id, matchPct: pct };
      });

      scored.sort(function(a, b) { return b.matchPct - a.matchPct; });
      return scored.slice(0, 3);
    },

    // Returns { weakDimensions: [...], causes: [ { code, severity } ] }
    analyzeWeaknesses: function(session) {
      if (!session) return { weakDimensions: [], causes: [] };
      var d = session.dimensions || {};
      var m1 = session.module1 || {};
      var m2 = session.module2 || {};
      var m3 = session.module3 || {};
      var m4 = session.module4 || {};
      var cam = session.camera;

      var weakDimensions = [];
      var dimOrder = ['logicalReasoning', 'workingMemory', 'attentionFocus', 'cognitiveFlexibility', 'decisionStability', 'environmentalComfort'];
      for (var i = 0; i < dimOrder.length; i++) {
        var k = dimOrder[i];
        if (typeof d[k] === 'number' && d[k] < 65) weakDimensions.push(k);
      }

      var causes = [];
      // 1. Psychological stress, anxiety or poor sleep (Module 1)
      if (typeof m1.score === 'number' && m1.score >= 16) {
        causes.push({ code: 'stress', severity: m1.score >= 26 ? 'high' : 'mid' });
      }
      // 2. Microclimate discomfort (Module 4)
      if (typeof m4.discomfortScore === 'number' && m4.discomfortScore >= 12) {
        causes.push({ code: 'microclimate', severity: m4.discomfortScore >= 20 ? 'high' : 'mid', factor: m4.dominantFactor });
      }
      // 3. External distractions / stimulants (M1 Q10 covariate)
      if (typeof m1.covariateStimulant === 'number' && m1.covariateStimulant >= 2) {
        causes.push({ code: 'distraction', severity: 'mid' });
      }
      // 4. Camera-observed attention drop or eye fatigue
      if (cam && cam.valid && (cam.attentionLevel !== 'high' || cam.fatigueLevel !== 'low')) {
        causes.push({ code: 'camera', severity: (cam.attentionLevel === 'low' || cam.fatigueLevel === 'high') ? 'high' : 'mid' });
      }
      // 5. Analytical / multi-step working memory difficulty (Module 2)
      if (typeof m2.score === 'number' && m2.score < 15) {
        causes.push({ code: 'multistep', severity: m2.score < 8 ? 'high' : 'mid' });
      }
      // 6. Decision-making hesitation / low flexibility (Module 3)
      if (typeof m3.score === 'number' && m3.score <= 22) {
        causes.push({ code: 'flexibility', severity: 'mid' });
      }

      if (!causes.length) {
        causes.push({ code: 'strong', severity: 'low' });
      }
      return { weakDimensions: weakDimensions, causes: causes };
    }
  };

  root.CareerAdvisor = Advisor;
})(typeof window !== 'undefined' ? window : this);

;
// MASTER APPLICATION CONTROLLER & 3-ROLE VIEW ENGINE (fully localized via t())
window.App = {
  currentRole: 'participant', // 'participant' | 'analyst' | 'admin'
  currentView: 'home', // 'home' | 'assessment' | 'profile' | 'results' | 'analystOverview' | 'adminOverview'
  lang: 'uz',
  theme: 'light',
  user: null,
  chartInstances: {},
  lastResultSession: null,
  cameraWanted: false,

  testSession: {
    active: false,
    currentModuleIdx: 0,
    currentQuestionIdx: 0,
    answers: {},
    startTime: null,
    reviewMode: false
  },

  selectedParticipantId: null,
  selectedSessionId: null,

  // ---------- helpers ----------
  esc: function(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },
  icons: function() {
    if (window.lucide && window.lucide.createIcons) { try { window.lucide.createIcons(); } catch (e) {} }
  },
  fmtDate: function(iso, withTime) {
    var d = new Date(iso);
    var loc = (window.I18N_LOCALES || {})[this.lang] || 'en-GB';
    return withTime ? d.toLocaleString(loc) : d.toLocaleDateString(loc);
  },
  roleLabel: function(r) { return t('role.' + r + 'Full'); },
  interp: function(text) {
    var map = {
      'Optimal Psychological Readiness': 'interp.m1_opt',
      'Moderate / Attention Needed': 'interp.m1_mod',
      'Elevated Stress / Fatigue': 'interp.m1_high',
      'High Measured Analytical Performance': 'interp.m2_high',
      'Intermediate Analytical Performance': 'interp.m2_mid',
      'Initial / Low Measured Performance': 'interp.m2_low',
      'Analytical-Flexible Tendency': 'interp.m3_high',
      'Intermediate / Practical & Dynamic': 'interp.m3_mid',
      'Structured Support May Be Beneficial': 'interp.m3_low',
      'Comfortable Perceived Environment': 'interp.m4_ok',
      'Moderate Environmental Discomfort': 'interp.m4_mod',
      'Elevated Environmental Discomfort': 'interp.m4_high',
      'Lower Self-Reported Sensitivity': 'interp.s_low',
      'Moderate Self-Reported Sensitivity': 'interp.s_mid',
      'Higher Self-Reported Sensitivity': 'interp.s_high'
    };
    return map[text] ? t(map[text]) : text;
  },
  factor: function(text) {
    var map = { 'Heat / Air': 'factor.heat', 'Acoustic / Noise': 'factor.noise', 'Lighting / Glare': 'factor.light', 'Cold / Drafts': 'factor.cold' };
    return map[text] ? t(map[text]) : text;
  },
  niceName: function(raw) {
    var base = String(raw || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
    return base.replace(/\b\w/g, function(c) { return c.toUpperCase(); });
  },
  // question bank for a level (falls back to the main/adult battery)
  bank: function(level) {
    var k = level || (this.user && this.user.level) || 'adult';
    return window.COGNITIVE_BANKS[k] || window.COGNITIVE_BANKS.adult;
  },
  // localized field with Uzbek fallback (some banks only have uz text)
  loc: function(o) { return (o && (o[this.lang] || o.uz)) || ''; },
  stripNum: function(s) { return String(s).replace(/^\s*\d+\.\s*/, ''); },
  stripLetter: function(s) { return String(s).replace(/^\s*[A-D][.)]\s*/, ''); },
  levelName: function(level) { return t('level.' + (level || 'adult')); },
  setLevel: function(level) {
    if (!this.user || !window.COGNITIVE_BANKS[level]) return;
    this.user.level = level;
    CognitiveStore.setCurrentUser(this.user);
    CognitiveStore.updateUser(this.user);
    this.renderCurrentView();
    this.showToast('success', t('toast.levelChanged', { level: this.levelName(level) }));
  },

  init: function() {
    this.lang = CognitiveStore.getLanguage();
    this.theme = CognitiveStore.getTheme();
    this.user = CognitiveStore.getCurrentUser();
    this.currentRole = this.user ? this.user.role : 'participant';
    this.applyTheme(this.theme);
    this.refreshChrome();
    this.navigateHome();
    if (window.SqlClient && SqlClient.isConfigured()) {
      var self = this;
      CognitiveStore.syncFromSql().then(function(ok) {
        if (ok && !self.testSession.active) self.renderCurrentView();
      });
    }
  },

  // Re-render everything that depends on language / user
  refreshChrome: function() {
    window.applyStaticI18n();
    this.updateLanguageHeader();
    this.updateRoleHeader();
    this.updateAuthNav();
    this.applyTheme(this.theme);
  },

  // ================= THEME =================
  toggleTheme: function() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    CognitiveStore.setTheme(this.theme);
    this.applyTheme(this.theme);
    this.showToast('info', this.theme === 'dark' ? t('theme.darkOn') : t('theme.lightOn'));
    this.renderCurrentView();
  },

  applyTheme: function(theme) {
    var html = document.documentElement;
    var btn = document.getElementById('themeToggleBtn');
    if (theme === 'dark') html.classList.add('dark'); else html.classList.remove('dark');
    if (btn) btn.setAttribute('title', theme === 'dark' ? t('theme.toLight') : t('theme.toDark'));
  },

  // ================= LANGUAGE =================
  setLanguage: function(newLang) {
    if (!window.I18N[newLang]) return;
    this.lang = newLang;
    CognitiveStore.setLanguage(newLang);
    this.toggleLangDropdown(false);
    this.refreshChrome();
    this.renderCurrentView();
    var names = { uz: 'O‘zbekcha', en: 'English', ru: 'Русский' };
    this.showToast('info', t('lang.changed', { lang: names[newLang] }));
  },

  toggleLangDropdown: function(force) {
    var menu = document.getElementById('langDropdownMenu');
    if (!menu) return;
    if (force === undefined) menu.classList.toggle('hidden');
    else if (force) menu.classList.remove('hidden'); else menu.classList.add('hidden');
  },

  updateLanguageHeader: function() {
    var label = document.getElementById('currentLangLabel');
    var names = { uz: 'O‘zbekcha', en: 'English', ru: 'Русский' };
    if (label) label.textContent = names[this.lang] || names.uz;
    var self = this;
    ['uz', 'en', 'ru'].forEach(function(l) {
      var chk = document.getElementById('check-' + l);
      if (chk) { if (l === self.lang) chk.classList.remove('hidden'); else chk.classList.add('hidden'); }
    });
  },

  // ================= ROLES =================
  switchRole: function(role) {
    if (!this.user) { this.openAuthModal('login'); return; }
    this.currentRole = role;
    this.user.role = role;
    CognitiveStore.setCurrentUser(this.user);
    this.refreshChrome();
    this.navigateHome();
    this.showToast('info', t('role.switched', { role: t('role.' + role) }));
  },

  updateRoleHeader: function() {
    var self = this;
    ['participant', 'analyst', 'admin'].forEach(function(r) {
      var btn = document.getElementById('roleBtn-' + r);
      if (btn) {
        btn.className = (r === self.currentRole && self.user)
          ? 'px-2.5 py-1 rounded-lg bg-brand-violet text-white font-bold transition shadow-sm'
          : 'px-2.5 py-1 rounded-lg text-slate-600 hover:text-slate-900 font-semibold transition';
      }
    });
    var badge = document.getElementById('roleHeaderBadge');
    if (badge) {
      if (!this.user) { badge.innerHTML = ''; return; }
      var styles = {
        participant: 'bg-brand-lavender text-brand-violet border-brand-violet/20',
        analyst: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        admin: 'bg-amber-100 text-amber-800 border-amber-200'
      };
      badge.innerHTML = '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold border ' + styles[this.currentRole] + '">' + t('badge.' + this.currentRole) + '</span>';
    }
  },

  updateAuthNav: function() {
    var c = document.getElementById('authNavControls');
    if (!c) return;
    if (this.user) {
      c.innerHTML =
        '<div class="flex items-center space-x-2 pl-2">' +
          '<div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white flex items-center justify-center font-bold text-xs shadow-sm">' + this.esc(this.user.name.charAt(0).toUpperCase()) + '</div>' +
          '<div class="hidden sm:block text-left cursor-pointer" onclick="App.openProfile()">' +
            '<div class="text-xs font-bold text-slate-800 leading-tight">' + this.esc(this.user.name) + '</div>' +
            '<div class="text-[10px] text-slate-400">' + t('role.' + this.currentRole) + '</div>' +
          '</div>' +
          '<button onclick="App.handleLogout()" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="' + t('nav.logout') + '">' +
            '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>' +
          '</button>' +
        '</div>';
    } else {
      c.innerHTML =
        '<button onclick="App.openAuthModal(\'login\')" class="px-3.5 py-1.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('nav.signIn') + '</button>';
    }
  },

  navigateHome: function() {
    if (this.currentRole === 'analyst') this.currentView = 'analystOverview';
    else if (this.currentRole === 'admin') this.currentView = 'adminOverview';
    else this.currentView = 'home';
    this.renderCurrentView();
  },

  destroyCharts: function() {
    var self = this;
    Object.keys(this.chartInstances).forEach(function(k) {
      try { self.chartInstances[k].destroy(); } catch (e) {}
    });
    this.chartInstances = {};
  },

  renderCurrentView: function() {
    var root = document.getElementById('appRoot');
    if (!root) return;
    this.destroyCharts();
    if (this.currentView !== 'assessment' && window.CameraEngine && CameraEngine.state !== 'idle') CameraEngine.stop();
    // role guard: a view must match the active role
    if (!this.user) this.renderGuestLanding(root);
    else if (this.currentView === 'assessment') this.renderAssessmentEngine(root);
    else if (this.currentView === 'results') this.renderResultsPage(root);
    else if (this.currentView === 'profile') this.renderStudentProfile(root);
    else if (this.currentView === 'analystOverview') this.renderAnalystDashboard(root);
    else if (this.currentView === 'adminOverview') this.renderAdminDashboard(root);
    else this.renderStudentHome(root);
    this.icons();
    window.scrollTo(0, 0);
  },

  // ================= GUEST =================
  renderGuestLanding: function(container) {
    container.innerHTML =
      '<div class="max-w-3xl mx-auto py-12 text-center space-y-6">' +
        '<div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white mx-auto flex items-center justify-center shadow-lg">' +
          '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>' +
        '</div>' +
        '<h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">' + t('guest.title') + '</h1>' +
        '<p class="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">' + t('guest.desc') + '</p>' +
        '<div class="flex flex-wrap items-center justify-center gap-3 pt-2">' +
          '<button onclick="App.openAuthModal(\'login\')" class="px-6 py-3 bg-brand-violet hover:bg-brand-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-brand-violet/25 transition">' + t('guest.login') + '</button>' +
          '<button onclick="App.openAuthModal(\'register\')" class="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-semibold rounded-2xl shadow-sm transition">' + t('guest.register') + '</button>' +
        '</div>' +
      '</div>';
  },

  // ================= STUDENT HOME =================
  renderStudentHome: function(container) {
    var self = this;
    var u = this.user;
    var sessions = CognitiveStore.getUserSessions(u.id);
    var last = sessions.length ? sessions[0] : null;
    var dash = t('student.noData');

    function metric(title, value, max, note, color) {
      return '<div class="glass-card p-5 rounded-2xl border-l-4 ' + color + '">' +
        '<div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">' + title + '</div>' +
        (value === null
          ? '<div class="text-base font-bold text-slate-400 mt-2">' + dash + '</div>'
          : '<div class="text-2xl font-black text-slate-900 mt-1">' + value + ' <span class="text-xs font-normal text-slate-400">/ ' + max + '</span></div>') +
        '<div class="text-[11px] text-slate-500 font-semibold mt-1">' + note + '</div></div>';
    }

    var bank = this.bank();
    var levelOpts = Object.keys(window.COGNITIVE_BANKS).map(function(k) {
      return '<option value="' + k + '"' + (bank.key === k ? ' selected' : '') + '>' + self.levelName(k) + '</option>';
    }).join('');

    var modulesHtml = bank.modules.map(function(m) {
      return '<div class="glass-card p-6 rounded-2xl card-hover flex flex-col justify-between space-y-4">' +
        '<div class="flex items-start space-x-4">' +
          '<div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ' + m.color + ' text-white flex items-center justify-center shadow-md shrink-0 font-black">M' + m.id + '</div>' +
          '<div>' +
            '<div class="flex items-center space-x-2">' +
              '<span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">' + m.code + '</span>' +
              '<span class="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">' + t('student.minutes', { n: m.estimatedMinutes }) + '</span>' +
            '</div>' +
            '<h4 class="text-sm font-bold text-slate-900 mt-0.5">' + self.loc(m.name) + '</h4>' +
            '<p class="text-xs text-slate-500 mt-1 leading-relaxed">' + self.loc(m.desc) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">' +
          '<span class="text-slate-400 font-medium">' + t('student.tenQ') + '</span>' +
          '<button onclick="App.startAssessmentFlow(' + (m.id - 1) + ')" class="px-3.5 py-1.5 bg-slate-100 hover:bg-brand-violet hover:text-white rounded-xl font-bold transition">' + t('student.startModule') + '</button>' +
        '</div></div>';
    }).join('');

    container.innerHTML =
      '<div class="space-y-8">' +
        '<div class="glass-card surface-grad p-6 sm:p-8 rounded-3xl relative overflow-hidden">' +
          '<div class="max-w-2xl space-y-3 relative z-10">' +
            '<div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-lavender text-brand-violet text-xs font-bold"><span class="w-2 h-2 rounded-full bg-brand-violet animate-pulse"></span><span>' + t('student.phase') + '</span></div>' +
            '<h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">' + t('student.welcome', { name: this.esc(u.name) }) + '</h1>' +
            '<p class="text-sm sm:text-base text-slate-600 leading-relaxed">' + t('student.sub') + '</p>' +
            '<div class="flex items-center gap-2 pt-1"><label class="text-xs font-semibold text-slate-600" for="levelSelect">' + t('student.level') + ':</label>' +
            '<select id="levelSelect" onchange="App.setLevel(this.value)" class="px-3 py-1.5 text-xs rounded-xl border border-slate-200 bg-white font-semibold focus:border-brand-violet outline-none">' + levelOpts + '</select></div>' +
            '<div class="flex flex-wrap items-center gap-3 pt-4">' +
              '<button onclick="App.startAssessmentFlow()" class="px-6 py-3.5 bg-brand-violet hover:bg-brand-700 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-xl shadow-brand-violet/25 transition">' + t('student.start') + '</button>' +
              '<button onclick="App.openProfile()" class="px-5 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold rounded-2xl shadow-sm transition">' + t('student.profileBtn') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="grid grid-cols-2 md:grid-cols-4 gap-4">' +
          '<div class="glass-card p-5 rounded-2xl border-l-4 border-l-brand-violet">' +
            '<div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">' + t('student.cardTests') + '</div>' +
            '<div class="text-2xl font-black text-slate-900 mt-1">' + t('student.sessions', { n: sessions.length }) + '</div>' +
            '<div class="text-[11px] text-brand-violet font-semibold mt-1">' + t('student.fourModules') + '</div>' +
          '</div>' +
          metric(t('student.cardFlex'), last ? last.module3.score : null, 40, last ? t('student.lastResult') : '', 'border-l-teal-500') +
          metric(t('student.cardLogic'), last ? last.module2.score : null, 20, last ? t('student.lastResult') : '', 'border-l-sky-500') +
          metric(t('student.cardPsych'), last ? last.module1.score : null, 36, last ? t('student.lastResult') : '', 'border-l-pink-500') +
        '</div>' +

        '<div class="space-y-4">' +
          '<div class="flex items-center justify-between">' +
            '<div><h3 class="text-lg font-bold text-slate-900">' + t('student.journey') + '</h3><p class="text-xs text-slate-500">' + t('student.journeySub') + '</p></div>' +
            '<span class="text-xs font-mono text-brand-violet bg-brand-lavender px-3 py-1 rounded-full font-bold">' + t('student.badge40') + '</span>' +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' + modulesHtml + '</div>' +
        '</div>' +

        '<div class="glass-card surface-grad p-6 rounded-2xl flex items-center justify-between">' +
          '<div><h4 class="text-xs font-bold text-brand-violet uppercase tracking-wider">' + t('student.achTitle') + '</h4>' +
          '<p class="text-xs text-slate-700 font-medium mt-1">“' + t('student.achQuote') + '”</p></div>' +
          '<button onclick="App.showToast(\'info\', t(\'toast.achievements\'))" class="hidden sm:inline-block px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition">' + t('student.details') + '</button>' +
        '</div>' +
      '</div>';
  },

  // ================= ASSESSMENT =================
  startAssessmentFlow: function(moduleIdx) {
    if (!this.user) { this.openAuthModal('login'); return; }
    moduleIdx = moduleIdx || 0;
    this.cameraWanted = false;
    this.testSession = {
      active: true,
      level: this.bank().key,
      introSeen: {},
      cameraOffered: false,
      currentModuleIdx: moduleIdx,
      currentQuestionIdx: moduleIdx * 10,
      answers: {},
      startTime: Date.now(),
      reviewMode: false
    };
    this.currentView = 'assessment';
    this.renderCurrentView();
  },

  renderAssessmentEngine: function(container) {
    var self = this;
    var s = this.testSession;
    if (s.reviewMode) { this.renderReviewScreen(container); return; }

    var bank = this.bank(s.level);
    var q = bank.questions[s.currentQuestionIdx];
    var mod = bank.modules[q.moduleId - 1];
    var total = bank.questions.length;
    if (window.CameraEngine) CameraEngine.setModule(s.currentModuleIdx);

    // module instructions screen (shown once at the start of each module)
    if (s.currentQuestionIdx % 10 === 0 && !s.introSeen[q.moduleId]) {
      container.innerHTML =
        '<div class="max-w-2xl mx-auto"><div class="glass-card p-6 sm:p-8 rounded-3xl space-y-5 text-center">' +
          '<div class="text-[11px] font-bold uppercase tracking-wider text-brand-violet">' + this.levelName(bank.key) + ' · M' + mod.id + ' / 4</div>' +
          '<h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">' + this.esc(this.loc(mod.name)) + '</h2>' +
          '<div class="text-left bg-slate-50 border border-slate-200 rounded-2xl p-4"><div class="text-xs font-bold text-slate-700 mb-1">' + t('test.instructions') + '</div>' +
          '<p class="text-sm text-slate-600 leading-relaxed">' + this.esc(this.loc(mod.instructions)) + '</p></div>' +
          '<div class="text-xs text-slate-500">' + t('student.tenQ') + ' · ' + t('student.minutes', { n: mod.estimatedMinutes }) + '</div>' +
          (!s.cameraOffered ? this.cameraConsentHtml(bank) : '') +
          '<div class="flex items-center justify-center gap-3 pt-2">' +
            '<button onclick="App.cancelAssessment()" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition">' + t('test.stop') + '</button>' +
            '<button onclick="App.beginModule(' + mod.id + ')" class="px-6 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-violet/25 transition">' + t('test.begin') + '</button>' +
          '</div></div></div>';
      return;
    }
    var answered = Object.keys(s.answers).filter(function(k) { return s.answers[k] !== '' && s.answers[k] !== undefined; }).length;
    var pct = Math.round((answered / total) * 100);

    var steps = bank.modules.map(function(m, idx) {
      var isCurrent = s.currentModuleIdx === idx;
      var isDone = s.currentQuestionIdx > (idx + 1) * 10 - 1;
      var cls = isCurrent ? 'bg-brand-violet text-white border-brand-violet' : (isDone ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200');
      var label = isDone ? '✓ ' + t('test.done') : (isCurrent ? '● ' + t('test.current') : t('test.waiting'));
      return '<div class="py-2 rounded-xl border ' + cls + '"><span class="block">M' + m.id + '</span><span class="text-[9px] font-medium hidden sm:inline-block">' + label + '</span></div>';
    }).join('');

    var body;
    if (q.type === 'choice') {
      body = '<div class="space-y-2.5">' + q.options.map(function(opt, i) {
        var sel = s.answers[q.id] === i;
        return '<button onclick="App.selectChoiceAnswer(' + q.id + ',' + i + ')" class="w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between group focus:outline-none ' +
          (sel ? 'border-brand-violet bg-brand-lavender/50 text-brand-violet shadow-sm' : 'border-slate-200 hover:border-brand-violet/50 hover:bg-slate-50 text-slate-800') + '">' +
          '<span class="flex items-center space-x-3"><span class="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs ' + (sel ? 'bg-brand-violet text-white' : 'bg-slate-100 text-slate-600') + '">' + String.fromCharCode(65 + i) + '</span><span>' + self.esc(self.stripLetter(self.loc(opt.text))) + '</span></span>' +
          (sel ? '<span class="text-brand-violet font-bold">✓</span>' : '') + '</button>';
      }).join('') + '</div>';
    } else {
      body = '<div class="space-y-3"><label class="block text-xs font-semibold text-slate-600">' + t('test.inputLabel') + '</label>' +
        '<input type="text" id="textAnswerInput" value="' + this.esc(s.answers[q.id] || '') + '" oninput="App.saveTextAnswer(' + q.id + ', this.value)" placeholder="' + t('test.inputPh') + '" class="w-full p-4 text-sm font-mono rounded-2xl border border-slate-200 focus:border-brand-violet focus:ring-2 focus:ring-brand-violet/20 outline-none transition">' +
        '<p class="text-[11px] text-slate-400">' + t('test.inputHint') + '</p></div>';
    }

    var isLast = s.currentQuestionIdx === total - 1;
    container.innerHTML =
      '<div class="max-w-3xl mx-auto space-y-6">' +
        '<div class="glass-card p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">' +
          '<div><div class="flex items-center space-x-2"><span class="w-2 h-2 rounded-full bg-brand-violet animate-pulse"></span><span class="text-[11px] font-bold text-brand-violet uppercase tracking-wider">' + this.esc(this.loc(mod.name)) + '</span></div>' +
          '<h3 class="text-sm font-bold text-slate-800 mt-0.5">' + t('test.moduleOf', { n: s.currentQuestionIdx + 1, total: total, m: (s.currentQuestionIdx % 10) + 1 }) + '</h3></div>' +
          '<div class="flex items-center space-x-3 text-xs font-semibold"><span class="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">' + t('test.answered', { n: answered, total: total }) + '</span>' +
          '<button onclick="App.cancelAssessment()" class="px-2.5 py-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition">' + t('test.stop') + '</button></div>' +
        '</div>' +
        '<div class="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">' + steps + '</div>' +
        '<div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div class="bg-brand-violet h-full transition-all duration-300" style="width:' + pct + '%"></div></div>' +
        '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-6">' +
          '<div class="space-y-2"><div class="flex items-center justify-between text-xs text-slate-400"><span class="font-semibold uppercase tracking-wider text-brand-violet">' + t('test.difficulty', { d: t('diff.' + q.difficulty) }) + '</span></div>' +
          '<h2 class="text-base sm:text-lg font-bold text-slate-900 leading-snug whitespace-pre-line">' + this.esc(this.stripNum(this.loc(q.text))) + '</h2></div>' +
          '<div class="pt-2">' + body + '</div>' +
          '<div class="pt-6 border-t border-slate-100 flex items-center justify-between">' +
            '<button onclick="App.prevQuestion()" ' + (s.currentQuestionIdx === 0 ? 'disabled' : '') + ' class="px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-30 disabled:pointer-events-none transition">← ' + t('test.prev') + '</button>' +
            (isLast
              ? '<button onclick="App.openReviewScreen()" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('test.reviewFinish') + '</button>'
              : '<button onclick="App.nextQuestion()" class="px-5 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('test.next') + ' →</button>') +
          '</div>' +
        '</div>' +
      '</div>';
  },

  selectChoiceAnswer: function(qId, optIdx) {
    this.testSession.answers[qId] = optIdx;
    var self = this;
    setTimeout(function() { self.nextQuestion(); }, 220);
  },
  saveTextAnswer: function(qId, val) { this.testSession.answers[qId] = val; },
  prevQuestion: function() {
    var s = this.testSession;
    if (s.currentQuestionIdx > 0) { s.currentQuestionIdx--; s.currentModuleIdx = Math.floor(s.currentQuestionIdx / 10); this.renderCurrentView(); }
  },
  nextQuestion: function() {
    var s = this.testSession;
    if (s.currentQuestionIdx < this.bank(s.level).questions.length - 1) {
      s.currentQuestionIdx++; s.currentModuleIdx = Math.floor(s.currentQuestionIdx / 10); this.renderCurrentView();
    } else { this.openReviewScreen(); }
  },
  openReviewScreen: function() { this.testSession.reviewMode = true; this.renderCurrentView(); },
  closeReview: function() { this.testSession.reviewMode = false; this.renderCurrentView(); },

  beginModule: function(modId) {
    var s = this.testSession;
    s.introSeen[modId] = true;
    if (!s.cameraOffered) {
      s.cameraOffered = true;
      if (this.cameraWanted) this.startCamera(); // started from the click, so the browser may ask for permission
    }
    this.renderCurrentView();
  },

  // ================= CAMERA (opt-in, on-device) =================
  cameraConsentHtml: function(bank) {
    return '<div class="text-left bg-brand-lavender/40 border border-brand-violet/20 rounded-2xl p-4 space-y-2">' +
      '<div class="text-xs font-bold text-brand-violet">' + t('cam.optTitle') + '</div>' +
      '<p class="text-xs text-slate-600 leading-relaxed">' + t('cam.optDesc') + '</p>' +
      (bank.key !== 'adult' ? '<p class="text-xs font-semibold text-amber-600">' + t('cam.optMinor') + '</p>' : '') +
      '<p class="text-[11px] text-slate-500">' + t('cam.optNotDiag') + '</p>' +
      '<label class="flex items-start gap-2 text-xs font-semibold text-slate-700 cursor-pointer">' +
        '<input type="checkbox" id="camConsent" onchange="App.cameraWanted = this.checked" class="mt-0.5 w-4 h-4 rounded text-brand-violet border-slate-300"' + (this.cameraWanted ? ' checked' : '') + '>' +
        '<span>' + t('cam.optCheck') + '</span></label></div>';
  },

  startCamera: function() {
    if (!window.CameraEngine) return;
    var self = this;
    var widget = document.getElementById('cameraWidget');
    if (widget) widget.classList.remove('hidden');
    CameraEngine.start(function(status, info) { self.cameraStatus(status, info); });
  },

  stopCameraManually: function() {
    if (window.CameraEngine && CameraEngine.state !== 'idle') {
      CameraEngine.stop();
      this.showToast('info', t('cam.stoppedManual'));
    }
  },

  cameraStatus: function(status, info) {
    var widget = document.getElementById('cameraWidget');
    var dot = document.getElementById('camStatusDot');
    var text = document.getElementById('camStatusText');
    if (!widget) return;
    if (status === 'error') {
      widget.classList.add('hidden');
      this.showToast('error', t('cam.err.' + (info || 'generic')));
      return;
    }
    if (status === 'stopped') { widget.classList.add('hidden'); return; }
    widget.classList.remove('hidden');
    var map = {
      loading: ['bg-amber-400', 'cam.st.loading'],
      calibrating: ['bg-amber-400', 'cam.st.calibrating'],
      running: ['bg-emerald-400', 'cam.st.running'],
      noface: ['bg-rose-400', 'cam.st.noface']
    };
    var m = map[status] || map.loading;
    if (dot) dot.className = 'w-2 h-2 rounded-full shrink-0 ' + m[0];
    if (text) text.textContent = t(m[1]);
  },

  answeredCount: function() {
    var s = this.testSession;
    return this.bank(s.level).questions.filter(function(q) { return s.answers[q.id] !== undefined && s.answers[q.id] !== ''; }).length;
  },

  renderReviewScreen: function(container) {
    var s = this.testSession;
    var qs = this.bank(s.level).questions;
    var total = qs.length;
    var answered = this.answeredCount();
    var grid = qs.map(function(q, idx) {
      var has = s.answers[q.id] !== undefined && s.answers[q.id] !== '';
      return '<button onclick="App.jumpToQuestion(' + idx + ')" class="w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center transition ' + (has ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-100 text-slate-400 hover:bg-brand-lavender') + '">' + (idx + 1) + '</button>';
    }).join('');
    container.innerHTML =
      '<div class="max-w-2xl mx-auto space-y-6"><div class="glass-card p-6 sm:p-8 rounded-3xl text-center space-y-4">' +
        '<h2 class="text-xl font-bold text-slate-900">' + t('review.title') + '</h2>' +
        '<p class="text-xs text-slate-500 max-w-md mx-auto">' + t('review.desc') + '</p>' +
        '<div class="grid grid-cols-2 gap-4 max-w-sm mx-auto text-center pt-2">' +
          '<div class="p-3 rounded-2xl bg-slate-50 border border-slate-100"><span class="text-[10px] font-bold text-slate-400 block uppercase">' + t('review.answered') + '</span><span class="text-xl font-black text-emerald-600">' + answered + ' / ' + total + '</span></div>' +
          '<div class="p-3 rounded-2xl bg-slate-50 border border-slate-100"><span class="text-[10px] font-bold text-slate-400 block uppercase">' + t('review.skipped') + '</span><span class="text-xl font-black ' + (total - answered > 0 ? 'text-amber-600' : 'text-slate-400') + '">' + t('review.count', { n: total - answered }) + '</span></div>' +
        '</div>' +
        '<div class="pt-4 border-t border-slate-100"><h4 class="text-xs font-bold text-slate-700 mb-3 text-left">' + t('review.allQ') + '</h4><div class="grid grid-cols-10 gap-1.5">' + grid + '</div></div>' +
        '<div class="flex items-center justify-center space-x-3 pt-6">' +
          '<button onclick="App.closeReview()" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition">' + t('review.back') + '</button>' +
          '<button onclick="App.finalizeAssessment()" class="px-6 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-violet/25 transition">' + t('review.submit') + '</button>' +
        '</div></div></div>';
  },

  jumpToQuestion: function(idx) {
    var s = this.testSession;
    s.reviewMode = false; s.currentQuestionIdx = idx; s.currentModuleIdx = Math.floor(idx / 10);
    this.renderCurrentView();
  },

  cancelAssessment: function() {
    if (confirm(t('test.cancelConfirm'))) { this.testSession.active = false; this.navigateHome(); }
  },

  finalizeAssessment: function() {
    var s = this.testSession;
    var bank = this.bank(s.level);
    var missing = bank.questions.length - this.answeredCount();
    if (missing > 0 && !confirm(t('review.confirm', { n: missing }))) return;
    var scores = window.calculateCognitiveAssessmentScores(s.answers, bank.questions);
    var camSummary = window.CameraEngine ? CameraEngine.stop() : null;
    var u = this.user;
    var session = {
      sessionId: 'SESS-' + Date.now().toString(36).toUpperCase(),
      userId: u.id,
      participantName: u.name,
      level: bank.key,
      camera: camSummary || undefined,
      answers: Object.assign({}, s.answers),
      completedAt: new Date().toISOString(),
      module1: scores.module1, module2: scores.module2, module3: scores.module3, module4: scores.module4,
      dimensions: scores.dimensions,
      durationSeconds: Math.round((Date.now() - s.startTime) / 1000)
    };
    CognitiveStore.saveSession(session);
    s.active = false;
    this.lastResultSession = session;
    this.currentView = 'results';
    this.renderCurrentView();
    this.showToast('success', t('toast.assessmentDone'));
  },

  // ================= RESULTS =================
  renderResultsPage: function(container) {
    var res = this.lastResultSession || CognitiveStore.getUserSessions(this.user.id)[0];
    if (!res) { this.currentView = 'home'; this.renderStudentHome(container); return; }
    var m1 = res.module1, m2 = res.module2, m3 = res.module3, m4 = res.module4;

    function card(color, title, range, big, bigUnit, interpText, lines) {
      return '<div class="glass-card p-6 rounded-2xl border-l-4 ' + color + ' space-y-3">' +
        '<div class="flex items-center justify-between"><span class="text-[11px] font-bold uppercase text-slate-500">' + title + '</span><span class="text-xs font-bold text-slate-400">' + range + '</span></div>' +
        '<div class="text-2xl font-black text-slate-900">' + big + ' <span class="text-xs font-normal text-slate-400">' + bigUnit + '</span></div>' +
        '<p class="text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">' + interpText + '</p>' +
        lines.map(function(l) { return '<p class="text-[11px] text-slate-500">' + l + '</p>'; }).join('') + '</div>';
    }

    container.innerHTML =
      '<div class="max-w-4xl mx-auto space-y-8">' +
        '<div class="glass-card surface-grad p-6 sm:p-8 rounded-3xl text-center space-y-3">' +
          '<h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">' + t('results.title') + '</h2>' +
          '<p class="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">' + t('results.desc') + '</p>' +
          '<div class="text-[11px] font-mono text-slate-400">' + t('results.session') + ': ' + this.esc(res.sessionId) + ' — ' + this.levelName(res.level) + ' — ' + this.fmtDate(res.completedAt, true) + '</div>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
          card('border-l-rose-500', t('results.m1'), t('results.range', { a: 9, b: 36 }), m1.score, t('results.points'), this.interp(m1.interpretation), [t('results.covariate', { n: m1.covariateStimulant })]) +
          card('border-l-brand-violet', t('results.m2'), t('results.max', { n: 20 }), m2.score, '/ 20', this.interp(m2.interpretation), [t('results.correct', { n: m2.correctCount })]) +
          card('border-l-teal-500', t('results.m3'), t('results.range', { a: 10, b: 40 }), m3.score, t('results.points'), this.interp(m3.interpretation), [t('results.dominantStyle', { s: t('style.' + m3.dominantStyle) })]) +
          card('border-l-sky-500', t('results.m4'), t('results.range', { a: 7, b: 28 }), m4.discomfortScore, t('results.discomfort'), this.interp(m4.discomfortInterp), [t('results.sensitivity', { n: m4.sensitivityScore, s: this.interp(m4.sensitivityInterp) }), t('results.dominantFactor', { f: this.factor(m4.dominantFactor) })]) +
        '</div>' +
        '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-6">' +
          '<div class="flex items-center justify-between"><div><h3 class="text-base font-bold text-slate-900">' + t('results.radarTitle') + '</h3><p class="text-xs text-slate-500">' + t('results.radarSub') + '</p></div>' +
          '<button onclick="window.print()" class="px-4 py-2 bg-slate-100 hover:bg-brand-violet hover:text-white rounded-xl text-xs font-bold transition">' + t('results.print') + '</button></div>' +
          '<div class="relative h-80 w-full"><canvas id="resultsRadarChart"></canvas></div>' +
          '<p class="text-[11px] text-slate-400 text-center">' + t('results.disclaimer') + '</p>' +
        '</div>' +
        this.cameraResultHtml(res) +
        this.careerAndCausesHtml(res) +
        '<div class="flex items-center justify-center"><button onclick="App.navigateHome()" class="px-6 py-3 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-2xl shadow-lg transition">' + t('results.home') + '</button></div>' +
      '</div>';
    var dims = res.dimensions;
    var self = this;
    setTimeout(function() { self.initRadarChart('resultsRadarChart', dims); }, 30);
  },

  // camera analysis summary + personalised tips + mood methods (shown on the results page)
  cameraResultHtml: function(res) {
    var cam = res.camera;
    var self = this;
    var lvl = function(k) { return t('cam.lvl.' + k); };
    var lvlColor = { high: 'text-emerald-600', mid: 'text-amber-600', low: 'text-rose-500' };
    var badColor = { high: 'text-rose-500', mid: 'text-amber-600', low: 'text-emerald-600' };
    function metric(label, big, sub, color) {
      return '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200"><div class="text-[11px] font-bold text-slate-500 uppercase">' + label + '</div>' +
        '<div class="text-xl font-black mt-1 ' + (color || 'text-slate-900') + '">' + big + '</div>' +
        (sub ? '<div class="text-[11px] text-slate-500 mt-1">' + sub + '</div>' : '') + '</div>';
    }

    var body;
    if (!cam) {
      body = '<p class="text-xs text-slate-500">' + t('cam.res.off') + '</p>';
    } else if (!cam.valid) {
      body = '<p class="text-xs text-slate-500">' + t('cam.res.noData') + '</p>';
    } else {
      var mods = (cam.perModuleAttention || []).map(function(v, i) {
        return '<div><div class="flex justify-between text-[11px] font-semibold text-slate-600 mb-1"><span>M' + (i + 1) + '</span><span>' + (v === null ? '—' : v + '%') + '</span></div>' +
          '<div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div class="bg-brand-violet h-full rounded-full" style="width:' + (v || 0) + '%"></div></div></div>';
      }).join('');
      body =
        '<div class="grid grid-cols-2 md:grid-cols-4 gap-3">' +
          metric(t('cam.res.attention'), cam.attentionPct + '%', lvl(cam.attentionLevel), lvlColor[cam.attentionLevel]) +
          metric(t('cam.res.presence'), cam.presencePct + '%', '', '') +
          metric(t('cam.res.fatigue'), lvl(cam.fatigueLevel), t('cam.res.fatigueDetail', { c: cam.eyeClosurePct, l: cam.longClosures }) + '. ' + t('cam.res.blinks', { n: cam.blinksPerMin }), badColor[cam.fatigueLevel]) +
          metric(t('cam.res.tension'), lvl(cam.tensionLevel), cam.tensionPct + '%', badColor[cam.tensionLevel]) +
        '</div>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"><div class="space-y-2"><div class="text-xs font-bold text-slate-700">' + t('cam.res.perModule') + '</div><div class="grid grid-cols-4 gap-2">' + mods + '</div></div>' +
        '<div class="text-xs text-slate-600 self-end">' + t('cam.res.positive') + ': <b>' + cam.positivePct + '%</b></div></div>';
    }

    var tipKeys = window.CameraLogic.tips(cam, res.module1 && res.module1.score);
    var tips = tipKeys.map(function(k) {
      return '<li class="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><span class="text-brand-violet font-bold">•</span><span>' + t('cam.tip.' + k) + '</span></li>';
    }).join('');
    var mood = [1, 2, 3, 4, 5, 6].map(function(i) {
      return '<li class="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"><span class="text-emerald-600 font-bold">✓</span><span>' + t('cam.mood.' + i) + '</span></li>';
    }).join('');

    return '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-5">' +
        '<div><h3 class="text-base font-bold text-slate-900">' + t('cam.res.title') + '</h3><p class="text-[11px] text-slate-400">' + t('cam.res.privacy') + '</p></div>' +
        body +
        '<div class="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6">' +
          '<div><h4 class="text-xs font-bold text-slate-900 mb-2">' + t('cam.tips.title') + '</h4><ul class="space-y-2">' + tips + '</ul></div>' +
          '<div><h4 class="text-xs font-bold text-slate-900 mb-2">' + t('cam.mood.title') + '</h4><ul class="space-y-2">' + mood + '</ul></div>' +
        '</div></div>';
  },

  // Career recommendations & cross-module root-cause explanations
  careerAndCausesHtml: function(res) {
    if (!window.CareerAdvisor || !res || !res.dimensions) return '';
    var self = this;
    var careers = CareerAdvisor.recommendCareers(res);
    var diag = CareerAdvisor.analyzeWeaknesses(res);

    var careerCards = careers.map(function(c, idx) {
      return '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="text-xs font-bold text-slate-900">' + (idx + 1) + '. ' + t('career.' + c.id + '.name') + '</span>' +
          '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-lavender text-brand-violet">' + t('career.match', { n: c.matchPct }) + '</span>' +
        '</div>' +
        '<div class="text-[11px] font-semibold text-brand-violet">' + t('career.' + c.id + '.jobs') + '</div>' +
        '<p class="text-[11px] text-slate-600 leading-relaxed">' + t('career.' + c.id + '.why') + '</p>' +
      '</div>';
    }).join('');

    var weakBadges = diag.weakDimensions.length
      ? '<div class="flex flex-wrap items-center gap-1.5 pt-1"><span class="text-[11px] font-bold text-slate-600">' + t('cause.weakDims') + '</span>' +
        diag.weakDimensions.map(function(k) {
          return '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">' + t('dim.' + k) + ' (' + res.dimensions[k] + '%)</span>';
        }).join('') + '</div>'
      : '<p class="text-xs font-semibold text-emerald-700">' + t('cause.allStrong') + '</p>';

    var causeItems = diag.causes.map(function(c) {
      var border = c.severity === 'high' ? 'border-l-rose-500' : (c.severity === 'mid' ? 'border-l-amber-500' : 'border-l-emerald-500');
      var whyText = c.code === 'microclimate' ? t('cause.microclimate.why', { factor: self.factor(c.factor) }) : t('cause.' + c.code + '.why');
      return '<div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 border-l-4 ' + border + ' space-y-1">' +
        '<p class="text-xs text-slate-800 leading-relaxed">' + whyText + '</p>' +
        '<p class="text-[11px] font-semibold text-brand-violet">' + t('cause.' + c.code + '.tip') + '</p>' +
      '</div>';
    }).join('');

    return '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-5">' +
        '<div><h3 class="text-base font-bold text-slate-900">' + t('career.title') + '</h3><p class="text-xs text-slate-500">' + t('career.sub') + '</p></div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' + careerCards + '</div>' +
        '<p class="text-[11px] text-slate-400">' + t('career.note') + '</p>' +
      '</div>' +
      '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-4">' +
        '<div><h3 class="text-base font-bold text-slate-900">' + t('cause.title') + '</h3><p class="text-xs text-slate-500">' + t('cause.sub') + '</p></div>' +
        weakBadges +
        '<div class="space-y-2.5">' + causeItems + '</div>' +
      '</div>';
  },

  // ================= PROFILE =================
  openProfile: function() {
    if (!this.user) { this.openAuthModal('login'); return; }
    this.currentView = 'profile';
    this.renderCurrentView();
  },

  renderStudentProfile: function(container) {
    var u = this.user;
    var sessions = CognitiveStore.getUserSessions(u.id);
    var last = sessions[0];
    var self = this;
    var dimsHtml = last ? Object.keys(last.dimensions).map(function(key) {
      var val = last.dimensions[key];
      return '<div><div class="flex justify-between font-semibold mb-1 text-xs"><span class="text-slate-700">' + t('dim.' + key) + '</span><span class="font-bold text-brand-violet">' + val + '%</span></div>' +
        '<div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div class="bg-brand-violet h-full rounded-full" style="width:' + val + '%"></div></div></div>';
    }).join('') : '';

    container.innerHTML =
      '<div class="max-w-4xl mx-auto space-y-6">' +
        '<div class="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
          '<div class="flex items-center space-x-4">' +
            '<div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white flex items-center justify-center font-black text-2xl shadow-lg">' + this.esc(u.name.charAt(0).toUpperCase()) + '</div>' +
            '<div><h2 class="text-xl font-bold text-slate-900">' + this.esc(u.name) + '</h2>' +
            '<p class="text-xs text-slate-500 font-mono">' + t('profile.id', { id: this.esc(u.id) }) + (u.institution ? ' • ' + this.esc(u.institution) : '') + '</p>' +
            '<div class="flex items-center space-x-2 mt-1"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">' + t('profile.active') + '</span>' +
            (u.dob ? '<span class="text-xs text-slate-400">' + t('profile.dob', { d: this.esc(u.dob) }) + '</span>' : '') + '</div></div>' +
          '</div>' +
          '<button onclick="App.startAssessmentFlow()" class="px-5 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('profile.newTest') + '</button>' +
        '</div>' +
        (last
          ? '<div class="grid grid-cols-1 md:grid-cols-12 gap-6">' +
              '<div class="glass-card p-6 rounded-3xl md:col-span-7"><h3 class="text-sm font-bold text-slate-900 mb-2">' + t('profile.title') + '</h3><div class="relative h-72 w-full"><canvas id="profileRadarChart"></canvas></div></div>' +
              '<div class="glass-card p-6 rounded-3xl md:col-span-5 space-y-4"><h3 class="text-sm font-bold text-slate-900">' + t('profile.dims') + '</h3><div class="space-y-3">' + dimsHtml + '</div></div>' +
            '</div>' + this.careerAndCausesHtml(last)
          : '<div class="glass-card p-8 rounded-3xl text-center text-sm text-slate-500">' + t('profile.empty') + '</div>');
    if (last) setTimeout(function() { self.initRadarChart('profileRadarChart', last.dimensions); }, 30);
  },

  // ================= ANALYST =================
  renderAnalystDashboard: function(container) {
    var self = this;
    var sessions = CognitiveStore.getSessions();
    var uniqueUsers = {};
    sessions.forEach(function(s) { uniqueUsers[s.userId] = true; });
    var participants = Object.keys(uniqueUsers).length;
    var sel = sessions.find(function(s) { return s.sessionId === self.selectedSessionId; }) || sessions[0];

    function avg(arr) { return arr.length ? (arr.reduce(function(a, b) { return a + b; }, 0) / arr.length) : null; }
    var m2avg = avg(sessions.map(function(s) { return s.module2.score; }));
    var m4avg = avg(sessions.map(function(s) { return s.module4.discomfortScore; }));
    function fmt(v) { return v === null ? '—' : v.toFixed(1); }

    function card(color, title, value, sub) {
      return '<div class="glass-card p-4 rounded-2xl border-l-4 ' + color + '"><div class="text-[11px] font-bold text-slate-400 uppercase">' + title + '</div>' +
        '<div class="text-2xl font-black text-slate-900 mt-1">' + value + '</div>' + (sub ? '<div class="text-[11px] text-slate-500 font-semibold mt-1">' + sub + '</div>' : '') + '</div>';
    }

    var rows = sessions.map(function(s) {
      return '<tr class="hover:bg-indigo-50/40 cursor-pointer transition ' + (sel && sel.sessionId === s.sessionId ? 'bg-indigo-50/60 font-semibold' : '') + '" onclick="App.selectSession(\'' + self.esc(s.sessionId) + '\')">' +
        '<td class="px-6 py-3.5"><div class="font-bold text-slate-800">' + self.esc(s.participantName) + '</div><div class="text-[10px] font-mono text-slate-400">' + self.esc(s.sessionId) + ' · ' + self.levelName(s.level) + '</div></td>' +
        '<td class="px-6 py-3.5">' + s.module1.score + ' / 36</td>' +
        '<td class="px-6 py-3.5 font-bold text-brand-violet">' + s.module2.score + ' / 20</td>' +
        '<td class="px-6 py-3.5">' + s.module3.dominantStyle + ' (' + s.module3.score + ')</td>' +
        '<td class="px-6 py-3.5">' + s.module4.discomfortScore + ' / 28</td>' +
        '<td class="px-6 py-3.5 font-mono text-[11px]">' + self.fmtDate(s.completedAt) + '</td>' +
        '<td class="px-6 py-3.5 text-right"><button onclick="event.stopPropagation(); App.runSummary(\'' + self.esc(s.sessionId) + '\')" class="px-2.5 py-1 text-[11px] bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-lg transition font-bold">' + t('analyst.summaryBtn') + '</button></td></tr>';
    }).join('');

    container.innerHTML =
      '<div class="space-y-6">' +
        '<div class="glass-card surface-grad p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">' +
          '<div><h2 class="text-xl font-bold text-slate-900">' + t('analyst.title') + '</h2><p class="text-xs text-slate-500 mt-1">' + t('analyst.sub') + '</p></div>' +
          '<div class="flex items-center space-x-2">' +
            (sel ? '<button onclick="App.runSummary(\'' + this.esc(sel.sessionId) + '\')" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('analyst.runSummary') + '</button>' : '') +
            '<button onclick="App.exportCsv()" class="px-3.5 py-2.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition">' + t('analyst.csv') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-2 md:grid-cols-4 gap-4">' +
          card('border-l-indigo-600', t('analyst.cardParticipants'), t('analyst.people', { n: participants }), '') +
          card('border-l-brand-violet', t('analyst.cardSessions'), t('analyst.times', { n: sessions.length }), '') +
          card('border-l-teal-500', t('analyst.cardM2'), fmt(m2avg) + ' <span class="text-xs font-normal text-slate-400">/ 20</span>', '') +
          card('border-l-sky-500', t('analyst.cardM4'), fmt(m4avg) + ' <span class="text-xs font-normal text-slate-400">/ 28</span>', '') +
        '</div>' +
        (sel
          ? '<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">' +
              '<div class="glass-card p-6 rounded-3xl space-y-4"><h3 class="text-sm font-bold text-slate-900">' + t('analyst.chartDist') + '</h3><div class="relative h-64 w-full"><canvas id="analystCohortChart"></canvas></div></div>' +
              '<div class="glass-card p-6 rounded-3xl space-y-4"><h3 class="text-sm font-bold text-slate-900">' + t('analyst.chartCmp') + '</h3><div class="relative h-64 w-full"><canvas id="analystComparativeChart"></canvas></div></div>' +
            '</div>' +
            '<div class="glass-card p-6 sm:p-8 rounded-3xl space-y-4">' +
              '<div><h3 class="text-sm font-bold text-slate-900">' + t('analyst.aiTitle') + '</h3>' +
              '<span class="text-[10px] text-indigo-600 font-mono font-semibold">' + t('analyst.aiTarget', { name: this.esc(sel.participantName), id: this.esc(sel.sessionId) }) + '</span></div>' +
              '<div id="aiAssistantOutput" class="bg-slate-50 p-5 rounded-2xl border border-indigo-100 text-xs text-slate-700 leading-relaxed space-y-2">' + this.summaryHtml(sel) + '</div>' +
              '<p class="text-[11px] text-slate-400">' + t('analyst.aiNote') + '</p>' +
            '</div>'
          : '<div class="glass-card p-8 rounded-3xl text-center text-sm text-slate-500">' + t('analyst.empty') + '</div>') +
        '<div class="glass-card rounded-3xl overflow-hidden">' +
          '<div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between"><h3 class="text-sm font-bold text-slate-900">' + t('analyst.tableTitle') + '</h3><span class="text-xs text-slate-400">' + t('analyst.total', { n: sessions.length }) + '</span></div>' +
          '<div class="overflow-x-auto"><table class="w-full text-left text-xs text-slate-600"><thead class="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100"><tr>' +
            '<th class="px-6 py-3">' + t('analyst.colPart') + '</th><th class="px-6 py-3">' + t('analyst.colM1') + '</th><th class="px-6 py-3">' + t('analyst.colM2') + '</th><th class="px-6 py-3">' + t('analyst.colM3') + '</th><th class="px-6 py-3">' + t('analyst.colM4') + '</th><th class="px-6 py-3">' + t('analyst.colDate') + '</th><th class="px-6 py-3 text-right">' + t('analyst.colAction') + '</th>' +
          '</tr></thead><tbody class="divide-y divide-slate-100">' + rows + '</tbody></table></div>' +
        '</div>' +
      '</div>';

    if (sel) setTimeout(function() { self.initAnalystCharts(sel, sessions); }, 30);
  },

  selectSession: function(id) { this.selectedSessionId = id; this.renderCurrentView(); },

  summaryHtml: function(s) {
    var self = this;
    var lines = [
      t('analyst.s1', { min: Math.max(1, Math.round(s.durationSeconds / 60)) }),
      t('analyst.s2', { score: s.module2.score, interp: this.interp(s.module2.interpretation) }),
      t('analyst.s3', { score: s.module1.score, interp: this.interp(s.module1.interpretation), cov: s.module1.covariateStimulant }),
      t('analyst.s4', { score: s.module3.score, interp: this.interp(s.module3.interpretation), style: t('style.' + s.module3.dominantStyle) }),
      t('analyst.s5', { score: s.module4.discomfortScore, interp: this.interp(s.module4.discomfortInterp), sens: s.module4.sensitivityScore, factor: this.factor(s.module4.dominantFactor) }),
      t('analyst.s6')
    ];
    if (s.camera && s.camera.valid) {
      lines.splice(5, 0, t('analyst.s7', { att: s.camera.attentionPct, pres: s.camera.presencePct, closed: s.camera.eyeClosurePct, ten: s.camera.tensionPct }));
    } else {
      lines.splice(5, 0, t('analyst.noCam'));
    }
    return lines.map(function(l) { return '<div>' + self.esc(l) + '</div>'; }).join('');
  },

  runSummary: function(sessionId) {
    var s = CognitiveStore.getSessions().find(function(x) { return x.sessionId === sessionId; });
    if (!s) return;
    this.selectedSessionId = sessionId;
    this.renderCurrentView();
    this.showToast('success', t('toast.aiDone'));
  },

  exportCsv: function() {
    var sessions = CognitiveStore.getSessions();
    var csv = '\uFEFFSessionID,Participant,Level,Date,M1_Stress,M1_Covariate,M2_Cognitive,M3_Flexibility,M3_DominantStyle,M4_Discomfort,M4_Sensitivity,M4_DominantFactor,DurationSec,Cam_AttentionPct,Cam_PresencePct,Cam_EyeClosurePct,Cam_BlinksPerMin,Cam_TensionPct\n';
    sessions.forEach(function(s) {
      var c = (s.camera && s.camera.valid) ? s.camera : null;
      csv += [s.sessionId, '"' + String(s.participantName).replace(/"/g, '""') + '"', s.level || 'adult', s.completedAt, s.module1.score, s.module1.covariateStimulant, s.module2.score, s.module3.score, s.module3.dominantStyle, s.module4.discomfortScore, s.module4.sensitivityScore, '"' + s.module4.dominantFactor + '"', s.durationSeconds,
        c ? c.attentionPct : '', c ? c.presencePct : '', c ? c.eyeClosurePct : '', c ? c.blinksPerMin : '', c ? c.tensionPct : ''].join(',') + '\n';
    });
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Cognitive_Research_Dataset_' + Date.now() + '.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    this.showToast('success', t('toast.csvDone'));
  },

  // ================= ADMIN =================
  renderAdminDashboard: function(container) {
    var self = this;
    var users = CognitiveStore.getUsers();
    var cfg = window.SqlClient ? SqlClient.getConfig() : { mode: 'supabase', url: '', apiKey: '' };
    var sqlSt = window.SqlClient ? SqlClient.lastStatus : 'unconfigured';
    var sqlBadge = sqlSt === 'connected'
      ? '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">' + t('admin.sqlStatusConnected') + '</span>'
      : (sqlSt === 'error'
        ? '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">' + t('admin.sqlStatusError') + '</span>'
        : '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">' + t('admin.sqlStatusOffline') + '</span>');

    var rows = users.length ? users.map(function(u) {
      var badge = u.role === 'admin' ? 'bg-amber-100 text-amber-800' : (u.role === 'analyst' ? 'bg-indigo-100 text-indigo-800' : 'bg-brand-lavender text-brand-violet');
      return '<tr class="hover:bg-slate-50/50 transition"><td class="px-6 py-3.5"><div class="font-bold text-slate-800">' + self.esc(u.name) + '</div><div class="text-[10px] text-slate-400 font-mono">@' + self.esc(u.username) + '</div></td>' +
        '<td class="px-6 py-3.5 font-mono">' + self.esc(u.email) + '</td>' +
        '<td class="px-6 py-3.5"><span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ' + badge + '">' + self.roleLabel(u.role) + '</span></td>' +
        '<td class="px-6 py-3.5 text-slate-500">' + self.esc(u.institution || t('admin.noOrg')) + '</td>' +
        '<td class="px-6 py-3.5 text-right"><button onclick="App.showToast(\'info\', t(\'toast.permChecked\', {name: ' + self.esc(JSON.stringify(u.name)).replace(/'/g, '&#39;') + '}))" class="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded-lg font-bold transition">' + t('admin.edit') + '</button></td></tr>';
    }).join('') : '<tr><td colspan="5" class="px-6 py-8 text-center text-xs text-slate-400">' + t('admin.usersEmpty') + '</td></tr>';

    container.innerHTML =
      '<div class="space-y-6">' +
        '<div class="glass-card surface-grad p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">' +
          '<div><h2 class="text-xl font-bold text-slate-900">' + t('admin.title') + '</h2><p class="text-xs text-slate-500 mt-1">' + t('admin.sub') + '</p></div>' +
          '<button onclick="App.showToast(\'info\', t(\'toast.builderSoon\'))" class="px-4 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition">' + t('admin.newTest') + '</button>' +
        '</div>' +
        '<div class="glass-card p-6 rounded-3xl space-y-4">' +
          '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
            '<div><h3 class="text-sm font-bold text-slate-900">' + t('admin.sqlTitle') + '</h3><p class="text-xs text-slate-500 mt-0.5">' + t('admin.sqlDesc') + '</p></div>' +
            sqlBadge +
          '</div>' +
          '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
            '<div><label class="block text-[11px] font-semibold text-slate-600 mb-1">' + t('admin.sqlMode') + '</label>' +
              '<select id="sqlModeSelect" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white outline-none">' +
                '<option value="supabase"' + (cfg.mode !== 'custom' ? ' selected' : '') + '>' + t('admin.sqlModeSupa') + '</option>' +
                '<option value="custom"' + (cfg.mode === 'custom' ? ' selected' : '') + '>' + t('admin.sqlModeCustom') + '</option>' +
              '</select></div>' +
            '<div><label class="block text-[11px] font-semibold text-slate-600 mb-1">' + t('admin.sqlUrl') + '</label>' +
              '<input type="url" id="sqlUrlInput" value="' + this.esc(cfg.url || '') + '" placeholder="https://xxxx.supabase.co" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none"></div>' +
            '<div><label class="block text-[11px] font-semibold text-slate-600 mb-1">' + t('admin.sqlKey') + '</label>' +
              '<input type="password" id="sqlKeyInput" value="' + this.esc(cfg.apiKey || '') + '" placeholder="eyJhbGci..." class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none"></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-2 pt-1">' +
            '<button onclick="App.saveAndTestSql()" class="px-4 py-2 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl transition">' + t('admin.sqlSaveTest') + '</button>' +
            '<button onclick="App.syncSqlNow()" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition">' + t('admin.sqlSync') + '</button>' +
            '<button onclick="App.copySqlSchema()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition">' + t('admin.sqlSchema') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="glass-card rounded-3xl overflow-hidden">' +
          '<div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between"><h3 class="text-sm font-bold text-slate-900">' + t('admin.usersTitle') + '</h3><span class="text-xs text-slate-400">' + t('admin.total', { n: users.length }) + '</span></div>' +
          '<div class="overflow-x-auto"><table class="w-full text-left text-xs text-slate-600"><thead class="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100"><tr>' +
            '<th class="px-6 py-3">' + t('admin.colName') + '</th><th class="px-6 py-3">' + t('admin.colEmail') + '</th><th class="px-6 py-3">' + t('admin.colRole') + '</th><th class="px-6 py-3">' + t('admin.colOrg') + '</th><th class="px-6 py-3 text-right">' + t('admin.colAction') + '</th>' +
          '</tr></thead><tbody class="divide-y divide-slate-100">' + rows + '</tbody></table></div>' +
        '</div>' +
      '</div>';
  },

  saveAndTestSql: async function() {
    if (!window.SqlClient) return;
    SqlClient.saveConfig({
      mode: document.getElementById('sqlModeSelect').value,
      url: document.getElementById('sqlUrlInput').value,
      apiKey: document.getElementById('sqlKeyInput').value
    });
    var res = await SqlClient.testConnection();
    this.renderCurrentView();
    if (res.ok) this.showToast('success', t('toast.sqlSavedOk'));
    else this.showToast('error', t('toast.sqlSaveErr', { err: res.error || '' }));
  },

  syncSqlNow: async function() {
    if (!window.SqlClient || !SqlClient.isConfigured()) {
      this.showToast('error', t('admin.sqlStatusOffline'));
      return;
    }
    try {
      var res = await CognitiveStore.pushLocalToSql();
      this.renderCurrentView();
      this.showToast('success', t('toast.sqlSynced', { n: res.count }));
    } catch (e) {
      this.showToast('error', t('toast.sqlSaveErr', { err: e.message || '' }));
    }
  },

  copySqlSchema: function() {
    var sql = [
      'CREATE TABLE IF NOT EXISTS cognitive_users (',
      '  id TEXT PRIMARY KEY, name TEXT NOT NULL, username TEXT NOT NULL, email TEXT NOT NULL UNIQUE,',
      "  role TEXT NOT NULL DEFAULT 'participant', level TEXT NOT NULL DEFAULT 'grade5',",
      '  dob TEXT, gender TEXT, institution TEXT, password_hash TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
      ');',
      'CREATE TABLE IF NOT EXISTS cognitive_sessions (',
      '  session_id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES cognitive_users(id) ON DELETE CASCADE,',
      "  participant_name TEXT NOT NULL, level TEXT NOT NULL DEFAULT 'adult',",
      '  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), duration_seconds INTEGER NOT NULL DEFAULT 0,',
      '  m1_score INTEGER NOT NULL, m1_interpretation TEXT, m1_covariate INTEGER NOT NULL DEFAULT 0,',
      '  m2_score INTEGER NOT NULL, m2_correct_count INTEGER NOT NULL, m2_interpretation TEXT,',
      '  m3_score INTEGER NOT NULL, m3_dominant_style TEXT, m3_interpretation TEXT,',
      '  m4_discomfort_score INTEGER NOT NULL, m4_discomfort_interp TEXT,',
      '  m4_sensitivity_score INTEGER NOT NULL, m4_sensitivity_interp TEXT, m4_dominant_factor TEXT,',
      '  dimensions JSONB NOT NULL, camera JSONB, answers JSONB, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
      ');'
    ].join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(sql);
      this.showToast('success', t('toast.schemaCopied'));
    } else {
      prompt('SQL Schema:', sql);
    }
  },

  // ================= CHARTS =================
  chartColors: function() {
    var dark = this.theme === 'dark';
    return {
      grid: dark ? 'rgba(71,85,105,0.4)' : 'rgba(226,232,240,0.8)',
      text: dark ? '#F1F3F7' : '#1E293B',
      muted: dark ? '#A0A8B8' : '#64748B',
      fill: dark ? 'rgba(109,93,251,0.35)' : 'rgba(109,93,251,0.2)',
      bar: dark ? 'rgba(129,140,248,0.85)' : 'rgba(99,102,241,0.8)',
      cohort: dark ? 'rgba(52,211,153,0.9)' : 'rgba(16,185,129,0.8)'
    };
  },

  dimKeys: ['logicalReasoning', 'workingMemory', 'attentionFocus', 'cognitiveFlexibility', 'decisionStability', 'environmentalComfort'],

  initRadarChart: function(canvasId, dims) {
    var ctx = document.getElementById(canvasId);
    if (!ctx || !window.Chart) return;
    var c = this.chartColors();
    var keys = this.dimKeys;
    this.chartInstances[canvasId] = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: keys.map(function(k) { return t('dim.' + k); }),
        datasets: [{
          label: t('chart.self'),
          data: keys.map(function(k) { return dims[k]; }),
          backgroundColor: c.fill, borderColor: 'rgba(109,93,251,1)', pointBackgroundColor: 'rgba(109,93,251,1)', pointRadius: 4, borderWidth: 2
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: { r: { suggestedMin: 0, suggestedMax: 100, grid: { color: c.grid }, angleLines: { color: c.grid }, pointLabels: { color: c.text, font: { size: 10, weight: '600' } }, ticks: { display: false } } },
        plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, color: c.muted, font: { size: 10 } } } }
      }
    });
  },

  initAnalystCharts: function(sel, sessions) {
    if (!window.Chart) return;
    var c = this.chartColors();
    var keys = this.dimKeys;

    // distribution of real Module 2 scores
    var bins = [[0, 7], [8, 11], [12, 14], [15, 17], [18, 20]];
    var counts = bins.map(function(b) {
      return sessions.filter(function(s) { return s.module2.score >= b[0] && s.module2.score <= b[1]; }).length;
    });
    var c1 = document.getElementById('analystCohortChart');
    if (c1) {
      this.chartInstances.analystCohortChart = new Chart(c1, {
        type: 'bar',
        data: { labels: bins.map(function(b) { return t('chart.range', { a: b[0], b: b[1] }); }), datasets: [{ label: t('chart.count'), data: counts, backgroundColor: c.bar, borderRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { precision: 0, color: c.muted, font: { size: 10 } }, grid: { color: c.grid } }, x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } } } }
      });
    }

    // cohort mean per dimension from real data
    var means = keys.map(function(k) {
      var vals = sessions.map(function(s) { return s.dimensions[k]; });
      return Math.round(vals.reduce(function(a, b) { return a + b; }, 0) / vals.length);
    });
    var c2 = document.getElementById('analystComparativeChart');
    if (c2) {
      this.chartInstances.analystComparativeChart = new Chart(c2, {
        type: 'line',
        data: {
          labels: keys.map(function(k) { return t('dim.' + k); }),
          datasets: [
            { label: t('chart.selected', { name: sel.participantName }), data: keys.map(function(k) { return sel.dimensions[k]; }), borderColor: 'rgba(109,93,251,1)', backgroundColor: c.fill, fill: true, tension: 0.3, borderWidth: 2, pointRadius: 4 },
            { label: t('chart.cohortNorm'), data: means, borderColor: c.cohort, borderDash: [5, 5], fill: false, borderWidth: 1.5, pointRadius: 3 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, color: c.muted, font: { size: 10 } } } },
          scales: { y: { suggestedMin: 0, suggestedMax: 100, grid: { color: c.grid }, ticks: { color: c.muted, font: { size: 10 } } }, x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 9 } } } } }
      });
    }
  },

  // ================= AUTH =================
  openAuthModal: function(tab) {
    var modal = document.getElementById('authModal');
    if (modal) modal.classList.remove('hidden');
    this.switchAuthTab(tab || 'login');
  },
  closeAuthModal: function() {
    var modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');
  },
  switchAuthTab: function(tab) {
    var on = 'flex-1 py-3 text-xs font-bold text-brand-violet border-b-2 border-brand-violet focus:outline-none transition';
    var off = 'flex-1 py-3 text-xs font-semibold text-slate-500 hover:text-slate-700 focus:outline-none transition';
    document.getElementById('formLogin').classList.toggle('hidden', tab !== 'login');
    document.getElementById('formRegister').classList.toggle('hidden', tab === 'login');
    document.getElementById('authTabLogin').className = tab === 'login' ? on : off;
    document.getElementById('authTabRegister').className = tab === 'login' ? off : on;
  },
  togglePassword: function(id) {
    var el = document.getElementById(id);
    if (el) el.type = el.type === 'password' ? 'text' : 'password';
  },
  checkStrength: function(val) {
    var bar = document.getElementById('passwordStrengthBar');
    var txt = document.getElementById('passwordStrengthText');
    var score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/\d/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    if (!val) { bar.style.width = '0'; txt.textContent = t('auth.pwHint'); return; }
    if (score <= 1) { bar.style.width = '25%'; bar.className = 'h-full bg-red-500 transition-all'; txt.textContent = t('auth.pwWeak'); }
    else if (score <= 2) { bar.style.width = '60%'; bar.className = 'h-full bg-amber-500 transition-all'; txt.textContent = t('auth.pwMedium'); }
    else { bar.style.width = '100%'; bar.className = 'h-full bg-emerald-500 transition-all'; txt.textContent = t('auth.pwStrong'); }
  },

  finishAuth: function(user, welcomeKey) {
    this.user = user;
    this.currentRole = user.role;
    CognitiveStore.setCurrentUser(user);
    this.closeAuthModal();
    this.refreshChrome();
    this.navigateHome();
    this.showToast('success', t(welcomeKey, { name: user.name }));
  },

  handleLogin: async function(e) {
    e.preventDefault();
    var ident = document.getElementById('loginIdentifier').value.trim();
    var pwd = document.getElementById('loginPassword').value;
    var role = document.getElementById('loginRole').value;
    if (window.SqlClient && SqlClient.isConfigured()) {
      await CognitiveStore.syncFromSql();
    }
    var existing = CognitiveStore.getUsers().find(function(u) {
      return u.email.toLowerCase() === ident.toLowerCase() || u.username.toLowerCase() === ident.toLowerCase();
    });
    var pwdHash = await CognitiveStore.hashPassword(pwd);
    if (existing && existing.passwordHash && existing.passwordHash !== pwdHash) {
      this.showToast('error', t('toast.wrongPassword'));
      return;
    }
    var user = existing ? Object.assign({}, existing, { role: role }) : {
      id: 'USR-' + Date.now().toString(36).toUpperCase(),
      name: this.niceName(ident) || ident,
      username: ident,
      email: ident.indexOf('@') > -1 ? ident : ident + '@local',
      role: role,
      level: 'grade5',
      passwordHash: pwdHash,
      createdAt: new Date().toISOString()
    };
    CognitiveStore.saveUser(user);
    this.finishAuth(user, 'toast.welcome');
  },

  handleRegister: async function(e) {
    e.preventDefault();
    var pwd = document.getElementById('regPassword').value;
    if (pwd !== document.getElementById('regPasswordConfirm').value) { this.showToast('error', t('toast.pwMismatch')); return; }
    var pwdHash = await CognitiveStore.hashPassword(pwd);
    var user = {
      id: 'USR-' + Date.now().toString(36).toUpperCase(),
      name: document.getElementById('regFullName').value.trim(),
      username: document.getElementById('regUsername').value.trim(),
      email: document.getElementById('regEmail').value.trim(),
      role: document.getElementById('regRole').value,
      level: document.getElementById('regLevel').value,
      dob: document.getElementById('regDob').value,
      gender: document.getElementById('regGender').value,
      passwordHash: pwdHash,
      createdAt: new Date().toISOString()
    };
    CognitiveStore.saveUser(user);
    this.finishAuth(user, 'toast.registered');
  },

  handleLogout: function() {
    CognitiveStore.logout();
    this.user = null;
    this.currentRole = 'participant';
    this.currentView = 'home';
    this.refreshChrome();
    this.renderCurrentView();
    this.showToast('info', t('toast.loggedOut'));
  },

  // ================= TOAST =================
  showToast: function(type, message) {
    var toast = document.getElementById('toastNotification');
    var title = document.getElementById('toastTitle');
    var msg = document.getElementById('toastMessage');
    if (!toast) return;
    title.textContent = t(type === 'success' ? 'toast.success' : (type === 'error' ? 'toast.error' : 'toast.info'));
    msg.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(function() {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  }
};

// close language dropdown on outside click
document.addEventListener('click', function(e) {
  var btn = document.getElementById('langDropdownBtn');
  var menu = document.getElementById('langDropdownMenu');
  if (btn && menu && !btn.contains(e.target) && !menu.contains(e.target)) menu.classList.add('hidden');
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() { App.init(); });
} else {
  App.init();
}
