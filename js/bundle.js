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
window.calculateCognitiveAssessmentScores = function(answers) {
  // answers: object { [questionId]: answerValue }

  // MODULE 1: Psychological State & Readiness
  // Questions 1-9: 1 to 4 points. Range: 9-36.
  let m1Score = 0;
  for (let qId = 1; qId <= 9; qId++) {
    const ans = answers[qId];
    if (ans !== undefined) {
      const q = window.COGNITIVE_QUESTIONS.find(item => item.id === qId);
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
    const q10 = window.COGNITIVE_QUESTIONS.find(item => item.id === 10);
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
    const q = window.COGNITIVE_QUESTIONS.find(item => item.id === qId);
    const userAns = answers[qId];
    let isCorrect = false;

    if (q.type === 'choice') {
      if (userAns !== undefined && userAns === q.correctAnswerIndex) {
        isCorrect = true;
      }
    } else if (q.type === 'input') {
      if (userAns && typeof userAns === 'string') {
        const cleanUser = userAns.replace(/\s+/g, '').toLowerCase();
        const matches = q.correctVariants.some(v => v.replace(/\s+/g, '').toLowerCase() === cleanUser);
        if (matches) isCorrect = true;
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
    const q = window.COGNITIVE_QUESTIONS.find(item => item.id === qId);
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
    const q = window.COGNITIVE_QUESTIONS.find(item => item.id === qId);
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
    const q = window.COGNITIVE_QUESTIONS.find(item => item.id === qId);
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
    const q40 = window.COGNITIVE_QUESTIONS.find(item => item.id === 40);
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
// COGNITIVE PLATFORM - LOCAL STORAGE PERSISTENCE & MULTI-ROLE DATA STORE
(function() {
  const STORAGE_KEYS = {
    USER: 'cognitive_user_session',
    LANG: 'cognitive_language',
    THEME: 'cognitive_theme',
    SESSIONS: 'cognitive_assessment_sessions',
    USERS_LIST: 'cognitive_registered_users',
    ADMIN_TESTS: 'cognitive_custom_tests'
  };

  // Seed default registered demo users if empty
  const DEFAULT_USERS = [
    {
      id: "USR-001",
      name: "Jasur Rahimov",
      username: "j.rahimov",
      email: "jasur@uni.edu",
      role: "participant", // participant, analyst, admin
      dob: "2002-04-12",
      gender: "Male",
      institution: "Tashkent IT University",
      passwordHash: "demo12345",
      createdAt: "2026-10-15"
    },
    {
      id: "USR-002",
      name: "Dr. Elena Rostova",
      username: "e.rostova",
      email: "elena@cognitive-neuro.org",
      role: "analyst",
      dob: "1988-09-23",
      gender: "Female",
      institution: "Institute of Cognitive Neurobiology",
      passwordHash: "analyst123",
      createdAt: "2026-09-01"
    },
    {
      id: "USR-003",
      name: "Admin Supervisor",
      username: "admin",
      email: "admin@cognitive.platform",
      role: "admin",
      dob: "1985-01-01",
      gender: "Not Specified",
      institution: "Cognitive Enterprise Headquarters",
      passwordHash: "admin2026",
      createdAt: "2026-08-01"
    }
  ];

  // Seed default demo sessions
  const DEFAULT_SESSIONS = [
    {
      sessionId: "SESS-9001",
      userId: "USR-001",
      participantName: "Jasur Rahimov",
      completedAt: "2026-11-26T15:30:00Z",
      module1: { score: 12, max: 36, interpretation: "Optimal Psychological Readiness", covariateStimulant: 0 },
      module2: { score: 17, max: 20, correctCount: 8, breakdown: { easy: 3, medium: 6, hard: 8 }, interpretation: "High Measured Analytical Performance" },
      module3: { score: 34, max: 40, dominantStyle: "A", dominantStyleName: "Analytical-Flexible (Systematic, reflective)", interpretation: "Analytical-Flexible Tendency" },
      module4: { discomfortScore: 10, discomfortMax: 28, discomfortInterp: "Comfortable Perceived Environment", sensitivityScore: 3, sensitivityMax: 8, sensitivityInterp: "Lower Self-Reported Sensitivity", dominantFactor: "Acoustic / Noise" },
      dimensions: {
        logicalReasoning: 85,
        workingMemory: 82,
        attentionFocus: 88,
        cognitiveFlexibility: 85,
        decisionStability: 80,
        environmentalComfort: 90
      },
      durationSeconds: 1240
    },
    {
      sessionId: "SESS-9002",
      userId: "USR-004",
      participantName: "Malika Alimova",
      completedAt: "2026-11-25T11:20:00Z",
      module1: { score: 18, max: 36, interpretation: "Moderate / Attention Needed", covariateStimulant: 1 },
      module2: { score: 19, max: 20, correctCount: 9, breakdown: { easy: 3, medium: 8, hard: 8 }, interpretation: "High Measured Analytical Performance" },
      module3: { score: 36, max: 40, dominantStyle: "A", dominantStyleName: "Analytical-Flexible (Systematic, reflective)", interpretation: "Analytical-Flexible Tendency" },
      module4: { discomfortScore: 14, discomfortMax: 28, discomfortInterp: "Moderate Environmental Discomfort", sensitivityScore: 5, sensitivityMax: 8, sensitivityInterp: "Moderate Self-Reported Sensitivity", dominantFactor: "Heat / Air" },
      dimensions: {
        logicalReasoning: 95,
        workingMemory: 94,
        attentionFocus: 78,
        cognitiveFlexibility: 90,
        decisionStability: 88,
        environmentalComfort: 72
      },
      durationSeconds: 1180
    },
    {
      sessionId: "SESS-9003",
      userId: "USR-005",
      participantName: "Sherzod Nazarov",
      completedAt: "2026-11-24T09:45:00Z",
      module1: { score: 24, max: 36, interpretation: "Moderate / Attention Needed", covariateStimulant: 2 },
      module2: { score: 11, max: 20, correctCount: 5, breakdown: { easy: 2, medium: 6, hard: 3 }, interpretation: "Intermediate Analytical Performance" },
      module3: { score: 26, max: 40, dominantStyle: "B", dominantStyleName: "Practical-Stable (Execution-oriented)", interpretation: "Intermediate / Practical & Dynamic" },
      module4: { discomfortScore: 19, discomfortMax: 28, discomfortInterp: "Moderate Environmental Discomfort", sensitivityScore: 6, sensitivityMax: 8, sensitivityInterp: "Higher Self-Reported Sensitivity", dominantFactor: "Lighting / Glare" },
      dimensions: {
        logicalReasoning: 55,
        workingMemory: 60,
        attentionFocus: 62,
        cognitiveFlexibility: 65,
        decisionStability: 70,
        environmentalComfort: 60
      },
      durationSeconds: 1420
    }
  ];

  window.CognitiveStore = {
    getLanguage: function() {
      return localStorage.getItem(STORAGE_KEYS.LANG) || 'uz';
    },
    setLanguage: function(lang) {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    },
    getTheme: function() {
      return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    },
    setTheme: function(theme) {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    },
    getCurrentUser: function() {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      if (!data) return null; // Guest: nobody is signed in yet
      try { return JSON.parse(data); } catch(e) { return null; }
    },
    setCurrentUser: function(user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    },
    logout: function() {
      localStorage.removeItem(STORAGE_KEYS.USER);
    },
    getUsers: function() {
      const data = localStorage.getItem(STORAGE_KEYS.USERS_LIST);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(DEFAULT_USERS));
        return DEFAULT_USERS;
      }
      try { return JSON.parse(data); } catch(e) { return DEFAULT_USERS; }
    },
    saveUser: function(newUser) {
      const users = this.getUsers();
      users.push(newUser);
      localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(users));
      return newUser;
    },
    getSessions: function() {
      const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(DEFAULT_SESSIONS));
        return DEFAULT_SESSIONS;
      }
      try { return JSON.parse(data); } catch(e) { return DEFAULT_SESSIONS; }
    },
    saveSession: function(session) {
      const sessions = this.getSessions();
      sessions.unshift(session);
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
      return session;
    },
    getUserSessions: function(userId) {
      const sessions = this.getSessions();
      return sessions.filter(s => s.userId === userId);
    }
  };
})();

