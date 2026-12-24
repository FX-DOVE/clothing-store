import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client.js';
import { Loading, ErrorState, EmptyState } from '../../components/States.jsx';

const STATUSES = ['new', 'contacted', 'done'];

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' });
}

function customerWhatsapp(r) {
  let digits = String(r.phone || '').replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 11) digits = '234' + digits.slice(1);
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Hello ${r.name}, this is about your request for ${r.styleName}.`)}`;
}

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await api.adminRequests();
      setRequests([...list].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onStatus = async (id, status) => {
    setBusyId(id);
    try {
      const updated = await api.adminUpdateRequest(id, { status });
      setRequests((list) => list.map((r) => (r.id === id ? { ...r, ...updated } : r)));
    } catch (e) {
      alert(e.message);
    } finally {
      setBusyId(null);
    }
  };

  const onDelete = async (r) => {
    if (!confirm(`Delete the request from ${r.name}?`)) return;
    setBusyId(r.id);
    try {
      await api.adminDeleteRequest(r.id);
      setRequests((list) => list.filter((x) => x.id !== r.id));
    } catch (e) {
      alert(e.message);
    } finally {
      setBusyId(null);
    }
  };

  const visible = useMemo(() => (filter ? requests.filter((r) => r.status === filter) : requests), [requests, filter]);
  const counts = useMemo(() => {
    const c = { new: 0, contacted: 0, done: 0 };
    requests.forEach((r) => { if (c[r.status] != null) c[r.status] += 1; });
    return c;
  }, [requests]);

  if (loading) return <Loading label="Loading requests…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <div className="section-head">
        <h2>Style requests</h2>
        <button type="button" className="btn btn-ghost" onClick={load}>Refresh</button>
      </div>
      <div className="style-filters" role="tablist" aria-label="Filter requests">
        <button type="button" className={`chip ${!filter ? 'selected' : ''}`} onClick={() => setFilter('')}>All ({requests.length})</button>
        {STATUSES.map((s) => (
          <button key={s} type="button" className={`chip ${filter === s ? 'selected' : ''}`} onClick={() => setFilter(s)}>
            {s[0].toUpperCase() + s.slice(1)} ({counts[s]})
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState title="No requests yet" message="Requests sent from the style pages will appear here, newest first." />
      ) : (
        <ul className="request-list">
          {visible.map((r) => {
            const wa = customerWhatsapp(r);
            return (
              <li key={r.id} className={`panel request-card request-status-${r.status}`}>
                <div className="request-card-head">
                  <div>
                    <strong>{r.styleName}</strong>
                    <p className="muted tiny">{formatDate(r.createdAt)}</p>
                  </div>
                  <span className={`status-pill status-${r.status}`}>{r.status}</span>
                </div>
                <dl className="request-details">
                  <dt>Name</dt><dd>{r.name}</dd>
                  <dt>Phone</dt><dd><a href={`tel:${r.phone}`}>{r.phone}</a></dd>
                  {r.sizeNote && (<><dt>Size / measurements</dt><dd>{r.sizeNote}</dd></>)}
                  {r.fabric && (<><dt>Fabric / colour</dt><dd>{r.fabric}</dd></>)}
                  {r.dateNeeded && (<><dt>Date needed</dt><dd>{r.dateNeeded}</dd></>)}
                  {r.notes && (<><dt>Notes</dt><dd>{r.notes}</dd></>)}
                </dl>
                <div className="request-card-actions">
                  {r.styleId && <Link to={`/style/${r.styleId}`} className="btn btn-ghost">View style</Link>}
                  {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">WhatsApp customer</a>}
                  <label className="field request-status-field">
                    <span className="sr-only">Status</span>
                    <select value={r.status} disabled={busyId === r.id} onChange={(e) => onStatus(r.id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
                    </select>
                  </label>
                  <button type="button" className="btn btn-ghost" disabled={busyId === r.id} onClick={() => onDelete(r)}>Delete</button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
