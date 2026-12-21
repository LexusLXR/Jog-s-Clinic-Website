CREATE TABLE IF NOT EXISTS appointments (
  id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  patient_name   VARCHAR(120) NOT NULL,
  attendant_name VARCHAR(120),
  phone          VARCHAR(10) NOT NULL,
  address        TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  status         VARCHAR(20) NOT NULL DEFAULT 'pending'
                 CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS appointments_created_at_idx
  ON appointments (created_at DESC);