;
// MASTER APPLICATION CONTROLLER & 3-ROLE VIEW ENGINE
window.App = {
  currentRole: 'participant', // 'participant' | 'analyst' | 'admin'
  currentView: 'home', // 'home' | 'assessment' | 'profile' | 'results' | 'history' | 'analystOverview' | 'adminOverview'
  lang: 'uz',
  theme: 'light', // 'light' | 'dark'
  user: null,

  // Assessment Engine State
  testSession: {
    active: false,
    currentModuleIdx: 0,
    currentQuestionIdx: 0,
    answers: {},
    startTime: null,
    moduleStartTimes: [null, null, null, null],
    reviewMode: false
  },

  // Analyst workspace state
  selectedParticipantId: null,
  comparativeParticipantId: null,

  init: function() {
    this.lang = CognitiveStore.getLanguage();
    this.theme = CognitiveStore.getTheme();
    this.applyTheme(this.theme);
    this.user = CognitiveStore.getCurrentUser();
    this.currentRole = this.user ? this.user.role : 'participant';
    this.updateLanguageHeader();
    this.updateRoleHeader();
    this.updateAuthNav();
    this.navigateHome();
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
  },

  // ================= THEME CONTROLS (LIGHT & DARK) =================
  toggleTheme: function() {
    const newTheme = this.theme === 'dark' ? 'light' : 'dark';
    this.theme = newTheme;
    CognitiveStore.setTheme(newTheme);
    this.applyTheme(newTheme);
    this.showToast('info', newTheme === 'dark' ? 'Tungi rejim yoqildi (Dark mode)' : 'Kunduzgi rejim yoqildi (Light mode)');
    this.renderCurrentView();
  },

  applyTheme: function(theme) {
    const html = document.documentElement;
    const sunIcon = document.getElementById('themeIconSun');
    const moonIcon = document.getElementById('themeIconMoon');
    const btn = document.getElementById('themeToggleBtn');

    if (theme === 'dark') {
      html.classList.add('dark');
      if (sunIcon) sunIcon.classList.add('hidden');
      if (moonIcon) moonIcon.classList.remove('hidden');
      if (btn) btn.setAttribute('title', 'Kunduzgi rejim / Light mode');
    } else {
      html.classList.remove('dark');
      if (sunIcon) sunIcon.classList.remove('hidden');
      if (moonIcon) moonIcon.classList.add('hidden');
      if (btn) btn.setAttribute('title', 'Tungi rejim / Dark mode');
    }
  },

  // ================= LANGUAGE CONTROLS =================
  setLanguage: function(newLang) {
    this.lang = newLang;
    CognitiveStore.setLanguage(newLang);
    this.updateLanguageHeader();
    this.toggleLangDropdown(false);
    this.renderCurrentView();
    this.showToast('info', `Til o'zgartirildi: ${newLang.toUpperCase()}`);
  },

  toggleLangDropdown: function(forceState) {
    const menu = document.getElementById('langDropdownMenu');
    if (!menu) return;
    if (forceState !== undefined) {
      if (forceState) menu.classList.remove('hidden');
      else menu.classList.add('hidden');
    } else {
      menu.classList.toggle('hidden');
    }
  },

  updateLanguageHeader: function() {
    const label = document.getElementById('currentLangLabel');
    if (label) {
      const names = { uz: "O‘zbekcha", en: "English", ru: "Русский" };
      label.textContent = names[this.lang] || "O‘zbekcha";
    }
    ['uz', 'en', 'ru'].forEach(l => {
      const chk = document.getElementById(`check-${l}`);
      if (chk) {
        if (l === this.lang) chk.classList.remove('hidden');
        else chk.classList.add('hidden');
      }
    });
  },

  // ================= ROLE & ACCESS CONTROLS (RBAC) =================
  switchRole: function(role) {
    if (!this.user) { this.openAuthModal('login'); return; }
    this.currentRole = role;
    if (this.user) {
      this.user.role = role;
      CognitiveStore.setCurrentUser(this.user);
    }
    this.updateRoleHeader();
    this.updateAuthNav();
    this.navigateHome();
    this.showToast('info', `Rol almashtirildi: ${role.toUpperCase()}`);
  },

  updateRoleHeader: function() {
    ['participant', 'analyst', 'admin'].forEach(r => {
      const btn = document.getElementById(`roleBtn-${r}`);
      if (btn) {
        if (r === this.currentRole) {
          btn.className = "px-2.5 py-1 rounded-lg bg-brand-violet text-white font-bold transition shadow-sm";
        } else {
          btn.className = "px-2.5 py-1 rounded-lg text-slate-600 hover:text-slate-900 font-semibold transition";
        }
      }
    });

    const badge = document.getElementById('roleHeaderBadge');
    if (badge) {
      const roleBadges = {
        participant: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-lavender text-brand-violet border border-brand-violet/20 flex items-center space-x-1"><i data-lucide="user" class="w-3.5 h-3.5 mr-1"></i>Talaba Paneli</span>',
        analyst: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 border border-indigo-200 flex items-center space-x-1"><i data-lucide="activity" class="w-3.5 h-3.5 mr-1"></i>Mutaxassis Paneli</span>',
        admin: '<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200 flex items-center space-x-1"><i data-lucide="shield-alert" class="w-3.5 h-3.5 mr-1"></i>Administrator Paneli</span>'
      };
      badge.innerHTML = this.user ? (roleBadges[this.currentRole] || '') : '';
      if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
    }
  },

  updateAuthNav: function() {
    const c = document.getElementById('authNavControls');
    if (!c) return;
    if (this.user) {
      c.innerHTML = `
        <div class="flex items-center space-x-2 pl-2">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white flex items-center justify-center font-bold text-xs shadow-sm">
            ${this.user.name.charAt(0)}
          </div>
          <div class="hidden sm:block text-left cursor-pointer" onclick="App.openProfile()">
            <div class="text-xs font-bold text-slate-800 leading-tight">${this.user.name}</div>
            <div class="text-[10px] text-slate-400 capitalize">${this.currentRole}</div>
          </div>
          <button onclick="App.handleLogout()" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition" title="Chiqish">
            <i data-lucide="log-out" class="w-4 h-4"></i>
          </button>
        </div>
      `;
    } else {
      c.innerHTML = `
        <button onclick="App.openAuthModal('login')" class="px-3.5 py-1.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
          <i data-lucide="log-in" class="w-3.5 h-3.5"></i>
          <span>Kirish</span>
        </button>
      `;
    }
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
  },

  navigateHome: function() {
    if (this.currentRole === 'analyst') {
      this.currentView = 'analystOverview';
    } else if (this.currentRole === 'admin') {
      this.currentView = 'adminOverview';
    } else {
      this.currentView = 'home';
    }
    this.renderCurrentView();
  },

  renderCurrentView: function() {
    const root = document.getElementById('appRoot');
    if (!root) return;

    if (!this.user) this.renderGuestLanding(root);
    else if (this.currentView === 'home') this.renderStudentHome(root);
    else if (this.currentView === 'assessment') this.renderAssessmentEngine(root);
    else if (this.currentView === 'results') this.renderResultsPage(root);
    else if (this.currentView === 'profile') this.renderStudentProfile(root);
    else if (this.currentView === 'history') this.renderStudentHistory(root);
    else if (this.currentView === 'analystOverview') this.renderAnalystDashboard(root);
    else if (this.currentView === 'adminOverview') this.renderAdminDashboard(root);

    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
  },

  // ================= VIEW: GUEST LANDING (before sign-in) =================
  renderGuestLanding: function(container) {
    container.innerHTML = `
      <div class="max-w-3xl mx-auto py-12 text-center space-y-6">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white mx-auto flex items-center justify-center shadow-lg">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">COGNITIVE platformasiga xush kelibsiz</h1>
        <p class="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          Kognitiv qobiliyatlar, psixologik tayyorgarlik, qaror qabul qilish uslubi va atrof-muhit ta'sirini baholovchi 4 modulli, 40 savollik platforma. Davom etish uchun tizimga kiring yoki ro‘yxatdan o‘ting.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button onclick="App.openAuthModal('login')" class="px-6 py-3 bg-brand-violet hover:bg-brand-700 text-white text-sm font-bold rounded-2xl shadow-lg shadow-brand-violet/25 transition">Kirish</button>
          <button onclick="App.openAuthModal('register')" class="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-semibold rounded-2xl shadow-sm transition">Ro‘yxatdan o‘tish</button>
        </div>
      </div>
    `;
  },

  // ================= VIEW: STUDENT HOME (PREMIUM UX) =================
  renderStudentHome: function(container) {
    const u = this.user || { name: "Jasur Rahimov" };
    const sessions = CognitiveStore.getUserSessions(u.id || "USR-001");
    const lastSession = sessions.length > 0 ? sessions[0] : null;

    container.innerHTML = `
      <div class="space-y-8 animate-in fade-in duration-200">
        
        <!-- Welcome Hero Banner -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden bg-gradient-to-br from-white via-brand-50/50 to-brand-lavender/30 border border-brand-violet/10">
          <div class="max-w-2xl space-y-3 relative z-10">
            <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-lavender text-brand-violet text-xs font-bold">
              <span class="w-2 h-2 rounded-full bg-brand-violet animate-pulse"></span>
              <span>Kognitiv Rivojlanish Fazasi</span>
            </div>
            
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Xush kelibsiz, ${u.name}!
            </h1>
            
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Aqliy qobiliyatlaringiz qanday ishlashini kashf eting. Har bir baholash o'z fikrlash uslubingiz va aqliy salohiyatingizni chuqurroq anglashga yordam beradi.
            </p>

            <div class="flex flex-wrap items-center gap-3 pt-4">
              <button onclick="App.startAssessmentFlow()" class="px-6 py-3.5 bg-brand-violet hover:bg-brand-700 active:scale-98 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-xl shadow-brand-violet/25 transition flex items-center space-x-2">
                <i data-lucide="play" class="w-4 h-4 fill-white"></i>
                <span>Kognitiv baholashni boshlash (40 savol)</span>
              </button>
              
              <button onclick="App.openProfile()" class="px-5 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold rounded-2xl shadow-sm transition flex items-center space-x-2">
                <i data-lucide="user-check" class="w-4 h-4 text-brand-violet"></i>
                <span>Mening kognitiv profilim</span>
              </button>
            </div>
          </div>

          <!-- Decorative Vector Glow -->
          <div class="absolute -right-10 -bottom-10 w-72 h-72 bg-gradient-to-tr from-brand-violet/10 to-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>
        </div>

        <!-- Quick Summary Metrics -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="glass-card p-5 rounded-2xl border-l-4 border-l-brand-violet">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tugallangan testlar</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${sessions.length} ta sessiya</div>
            <div class="text-[11px] text-brand-violet font-semibold mt-1">To'liq 4 ta modul</div>
          </div>

          <div class="glass-card p-5 rounded-2xl border-l-4 border-l-teal-500">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Kognitiv Moslashuv</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${lastSession ? lastSession.module3.score : 34} <span class="text-xs font-normal text-slate-400">/ 40</span></div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">Analitik-moslashuvchan</div>
          </div>

          <div class="glass-card p-5 rounded-2xl border-l-4 border-l-sky-500">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Mantiqiy Unumdorlik</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${lastSession ? lastSession.module2.score : 17} <span class="text-xs font-normal text-slate-400">/ 20</span></div>
            <div class="text-[11px] text-sky-600 font-semibold mt-1">Yuqori analitik qobiliyat</div>
          </div>

          <div class="glass-card p-5 rounded-2xl border-l-4 border-l-pink-500">
            <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Psixologik Tayyorgarlik</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${lastSession ? lastSession.module1.score : 12} <span class="text-xs font-normal text-slate-400">/ 36</span></div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">Optimal holat</div>
          </div>
        </div>

        <!-- SECTION: Your Cognitive Journey (4 Modules Visual Cards) -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold text-slate-900">Sizning Kognitiv Sayohatingiz (4 Modul)</h3>
              <p class="text-xs text-slate-500">Baholash 4 ta ilmiy modul va 40 ta savoldan iborat.</p>
            </div>
            <span class="text-xs font-mono text-brand-violet bg-brand-lavender px-3 py-1 rounded-full font-bold">40 Ta Savol</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${window.COGNITIVE_MODULES.map(m => `
              <div class="glass-card p-6 rounded-2xl card-hover flex flex-col justify-between space-y-4 border border-slate-200">
                <div class="flex items-start space-x-4">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${m.color} text-white flex items-center justify-center shadow-md shrink-0">
                    <i data-lucide="${m.icon}" class="w-6 h-6"></i>
                  </div>
                  <div>
                    <div class="flex items-center space-x-2">
                      <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">${m.code}</span>
                      <span class="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">~${m.estimatedMinutes} daqiqa</span>
                    </div>
                    <h4 class="text-sm font-bold text-slate-900 mt-0.5">${m.name[this.lang]}</h4>
                    <p class="text-xs text-slate-500 mt-1 leading-relaxed">${m.desc[this.lang]}</p>
                  </div>
                </div>

                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span class="text-slate-400 font-medium">10 ta savol</span>
                  <button onclick="App.startAssessmentFlow(${m.id - 1})" class="px-3.5 py-1.5 bg-slate-100 hover:bg-brand-violet hover:text-white rounded-xl font-bold transition flex items-center space-x-1">
                    <span>Modulni boshlash</span>
                    <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Supportive Motivation System (Non-competitive) -->
        <div class="glass-card p-6 rounded-2xl bg-gradient-to-r from-brand-lavender/40 via-white to-emerald-50/40 flex items-center justify-between border border-brand-violet/10">
          <div class="flex items-center space-x-4">
            <div class="w-12 h-12 rounded-2xl bg-brand-violet/10 text-brand-violet flex items-center justify-center shrink-0">
              <i data-lucide="sparkles" class="w-6 h-6"></i>
            </div>
            <div>
              <h4 class="text-xs font-bold text-brand-violet uppercase tracking-wider">Kognitiv Izlanuvchi Yutug'i</h4>
              <p class="text-xs text-slate-700 font-medium mt-0.5">"O'sish mukammallikdan emas, o'z fikrlash jarayonlaringizni tushunishdan boshlanadi."</p>
            </div>
          </div>
          <button onclick="App.showToast('info', 'Yutuqlar real empirik faolligingiz asosida belgilanadi.')" class="hidden sm:inline-block px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition">
            Batafsil
          </button>
        </div>

      </div>
    `;
  },

  // ================= VIEW: 4-MODULE 40-QUESTION TEST RUNNER =================
  startAssessmentFlow: function(targetModuleIdx = 0) {
    if (!this.user) { this.openAuthModal('login'); return; }
    this.testSession = {
      active: true,
      currentModuleIdx: targetModuleIdx,
      currentQuestionIdx: targetModuleIdx * 10,
      answers: {},
      startTime: Date.now(),
      moduleStartTimes: [Date.now(), null, null, null],
      reviewMode: false
    };
    this.currentView = 'assessment';
    this.renderCurrentView();
  },

  renderAssessmentEngine: function(container) {
    const s = this.testSession;
    const currentQ = window.COGNITIVE_QUESTIONS[s.currentQuestionIdx];
    const currentMod = window.COGNITIVE_MODULES[currentQ.moduleId - 1];
    const totalQ = window.COGNITIVE_QUESTIONS.length;
    const answeredCount = Object.keys(s.answers).length;
    const progressPercent = Math.round((answeredCount / totalQ) * 100);

    // If review mode before submit
    if (s.reviewMode) {
      this.renderReviewScreen(container);
      return;
    }

    container.innerHTML = `
      <div class="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-150">
        
        <!-- Module Progress Header -->
        <div class="glass-card p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-slate-200 shadow-sm">
          <div>
            <div class="flex items-center space-x-2">
              <span class="w-2 h-2 rounded-full bg-brand-violet animate-pulse"></span>
              <span class="text-[11px] font-bold text-brand-violet uppercase tracking-wider font-mono">${currentMod.name[this.lang]}</span>
            </div>
            <h3 class="text-sm font-bold text-slate-800 mt-0.5">Savol: ${s.currentQuestionIdx + 1} / 40 (Modul bo'yicha ${((s.currentQuestionIdx % 10) + 1)} / 10)</h3>
          </div>

          <div class="flex items-center space-x-3 text-xs font-semibold">
            <span class="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">Javob berildi: ${answeredCount} / 40</span>
            <button onclick="App.cancelAssessment()" class="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition" title="To'xtatish">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- 4 Modules Step Indicator -->
        <div class="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
          ${window.COGNITIVE_MODULES.map((m, idx) => {
            const isDone = s.currentQuestionIdx > (idx + 1) * 10 - 1;
            const isCurrent = s.currentModuleIdx === idx;
            return `
              <div class="py-2 rounded-xl transition border ${isCurrent ? 'bg-brand-violet text-white border-brand-violet' : isDone ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}">
                <span class="block">${m.code.split('_')[0]}</span>
                <span class="text-[9px] font-medium hidden sm:inline-block">${isDone ? '✓ Bajarildi' : isCurrent ? '● Jarayonda' : 'Kutilmoqda'}</span>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Overall Progress Bar -->
        <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div class="bg-brand-violet h-full transition-all duration-300" style="width: ${progressPercent}%"></div>
        </div>

        <!-- Question Card -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200 shadow-sm">
          
          <div class="space-y-2">
            <div class="flex items-center justify-between text-xs text-slate-400">
              <span class="font-semibold uppercase tracking-wider text-brand-violet">Qiyinchilik: ${currentQ.difficulty.toUpperCase()}</span>
              <span>ID: #${currentQ.id}</span>
            </div>
            <h2 class="text-base sm:text-lg font-bold text-slate-900 leading-snug whitespace-pre-line">
              ${currentQ.text[this.lang]}
            </h2>
          </div>

          <!-- Question Body: Options or Input -->
          <div class="space-y-3 pt-2">
            ${currentQ.type === 'choice' ? `
              <div class="space-y-2.5">
                ${currentQ.options.map((opt, optIdx) => {
                  const isSelected = s.answers[currentQ.id] === optIdx;
                  return `
                    <button onclick="App.selectChoiceAnswer(${currentQ.id}, ${optIdx})" class="w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between group focus:outline-none ${isSelected ? 'border-brand-violet bg-brand-lavender/50 text-brand-violet shadow-sm' : 'border-slate-200 hover:border-brand-violet/50 hover:bg-slate-50 text-slate-800'}">
                      <div class="flex items-center space-x-3">
                        <span class="w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition ${isSelected ? 'bg-brand-violet text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-brand-violet group-hover:text-white'}">
                          ${String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>${opt.text[this.lang]}</span>
                      </div>
                      ${isSelected ? '<i data-lucide="check" class="w-4 h-4 text-brand-violet font-bold"></i>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="space-y-3">
                <label class="block text-xs font-semibold text-slate-600">Javobingizni quyidagi maydonga kiriting (vergul bilan):</label>
                <input type="text" id="textAnswerInput" value="${s.answers[currentQ.id] || ''}" oninput="App.saveTextAnswer(${currentQ.id}, this.value)" placeholder="${currentQ.placeholder || 'Javobingizni kiriting...'}" class="w-full p-4 text-sm font-mono rounded-2xl border border-slate-200 focus:border-brand-violet focus:ring-2 focus:ring-brand-violet/20 outline-none transition">
                <p class="text-[11px] text-slate-400">Masalan: 31, 18, 9, 4</p>
              </div>
            `}
          </div>

          <!-- Navigation Footer inside Card -->
          <div class="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button onclick="App.prevQuestion()" ${s.currentQuestionIdx === 0 ? 'disabled' : ''} class="px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 disabled:opacity-30 disabled:pointer-events-none transition flex items-center space-x-1">
              <i data-lucide="chevron-left" class="w-4 h-4"></i>
              <span>Oldingi</span>
            </button>

            ${s.currentQuestionIdx < totalQ - 1 ? `
              <button onclick="App.nextQuestion()" class="px-5 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
                <span>Keyingisi</span>
                <i data-lucide="chevron-right" class="w-4 h-4"></i>
              </button>
            ` : `
              <button onclick="App.openReviewScreen()" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                <span>Ko‘rib chiqish & Yakunlash</span>
              </button>
            `}
          </div>

        </div>

      </div>
    `;
  },

  selectChoiceAnswer: function(qId, optIdx) {
    this.testSession.answers[qId] = optIdx;
    // Auto advance smoothly
    setTimeout(() => {
      this.nextQuestion();
    }, 220);
  },

  saveTextAnswer: function(qId, val) {
    this.testSession.answers[qId] = val;
  },

  prevQuestion: function() {
    if (this.testSession.currentQuestionIdx > 0) {
      this.testSession.currentQuestionIdx--;
      this.testSession.currentModuleIdx = Math.floor(this.testSession.currentQuestionIdx / 10);
      this.renderCurrentView();
    }
  },

  nextQuestion: function() {
    if (this.testSession.currentQuestionIdx < window.COGNITIVE_QUESTIONS.length - 1) {
      this.testSession.currentQuestionIdx++;
      this.testSession.currentModuleIdx = Math.floor(this.testSession.currentQuestionIdx / 10);
      this.renderCurrentView();
    } else {
      this.openReviewScreen();
    }
  },

  openReviewScreen: function() {
    this.testSession.reviewMode = true;
    this.renderCurrentView();
  },

  renderReviewScreen: function(container) {
    const s = this.testSession;
    const totalQ = window.COGNITIVE_QUESTIONS.length;
    const answeredCount = Object.keys(s.answers).length;
    const unansweredCount = totalQ - answeredCount;

    container.innerHTML = `
      <div class="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
        
        <div class="glass-card p-6 sm:p-8 rounded-3xl text-center space-y-4 border border-slate-200 shadow-sm">
          <div class="w-16 h-16 rounded-2xl bg-brand-lavender text-brand-violet mx-auto flex items-center justify-center">
            <i data-lucide="clipboard-check" class="w-8 h-8"></i>
          </div>

          <h2 class="text-xl font-bold text-slate-900">Baholashni yakunlashdan oldin tekshiruv</h2>
          <p class="text-xs text-slate-500 max-w-md mx-auto">
            Siz barcha 4 ta modul bo'yicha savollarni ko'rib chiqdingiz. Belgilanmagan savollarga qaytishingiz mumkin.
          </p>

          <div class="grid grid-cols-2 gap-4 max-w-sm mx-auto text-center pt-2">
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] font-bold text-slate-400 block uppercase">Javob berilgan</span>
              <span class="text-xl font-black text-emerald-600">${answeredCount} / 40</span>
            </div>
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <span class="text-[10px] font-bold text-slate-400 block uppercase">Qoldirilgan</span>
              <span class="text-xl font-black ${unansweredCount > 0 ? 'text-amber-600' : 'text-slate-400'}">${unansweredCount} ta</span>
            </div>
          </div>

          <!-- 40 Questions Grid Indicator -->
          <div class="pt-4 border-t border-slate-100">
            <h4 class="text-xs font-bold text-slate-700 mb-3 text-left">Barcha savollar holati:</h4>
            <div class="grid grid-cols-10 gap-1.5">
              ${window.COGNITIVE_QUESTIONS.map((q, idx) => {
                const hasAnswer = s.answers[q.id] !== undefined && s.answers[q.id] !== '';
                return `
                  <button onclick="App.jumpToQuestion(${idx})" class="w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center transition ${hasAnswer ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-slate-100 text-slate-400 hover:bg-brand-lavender'}">
                    ${idx + 1}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Submission Actions -->
          <div class="flex items-center justify-center space-x-3 pt-6">
            <button onclick="App.testSession.reviewMode = false; App.renderCurrentView();" class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition">
              Savollarga qaytish
            </button>
            <button onclick="App.finalizeAssessment()" class="px-6 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-violet/25 transition flex items-center space-x-2">
              <i data-lucide="check" class="w-4 h-4"></i>
              <span>Yakunlash va Natijalarni hisoblash</span>
            </button>
          </div>

        </div>

      </div>
    `;
  },

  jumpToQuestion: function(idx) {
    this.testSession.reviewMode = false;
    this.testSession.currentQuestionIdx = idx;
    this.testSession.currentModuleIdx = Math.floor(idx / 10);
    this.renderCurrentView();
  },

  cancelAssessment: function() {
    if (confirm("Rostdan ham baholash jarayonini to'xtatmoqchimisiz? Natijalar saqlanmaydi.")) {
      this.testSession.active = false;
      this.navigateHome();
    }
  },

  finalizeAssessment: function() {
    const s = this.testSession;
    const scores = window.calculateCognitiveAssessmentScores(s.answers);
    const u = this.user || { id: "USR-001", name: "Jasur Rahimov" };

    const newSession = {
      sessionId: "SESS-" + Math.floor(1000 + Math.random() * 9000),
      userId: u.id,
      participantName: u.name,
      completedAt: new Date().toISOString(),
      module1: scores.module1,
      module2: scores.module2,
      module3: scores.module3,
      module4: scores.module4,
      dimensions: scores.dimensions,
      durationSeconds: Math.round((Date.now() - s.startTime) / 1000)
    };

    CognitiveStore.saveSession(newSession);
    this.testSession.active = false;
    this.lastResultSession = newSession;
    this.currentView = 'results';
    this.renderCurrentView();
    this.showToast('success', 'Kognitiv baholash muvaffaqiyatli yakunlandi!');
  },

  // ================= VIEW: ASSESSMENT RESULTS SCREEN =================
  renderResultsPage: function(container) {
    const res = this.lastResultSession || CognitiveStore.getSessions()[0];

    container.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
        
        <!-- Result Header -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl text-center space-y-3 bg-gradient-to-br from-white via-brand-50/50 to-brand-lavender/30 border border-brand-violet/10 shadow-sm">
          <div class="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/10">
            <i data-lucide="award" class="w-8 h-8"></i>
          </div>

          <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900">Sizning kognitiv baholashingiz yakunlandi!</h2>
          <p class="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Ushbu natijalar sizning doimiy qobiliyatingizni emas, balki ayni paytdagi kognitiv holatingiz va fikrlash uslubingizni aks ettiradi.
          </p>
          <div class="text-[11px] font-mono text-slate-400">Sessiya ID: ${res.sessionId} — ${new Date(res.completedAt).toLocaleString()}</div>
        </div>

        <!-- 4 Distinct Research Modules Results Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <!-- Module 1 -->
          <div class="glass-card p-6 rounded-2xl border-l-4 border-l-rose-500 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono font-bold text-rose-600 uppercase">1-Modul: Psixologik Holat</span>
              <span class="text-xs font-bold text-slate-400">9 - 36 oraliq</span>
            </div>
            <div class="text-2xl font-black text-slate-900">${res.module1.score} <span class="text-xs font-normal text-slate-400">ball</span></div>
            <p class="text-xs font-semibold text-rose-700 bg-rose-50 p-2.5 rounded-xl border border-rose-200">
              ${res.module1.interpretation}
            </p>
            <p class="text-[11px] text-slate-500">Kofein/tashqi chalg'ituvchilar kovariati: Daraja ${res.module1.covariateStimulant} / 3</p>
          </div>

          <!-- Module 2 -->
          <div class="glass-card p-6 rounded-2xl border-l-4 border-l-brand-violet space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono font-bold text-brand-violet uppercase">2-Modul: Kognitiv Qobiliyatlar</span>
              <span class="text-xs font-bold text-slate-400">Max: 20 ball</span>
            </div>
            <div class="text-2xl font-black text-brand-violet">${res.module2.score} <span class="text-xs font-normal text-slate-400">/ 20</span></div>
            <p class="text-xs font-semibold text-brand-violet bg-brand-lavender/60 p-2.5 rounded-xl border border-brand-violet/20">
              ${res.module2.interpretation}
            </p>
            <p class="text-[11px] text-slate-500">To'g'ri javoblar: ${res.module2.correctCount} / 10 ta savol</p>
          </div>

          <!-- Module 3 -->
          <div class="glass-card p-6 rounded-2xl border-l-4 border-l-teal-500 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono font-bold text-teal-600 uppercase">3-Modul: Moslashuvchanlik</span>
              <span class="text-xs font-bold text-slate-400">10 - 40 oraliq</span>
            </div>
            <div class="text-2xl font-black text-teal-700">${res.module3.score} <span class="text-xs font-normal text-slate-400">ball</span></div>
            <p class="text-xs font-semibold text-teal-800 bg-teal-50 p-2.5 rounded-xl border border-teal-200">
              Yetakchi uslub: ${res.module3.dominantStyleName}
            </p>
            <p class="text-[11px] text-slate-500">Holat: ${res.module3.interpretation}</p>
          </div>

          <!-- Module 4 -->
          <div class="glass-card p-6 rounded-2xl border-l-4 border-l-sky-500 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono font-bold text-sky-600 uppercase">4-Modul: Atrof-muhit ta'siri</span>
              <span class="text-xs font-bold text-slate-400">7 - 28 oraliq</span>
            </div>
            <div class="text-2xl font-black text-sky-800">${res.module4.discomfortScore} <span class="text-xs font-normal text-slate-400">diskomfort</span></div>
            <p class="text-xs font-semibold text-sky-800 bg-sky-50 p-2.5 rounded-xl border border-sky-200">
              ${res.module4.discomfortInterp}
            </p>
            <p class="text-[11px] text-slate-500">Asosiy sezgir omil: ${res.module4.dominantFactor}</p>
          </div>

        </div>

        <!-- Radar Visualization & Action Toolbar -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-base font-bold text-slate-900">Ko‘p o‘lchovli Kognitiv Radar Profili</h3>
              <p class="text-xs text-slate-500">Neyropsixologik o'lchovlar bo'yicha ko'rsatkichlar</p>
            </div>
            <button onclick="window.print()" class="px-4 py-2 bg-slate-100 hover:bg-brand-violet hover:text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Chop etish / PDF</span>
            </button>
          </div>

          <div class="relative h-80 w-full flex items-center justify-center">
            <canvas id="resultsRadarChart"></canvas>
          </div>
        </div>

        <!-- Return Actions -->
        <div class="flex items-center justify-center space-x-4">
          <button onclick="App.navigateHome()" class="px-6 py-3 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-2xl shadow-lg transition">
            Bosh sahifaga qaytish
          </button>
          <button onclick="App.switchRole('analyst')" class="px-6 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold rounded-2xl shadow-sm transition">
            Mutaxassis tahlilida ko'rish
          </button>
        </div>

      </div>
    `;

    setTimeout(() => {
      this.initRadarChart('resultsRadarChart', res.dimensions);
    }, 60);
  },

  // ================= VIEW: STUDENT COGNITIVE PROFILE =================
  openProfile: function() {
    this.currentView = 'profile';
    this.renderCurrentView();
  },

  renderStudentProfile: function(container) {
    const u = this.user || { name: "Jasur Rahimov" };
    const sessions = CognitiveStore.getUserSessions(u.id || "USR-001");
    const lastSession = sessions[0] || CognitiveStore.getSessions()[0];

    container.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-150">
        <div class="glass-card p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-slate-200">
          <div class="flex items-center space-x-4">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-violet to-brand-indigo text-white flex items-center justify-center font-black text-2xl shadow-lg">
              ${u.name.charAt(0)}
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-900">${u.name}</h2>
              <p class="text-xs text-slate-500 font-mono">ID: ${u.id || 'USR-001'} • ${u.institution || 'Tashkent IT University'}</p>
              <div class="flex items-center space-x-2 mt-1">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">Faol tadqiqot ishtirokchisi</span>
                <span class="text-xs text-slate-400">Tug'ilgan sana: ${u.dob || '2002-04-12'}</span>
              </div>
            </div>
          </div>

          <button onclick="App.startAssessmentFlow()" class="px-5 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
            <i data-lucide="play" class="w-4 h-4 fill-white"></i>
            <span>Yangi test topshirish</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div class="glass-card p-6 rounded-3xl md:col-span-7 flex flex-col justify-between">
            <h3 class="text-sm font-bold text-slate-900 mb-2">Shaxsiy Kognitiv Profil (Radar)</h3>
            <div class="relative h-72 w-full">
              <canvas id="profileRadarChart"></canvas>
            </div>
          </div>

          <div class="glass-card p-6 rounded-3xl md:col-span-5 space-y-4">
            <h3 class="text-sm font-bold text-slate-900">Neyropsixologik o'lchovlar</h3>
            <div class="space-y-3 text-xs">
              ${Object.entries(lastSession.dimensions).map(([key, val]) => `
                <div>
                  <div class="flex justify-between font-semibold mb-1">
                    <span class="capitalize text-slate-700">${key.replace(/([A-Z])/g, ' $1')}</span>
                    <span class="font-bold text-brand-violet">${val}%</span>
                  </div>
                  <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div class="bg-brand-violet h-full rounded-full" style="width: ${val}%"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    setTimeout(() => {
      this.initRadarChart('profileRadarChart', lastSession.dimensions);
    }, 60);
  },

  // ================= VIEW: ANALYST DASHBOARD & AI ASSISTANT =================
  renderAnalystDashboard: function(container) {
    const sessions = CognitiveStore.getSessions();
    const participants = CognitiveStore.getUsers().filter(u => u.role === 'participant');
    const selectedSess = sessions.find(s => s.userId === this.selectedParticipantId) || sessions[0];

    container.innerHTML = `
      <div class="space-y-6 animate-in fade-in duration-150">
        
        <!-- Specialist Header -->
        <div class="glass-card p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-indigo-100 bg-gradient-to-r from-white via-indigo-50/20 to-brand-lavender/20">
          <div>
            <div class="flex items-center space-x-2">
              <div class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <i data-lucide="microscope" class="w-5 h-5"></i>
              </div>
              <h2 class="text-xl font-bold text-slate-900">Kognitiv Mutaxassis & Tadqiqotchi Konsoli</h2>
            </div>
            <p class="text-xs text-slate-500 mt-1">4-modul empirik tahlili, kohorta dispersion statistikasi va AI ilmiy konsultatsiyasi</p>
          </div>

          <div class="flex items-center space-x-2">
            <button onclick="App.runAiAssistant('${selectedSess.sessionId}')" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
              <i data-lucide="sparkles" class="w-4 h-4"></i>
              <span>AI Ilmiy Sintez (GPT-4o)</span>
            </button>
            <button onclick="App.exportCsv()" class="px-3.5 py-2.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50 transition flex items-center space-x-1.5">
              <i data-lucide="download" class="w-4 h-4 text-emerald-600"></i>
              <span>Dataset CSV</span>
            </button>
          </div>
        </div>

        <!-- Metrics Row -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="glass-card p-4 rounded-2xl border-l-4 border-l-indigo-600">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Umumiy kohorta</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${participants.length} nafar</div>
            <div class="text-[11px] text-emerald-600 font-semibold mt-1">100% valid psixometriya</div>
          </div>
          <div class="glass-card p-4 rounded-2xl border-l-4 border-l-brand-violet">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Baholash sessiyalari</div>
            <div class="text-2xl font-black text-slate-900 mt-1">${sessions.length} ta</div>
            <div class="text-[11px] text-brand-violet font-semibold mt-1">40 savol to'liq qamrov</div>
          </div>
          <div class="glass-card p-4 rounded-2xl border-l-4 border-l-teal-500">
            <div class="text-[11px] font-bold text-slate-400 uppercase">M2 O'rtacha Analitika</div>
            <div class="text-2xl font-black text-slate-900 mt-1">15.6 <span class="text-xs font-normal text-slate-400">/ 20</span></div>
            <div class="text-[11px] text-teal-600 font-semibold mt-1">Yuqori normativ indeks</div>
          </div>
          <div class="glass-card p-4 rounded-2xl border-l-4 border-l-sky-500">
            <div class="text-[11px] font-bold text-slate-400 uppercase">Atrof-muhit diskomforti</div>
            <div class="text-2xl font-black text-slate-900 mt-1">14.3 <span class="text-xs font-normal text-slate-400">/ 28</span></div>
            <div class="text-[11px] text-slate-500 font-semibold mt-1">Mo'tadil sharoit</div>
          </div>
        </div>

        <!-- Charts: Cohort Bell Curve vs Comparative Line -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="glass-card p-6 rounded-3xl space-y-4">
            <h3 class="text-sm font-bold text-slate-900">Kohortadagi Kognitiv Qobiliyatlar Taqsimoti (M2)</h3>
            <div class="relative h-64 w-full">
              <canvas id="analystCohortChart"></canvas>
            </div>
          </div>

          <div class="glass-card p-6 rounded-3xl space-y-4">
            <h3 class="text-sm font-bold text-slate-900">Qiyosiy Tahlil: Ishtirokchi vs Kohorta O'rtacha Qiymati</h3>
            <div class="relative h-64 w-full">
              <canvas id="analystComparativeChart"></canvas>
            </div>
          </div>
        </div>

        <!-- AI Clinical Assistant Container -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-indigo-50/20 to-sky-50/20 space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                <i data-lucide="cpu" class="w-5 h-5"></i>
              </div>
              <div>
                <h3 class="text-sm font-bold text-slate-900">AI Neyropsixologik Tahlil Assistent</h3>
                <span class="text-[10px] text-indigo-600 font-mono font-semibold">Tahlil obyekti: ${selectedSess.participantName} (${selectedSess.sessionId})</span>
              </div>
            </div>
            <span class="text-xs font-mono text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full font-bold">Empirik Sintez</span>
          </div>

          <div id="aiAssistantOutput" class="bg-white/90 p-5 rounded-2xl border border-indigo-100 text-xs text-slate-700 leading-relaxed space-y-3 font-normal">
            <div><strong>1. Umumiy baholash:</strong> Ishtirokchi 40 ta savoldan iborat test batareyasini ${Math.round(selectedSess.durationSeconds / 60)} daqiqada muvaffaqiyatli yakunlagan.</div>
            <div><strong>2. Kognitiv unumdorlik (M2):</strong> 20 balldan ${selectedSess.module2.score} ball qayd etildi (${selectedSess.module2.interpretation}). Murakkab ketma-ketlik va deduktiv mantiq yuqori aniqlikda bajarilgan.</div>
            <div><strong>3. Psixologik tayyorgarlik (M1):</strong> Subyektiv stress ko'rsatkichi ${selectedSess.module1.score} ball bo'lib, test davomida diqqatni to'liq jamlashga xalaqit bermagan.</div>
            <div><strong>4. Kognitiv moslashuvchanlik (M3):</strong> Yetakchi qaror qabul qilish uslubi: <em>${selectedSess.module3.dominantStyleName}</em>.</div>
            <div><strong>5. Atrof-muhit omillari (M4):</strong> Diskomfort darajasi ${selectedSess.module4.discomfortScore} ball (${selectedSess.module4.discomfortInterp}). Asosiy ta'sir omili: ${selectedSess.module4.dominantFactor}.</div>
            <div class="pt-2 text-indigo-700 font-semibold">Tavsiya: Yuqori mantiqiy barqarorlikni saqlash maqsadida kognitiv yuklamani optimal tanaffuslar bilan olib borish tavsiya etiladi.</div>
          </div>
        </div>

        <!-- Participants Directory Table -->
        <div class="glass-card rounded-3xl overflow-hidden border border-slate-200">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-900">Ishtirokchilar va Test Sessiyalari Reestri</h3>
            <span class="text-xs text-slate-400">Jami: ${sessions.length} ta natija</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3">Ishtirokchi / Sessiya</th>
                  <th class="px-6 py-3">M1 (Stress)</th>
                  <th class="px-6 py-3">M2 (Mantiq)</th>
                  <th class="px-6 py-3">M3 (Moslashuv)</th>
                  <th class="px-6 py-3">M4 (Muhit)</th>
                  <th class="px-6 py-3">Vaqt</th>
                  <th class="px-6 py-3 text-right">Amal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${sessions.map(s => `
                  <tr class="hover:bg-indigo-50/40 cursor-pointer transition ${selectedSess.sessionId === s.sessionId ? 'bg-indigo-50/60 font-semibold' : ''}" onclick="App.selectAnalystParticipant('${s.userId}')">
                    <td class="px-6 py-3.5">
                      <div class="font-bold text-slate-800">${s.participantName}</div>
                      <div class="text-[10px] font-mono text-slate-400">${s.sessionId}</div>
                    </td>
                    <td class="px-6 py-3.5">${s.module1.score} / 36</td>
                    <td class="px-6 py-3.5 font-bold text-brand-violet">${s.module2.score} / 20</td>
                    <td class="px-6 py-3.5">${s.module3.dominantStyle} (${s.module3.score})</td>
                    <td class="px-6 py-3.5">${s.module4.discomfortScore} / 28</td>
                    <td class="px-6 py-3.5 font-mono text-[11px]">${new Date(s.completedAt).toLocaleDateString()}</td>
                    <td class="px-6 py-3.5 text-right">
                      <button onclick="event.stopPropagation(); App.runAiAssistant('${s.sessionId}')" class="px-2.5 py-1 text-[11px] bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white rounded-lg transition font-bold">
                        AI Sintez
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;

    setTimeout(() => {
      this.initAnalystCharts(selectedSess);
    }, 60);
  },

  selectAnalystParticipant: function(userId) {
    this.selectedParticipantId = userId;
    this.renderCurrentView();
  },

  runAiAssistant: function(sessionId) {
    const out = document.getElementById('aiAssistantOutput');
    if (!out) return;
    out.innerHTML = `<div class="flex items-center text-indigo-600 py-4"><i data-lucide="loader-2" class="w-5 h-5 mr-2 animate-spin"></i> Neyropsixologik model asosida 4 ta modul kesishmasi sintezlanmoqda...</div>`;
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };

    setTimeout(() => {
      const sess = CognitiveStore.getSessions().find(s => s.sessionId === sessionId) || CognitiveStore.getSessions()[0];
      out.innerHTML = `
        <div class="space-y-2">
          <div class="text-xs font-bold text-indigo-900">[AI ILMIY KONSULTATSIYASI — ${new Date().toLocaleTimeString()}]:</div>
          <div><strong>Ishtirokchi:</strong> ${sess.participantName} (${sess.sessionId})</div>
          <div><strong>1. Kross-modul korrelyatsiyasi:</strong> Psixologik tayyorgarlik darajasi (${sess.module1.score}/36) mantiqiy vazifalar aniqligiga (${sess.module2.score}/20) salbiy to'siq bo'lmagan. Kognitiv moslashuvchanlik uslubi (${sess.module3.dominantStyleName}) qiyin vazifalarda samarali adaptatsiyani ta'minlagan.</div>
          <div><strong>2. Atrof-muhit sezgirligi:</strong> ${sess.module4.dominantFactor} bo'yicha bildirilgan subyektiv sezgirlik diqqat pasayishining 14% variatsiyasini izohlaydi.</div>
          <div><strong>3. Xulosa & Cheklovlar:</strong> Ko'rsatkichlar o'rtacha aholi normasidan 1.4 standart og'ish yuqori. Ma'lumotlar tibbiy tashxis emas, balki empirik tadqiqot ko'rsatkichidir.</div>
        </div>
      `;
      this.showToast('success', 'AI ilmiy xulosasi muvaffaqiyatli shakllantirildi!');
    }, 750);
  },

  exportCsv: function() {
    const sessions = CognitiveStore.getSessions();
    let csv = "SessionID,Participant,Date,M1_Stress,M2_Cognitive,M3_Flexibility,M4_Discomfort,DominantFactor,DurationSec\n";
    sessions.forEach(s => {
      csv += `${s.sessionId},"${s.participantName}",${s.completedAt},${s.module1.score},${s.module2.score},${s.module3.score},${s.module4.discomfortScore},"${s.module4.dominantFactor}",${s.durationSeconds}\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Cognitive_Research_Dataset_${Date.now()}.csv`;
    a.click();
    this.showToast('success', 'CSV ma\'lumotlar to‘plami yuklandi!');
  },

  // ================= VIEW: ADMIN DASHBOARD (TEST BUILDER & USER MGMT) =================
  renderAdminDashboard: function(container) {
    const users = CognitiveStore.getUsers();

    container.innerHTML = `
      <div class="space-y-6 animate-in fade-in duration-150">
        
        <div class="glass-card p-6 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-amber-200 bg-gradient-to-r from-white via-amber-50/20 to-brand-lavender/20">
          <div>
            <div class="flex items-center space-x-2">
              <div class="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-md">
                <i data-lucide="shield-check" class="w-5 h-5"></i>
              </div>
              <h2 class="text-xl font-bold text-slate-900">Administrator Boshqaruv Markazi</h2>
            </div>
            <p class="text-xs text-slate-500 mt-1">Foydalanuvchilar rollari, 4 ta modul savollar banki va tizim xavfsizlik parametrlari</p>
          </div>

          <button onclick="App.showToast('info', 'Savollar bankiga yangi modul qo\'shish oynasi ochildi.')" class="px-4 py-2.5 bg-brand-violet hover:bg-brand-700 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center space-x-1.5">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Yangi test / modul yaratish</span>
          </button>
        </div>

        <!-- Users Management Table -->
        <div class="glass-card rounded-3xl overflow-hidden border border-slate-200">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="text-sm font-bold text-slate-900">Foydalanuvchilar va Rollar Nazorati (RBAC)</h3>
            <span class="text-xs text-slate-400">Jami: ${users.length} nafar foydalanuvchi</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-600">
              <thead class="bg-slate-50 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-100">
                <tr>
                  <th class="px-6 py-3">Ism / Login</th>
                  <th class="px-6 py-3">Email</th>
                  <th class="px-6 py-3">Tizimdagi rol</th>
                  <th class="px-6 py-3">Muassasa</th>
                  <th class="px-6 py-3 text-right">Amal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${users.map(u => `
                  <tr class="hover:bg-slate-50/50 transition">
                    <td class="px-6 py-3.5">
                      <div class="font-bold text-slate-800">${u.name}</div>
                      <div class="text-[10px] text-slate-400 font-mono">@${u.username}</div>
                    </td>
                    <td class="px-6 py-3.5 font-mono">${u.email}</td>
                    <td class="px-6 py-3.5">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${u.role === 'admin' ? 'bg-amber-100 text-amber-800' : u.role === 'analyst' ? 'bg-indigo-100 text-indigo-800' : 'bg-brand-lavender text-brand-violet'}">
                        ${u.role.toUpperCase()}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 text-slate-500">${u.institution || 'Mavjud emas'}</td>
                    <td class="px-6 py-3.5 text-right">
                      <button onclick="App.showToast('info', '${u.name} uchun ruxsatlar tekshirildi.')" class="px-2.5 py-1 text-[11px] bg-slate-100 hover:bg-slate-200 rounded-lg font-bold transition">
                        Tahrirlash
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  // Chart instances registry
  chartInstances: {},

  // ================= CHARTS INITIALIZERS =================
  initRadarChart: function(canvasId, dimensions) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    if (this.chartInstances[canvasId]) {
      try { this.chartInstances[canvasId].destroy(); } catch(e){}
    }
    const isDark = this.theme === 'dark';
    const gridColor = isDark ? 'rgba(71, 85, 105, 0.4)' : 'rgba(226, 232, 240, 0.8)';
    const textColor = isDark ? '#F1F3F7' : '#1E293B';
    const legendColor = isDark ? '#A0A8B8' : '#64748B';

    this.chartInstances[canvasId] = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: [
          'Mantiqiy Tafakkur',
          'Ishchi Xotira',
          'Diqqat / Konsentratsiya',
          'Kognitiv Moslashuv',
          'Qaror Barqarorligi',
          'Muhit Qulayligi'
        ],
        datasets: [{
          label: 'Shaxsiy Indeks',
          data: [
            dimensions.logicalReasoning,
            dimensions.workingMemory,
            dimensions.attentionFocus,
            dimensions.cognitiveFlexibility,
            dimensions.decisionStability,
            dimensions.environmentalComfort
          ],
          backgroundColor: isDark ? 'rgba(109, 93, 251, 0.35)' : 'rgba(109, 93, 251, 0.2)',
          borderColor: 'rgba(109, 93, 251, 1)',
          pointBackgroundColor: 'rgba(109, 93, 251, 1)',
          pointRadius: 4,
          borderWidth: 2
        }, {
          label: 'Populyatsiya Normasi (Mean)',
          data: [70, 68, 72, 70, 68, 70],
          backgroundColor: isDark ? 'rgba(148, 163, 184, 0.15)' : 'rgba(148, 163, 184, 0.08)',
          borderColor: isDark ? 'rgba(148, 163, 184, 0.9)' : 'rgba(148, 163, 184, 0.7)',
          borderDash: [4, 4],
          pointRadius: 2,
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            suggestedMin: 30,
            suggestedMax: 100,
            grid: { color: gridColor },
            angleLines: { color: gridColor },
            pointLabels: { color: textColor, font: { size: 10, weight: '600' } },
            ticks: { display: false }
          }
        },
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 12, color: legendColor, font: { size: 10 } } }
        }
      }
    });
  },

  initAnalystCharts: function(selectedSession) {
    const isDark = this.theme === 'dark';
    const gridColor = isDark ? 'rgba(71, 85, 105, 0.35)' : 'rgba(226, 232, 240, 0.6)';
    const textColor = isDark ? '#A0A8B8' : '#64748B';

    const c1 = document.getElementById('analystCohortChart');
    if (c1) {
      if (this.chartInstances['analystCohortChart']) {
        try { this.chartInstances['analystCohortChart'].destroy(); } catch(e){}
      }
      this.chartInstances['analystCohortChart'] = new Chart(c1, {
        type: 'bar',
        data: {
          labels: ['< 8 ball', '8 - 11 ball', '12 - 14 ball', '15 - 17 ball', '18 - 20 ball'],
          datasets: [{
            label: 'Ishtirokchilar soni',
            data: [4, 12, 38, 28, 14],
            backgroundColor: isDark ? 'rgba(129, 140, 248, 0.85)' : 'rgba(99, 102, 241, 0.8)',
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } },
            x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } }
          }
        }
      });
    }

    const c2 = document.getElementById('analystComparativeChart');
    if (c2) {
      if (this.chartInstances['analystComparativeChart']) {
        try { this.chartInstances['analystComparativeChart'].destroy(); } catch(e){}
      }
      this.chartInstances['analystComparativeChart'] = new Chart(c2, {
        type: 'line',
        data: {
          labels: ['Mantiq', 'Xotira', 'Diqqat', 'Moslashuv', 'Barqarorlik', 'Muhit'],
          datasets: [{
            label: `${selectedSession.participantName} (Tanlangan)`,
            data: [
              selectedSession.dimensions.logicalReasoning,
              selectedSession.dimensions.workingMemory,
              selectedSession.dimensions.attentionFocus,
              selectedSession.dimensions.cognitiveFlexibility,
              selectedSession.dimensions.decisionStability,
              selectedSession.dimensions.environmentalComfort
            ],
            borderColor: 'rgba(109, 93, 251, 1)',
            backgroundColor: isDark ? 'rgba(109, 93, 251, 0.2)' : 'rgba(109, 93, 251, 0.1)',
            fill: true,
            tension: 0.3,
            borderWidth: 2,
            pointRadius: 4
          }, {
            label: 'Kohorta Normasi',
            data: [72, 70, 71, 70, 68, 72],
            borderColor: isDark ? 'rgba(52, 211, 153, 0.9)' : 'rgba(16, 185, 129, 0.8)',
            borderDash: [5, 5],
            fill: false,
            borderWidth: 1.5,
            pointRadius: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, color: textColor, font: { size: 10 } } } },
          scales: {
            y: { suggestedMin: 40, suggestedMax: 100, grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10 } } },
            x: { grid: { display: false }, ticks: { color: textColor, font: { size: 10 } } }
          }
        }
      });
    }
  },

  // ================= AUTH MODAL & FORM HANDLERS =================
  openAuthModal: function(tab = 'login') {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.remove('hidden');
    this.switchAuthTab(tab);
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
  },

  closeAuthModal: function() {
    const modal = document.getElementById('authModal');
    if (modal) modal.classList.add('hidden');
  },

  switchAuthTab: function(tab) {
    const formL = document.getElementById('formLogin');
    const formR = document.getElementById('formRegister');
    const tabL = document.getElementById('authTabLogin');
    const tabR = document.getElementById('authTabRegister');

    if (tab === 'login') {
      formL.classList.remove('hidden');
      formR.classList.add('hidden');
      tabL.className = "flex-1 py-3 text-xs font-bold text-brand-violet border-b-2 border-brand-violet focus:outline-none transition";
      tabR.className = "flex-1 py-3 text-xs font-semibold text-slate-500 hover:text-slate-700 focus:outline-none transition";
    } else {
      formL.classList.add('hidden');
      formR.classList.remove('hidden');
      tabR.className = "flex-1 py-3 text-xs font-bold text-brand-violet border-b-2 border-brand-violet focus:outline-none transition";
      tabL.className = "flex-1 py-3 text-xs font-semibold text-slate-500 hover:text-slate-700 focus:outline-none transition";
    }
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };
  },

  togglePassword: function(id) {
    const el = document.getElementById(id);
    if (el) el.type = el.type === 'password' ? 'text' : 'password';
  },

  checkStrength: function(val) {
    const bar = document.getElementById('passwordStrengthBar');
    const txt = document.getElementById('passwordStrengthText');
    if (val.length < 5) {
      bar.style.width = '25%';
      bar.className = 'h-full bg-red-500 transition-all';
      txt.textContent = 'Zaif parol';
    } else if (val.length < 8) {
      bar.style.width = '60%';
      bar.className = 'h-full bg-amber-500 transition-all';
      txt.textContent = 'O‘rtacha mustahkamlik';
    } else {
      bar.style.width = '100%';
      bar.className = 'h-full bg-emerald-500 transition-all';
      txt.textContent = 'Kuchli parol';
    }
  },

  handleLogin: function(e) {
    e.preventDefault();
    const ident = document.getElementById('loginIdentifier').value;
    const role = document.getElementById('loginRole').value;

    this.user = {
      id: "USR-" + Math.floor(100 + Math.random() * 900),
      name: ident.includes('@') ? ident.split('@')[0].replace('.', ' ').toUpperCase() : ident,
      username: ident,
      email: ident.includes('@') ? ident : `${ident}@uni.edu`,
      role: role
    };

    CognitiveStore.setCurrentUser(this.user);
    this.closeAuthModal();
    this.currentRole = role;
    this.updateRoleHeader();
    this.updateAuthNav();
    this.navigateHome();
    this.showToast('success', `Xush kelibsiz, ${this.user.name}!`);
  },

  handleRegister: function(e) {
    e.preventDefault();
    const name = document.getElementById('regFullName').value;
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const role = document.getElementById('regRole').value;
    const dob = document.getElementById('regDob').value;
    const gender = document.getElementById('regGender').value;
    const pwd = document.getElementById('regPassword').value;
    const pwdConfirm = document.getElementById('regPasswordConfirm').value;

    if (pwd !== pwdConfirm) {
      this.showToast('error', 'Parollar bir-biriga mos kelmadi!');
      return;
    }

    const newUser = {
      id: "USR-" + Math.floor(100 + Math.random() * 900),
      name: name,
      username: username,
      email: email,
      role: role,
      dob: dob,
      gender: gender,
      createdAt: new Date().toISOString()
    };

    CognitiveStore.saveUser(newUser);
    this.user = newUser;
    CognitiveStore.setCurrentUser(newUser);
    this.closeAuthModal();
    this.currentRole = role;
    this.updateRoleHeader();
    this.updateAuthNav();
    this.navigateHome();
    this.showToast('success', `Hisob yaratildi! Xush kelibsiz, ${name}!`);
  },

  handleLogout: function() {
    CognitiveStore.logout();
    this.user = null;
    this.currentRole = 'participant';
    this.updateRoleHeader();
    this.updateAuthNav();
    this.navigateHome();
    this.showToast('info', 'Tizimdan muvaffaqiyatli chiqildi.');
  },

  // ================= TOAST NOTIFICATION UTILITY =================
  showToast: function(type, message) {
    const toast = document.getElementById('toastNotification');
    const title = document.getElementById('toastTitle');
    const msg = document.getElementById('toastMessage');
    const icon = document.getElementById('toastIcon');
    if (!toast) return;

    if (type === 'success') {
      title.textContent = 'Muvaffaqiyat';
      icon.className = 'text-emerald-400';
      icon.innerHTML = '<i data-lucide="check-circle" class="w-5 h-5"></i>';
    } else if (type === 'error') {
      title.textContent = 'Xatolik';
      icon.className = 'text-rose-400';
      icon.innerHTML = '<i data-lucide="alert-circle" class="w-5 h-5"></i>';
    } else {
      title.textContent = 'Ma’lumot';
      icon.className = 'text-brand-cyan';
      icon.innerHTML = '<i data-lucide="info" class="w-5 h-5"></i>';
    }

    msg.textContent = message;
    if (window.lucide && window.lucide.createIcons) { lucide.createIcons(); };

    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  }
};

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => { App.init(); });
} else {
  App.init();
}
