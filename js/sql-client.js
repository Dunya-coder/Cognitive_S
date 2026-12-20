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
