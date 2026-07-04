-- TripVista database schema
-- INTENTIONALLY FLAWED: paste this into Speclyn's Analysis > Schema Analysis tab.
-- Expected findings include: plaintext password storage, unencrypted PII/SSN,
-- missing primary key, missing foreign keys, missing indexes, no tenant isolation.

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,          -- plaintext password (finding: should be hashed)
  ssn VARCHAR(11),                          -- unencrypted SSN (finding: PII/HIPAA-adjacent)
  created_at TIMESTAMP
);

CREATE TABLE trips (
  id UUID PRIMARY KEY,
  destination VARCHAR(255),
  country VARCHAR(255),
  days INTEGER,
  price_per_day NUMERIC,
  total_cost NUMERIC,
  status VARCHAR(20)                        -- no CHECK constraint (finding)
);

CREATE TABLE bookings (
  -- no primary key (finding)
  trip_id UUID,                             -- no foreign key to trips (finding)
  user_id UUID,                             -- no foreign key to users (finding)
  traveler VARCHAR(255),
  seats INTEGER,
  confirmed BOOLEAN,
  booked_at TIMESTAMP
  -- no index on trip_id or user_id despite being lookup columns (finding)
);

CREATE TABLE audit_log (
  id SERIAL PRIMARY KEY,
  action TEXT,
  payload TEXT,                             -- raw payload may contain PII (finding)
  created_at TIMESTAMP DEFAULT NOW()
);
