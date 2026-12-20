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
