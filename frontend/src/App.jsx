import { useState, useEffect } from 'react';
import axios from 'axios';
import PredictionForm from './components/PredictionForm';
import ResultsPanel from './components/ResultsPanel';
import HistoryTable from './components/HistoryTable';
import './App.css';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  // Fetch prediction history on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/predictions`);
      setHistory(res.data);
    } catch {
      // silently ignore if backend or DB not available
    }
  };

  const handlePredict = async (formData) => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const res = await axios.post(`${API_URL}/predict`, formData);

      if (res.data.error) {
        setError(res.data.error);
      } else {
        setResults({ ...res.data, area_m2: formData.area_m2 });
        // Refresh history after successful prediction
        fetchHistory();
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
        err.message ||
        'Something went wrong. Is the backend running?'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">🏠</div>
            <div className="logo-text">
              <h1>Dire Dawa Predictor</h1>
              <span>AI-Powered Property Pricing</span>
            </div>
          </div>
          <div className="header-badge">🤖 ML — Random Forest</div>
        </div>
      </header>

      {/* ── Main Content ────────────────────────── */}
      <main className="app-main">
        <div className="main-grid">
          {/* Left column – form */}
          <div>
            <PredictionForm onSubmit={handlePredict} loading={loading} />

            {error && (
              <div className="error-alert">
                <span>⚠️</span> {error}
              </div>
            )}
          </div>

          {/* Right column – results + history */}
          <div>
            <ResultsPanel results={results} />
            <HistoryTable history={history} />
          </div>
        </div>
      </main>

      {/* ── Footer ──────────────────────────────── */}
      <footer className="app-footer">
        Dire Dawa Property Price Predictor &copy; {new Date().getFullYear()} &mdash; Powered by scikit-learn &amp; React
      </footer>
    </>
  );
}

export default App;
