-- One document per bookshop visit: budget, basket and prices the owner typed in.
CREATE TABLE store_visits (
  id uuid PRIMARY KEY,
  user_id bigint NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  data jsonb NOT NULL,
  started_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX store_visits_owner_started_idx ON store_visits (user_id, started_at DESC);
