-- Klubbrum: rummet identifieras av SHA-256 av den hemliga nyckeln, så att nyckeln aldrig lagras.
CREATE TABLE IF NOT EXISTS rooms (
  room TEXT PRIMARY KEY,
  seq INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS docs (
  room TEXT NOT NULL,
  path TEXT NOT NULL,
  data TEXT,
  deleted INTEGER NOT NULL DEFAULT 0,
  seq INTEGER NOT NULL,
  PRIMARY KEY (room, path)
);
CREATE INDEX IF NOT EXISTS docs_room_seq ON docs (room, seq);
-- Administratör per rum: SHA-256 av adminnyckeln. Krävs för att ändra klubbinfo (sökvägen club).
CREATE TABLE IF NOT EXISTS admins (
  room TEXT PRIMARY KEY,
  admin TEXT NOT NULL
);
