// ═══════════════════════════════════════════════════════════════
//  Property Price Predictor – Express API
// ═══════════════════════════════════════════════════════════════
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── PostgreSQL pool (gracefully optional) ────────────────────
let pool = null;
let dbAvailable = false;

async function initDb() {
  try {
    pool = new Pool({
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      database: process.env.DB_NAME || "property_predictor",
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
    });
    // Quick connectivity check
    const client = await pool.connect();
    // Auto-create the predictions table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS predictions (
        id             SERIAL PRIMARY KEY,
        created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        input_features JSONB NOT NULL,
        rent_per_m2    NUMERIC(12,2),
        total_rent     NUMERIC(14,2),
        sale_per_m2    NUMERIC(14,2),
        total_sale     NUMERIC(16,2)
      );
    `);
    client.release();
    dbAvailable = true;
    console.log("✅  PostgreSQL connected – predictions will be persisted.");
  } catch (err) {
    console.warn(
      "⚠️  PostgreSQL not available – running without persistence.",
      err.message
    );
    dbAvailable = false;
  }
}

// In-memory fallback when DB is unavailable
const inMemoryPredictions = [];

// ── Helper: run the Python predict script ────────────────────
function runPythonPredict(inputJson) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, "predict.py");
    const py = spawn("python", [scriptPath], {
      cwd: __dirname,
    });

    let stdout = "";
    let stderr = "";

    py.stdout.on("data", (chunk) => (stdout += chunk.toString()));
    py.stderr.on("data", (chunk) => (stderr += chunk.toString()));

    py.on("close", (code) => {
      if (code !== 0) {
        return reject(new Error(stderr || `Python exited with code ${code}`));
      }
      try {
        resolve(JSON.parse(stdout));
      } catch (e) {
        reject(new Error("Failed to parse Python output: " + stdout));
      }
    });

    py.on("error", (err) => reject(err));

    // Send the JSON payload via stdin
    py.stdin.write(JSON.stringify(inputJson));
    py.stdin.end();
  });
}

// ── POST /api/predict ────────────────────────────────────────
app.post("/api/predict", async (req, res) => {
  try {
    const body = req.body;

    // Validate required fields
    const requiredFields = [
      "latitude",
      "longitude",
      "location_name",
      "bedrooms",
      "bathrooms",
      "property_type",
      "condition",
      "near_school",
      "near_hospital",
      "near_market",
      "parking",
      "security_rating",
      "area_m2",
    ];

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null || body[field] === "") {
        return res.status(400).json({ error: `Missing required field: ${field}` });
      }
    }

    // Call Python script
    const result = await runPythonPredict(body);

    if (result.error) {
      return res.status(500).json({ error: result.error });
    }

    // Persist to DB (or in-memory fallback)
    const record = {
      input_features: body,
      ...result,
      created_at: new Date().toISOString(),
    };

    if (dbAvailable) {
      try {
        await pool.query(
          `INSERT INTO predictions
             (input_features, rent_per_m2, total_rent, sale_per_m2, total_sale)
           VALUES ($1, $2, $3, $4, $5)`,
          [
            JSON.stringify(body),
            result.rent_per_m2,
            result.total_rent,
            result.sale_per_m2,
            result.total_sale,
          ]
        );
      } catch (dbErr) {
        console.error("DB insert error:", dbErr.message);
      }
    } else {
      inMemoryPredictions.unshift(record);
      if (inMemoryPredictions.length > 50) inMemoryPredictions.pop();
    }

    return res.json(result);
  } catch (err) {
    console.error("Prediction error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// ── GET /api/predictions ─────────────────────────────────────
app.get("/api/predictions", async (_req, res) => {
  try {
    if (dbAvailable) {
      const { rows } = await pool.query(
        `SELECT * FROM predictions ORDER BY created_at DESC LIMIT 20`
      );
      return res.json(rows);
    }
    return res.json(inMemoryPredictions);
  } catch (err) {
    console.error("Fetch predictions error:", err.message);
    return res.json(inMemoryPredictions);
  }
});

// ── Start ────────────────────────────────────────────────────
initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀  Backend listening on http://localhost:${PORT}`);
  });
});
