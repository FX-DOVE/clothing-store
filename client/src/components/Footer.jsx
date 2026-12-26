import { Link } from 'react-router-dom';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const { settings, brand } = useSettings();
  const wa = whatsappLink(settings.whatsapp, `Hello ${brand}, I would like to ask about having an outfit made.`);
  const ig = (settings.instagram || '').trim();
  const igHref = ig ? (ig.startsWith('http') ? ig : `https://instagram.com/${ig.replace(/^@/, '')}`) : null;
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo" aria-label={`${brand} home`}>
            <Logo variant="full" alt={brand} />
          </Link>
          <p className="footer-tagline">
            {settings.tagline || 'Bespoke tailoring, made to measure'}
          </p>
          {settings.location && <p className="footer-location">{settings.location}</p>}
        </div>
        <div className="footer-col">
          <p className="footer-heading">Explore</p>
          <div className="footer-links">
            <Link to="/styles">All sample styles</Link>
            <Link to="/styles?category=men">Men</Link>
            <Link to="/styles?category=women">Women</Link>
            <Link to="/styles?category=traditional">Traditional wear</Link>
            <Link to="/styles?category=corporate">Corporate wear</Link>
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-heading">Get in touch</p>
          <div className="footer-links">
            <Link to="/request">Request a style</Link>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
            {igHref && <a href={igHref} target="_blank" rel="noopener noreferrer">Instagram</a>}
            <Link to="/login">Account</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {brand}. Bespoke tailoring, alterations and made-to-measure outfits in Nigeria.</p>
      </div>
    </footer>
  );
}
