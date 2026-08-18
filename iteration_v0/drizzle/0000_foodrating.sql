PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  slug TEXT PRIMARY KEY,
  brand TEXT NOT NULL,
  name TEXT NOT NULL,
  pack TEXT NOT NULL,
  category TEXT NOT NULL,
  barcode TEXT,
  score REAL NOT NULL,
  score_status TEXT NOT NULL,
  source_status TEXT NOT NULL,
  methodology_version TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS nutrition_facts (
  product_slug TEXT PRIMARY KEY REFERENCES products(slug) ON DELETE CASCADE,
  basis TEXT NOT NULL,
  source_pack TEXT NOT NULL,
  energy_kcal REAL,
  fat_g REAL,
  saturated_fat_g REAL,
  carbs_g REAL,
  sugars_g REAL,
  fibre_g REAL,
  protein_g REAL,
  sodium_mg REAL,
  salt_g REAL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  note TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS external_assessments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_slug TEXT NOT NULL REFERENCES products(slug) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  status TEXT NOT NULL,
  batch TEXT NOT NULL,
  published_at TEXT NOT NULL,
  source_url TEXT NOT NULL,
  note TEXT NOT NULL,
  UNIQUE(product_slug, provider, batch)
);

CREATE TABLE IF NOT EXISTS correction_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_slug TEXT,
  issue_type TEXT NOT NULL,
  note TEXT NOT NULL,
  submitted_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
);

CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_reports_status ON correction_reports(status, submitted_at);
