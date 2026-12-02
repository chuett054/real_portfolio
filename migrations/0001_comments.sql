-- Comments left by visitors on experience and project pages.
CREATE TABLE comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,          -- page the comment belongs to, e.g. 'ironman'
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL, -- milliseconds since epoch
  hidden INTEGER NOT NULL DEFAULT 0 -- set to 1 to hide a comment
);

CREATE INDEX comments_slug_created ON comments (slug, created_at);
