CREATE TABLE mailbox_state (
  singleton INTEGER PRIMARY KEY CHECK (singleton = 1),
  store_id TEXT
);

INSERT INTO mailbox_state (singleton, store_id) VALUES (1, NULL);

CREATE TABLE events (
  event_id TEXT PRIMARY KEY,
  sequence_number INTEGER NOT NULL,
  occurred_at TEXT NOT NULL,
  game TEXT NOT NULL,
  game_id TEXT NOT NULL,
  turn_number INTEGER NOT NULL,
  pick INTEGER NOT NULL CHECK (pick IN (0, 1, 2)),
  relationship TEXT NOT NULL CHECK (relationship IN ('dad', 'mum', 'brother', 'self'))
);

CREATE INDEX events_sequence_idx ON events (sequence_number, event_id);
