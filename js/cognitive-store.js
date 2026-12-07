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
    // insert or update a user (matched by id) in the registered users list
    updateUser: function(user) {
      const users = this.getUsers();
      const i = users.findIndex(u => u.id === user.id);
      const clean = Object.assign({}, user);
      if (i >= 0) users[i] = Object.assign({}, users[i], clean); else users.push(clean);
      localStorage.setItem(STORAGE_KEYS.USERS_LIST, JSON.stringify(users));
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
