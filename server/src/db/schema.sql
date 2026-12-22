-- CodeMaster PostgreSQL Database Schema

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) UNIQUE NOT NULL,
  password_hash TEXT,
  role VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  auth_provider VARCHAR(30) NOT NULL DEFAULT 'local',
  google_id VARCHAR(190),
  avatar_color VARCHAR(32) NOT NULL DEFAULT '#6366f1',
  bio TEXT NOT NULL DEFAULT '',
  preferred_language VARCHAR(20) NOT NULL DEFAULT 'python',
  skill_level VARCHAR(20) NOT NULL DEFAULT 'beginner',
  daily_goal_minutes INTEGER NOT NULL DEFAULT 30,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_active_date DATE,
  total_learning_minutes INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  used BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(180) NOT NULL,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  subtitle TEXT NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(40) NOT NULL DEFAULT 'code',
  accent_color VARCHAR(32) NOT NULL DEFAULT '#3b82f6',
  estimated_hours INTEGER NOT NULL DEFAULT 25,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS modules (
  id SERIAL PRIMARY KEY,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  slug VARCHAR(120) NOT NULL,
  title VARCHAR(180) NOT NULL,
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  description TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  UNIQUE (course_id, slug)
);

CREATE TABLE IF NOT EXISTS lessons (
  id SERIAL PRIMARY KEY,
  course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL REFERENCES modules(id) ON DELETE CASCADE,
  slug VARCHAR(160) UNIQUE NOT NULL,
  title VARCHAR(200) NOT NULL,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  sort_order INTEGER NOT NULL DEFAULT 1,
  estimated_minutes INTEGER NOT NULL DEFAULT 15,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  introduction TEXT NOT NULL,
  simple_explanation TEXT NOT NULL,
  real_life_analogy TEXT NOT NULL,
  concepts_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  syntax_explanation TEXT NOT NULL,
  line_by_line_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  keywords_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  expected_output TEXT NOT NULL DEFAULT '',
  common_mistakes_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  practical_exercise_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  debugging_exercise_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  revision_notes_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS code_examples (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  code TEXT NOT NULL,
  expected_output TEXT NOT NULL DEFAULT '',
  explanation TEXT NOT NULL DEFAULT '',
  is_primary BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS debugging_questions (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  title VARCHAR(200) NOT NULL,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  bug_category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  buggy_code TEXT NOT NULL,
  expected_output TEXT NOT NULL,
  hints_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  bug_explanation TEXT NOT NULL,
  corrected_code TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 60,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS coding_problems (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  title VARCHAR(200) NOT NULL,
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  constraints_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  examples_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  starter_code_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  supported_languages_json JSONB NOT NULL DEFAULT '["java","python","c"]'::jsonb,
  xp_reward INTEGER NOT NULL DEFAULT 80,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS test_cases (
  id SERIAL PRIMARY KEY,
  debugging_question_id INTEGER REFERENCES debugging_questions(id) ON DELETE CASCADE,
  coding_problem_id INTEGER REFERENCES coding_problems(id) ON DELETE CASCADE,
  input_data TEXT NOT NULL DEFAULT '',
  expected_output TEXT NOT NULL DEFAULT '',
  is_hidden BOOLEAN NOT NULL DEFAULT FALSE,
  explanation TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id SERIAL PRIMARY KEY,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  topic VARCHAR(120) NOT NULL,
  question_type VARCHAR(30) NOT NULL CHECK (question_type IN ('mcq', 'output_prediction', 'find_error', 'fill_blank')),
  prompt TEXT NOT NULL,
  code_snippet TEXT NOT NULL DEFAULT '',
  options_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  correct_answer TEXT NOT NULL,
  explanation TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE SET NULL,
  language VARCHAR(20) NOT NULL,
  topic VARCHAR(120) NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  accuracy INTEGER NOT NULL,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  weak_topics_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  answers_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  practical_completed BOOLEAN NOT NULL DEFAULT FALSE,
  debugging_completed BOOLEAN NOT NULL DEFAULT FALSE,
  bookmarked BOOLEAN NOT NULL DEFAULT FALSE,
  last_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS submissions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  submission_type VARCHAR(20) NOT NULL CHECK (submission_type IN ('challenge', 'debugging', 'playground')),
  problem_id INTEGER REFERENCES coding_problems(id) ON DELETE CASCADE,
  debugging_id INTEGER REFERENCES debugging_questions(id) ON DELETE CASCADE,
  language VARCHAR(20) NOT NULL CHECK (language IN ('java', 'python', 'c')),
  source_code TEXT NOT NULL,
  status VARCHAR(40) NOT NULL,
  passed_tests INTEGER NOT NULL DEFAULT 0,
  total_tests INTEGER NOT NULL DEFAULT 0,
  execution_time_ms INTEGER NOT NULL DEFAULT 0,
  stdout TEXT NOT NULL DEFAULT '',
  stderr TEXT NOT NULL DEFAULT '',
  compile_output TEXT NOT NULL DEFAULT '',
  xp_awarded INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS achievements (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(140) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(40) NOT NULL,
  badge_color VARCHAR(32) NOT NULL,
  xp_bonus INTEGER NOT NULL DEFAULT 50,
  criteria_type VARCHAR(60) NOT NULL,
  criteria_target INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS user_achievements (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  achievement_id INTEGER NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, achievement_id)
);

CREATE TABLE IF NOT EXISTS weekly_challenges (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  metric_type VARCHAR(50) NOT NULL,
  target_count INTEGER NOT NULL,
  xp_bonus INTEGER NOT NULL DEFAULT 150
);

CREATE TABLE IF NOT EXISTS user_weekly_challenges (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  weekly_challenge_id INTEGER NOT NULL REFERENCES weekly_challenges(id) ON DELETE CASCADE,
  progress_count INTEGER NOT NULL DEFAULT 0,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  claimed BOOLEAN NOT NULL DEFAULT FALSE,
  week_key VARCHAR(20) NOT NULL,
  UNIQUE (user_id, weekly_challenge_id, week_key)
);

CREATE TABLE IF NOT EXISTS learning_activity (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_type VARCHAR(40) NOT NULL,
  title VARCHAR(200) NOT NULL,
  language VARCHAR(20),
  xp_earned INTEGER NOT NULL DEFAULT 0,
  minutes_spent INTEGER NOT NULL DEFAULT 5,
  activity_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tutor_messages (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  language VARCHAR(20),
  code_context TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lessons_lang_diff ON lessons(language, difficulty);
CREATE INDEX IF NOT EXISTS idx_submissions_user ON submissions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON user_progress(user_id, last_viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_learning_activity_user_date ON learning_activity(user_id, activity_date DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_lesson ON quiz_questions(lesson_id);
CREATE INDEX IF NOT EXISTS idx_test_cases_debug ON test_cases(debugging_question_id);
CREATE INDEX IF NOT EXISTS idx_test_cases_problem ON test_cases(coding_problem_id);
