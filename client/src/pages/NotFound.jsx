import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext.jsx';

export default function NotFound() {
  const { brand } = useSettings();
  return (
    <div className="page">
      <h1>Page not found</h1>
      <p className="lede">We could not find that page. It may have moved, but our sample styles are still here to explore.</p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/styles">Browse sample styles</Link>
        <Link className="btn btn-secondary" to="/">Back to {brand}</Link>
      </div>
    </div>
  );
}
