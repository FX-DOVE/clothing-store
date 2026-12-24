import { useEffect, useState } from 'react';
import { api } from '../../api/client.js';
import { Loading, ErrorState } from '../../components/States.jsx';

const empty = { businessName: '', tagline: '', whatsapp: '', location: '', instagram: '' };

export default function AdminSettings() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const apply = (s) => setForm({
    businessName: s.businessName || '',
    tagline: s.tagline || '',
    whatsapp: s.whatsapp || '',
    location: s.location || '',
    instagram: s.instagram || '',
  });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      apply(await api.getSettings());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setMessage('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');
    setMessage('');
    try {
      apply(await api.adminUpdateSettings(form));
      setMessage('Settings saved.');
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <h2>Business settings</h2>
      <form className="panel" onSubmit={onSubmit}>
        <label className="field">
          <span>Business name</span>
          <input name="businessName" value={form.businessName} onChange={onChange} placeholder="Tailor Studio" />
        </label>
        <label className="field">
          <span>Tagline</span>
          <input name="tagline" value={form.tagline} onChange={onChange} />
        </label>
        <label className="field">
          <span>WhatsApp number (with country code)</span>
          <input name="whatsapp" type="tel" value={form.whatsapp} onChange={onChange} placeholder="e.g. 2348012345678 or 08012345678" />
        </label>
        <p className="muted tiny" style={{ marginTop: '-0.5rem', marginBottom: '0.75rem' }}>
          {form.whatsapp
            ? 'Style requests will open a WhatsApp chat with this number.'
            : 'No WhatsApp number is set yet, so requests are saved for you here but do not open WhatsApp.'}
          {' '}Nigerian numbers starting with 0 are converted to 234 automatically. Clear the field to remove the number.
        </p>
        <div className="field-row">
          <label className="field">
            <span>Location</span>
            <input name="location" value={form.location} onChange={onChange} placeholder="e.g. Ikeja, Lagos" />
          </label>
          <label className="field">
            <span>Instagram (handle or link)</span>
            <input name="instagram" value={form.instagram} onChange={onChange} placeholder="@yourtailor" />
          </label>
        </div>
        {saveError && <p className="form-error" role="alert">{saveError}</p>}
        {message && <p className="form-success" role="status">{message}</p>}
        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save settings'}</button>
      </form>
    </div>
  );
}
