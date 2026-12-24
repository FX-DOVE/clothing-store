import { Link } from 'react-router-dom';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';

export default function Footer() {
  const { settings, brand } = useSettings();
  const wa = whatsappLink(settings.whatsapp, `Hello ${brand}, I would like to ask about having an outfit made.`);
  const ig = (settings.instagram || '').trim();
  const igHref = ig ? (ig.startsWith('http') ? ig : `https://instagram.com/${ig.replace(/^@/, '')}`) : null;
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">{brand}</p>
          <p className="muted">
            {settings.tagline || 'Custom native wear, corporate wear and wedding outfits, sewn to your measurements.'}
          </p>
          {settings.location && <p className="muted tiny">{settings.location}</p>}
        </div>
        <div className="footer-links">
          <Link to="/styles">Browse sample styles</Link>
          <Link to="/styles?category=traditional">Traditional wear</Link>
          <Link to="/request">Request a style</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
          {igHref && <a href={igHref} target="_blank" rel="noopener noreferrer">Instagram</a>}
        </div>
        <p className="muted tiny">© {new Date().getFullYear()} {brand}. Custom tailoring, alterations and made-to-measure outfits in Nigeria.</p>
      </div>
    </footer>
  );
}
