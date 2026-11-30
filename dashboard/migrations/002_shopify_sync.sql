-- Shopify-update: koppeling van varianten/verkoopregels aan Shopify en een log van verwerkte updates.
ALTER TABLE variants ADD COLUMN shopify_variant_id TEXT;
CREATE UNIQUE INDEX variants_shopify_unique ON variants(shopify_variant_id) WHERE shopify_variant_id IS NOT NULL;
ALTER TABLE sale_lines ADD COLUMN shopify_line_id TEXT;

CREATE TABLE shopify_syncs (
  id           INTEGER PRIMARY KEY,
  filename     TEXT NOT NULL,
  sha256       TEXT NOT NULL,
  exported_at  TEXT,
  status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','done','discarded')),
  content      TEXT NOT NULL,
  report       TEXT,
  user_id      INTEGER REFERENCES users(id),
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  applied_at   TEXT
);
CREATE UNIQUE INDEX shopify_syncs_done_unique ON shopify_syncs(sha256) WHERE status = 'done';

-- Shopify-gebeurtenissen die al verwerkt zijn (bijv. terugbetalingen), zodat niets dubbel wordt geboekt.
CREATE TABLE shopify_seen (
  key        TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
