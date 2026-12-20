-- COGNITIVE PLATFORM — REAL SQL DATABASE SCHEMA
-- Compatible with PostgreSQL / Supabase (primary) and easily adaptable to MS SQL Server / MySQL.
-- Run this script once in your Supabase SQL Editor (or PostgreSQL database).

CREATE TABLE IF NOT EXISTS cognitive_users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  username TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'participant' CHECK (role IN ('participant', 'analyst', 'admin')),
  level TEXT NOT NULL DEFAULT 'grade5',
  dob TEXT,
  gender TEXT,
  institution TEXT,
  password_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cognitive_sessions (
  session_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES cognitive_users(id) ON DELETE CASCADE,
  participant_name TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'adult',
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  duration_seconds INTEGER NOT NULL DEFAULT 0,

  -- Module 1: Psychological State & Readiness
  m1_score INTEGER NOT NULL,
  m1_interpretation TEXT,
  m1_covariate INTEGER NOT NULL DEFAULT 0,

  -- Module 2: Cognitive Abilities
  m2_score INTEGER NOT NULL,
  m2_correct_count INTEGER NOT NULL,
  m2_interpretation TEXT,

  -- Module 3: Cognitive Flexibility & Decision-Making
  m3_score INTEGER NOT NULL,
  m3_dominant_style TEXT,
  m3_interpretation TEXT,

  -- Module 4: Classroom Microclimate & Sensitivity
  m4_discomfort_score INTEGER NOT NULL,
  m4_discomfort_interp TEXT,
  m4_sensitivity_score INTEGER NOT NULL,
  m4_sensitivity_interp TEXT,
  m4_dominant_factor TEXT,

  -- Detailed JSON payloads (6 radar dimensions, aggregated camera metrics, and all 40 answers)
  dimensions JSONB NOT NULL,
  camera JSONB,
  answers JSONB,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cognitive_sessions_user_id ON cognitive_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_cognitive_sessions_completed_at ON cognitive_sessions(completed_at DESC);

-- Enable Row Level Security (Supabase)
ALTER TABLE cognitive_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE cognitive_sessions ENABLE ROW LEVEL SECURITY;

-- Research pilot policies (allow browser anon key to register, sign in, and read/write sessions).
-- For stricter production auth, switch to Supabase Auth JWT policies.
DROP POLICY IF EXISTS "allow_anon_users_all" ON cognitive_users;
CREATE POLICY "allow_anon_users_all" ON cognitive_users FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "allow_anon_sessions_all" ON cognitive_sessions;
CREATE POLICY "allow_anon_sessions_all" ON cognitive_sessions FOR ALL USING (true) WITH CHECK (true);
