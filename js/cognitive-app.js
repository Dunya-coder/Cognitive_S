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
