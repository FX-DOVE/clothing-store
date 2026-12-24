import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/client.js';
import { Loading, ErrorState } from '../../components/States.jsx';
import { useSettings } from '../../context/SettingsContext.jsx';

export default function AdminDashboard() {
  const { settings } = useSettings();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      setStats(await api.adminStats());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div>
      <h2>Overview</h2>
      {!settings.whatsapp && (
        <div className="panel admin-notice">
          <p><strong>WhatsApp number not set.</strong> Customers can send requests, but they will not be taken to WhatsApp until you add your number.</p>
          <Link className="btn btn-secondary" to="/admin/settings">Add WhatsApp number</Link>
        </div>
      )}
      <div className="stats-grid">
        <Link to="/admin/styles" className="panel stat-card"><p className="eyebrow">Styles</p><p className="stat-value">{stats.productCount}</p></Link>
        <Link to="/admin/requests" className="panel stat-card"><p className="eyebrow">Requests</p><p className="stat-value">{stats.requestCount ?? 0}</p></Link>
        <Link to="/admin/requests" className="panel stat-card"><p className="eyebrow">New requests</p><p className="stat-value">{stats.newRequestCount ?? 0}</p></Link>
        <div className="panel stat-card"><p className="eyebrow">Accounts</p><p className="stat-value">{stats.userCount}</p></div>
      </div>
    </div>
  );
}
