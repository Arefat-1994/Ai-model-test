import { useState } from 'react';
import MapPicker from './MapPicker';

const PROPERTY_TYPES = ['House', 'Apartment', 'Villa', 'Land'];
const CONDITIONS = ['new', 'good', 'needs renovation'];

const DIRE_DAWA_LOCATIONS = [
  'Kezira',
  'Sabian',
  'Megala',
  'Gende Kore Market',
  'Dechatu River',
  'Melka Jebdu',
  'Addis Ketema',
  'Dire Dawa Industrial Park',
  'Legehare',
  'Kefira Market',
  'Dire Dawa Railway Station',
  'Ashewa Downtown Market Dire Dawa',
];

const initialFormState = {
  latitude: 9.6,
  longitude: 41.85,
  location_name: '',
  bedrooms: 2,
  bathrooms: 1,
  property_type: 'House',
  condition: 'good',
  near_school: 0,
  near_hospital: 0,
  near_market: 0,
  parking: 0,
  security_rating: 3,
  area_m2: 100,
};

export default function PredictionForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialFormState);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      latitude: parseFloat(form.latitude),
      longitude: parseFloat(form.longitude),
      bedrooms: parseInt(form.bedrooms, 10),
      bathrooms: parseInt(form.bathrooms, 10),
      near_school: form.near_school ? 1 : 0,
      near_hospital: form.near_hospital ? 1 : 0,
      near_market: form.near_market ? 1 : 0,
      parking: form.parking ? 1 : 0,
      security_rating: parseInt(form.security_rating, 10),
      area_m2: parseFloat(form.area_m2),
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit} id="prediction-form">
      {/* ── Map Section ────────────────────────── */}
      <div className="card-title">
        <span className="icon purple">📍</span>
        Location on Map
      </div>

      <div className="map-wrapper">
        <MapPicker
          lat={form.latitude}
          lng={form.longitude}
          onChange={(lat, lng) => {
            update('latitude', lat);
            update('longitude', lng);
          }}
        />
      </div>

      <div className="map-coords">
        <div className="form-group">
          <label className="form-label">Latitude</label>
          <input
            className="form-input"
            type="number"
            step="any"
            value={form.latitude}
            onChange={(e) => update('latitude', parseFloat(e.target.value) || 0)}
            id="input-latitude"
          />
        </div>
        <div className="form-group">
          <label className="form-label">Longitude</label>
          <input
            className="form-input"
            type="number"
            step="any"
            value={form.longitude}
            onChange={(e) => update('longitude', parseFloat(e.target.value) || 0)}
            id="input-longitude"
          />
        </div>
      </div>
      <p className="map-hint">💡 Click on the map to set coordinates</p>

      {/* ── Property Details ───────────────────── */}
      <div className="card-title" style={{ marginTop: '1.5rem' }}>
        <span className="icon blue">🏗️</span>
        Property Details
      </div>

      <div className="form-grid">
        <div className="form-group full">
          <label className="form-label">Neighbourhood</label>
          <select
            className="form-select"
            value={form.location_name}
            onChange={(e) => update('location_name', e.target.value)}
            required
            id="input-location"
          >
            <option value="">— Select location —</option>
            {DIRE_DAWA_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Property Type</label>
          <select
            className="form-select"
            value={form.property_type}
            onChange={(e) => update('property_type', e.target.value)}
            id="input-property-type"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Condition</label>
          <select
            className="form-select"
            value={form.condition}
            onChange={(e) => update('condition', e.target.value)}
            id="input-condition"
          >
            {CONDITIONS.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Bedrooms</label>
          <input
            className="form-input"
            type="number"
            min={0}
            max={20}
            value={form.bedrooms}
            onChange={(e) => update('bedrooms', e.target.value)}
            id="input-bedrooms"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Bathrooms</label>
          <input
            className="form-input"
            type="number"
            min={0}
            max={10}
            value={form.bathrooms}
            onChange={(e) => update('bathrooms', e.target.value)}
            id="input-bathrooms"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Area (m²)</label>
          <input
            className="form-input"
            type="number"
            min={1}
            step={1}
            value={form.area_m2}
            onChange={(e) => update('area_m2', e.target.value)}
            required
            id="input-area"
          />
        </div>
      </div>

      {/* ── Security Rating ────────────────────── */}
      <div style={{ marginTop: '1.25rem' }}>
        <div className="slider-group">
          <div className="slider-header">
            <label className="form-label">Security Rating</label>
            <span className="slider-value">{form.security_rating} / 5</span>
          </div>
          <input
            className="range-slider"
            type="range"
            min={1}
            max={5}
            step={1}
            value={form.security_rating}
            onChange={(e) => update('security_rating', parseInt(e.target.value, 10))}
            id="input-security"
          />
          <div className="slider-ticks">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Amenities Toggles ──────────────────── */}
      <div className="card-title" style={{ marginTop: '1.5rem' }}>
        <span className="icon green">✅</span>
        Amenities &amp; Proximity
      </div>

      {[
        { key: 'near_school',   label: 'Near School',   emoji: '🏫' },
        { key: 'near_hospital', label: 'Near Hospital', emoji: '🏥' },
        { key: 'near_market',   label: 'Near Market',   emoji: '🛒' },
        { key: 'parking',       label: 'Has Parking',   emoji: '🅿️' },
      ].map(({ key, label, emoji }) => (
        <div className="toggle-row" key={key}>
          <span className="toggle-label">{emoji} {label}</span>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={!!form[key]}
              onChange={(e) => update(key, e.target.checked ? 1 : 0)}
              id={`toggle-${key}`}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      ))}

      {/* ── Submit ─────────────────────────────── */}
      <button
        className="predict-btn"
        type="submit"
        disabled={loading}
        id="btn-predict"
      >
        {loading ? (
          <>
            <span className="btn-spinner" />
            Predicting…
          </>
        ) : (
          <>🚀 Predict Price</>
        )}
      </button>
    </form>
  );
}
