-- ══════════════════════════════════════════════════════════════════════════
-- AI Tools for Work — Full MySQL Schema
-- Run once on a fresh database:
--   mysql -u root -p < 001_init.sql
-- ══════════════════════════════════════════════════════════════════════════

CREATE DATABASE IF NOT EXISTS aitoolswork
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE aitoolswork;

-- ── Posts (SEO articles) ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS posts (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug             VARCHAR(255)  NOT NULL UNIQUE,
  title            VARCHAR(512)  NOT NULL,
  content          LONGTEXT,
  excerpt          TEXT,
  meta_description VARCHAR(160),
  profession       VARCHAR(100),
  category         VARCHAR(100),
  keyword          VARCHAR(512),
  read_time        VARCHAR(20)   DEFAULT '5 min',
  featured         TINYINT(1)    DEFAULT 0,
  status           ENUM('draft','published','archived') DEFAULT 'draft',
  generated_by_ai  TINYINT(1)    DEFAULT 0,
  published_at     DATETIME,
  created_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  updated_at       DATETIME      DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status_date (status, published_at DESC),
  INDEX idx_profession  (profession),
  INDEX idx_slug        (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Tools (affiliate directory) ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tools (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug             VARCHAR(255)  NOT NULL UNIQUE,
  name             VARCHAR(255)  NOT NULL,
  tagline          VARCHAR(512),
  description      TEXT,
  category         VARCHAR(100),
  professions      JSON,
  rating           DECIMAL(3,1)  DEFAULT 0.0,
  affiliate_url    VARCHAR(2048),
  commission_note  VARCHAR(255),
  pricing          VARCHAR(255),
  free_tier        TINYINT(1)    DEFAULT 0,
  status           ENUM('active','inactive') DEFAULT 'active',
  created_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_status   (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Keywords (SEO pipeline) ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS keywords (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  keyword          VARCHAR(512)  NOT NULL,
  volume           INT           DEFAULT 0,
  difficulty       TINYINT       DEFAULT 0,
  priority         TINYINT       DEFAULT 5,
  profession       VARCHAR(100),
  post_id          INT UNSIGNED,
  status           ENUM('pending','in_progress','published') DEFAULT 'pending',
  created_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE SET NULL,
  INDEX idx_status_priority (status, priority DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── YouTube scripts (Modelo B) ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS youtube_scripts (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title            VARCHAR(512)  NOT NULL,
  hook             TEXT,
  script           LONGTEXT,
  description      TEXT,
  tags             JSON,
  duration_min     TINYINT       DEFAULT 10,
  related_post_id  INT UNSIGNED,
  status           ENUM('draft','ready','published') DEFAULT 'draft',
  published_url    VARCHAR(2048),
  created_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (related_post_id) REFERENCES posts(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Newsletter subscribers ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS subscribers (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email            VARCHAR(255)  NOT NULL UNIQUE,
  profession       VARCHAR(100),
  source           VARCHAR(100),
  confirmed        TINYINT(1)    DEFAULT 0,
  created_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── SEO rank history ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS rank_history (
  id               INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  keyword_id       INT UNSIGNED  NOT NULL,
  rank             SMALLINT,
  url              VARCHAR(2048),
  impressions      INT           DEFAULT 0,
  clicks           INT           DEFAULT 0,
  checked_at       DATETIME      DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (keyword_id) REFERENCES keywords(id) ON DELETE CASCADE,
  INDEX idx_kw_date (keyword_id, checked_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ════════════════════════════════════════════════════════════════════════════
-- SEED DATA
-- ════════════════════════════════════════════════════════════════════════════

-- Seed keywords (ordered by priority)
INSERT INTO keywords (keyword, volume, difficulty, priority, profession) VALUES
  ('best AI tools for bookkeepers 2025',        880,  12, 10, 'bookkeepers'),
  ('how to automate client onboarding with AI', 920,  17,  9, 'consultants'),
  ('Zapier alternatives small accounting firms', 620, 14,  9, 'accountants'),
  ('Notion AI vs Coda AI freelance designers',   410,  8,  8, 'designers'),
  ('best AI invoice tools self-employed UK',     540, 10,  8, 'freelancers'),
  ('Make vs Zapier for freelancers 2025',       1100, 16,  8, 'freelancers'),
  ('best AI tools for legal research',           730, 19,  7, 'lawyers'),
  ('AI writing tools for consultants',           680, 13,  7, 'consultants'),
  ('how to automate bookkeeping with AI free',   490,  9,  7, 'bookkeepers'),
  ('best CRM for freelancers AI',                560, 15,  6, 'freelancers');

-- Seed tools
INSERT INTO tools (slug, name, tagline, category, professions, rating, affiliate_url, commission_note, pricing, free_tier) VALUES
  ('notion-ai',  'Notion AI',    'AI-powered workspace for teams',             'Productivity',       '["Consultants","Designers","Freelancers","Agencies"]', 4.8, 'https://notion.so',     '50% first year',    '$10/mo add-on', 1),
  ('zapier',     'Zapier',       'Automate workflows between 6000+ apps',       'Automation',        '["Freelancers","Agencies","Consultants","Accountants"]', 4.6,'https://zapier.com',   '20% recurring',     '$19/mo',        1),
  ('monday',     'Monday.com',   'Project management with AI automation',       'Project Management','["Agencies","Consultants"]',                            4.5, 'https://monday.com',   'Up to $200/referral','$9/seat/mo',   0),
  ('clickup',    'ClickUp',      'Tasks, docs and AI in one app',               'Productivity',      '["Freelancers","Agencies"]',                            4.4, 'https://clickup.com',  '20% recurring',     '$7/mo',         1),
  ('dext',       'Dext',         'Receipt capture and bookkeeping automation',  'Finance',           '["Bookkeepers","Accountants"]',                         4.6, 'https://dext.com',     '20% recurring',     '$25/mo',        0),
  ('make',       'Make',         'Visual automation for complex workflows',     'Automation',        '["Agencies","Freelancers"]',                            4.5, 'https://make.com',     '20% recurring',     '$9/mo',         1),
  ('loom',       'Loom',         'AI async video for teams',                    'Communication',     '["Consultants","Designers","Agencies"]',                4.5, 'https://loom.com',     '15% recurring',     '$12/mo',        1),
  ('airtable',  'Airtable',     'Spreadsheet-database hybrid with AI',         'Productivity',      '["Agencies","Recruiters"]',                             4.3, 'https://airtable.com', '20% first year',    '$10/mo',        1),
  ('claude-ai',  'Claude',       'Advanced AI for writing, analysis and coding','Writing',           '["Consultants","Lawyers","Designers","Freelancers"]',   4.9, 'https://claude.ai',    'N/A',               '$20/mo',        1),
  ('canva',      'Canva AI',     'Design with AI image generation',             'Design',            '["Designers","Freelancers","Agencies"]',                4.6, 'https://canva.com',    '30% first year',    '$13/mo',        1);
