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
