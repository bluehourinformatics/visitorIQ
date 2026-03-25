-- Enable pgvector for 512-d face embeddings
CREATE EXTENSION IF NOT EXISTS vector;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable trigram search for visitor name lookup
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Trigram index on visitor full_name for fast ILIKE search
-- (Created after initial migration via: CREATE INDEX CONCURRENTLY ...)