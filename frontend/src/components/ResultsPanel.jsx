/**
 * Formats a number as Ethiopian Birr (ETB).
 */
function formatETB(value) {
  if (value == null) return '—';
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function ResultsPanel({ results }) {
  if (!results) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.75rem', opacity: 0.5 }}>📊</div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Fill the form and click <strong>Predict</strong> to see results
        </p>
      </div>
    );
  }

  return (
    <div className="card results-panel">
      <div className="card-title">
        <span className="icon amber">📊</span>
        Prediction Results
        <span style={{
          marginLeft: 'auto',
          fontSize: '0.7rem',
          background: 'rgba(16,185,129,0.12)',
          color: 'var(--success)',
          padding: '0.2rem 0.6rem',
          borderRadius: 999,
          fontWeight: 600,
        }}>
          Area: {results.area_m2} m²
        </span>
      </div>

      <div className="results-grid">
        <div className="result-card rent highlight" id="result-rent-m2">
          <div className="label">Rent / m²</div>
          <div className="value">
            {formatETB(results.rent_per_m2)}
            <span className="unit">ETB</span>
          </div>
        </div>

        <div className="result-card rent" id="result-total-rent">
          <div className="label">Total Monthly Rent</div>
          <div className="value">
            {formatETB(results.total_rent)}
            <span className="unit">ETB</span>
          </div>
        </div>

        <div className="result-card sale highlight-green" id="result-sale-m2">
          <div className="label">Sale / m²</div>
          <div className="value">
            {formatETB(results.sale_per_m2)}
            <span className="unit">ETB</span>
          </div>
        </div>

        <div className="result-card sale" id="result-total-sale">
          <div className="label">Total Sale Price</div>
          <div className="value">
            {formatETB(results.total_sale)}
            <span className="unit">ETB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
