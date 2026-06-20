#!/usr/bin/env python3
"""
predict.py – Loads rent & sale Random Forest models and returns predictions.

Reads JSON from stdin, constructs the 12-feature DataFrame in the exact
order the models expect, predicts price-per-m², multiplies by area_m2,
and prints a JSON result to stdout.
"""

import sys
import json
import os
import numpy as np
import pandas as pd
from joblib import load

# ── Paths to saved models (relative to this script) ──────────────────────
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
RENT_MODEL_PATH = os.path.join(SCRIPT_DIR, "models", "rent_model_no_distance.pkl")
SALE_MODEL_PATH = os.path.join(SCRIPT_DIR, "models", "sale_model_no_distance.pkl")

# ── Feature order expected by the model ──────────────────────────────────
FEATURE_COLS = [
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
]


def main():
    try:
        raw = sys.stdin.read()
        data = json.loads(raw)

        # Build a single-row DataFrame with the exact column order
        row = {col: data[col] for col in FEATURE_COLS}
        df = pd.DataFrame([row], columns=FEATURE_COLS)

        area_m2 = float(data["area_m2"])

        # Load models
        rent_model = load(RENT_MODEL_PATH)
        sale_model = load(SALE_MODEL_PATH)

        # Predict price per m²
        rent_per_m2 = float(rent_model.predict(df)[0])
        sale_per_m2 = float(sale_model.predict(df)[0])

        result = {
            "rent_per_m2": round(rent_per_m2, 2),
            "total_rent": round(rent_per_m2 * area_m2, 2),
            "sale_per_m2": round(sale_per_m2, 2),
            "total_sale": round(sale_per_m2 * area_m2, 2),
        }

        print(json.dumps(result))

    except Exception as exc:
        print(json.dumps({"error": str(exc)}), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
