-- ============================================================
-- Property Price Predictor – PostgreSQL schema
-- ============================================================

CREATE TABLE IF NOT EXISTS predictions (
    id            SERIAL PRIMARY KEY,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Input features stored as JSON
    input_features JSONB NOT NULL,

    -- Model outputs
    rent_per_m2   NUMERIC(12, 2),
    total_rent    NUMERIC(14, 2),
    sale_per_m2   NUMERIC(14, 2),
    total_sale    NUMERIC(16, 2)
);

-- Index for quick recent-predictions lookup
CREATE INDEX IF NOT EXISTS idx_predictions_created_at
    ON predictions (created_at DESC);
