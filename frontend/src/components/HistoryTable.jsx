function formatETB(value) {
  if (value == null) return '—';
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function HistoryTable({ history }) {
  return (
    <div className="card history-section">
      <div className="card-title">
        <span className="icon blue">📜</span>
        Recent Predictions
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <div className="emoji">🕐</div>
          <p>No predictions yet — make your first one!</p>
        </div>
      ) : (
        <div className="history-table-wrapper">
          <table className="history-table" id="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Location</th>
                <th>Type</th>
                <th>Area (m²)</th>
                <th>Rent/m²</th>
                <th>Total Rent</th>
                <th>Sale/m²</th>
                <th>Total Sale</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row, i) => {
                // Handle both DB rows and in-memory rows
                const features =
                  typeof row.input_features === 'string'
                    ? JSON.parse(row.input_features)
                    : row.input_features;

                return (
                  <tr key={row.id || i}>
                    <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                    <td>{formatDate(row.created_at)}</td>
                    <td style={{ color: 'var(--text-primary)' }}>
                      {features?.location_name || '—'}
                    </td>
                    <td>{features?.property_type || '—'}</td>
                    <td>{features?.area_m2 || '—'}</td>
                    <td style={{ color: 'var(--accent-primary)' }}>
                      {formatETB(row.rent_per_m2)}
                    </td>
                    <td style={{ color: 'var(--accent-primary)' }}>
                      {formatETB(row.total_rent)}
                    </td>
                    <td style={{ color: 'var(--success)' }}>
                      {formatETB(row.sale_per_m2)}
                    </td>
                    <td style={{ color: 'var(--success)' }}>
                      {formatETB(row.total_sale)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
