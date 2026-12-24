import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';
import { WhatsAppIcon } from './WhatsAppFloat.jsx';

const empty = { name: '', phone: '', sizeNote: '', fabric: '', dateNeeded: '', notes: '' };

/**
 * "Request this style" form.
 * style: the chosen style object, or null for a custom design.
 * allowPicker: show a style picker (used on /request).
 * styles: list of styles for the picker.
 */
export default function StyleRequestForm({ style = null, allowPicker = false, styles = [], initialStyleId = '' }) {
  const { settings, brand } = useSettings();
  const [form, setForm] = useState(empty);
  const [pickedId, setPickedId] = useState(initialStyleId || (style ? style.id : ''));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (initialStyleId) setPickedId(initialStyleId);
  }, [initialStyleId]);

  const chosen = allowPicker ? styles.find((s) => s.id === pickedId) || null : style;
  const isCustom = !chosen;
  const styleName = chosen ? chosen.name : 'Custom design';

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const buildMessage = (data) => {
    const lines = [
      isCustom
        ? `Hello ${brand}, I would like to request a custom design.`
        : `Hello ${brand}, I would like to request this style: ${styleName}.`,
    ];
    if (data.styleUrl) lines.push(`Style: ${data.styleUrl}`);
    lines.push(`Name: ${data.name}`, `Phone: ${data.phone}`);
    if (data.sizeNote) lines.push(`Size / measurements: ${data.sizeNote}`);
    if (data.fabric) lines.push(`Preferred fabric / colour: ${data.fabric}`);
    if (data.dateNeeded) lines.push(`Date needed: ${data.dateNeeded}`);
    if (data.notes) lines.push(`Notes: ${data.notes}`);
    return lines.join('\n');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const name = form.name.trim();
    const phone = form.phone.trim();
    if (!name || !phone) {
      setError('Please enter your name and phone number.');
      return;
    }
    const styleUrl = chosen ? `${window.location.origin}/style/${chosen.id}` : '';
    const payload = {
      ...form,
      name,
      phone,
      styleId: chosen ? chosen.id : null,
      styleName,
      styleUrl,
    };
    setSubmitting(true);
    try {
      const data = await api.createRequest(payload);
      const url = data.whatsappUrl || whatsappLink(settings.whatsapp, buildMessage(payload));
      if (url) {
        setResult({ sent: true, url, styleName });
        window.location.assign(url);
      } else {
        setResult({ sent: false, url: null, styleName });
      }
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="panel request-result" role="status">
        <h3>Thank you, your request has been saved</h3>
        {result.sent ? (
          <>
            <p>We are opening WhatsApp so you can chat with {brand} about <strong>{result.styleName}</strong>.</p>
            <a className="btn btn-whatsapp" href={result.url} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="wa-icon wa-icon-inline" /> Continue to WhatsApp
            </a>
          </>
        ) : (
          <>
            <p>
              {brand} has received your request for <strong>{result.styleName}</strong> and will contact you on the
              phone number you provided. WhatsApp chat is not set up on this site yet.
            </p>
            <Link className="btn btn-secondary" to="/styles">Browse more styles</Link>
          </>
        )}
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form className="panel request-form" onSubmit={onSubmit} noValidate>
      <h3>{isCustom ? 'Request a custom design' : `Request this style: ${styleName}`}</h3>
      <p className="muted tiny">
        Tell the tailor what you need. After you send the request, WhatsApp opens so you can continue the
        conversation directly with the tailor.
      </p>

      {allowPicker && (
        <label className="field">
          <span>Style</span>
          <select value={pickedId} onChange={(e) => setPickedId(e.target.value)}>
            <option value="">Custom design (I have my own idea or a photo)</option>
            {styles.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
      )}

      <div className="field-row">
        <label className="field">
          <span>Your name *</span>
          <input required name="name" value={form.name} onChange={onChange} autoComplete="name" />
        </label>
        <label className="field">
          <span>Phone number *</span>
          <input required type="tel" name="phone" value={form.phone} onChange={onChange} autoComplete="tel" placeholder="e.g. 0801 234 5678" />
        </label>
      </div>
      <label className="field">
        <span>Size or measurements (optional)</span>
        <input name="sizeNote" value={form.sizeNote} onChange={onChange} placeholder="e.g. Size L, or chest 42in, length 30in" />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Preferred fabric or colour (optional)</span>
          <input name="fabric" value={form.fabric} onChange={onChange} placeholder="e.g. Navy senator material" />
        </label>
        <label className="field">
          <span>Date needed (optional)</span>
          <input type="date" name="dateNeeded" min={today} value={form.dateNeeded} onChange={onChange} />
        </label>
      </div>
      <label className="field">
        <span>Notes (optional)</span>
        <textarea name="notes" rows={3} value={form.notes} onChange={onChange} placeholder={isCustom ? 'Describe the outfit you have in mind' : 'Anything else the tailor should know'} />
      </label>

      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-whatsapp btn-block" disabled={submitting}>
        <WhatsAppIcon className="wa-icon wa-icon-inline" />
        {submitting ? 'Sending…' : 'Send request & chat on WhatsApp'}
      </button>
    </form>
  );
}
